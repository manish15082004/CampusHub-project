import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { Download, Eye, Send, Trash2, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { downloadCsv } from "@/lib/csv";
import { useAuth } from "@/lib/auth";
import { openFile, uploadFile } from "@/lib/storage";

const selectCls = "h-10 w-full rounded-md border-2 border-ink bg-card px-3";

/** Student progress report with department filter and CSV export. */
export function ReportsAdmin() {
  const [dept, setDept] = useState("");
  const { data } = useQuery({
    queryKey: ["report-students"],
    queryFn: async () => {
      const [p, r, h, c] = await Promise.all([
        supabase.from("profiles").select("id,full_name,roll_number,department,year_of_study,phone,target_hours"),
        supabase.from("user_roles").select("user_id").eq("role", "faculty"),
        supabase.from("activity_hours").select("student_id,hours"),
        supabase.from("achievement_claims").select("student_id,points,status"),
      ]);
      const faculty = new Set((r.data ?? []).map((x) => x.user_id));
      const hours = new Map<string, number>();
      (h.data ?? []).forEach((x) => hours.set(x.student_id, (hours.get(x.student_id) ?? 0) + Number(x.hours)));
      const points = new Map<string, number>();
      (c.data ?? []).filter((x) => x.status === "approved").forEach((x) => points.set(x.student_id, (points.get(x.student_id) ?? 0) + x.points));
      return (p.data ?? []).filter((x) => !faculty.has(x.id)).map((x) => ({ ...x, hours: hours.get(x.id) ?? 0, points: points.get(x.id) ?? 0 }));
    },
  });
  const departments = useMemo(() => [...new Set((data ?? []).map((s) => s.department.trim()).filter(Boolean))].sort(), [data]);
  const rows = (data ?? []).filter((s) => !dept || s.department.trim() === dept);
  const done = rows.filter((s) => s.hours >= s.target_hours).length;

  return (
    <div className="pop-card p-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold">Student report</h2>
          <p className="text-sm text-muted-foreground">{rows.length} students · {done} met their target</p>
        </div>
        <div className="flex items-end gap-2">
          <div>
            <Label>Department</Label>
            <select className={selectCls} value={dept} onChange={(e) => setDept(e.target.value)}>
              <option value="">All departments</option>
              {departments.map((d) => <option key={d}>{d}</option>)}
            </select>
          </div>
          <Button variant="outline" disabled={!rows.length} onClick={() => downloadCsv(`campushub-report${dept ? `-${dept}` : ""}.csv`, [
            ["Name", "Roll no", "Department", "Year", "Phone", "Hours", "Target", "Status", "Points"],
            ...rows.map((s) => [s.full_name, s.roll_number, s.department, s.year_of_study, s.phone, s.hours, s.target_hours, s.hours >= s.target_hours ? "Complete" : "In progress", s.points]),
          ])}><Download /> CSV</Button>
        </div>
      </div>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-sm">
          <thead><tr className="border-b-2 border-ink text-left"><th className="py-2">Name</th><th>Roll</th><th>Dept</th><th>Year</th><th>Hours</th><th>Target</th><th>Points</th></tr></thead>
          <tbody>
            {rows.map((s) => (
              <tr key={s.id} className="border-b border-muted">
                <td className="py-2 font-semibold">{s.full_name || "—"}</td><td>{s.roll_number || "—"}</td><td>{s.department || "—"}</td><td>{s.year_of_study || "—"}</td>
                <td className={s.hours >= s.target_hours ? "font-bold text-success" : ""}>{s.hours}</td><td>{s.target_hours}</td><td>{s.points}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {rows.length === 0 && <p className="mt-4 text-muted-foreground">No students match.</p>}
      </div>
    </div>
  );
}

/** Assign and remove committee heads. Heads only get powers over their own committee. */
export function HeadsAdmin() {
  const qc = useQueryClient();
  const [committee, setCommittee] = useState("");
  const [student, setStudent] = useState("");
  const { data } = useQuery({
    queryKey: ["head-admin"],
    queryFn: async () => {
      const [c, h, p, r] = await Promise.all([
        supabase.from("committees").select("id,name").order("name"),
        supabase.from("committee_heads").select("*"),
        supabase.from("profiles").select("id,full_name,roll_number,department"),
        supabase.from("user_roles").select("user_id").eq("role", "faculty"),
      ]);
      const faculty = new Set((r.data ?? []).map((x) => x.user_id));
      return { committees: c.data ?? [], heads: h.data ?? [], people: (p.data ?? []).filter((x) => !faculty.has(x.id)) };
    },
  });
  const names = new Map((data?.people ?? []).map((p) => [p.id, p.full_name || p.roll_number || p.id.slice(0, 8)]));

  async function assign() {
    if (!committee || !student) { toast.error("Choose a committee and a student"); return; }
    const { error } = await supabase.from("committee_heads").insert({ committee_id: committee, user_id: student });
    if (error) { toast.error(error.code === "23505" ? "Already a head of this committee" : error.message); return; }
    toast.success("Committee head assigned");
    setStudent("");
    qc.invalidateQueries({ queryKey: ["head-admin"] });
    qc.invalidateQueries({ queryKey: ["committee-membership"] });
  }
  async function remove(id: string) {
    const { error } = await supabase.from("committee_heads").delete().eq("id", id);
    if (error) { toast.error(error.message); return; }
    qc.invalidateQueries({ queryKey: ["head-admin"] });
    qc.invalidateQueries({ queryKey: ["committee-membership"] });
  }

  return (
    <div className="grid gap-6 md:grid-cols-[340px_1fr]">
      <div className="pop-card h-fit space-y-3 p-6">
        <h2 className="text-xl font-extrabold">Assign a committee head</h2>
        <p className="text-sm text-muted-foreground">Heads review applications and event registrations for their own committee only.</p>
        <div><Label>Committee</Label>
          <select className={selectCls} value={committee} onChange={(e) => setCommittee(e.target.value)}>
            <option value="">Choose…</option>
            {data?.committees.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
        <div><Label>Student</Label>
          <select className={selectCls} value={student} onChange={(e) => setStudent(e.target.value)}>
            <option value="">Choose…</option>
            {data?.people.map((p) => <option key={p.id} value={p.id}>{p.full_name || p.id.slice(0, 8)}{p.roll_number ? ` · ${p.roll_number}` : ""}</option>)}
          </select>
        </div>
        <Button className="w-full" onClick={assign}><UserPlus /> Assign head</Button>
      </div>
      <div className="pop-card p-6">
        <h2 className="text-xl font-extrabold">Current heads</h2>
        {data?.committees.map((c) => {
          const hs = data.heads.filter((h) => h.committee_id === c.id);
          return (
            <div key={c.id} className="mt-4">
              <div className="font-bold">{c.name}</div>
              {hs.length === 0 && <p className="text-sm text-muted-foreground">No head assigned.</p>}
              <ul className="mt-1 space-y-1">
                {hs.map((h) => (
                  <li key={h.id} className="flex items-center justify-between rounded-lg border-2 border-ink px-3 py-1.5 text-sm">
                    <span className="font-semibold">{names.get(h.user_id) ?? h.user_id.slice(0, 8)}</span>
                    <Button size="icon" variant="ghost" aria-label="Remove head" onClick={() => remove(h.id)}><Trash2 /></Button>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/** Read-only change history written by database triggers. */
export function AuditAdmin() {
  const [q, setQ] = useState("");
  const { data = [] } = useQuery({
    queryKey: ["audit-log"],
    queryFn: async () => {
      const [a, p] = await Promise.all([
        supabase.from("audit_log").select("*").order("created_at", { ascending: false }).limit(300),
        supabase.from("profiles").select("id,full_name"),
      ]);
      const names = new Map((p.data ?? []).map((x) => [x.id, x.full_name]));
      return (a.data ?? []).map((x) => ({ ...x, who: x.actor ? names.get(x.actor) || "Unknown user" : "System" }));
    },
  });
  const rows = data.filter((r) => !q || `${r.action} ${r.details} ${r.who}`.toLowerCase().includes(q.toLowerCase()));
  return (
    <div className="pop-card p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-extrabold">Change history</h2>
        <div className="flex gap-2">
          <input className="h-10 rounded-md border-2 border-ink bg-card px-3" placeholder="Filter…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Filter history" />
          <Button variant="outline" disabled={!rows.length} onClick={() => downloadCsv("campushub-history.csv", [["When", "Who", "Action", "Details"], ...rows.map((r) => [new Date(r.created_at).toISOString(), r.who, r.action, r.details])])}><Download /> CSV</Button>
        </div>
      </div>
      <ul className="mt-4 divide-y-2 divide-muted text-sm">
        {rows.map((r) => (
          <li key={r.id} className="flex flex-wrap items-baseline justify-between gap-2 py-2">
            <div><span className="sticker bg-muted">{r.action}</span> <span className="ml-1">{r.details}</span></div>
            <div className="text-xs text-muted-foreground">{r.who} · {new Date(r.created_at).toLocaleString()}</div>
          </li>
        ))}
      </ul>
      {rows.length === 0 && <p className="mt-4 text-muted-foreground">No history yet.</p>}
    </div>
  );
}

/** Faculty issue e-certificates to students. Students can view/download them but never edit or delete them. */
export function CertificatesAdmin() {
  const { user } = useAuth();
  const qc = useQueryClient();
  const [target, setTarget] = useState("");
  const [dept, setDept] = useState("");
  const [busy, setBusy] = useState(false);
  const { data } = useQuery({
    queryKey: ["issued-admin"],
    queryFn: async () => {
      const [c, p, r] = await Promise.all([
        supabase.from("issued_certificates").select("*").order("created_at", { ascending: false }),
        supabase.from("profiles").select("id,full_name,roll_number,department"),
        supabase.from("user_roles").select("user_id").eq("role", "faculty"),
      ]);
      const faculty = new Set((r.data ?? []).map((x) => x.user_id));
      return { issued: c.data ?? [], students: (p.data ?? []).filter((x) => !faculty.has(x.id)) };
    },
  });
  const students = data?.students ?? [];
  const departments = [...new Set(students.map((s) => s.department.trim()).filter(Boolean))].sort();
  const names = new Map(students.map((s) => [s.id, s.full_name || s.id.slice(0, 8)]));

  async function issue(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const file = f.get("file") as File;
    const recipients = target === "__dept" ? students.filter((s) => s.department.trim() === dept) : students.filter((s) => s.id === target);
    if (!recipients.length) { toast.error("Choose who receives it"); return; }
    if (!file || !file.size) { toast.error("Attach the certificate file"); return; }
    if (file.size > 10 * 1024 * 1024) { toast.error("File must be under 10MB"); return; }
    setBusy(true);
    try {
      for (const s of recipients) {
        const path = await uploadFile("certificates", s.id, file);
        const { error } = await supabase.from("issued_certificates").insert({
          student_id: s.id, title: String(f.get("title")).trim(), note: String(f.get("note")).trim(), file_path: path, issued_by: user!.id,
        });
        if (error) throw error;
      }
      toast.success(`Issued to ${recipients.length} student${recipients.length > 1 ? "s" : ""}`);
      form.reset();
      qc.invalidateQueries({ queryKey: ["issued-admin"] });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Couldn't issue the certificate");
    } finally {
      setBusy(false);
    }
  }
  async function revoke(id: string) {
    if (!confirm("Remove this certificate from the student?")) return;
    const { error } = await supabase.from("issued_certificates").delete().eq("id", id);
    if (error) { toast.error(error.message); return; }
    qc.invalidateQueries({ queryKey: ["issued-admin"] });
  }

  return (
    <div className="grid gap-6 md:grid-cols-[360px_1fr]">
      <form onSubmit={issue} className="pop-card h-fit space-y-3 p-6">
        <h2 className="text-xl font-extrabold">Issue an e-certificate</h2>
        <p className="text-sm text-muted-foreground">Students see it under Certificates → From faculty. They can view and download it, but not change it.</p>
        <div><Label>Recipient</Label>
          <select className={selectCls} value={target} onChange={(e) => setTarget(e.target.value)} required>
            <option value="">Choose…</option>
            <option value="__dept">Everyone in a department…</option>
            {students.map((s) => <option key={s.id} value={s.id}>{s.full_name || s.id.slice(0, 8)}{s.roll_number ? ` · ${s.roll_number}` : ""}</option>)}
          </select>
        </div>
        {target === "__dept" && (
          <div><Label>Department</Label>
            <select className={selectCls} value={dept} onChange={(e) => setDept(e.target.value)} required>
              <option value="">Choose…</option>
              {departments.map((d) => <option key={d}>{d}</option>)}
            </select>
          </div>
        )}
        <div><Label>Certificate title</Label><Input name="title" required placeholder="Certificate of Participation" /></div>
        <div><Label>Note (optional)</Label><Input name="note" placeholder="Annual Day 2026" /></div>
        <div><Label>File (PDF or image)</Label><Input name="file" type="file" accept="image/*,application/pdf" required /></div>
        <Button type="submit" className="w-full" disabled={busy}><Send /> {busy ? "Issuing…" : "Issue certificate"}</Button>
      </form>
      <div className="pop-card p-6">
        <h2 className="text-xl font-extrabold">Issued certificates</h2>
        {(data?.issued.length ?? 0) === 0 && <p className="mt-4 text-muted-foreground">Nothing issued yet.</p>}
        <ul className="mt-4 space-y-2">
          {data?.issued.map((c) => (
            <li key={c.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border-2 border-ink p-3">
              <div>
                <div className="font-bold">{c.title}</div>
                <div className="text-xs text-muted-foreground">{names.get(c.student_id) ?? "Student"} · {new Date(c.created_at).toLocaleDateString()}{c.note ? ` · ${c.note}` : ""}</div>
              </div>
              <div className="flex gap-1">
                <Button size="icon" variant="outline" aria-label="View" onClick={() => openFile("certificates", c.file_path)}><Eye /></Button>
                <Button size="icon" variant="outline" aria-label="Download" onClick={() => openFile("certificates", c.file_path, `${c.title.replace(/[^\w.-]+/g, "_")}.${c.file_path.split(".").pop()}`)}><Download /></Button>
                <Button size="icon" variant="ghost" aria-label="Remove" onClick={() => revoke(c.id)}><Trash2 /></Button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}