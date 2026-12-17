import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Check, Download, X, FileText, ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";
import { openFile, signedUrl } from "@/lib/storage";
import { VolunteerAdmin } from "@/components/admin/VolunteerAdmin";
import { AuditAdmin, CertificatesAdmin, HeadsAdmin, ReportsAdmin } from "@/components/admin/AdminExtras";

export const Route = createFileRoute("/_authenticated/faculty")({
  head: () => ({
    meta: [
      { title: "Admin Panel — GNIMS CampusHub" },
      { name: "description", content: "Verify achievement claims, log activity hours and view campus analytics." },
      { property: "og:title", content: "Admin Panel — GNIMS CampusHub" },
      { property: "og:description", content: "Verify claims, log hours and view campus analytics." },
    ],
  }),
  component: FacultyPage,
});

function useDirectory() {
  return useQuery({
    queryKey: ["directory"],
    queryFn: async () => {
      const [p, r, h, c] = await Promise.all([
        supabase.from("profiles").select("*").order("full_name"),
        supabase.from("user_roles").select("*"),
        supabase.from("activity_hours").select("student_id,hours"),
        supabase.from("achievement_claims").select("*").order("created_at"),
      ]);
      const hours = new Map<string, number>();
      (h.data ?? []).forEach((x) => hours.set(x.student_id, (hours.get(x.student_id) ?? 0) + Number(x.hours)));
      const faculty = new Set((r.data ?? []).filter((x) => x.role === "faculty").map((x) => x.user_id));
      const profiles = (p.data ?? []).map((x) => ({ ...x, hours: hours.get(x.id) ?? 0, isFaculty: faculty.has(x.id) }));
      return { profiles, claims: c.data ?? [] };
    },
  });
}

