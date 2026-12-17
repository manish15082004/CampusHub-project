import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Award, Download, Eye, GraduationCap, Lock, Trash2, Upload } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";
import { openFile, uploadFile } from "@/lib/storage";

export const Route = createFileRoute("/_authenticated/claims")({
  head: () => ({
    meta: [
      { title: "Certificates — GNIMS CampusHub" },
      { name: "description", content: "Upload your own certificates for verification and download the e-certificates issued to you by faculty." },
      { property: "og:title", content: "Certificates — GNIMS CampusHub" },
      { property: "og:description", content: "Your uploaded certificates and e-certificates issued by faculty." },
    ],
  }),
  component: CertificatesPage,
});

const STATUS_STYLE: Record<string, string> = {
  pending: "bg-accent",
  approved: "bg-success",
  rejected: "bg-destructive text-destructive-foreground",
};
const FILTERS = ["all", "pending", "approved", "rejected"] as const;
const fileName = (title: string, path: string) => `${title.replace(/[^\w.-]+/g, "_")}.${path.split(".").pop() || "file"}`;

function CertificatesPage() {
  const [tab, setTab] = useState<"mine" | "issued">("mine");
  const { user } = useAuth();
  const { data: issuedCount = 0 } = useQuery({
    queryKey: ["issued-certificates", user?.id],
    enabled: !!user,
    queryFn: async () => (await supabase.from("issued_certificates").select("id").eq("student_id", user!.id)).data?.length ?? 0,
  });

  return (
    <div>
      <PageHeader kicker="Your records" title="Certificates">
        <div className="flex rounded-full border-2 border-ink bg-card p-0.5">
          <button onClick={() => setTab("mine")} className={`rounded-full px-3 py-1 text-sm font-bold ${tab === "mine" ? "bg-ink text-paper" : ""}`}>My uploads</button>
          <button onClick={() => setTab("issued")} className={`rounded-full px-3 py-1 text-sm font-bold ${tab === "issued" ? "bg-ink text-paper" : ""}`}>
            From faculty{issuedCount > 0 && <span className="ml-1 rounded-full bg-primary px-1.5 text-xs text-primary-foreground">{issuedCount}</span>}
          </button>
        </div>
      </PageHeader>
      <div className="mx-auto max-w-6xl px-4 py-10">{tab === "mine" ? <MyUploads /> : <IssuedByFaculty />}</div>
    </div>
  );
}