function FacultyPage() {
  const { isFaculty, rolesLoaded } = useAuth();
  if (!rolesLoaded) return <p className="p-10 text-muted-foreground">Loading…</p>;
  if (!isFaculty)
    return (
      <div className="mx-auto max-w-md p-10 text-center">
        <h1 className="text-3xl font-extrabold">Faculty only</h1>
        <p className="mt-2 text-muted-foreground">Ask a faculty member to grant you access.</p>
        <Button asChild className="mt-6"><Link to="/hours">Back to my hours</Link></Button>
      </div>
    );
  return (
    <div>
      <PageHeader kicker="Faculty desk" title="Admin Panel" />
      <div className="mx-auto max-w-6xl px-4 py-8">
        <Tabs defaultValue="volunteers">
          <TabsList className="mb-6 h-auto flex-wrap gap-1 border-2 border-ink bg-card p-1">
            <TabsTrigger value="volunteers">Volunteers</TabsTrigger>
            <TabsTrigger value="claims">Claims queue</TabsTrigger>
            <TabsTrigger value="hours">Hours ledger</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="certs">Certificates</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
            <TabsTrigger value="heads">Committee heads</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
            <TabsTrigger value="people">People</TabsTrigger>
          </TabsList>
          <TabsContent value="volunteers"><VolunteerAdmin /></TabsContent>
          <TabsContent value="claims"><ClaimsQueue /></TabsContent>
          <TabsContent value="hours"><HoursLedger /></TabsContent>
          <TabsContent value="analytics"><Analytics /></TabsContent>
          <TabsContent value="certs"><CertificatesAdmin /></TabsContent>
          <TabsContent value="reports"><ReportsAdmin /></TabsContent>
          <TabsContent value="heads"><HeadsAdmin /></TabsContent>
          <TabsContent value="history"><AuditAdmin /></TabsContent>
          <TabsContent value="people"><People /></TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

function ClaimsQueue() {
  const { user } = useAuth();
  const { data } = useDirectory();
  const qc = useQueryClient();
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [points, setPoints] = useState<Record<string, number>>({});
  const names = new Map(data?.profiles.map((p) => [p.id, p.full_name || "Unnamed student"]));
  const pending = (data?.claims ?? []).filter((c) => c.status === "pending");

  async function review(ids: string[], status: "approved" | "rejected") {
    const note = status === "rejected" ? (prompt("Reason for rejection (shown to the student)") ?? "") : "";
    if (status === "rejected" && !note.trim()) { toast.error("Please give a reason"); return; }
    for (const id of ids) {
      const { error } = await supabase.from("achievement_claims").update({
        status, points: status === "approved" ? points[id] ?? 10 : 0, reviewed_by: user!.id, reviewer_note: note.trim(),
      }).eq("id", id);
      if (error) { toast.error(error.message); return; }
    }
    toast.success(`${ids.length} claim(s) ${status}`);
    setSelected(new Set());
    qc.invalidateQueries({ queryKey: ["directory"] });
  }
  async function view(path: string) {
    const url = await signedUrl("certificates", path);
    if (url) window.open(url, "_blank", "noopener");
  }

  return (
    <div className="pop-card p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl font-extrabold">{pending.length} pending</h2>
        {selected.size > 0 && (
          <div className="flex gap-2">
            <Button variant="success" size="sm" onClick={() => review([...selected], "approved")}><Check /> Approve {selected.size}</Button>
            <Button variant="destructive" size="sm" onClick={() => review([...selected], "rejected")}><X /> Reject</Button>
          </div>
        )}
      </div>
      {pending.length === 0 && <p className="mt-4 text-muted-foreground">All caught up! 🎉</p>}
      <ul className="mt-4 space-y-3">
        {pending.map((c) => (
          <li key={c.id} className="flex flex-wrap items-center gap-3 rounded-xl border-2 border-ink p-3">
            <Checkbox checked={selected.has(c.id)} onCheckedChange={(v) => { const s = new Set(selected); v ? s.add(c.id) : s.delete(c.id); setSelected(s); }} />
            <div className="min-w-0 flex-1">
              <div className="font-bold">{c.title}</div>
              <div className="text-xs text-muted-foreground">{names.get(c.student_id)} · {c.category}</div>
            </div>
            <Button size="sm" variant="outline" onClick={() => view(c.certificate_path)}><FileText /> View</Button>
            <Button size="sm" variant="outline" onClick={() => openFile("certificates", c.certificate_path, `${c.title.replace(/[^\w.-]+/g, "_")}.${c.certificate_path.split(".").pop()}`)}><Download /> Download</Button>
            <Input type="number" min={0} className="w-20" value={points[c.id] ?? 10} onChange={(e) => setPoints({ ...points, [c.id]: Number(e.target.value) })} aria-label="Points" />
            <Button size="icon" variant="success" onClick={() => review([c.id], "approved")} aria-label="Approve"><Check /></Button>
            <Button size="icon" variant="destructive" onClick={() => review([c.id], "rejected")} aria-label="Reject"><X /></Button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function HoursLedger() {
  const { user } = useAuth();
  const { data } = useDirectory();
  const qc = useQueryClient();
  const [student, setStudent] = useState("");
  const students = (data?.profiles ?? []).filter((p) => !p.isFaculty);

  async function log(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const ids = student === "__all" ? students.map((s) => s.id) : [student];
    if (!ids[0]) { toast.error("Pick a student"); return; }
    const rows = ids.map((id) => ({ student_id: id, hours: Number(f.get("hours")), activity: String(f.get("activity")), logged_by: user!.id }));
    const { error } = await supabase.from("activity_hours").insert(rows);
    if (error) { toast.error(error.message); return; }
    toast.success(`Logged for ${rows.length} student(s)`);
    form.reset();
    qc.invalidateQueries({ queryKey: ["directory"] });
  }
  async function setTarget(id: string, target_hours: number) {
    const { error } = await supabase.from("profiles").update({ target_hours }).eq("id", id);
    if (error) { toast.error(error.message); return; }
    qc.invalidateQueries({ queryKey: ["directory"] });
  }

  return (
    <div className="grid gap-6 md:grid-cols-[340px_1fr]">
      <form onSubmit={log} className="pop-card h-fit space-y-3 p-6">
        <h2 className="text-xl font-extrabold">Log hours</h2>
        <div><Label>Student</Label>
          <select className="h-10 w-full rounded-md border-2 border-ink bg-card px-3" value={student} onChange={(e) => setStudent(e.target.value)}>
            <option value="">Choose…</option>
            <option value="__all">Everyone (batch)</option>
            {students.map((s) => <option key={s.id} value={s.id}>{s.full_name || s.id.slice(0, 8)}</option>)}
          </select>
        </div>
        <div><Label>Activity</Label><Input name="activity" required placeholder="Plantation Drive volunteer" /></div>
        <div><Label>Hours</Label><Input name="hours" type="number" step="0.5" min="0.5" required /></div>
        <Button type="submit" className="w-full">Add hours</Button>
      </form>
      <div className="pop-card overflow-x-auto p-6">
        <h2 className="text-xl font-extrabold">Students</h2>
        <table className="mt-4 w-full text-sm">
          <thead><tr className="border-b-2 border-ink text-left"><th className="py-2">Name</th><th>Dept</th><th>Hours</th><th>Required</th></tr></thead>
          <tbody>
            {students.map((s) => (
              <tr key={s.id} className="border-b border-muted">
                <td className="py-2 font-semibold">{s.full_name || "—"}</td>
                <td>{s.department || "—"}</td>
                <td><span className={s.hours >= s.target_hours ? "font-bold text-success" : ""}>{s.hours}</span></td>
                <td>
                  <select className="rounded border-2 border-ink bg-card px-1" value={s.target_hours} onChange={(e) => setTarget(s.id, Number(e.target.value))}>
                    <option value={60}>60</option><option value={120}>120</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {students.length === 0 && <p className="mt-4 text-muted-foreground">No students have signed up yet.</p>}
      </div>
    </div>
  );
}

function Analytics() {
  const { data } = useDirectory();
  const committees = useQuery({ queryKey: ["committees"], queryFn: async () => (await supabase.from("committees").select("*").order("name")).data ?? [] });
  const students = (data?.profiles ?? []).filter((p) => !p.isFaculty);
  const done = students.filter((s) => s.hours >= s.target_hours).length;
  const claims = data?.claims ?? [];
  const stats = [
    { label: "Students", value: students.length, bg: "bg-card" },
    { label: "Hours complete", value: students.length ? `${Math.round((done / students.length) * 100)}%` : "—", bg: "bg-accent" },
    { label: "Claims approved", value: claims.filter((c) => c.status === "approved").length, bg: "bg-success" },
    { label: "Claims pending", value: claims.filter((c) => c.status === "pending").length, bg: "bg-primary text-primary-foreground" },
  ];
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className={`pop-card p-5 ${s.bg}`}>
            <div className="text-xs font-bold uppercase">{s.label}</div>
            <div className="font-display text-4xl font-extrabold">{s.value}</div>
          </div>
        ))}
      </div>
      <div className="pop-card p-6">
        <h2 className="text-xl font-extrabold">Committee fill rate</h2>
        <div className="mt-4 space-y-3">
          {committees.data?.map((c) => {
            const pct = Math.min(100, Math.round((c.members_count / Math.max(c.capacity, 1)) * 100));
            return (
              <div key={c.id}>
                <div className="flex justify-between text-sm font-semibold"><span>{c.name}</span><span>{pct}%</span></div>
                <div className="h-3 overflow-hidden rounded-full border-2 border-ink bg-muted"><div className="h-full bg-primary" style={{ width: `${pct}%` }} /></div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function People() {
  const { user } = useAuth();
  const { data } = useDirectory();
  const qc = useQueryClient();
  async function toggle(id: string, makeFaculty: boolean) {
    if (makeFaculty) {
      const { error } = await supabase.from("user_roles").insert({ user_id: id, role: "faculty" });
      if (error) { toast.error(error.message); return; }
    } else {
      const { error } = await supabase.from("user_roles").delete().eq("user_id", id).eq("role", "faculty");
      if (error) { toast.error(error.message); return; }
    }
    toast.success("Access updated");
    qc.invalidateQueries({ queryKey: ["directory"] });
  }
  return (
    <div className="pop-card p-6">
      <h2 className="text-xl font-extrabold">Faculty access</h2>
      <p className="text-sm text-muted-foreground">Faculty can verify claims, log hours and manage committees.</p>
      <ul className="mt-4 divide-y-2 divide-muted">
        {data?.profiles.map((p) => (
          <li key={p.id} className="flex items-center justify-between py-3">
            <div className="flex items-center gap-2 font-semibold">
              {p.full_name || p.id.slice(0, 8)} {p.isFaculty && <span className="sticker bg-secondary text-secondary-foreground"><ShieldCheck className="h-3 w-3" />Faculty</span>}
            </div>
            {p.id !== user?.id && (
              <Button size="sm" variant="outline" onClick={() => toggle(p.id, !p.isFaculty)}>{p.isFaculty ? "Remove faculty" : "Make faculty"}</Button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