/** Section 1: certificates the student uploads themselves, verified by faculty. */
function MyUploads() {
  const { user } = useAuth();
  const qc = useQueryClient();
  const [busy, setBusy] = useState(false);
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("all");
  const { data = [] } = useQuery({
    queryKey: ["my-claims", user?.id],
    enabled: !!user,
    queryFn: async () => (await supabase.from("achievement_claims").select("*").eq("student_id", user!.id).order("created_at", { ascending: false })).data ?? [],
  });

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const file = f.get("certificate") as File;
    if (!file || !file.size) { toast.error("Attach your certificate"); return; }
    if (file.size > 10 * 1024 * 1024) { toast.error("File must be under 10MB"); return; }
    setBusy(true);
    try {
      const path = await uploadFile("certificates", user!.id, file);
      const { error } = await supabase.from("achievement_claims").insert({
        student_id: user!.id, title: String(f.get("title")), category: String(f.get("category")),
        event_date: String(f.get("event_date")) || null, certificate_path: path,
      });
      if (error) throw error;
      toast.success("Submitted for verification");
      form.reset();
      qc.invalidateQueries({ queryKey: ["my-claims"] });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setBusy(false);
    }
  }

  async function withdraw(id: string) {
    if (!confirm("Withdraw this pending submission?")) return;
    const { error } = await supabase.from("achievement_claims").delete().eq("id", id);
    if (error) { toast.error(error.message); return; }
    toast.success("Submission withdrawn");
    qc.invalidateQueries({ queryKey: ["my-claims"] });
  }

  const points = data.filter((c) => c.status === "approved").reduce((s, c) => s + c.points, 0);
  const shown = data.filter((c) => filter === "all" || c.status === filter);

  return (
    <div className="grid gap-6 md:grid-cols-[380px_1fr]">
      <form onSubmit={submit} className="pop-card h-fit space-y-3 p-6">
        <h2 className="text-xl font-extrabold">Upload a certificate</h2>
        <p className="text-sm text-muted-foreground">Faculty will verify it and award points. You currently have <b>{points}</b> points.</p>
        <div><Label>What did you achieve?</Label><Input name="title" required placeholder="2nd place, Inter-college Hackathon" /></div>
        <div className="grid grid-cols-2 gap-3">
          <div><Label>Category</Label>
            <select name="category" className="h-10 w-full rounded-md border-2 border-ink bg-card px-3">
              {["Hackathon", "Cultural", "Sports", "Paper / Research", "Other"].map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div><Label>Date</Label><Input name="event_date" type="date" /></div>
        </div>
        <div><Label>Certificate (image or PDF)</Label><Input name="certificate" type="file" accept="image/*,application/pdf" required /></div>
        <Button type="submit" className="w-full" disabled={busy}><Upload /> {busy ? "Uploading…" : "Submit for review"}</Button>
      </form>
      <div className="pop-card p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xl font-extrabold">Your uploads</h2>
          <div className="flex flex-wrap gap-1">
            {FILTERS.map((s) => (
              <button key={s} onClick={() => setFilter(s)} className={`sticker capitalize ${filter === s ? "bg-ink text-paper" : "bg-card"}`}>
                {s}{s !== "all" && ` (${data.filter((c) => c.status === s).length})`}
              </button>
            ))}
          </div>
        </div>
        {shown.length === 0 && <p className="mt-4 text-muted-foreground">{data.length === 0 ? "Nothing submitted yet." : "Nothing in this filter."}</p>}
        <ul className="mt-4 space-y-3">
          {shown.map((c) => (
            <li key={c.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border-2 border-ink p-3">
              <div className="min-w-0">
                <div className="font-bold">{c.title}</div>
                <div className="text-xs text-muted-foreground">{c.category}{c.event_date ? ` · ${c.event_date}` : ""}</div>
                {c.reviewer_note && <div className="text-xs text-muted-foreground">Faculty: “{c.reviewer_note}”</div>}
              </div>
              <div className="flex shrink-0 flex-wrap items-center gap-2">
                {c.status === "approved" && <span className="font-display text-lg font-extrabold">+{c.points}</span>}
                <span className={`sticker ${STATUS_STYLE[c.status]}`}>{c.status}</span>
                <Button size="icon" variant="outline" aria-label="View file" onClick={() => openFile("certificates", c.certificate_path)}><Eye /></Button>
                <Button size="icon" variant="outline" aria-label="Download file" onClick={() => openFile("certificates", c.certificate_path, fileName(c.title, c.certificate_path))}><Download /></Button>
                {c.status === "pending" && <Button size="icon" variant="ghost" aria-label="Withdraw submission" onClick={() => withdraw(c.id)}><Trash2 /></Button>}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Section 2: e-certificates uploaded by faculty. Read-only for the student: view and download only. */
function IssuedByFaculty() {
  const { user } = useAuth();
  const { data = [], isLoading } = useQuery({
    queryKey: ["issued-list", user?.id],
    enabled: !!user,
    queryFn: async () => (await supabase.from("issued_certificates").select("*").eq("student_id", user!.id).order("created_at", { ascending: false })).data ?? [],
  });
  return (
    <div>
      <p className="mb-5 flex items-center gap-2 text-sm text-muted-foreground"><Lock className="h-4 w-4" /> Issued by faculty. You can view and download these; only faculty can change them.</p>
      {!isLoading && data.length === 0 && <div className="pop-card p-6 text-muted-foreground">No certificates have been issued to you yet.</div>}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {data.map((c) => (
          <div key={c.id} className="pop-card flex flex-col p-5">
            <div className="flex items-center justify-between">
              <span className="grid h-10 w-10 place-items-center rounded-full border-2 border-ink bg-accent"><GraduationCap className="h-5 w-5" /></span>
              <span className="sticker bg-success"><Award className="h-3 w-3" /> Issued</span>
            </div>
            <h3 className="mt-3 text-lg font-extrabold">{c.title}</h3>
            {c.note && <p className="mt-1 flex-1 text-sm text-muted-foreground">{c.note}</p>}
            <div className="mt-1 text-xs text-muted-foreground">{new Date(c.created_at).toLocaleDateString()}</div>
            <div className="mt-4 flex gap-2">
              <Button size="sm" variant="outline" onClick={() => openFile("certificates", c.file_path)}><Eye /> View</Button>
              <Button size="sm" onClick={() => openFile("certificates", c.file_path, fileName(c.title, c.file_path))}><Download /> Download</Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
