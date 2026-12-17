import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Check, X, Image as ImageIcon, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Countdown } from "@/components/Countdown";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";
import { signedUrl } from "@/lib/storage";

const STATUS_STYLE: Record<string, string> = {
  applied: "bg-muted", selected: "bg-accent", not_selected: "bg-muted", submitted: "bg-secondary text-secondary-foreground",
  completed: "bg-success", rejected: "bg-destructive text-destructive-foreground",
};

export function VolunteerAdmin() {
  const { user } = useAuth();
  const qc = useQueryClient();
  const [active, setActive] = useState<string | null>(null);
  const { data } = useQuery({
    queryKey: ["admin-drives"],
    queryFn: async () => {
      const [d, a, p, e] = await Promise.all([
        supabase.from("volunteer_drives").select("*").order("created_at", { ascending: false }),
        supabase.from("volunteer_applications").select("*").order("created_at"),
        supabase.from("profiles").select("id,full_name,roll_number,department,year_of_study,phone"),
        supabase.from("events").select("id,title,event_date").order("event_date"),
      ]);
      return { drives: d.data ?? [], apps: a.data ?? [], people: new Map((p.data ?? []).map((x) => [x.id, x])), events: e.data ?? [] };
    },
  });

  useEffect(() => {
    const ch = supabase.channel("admin-vol").on("postgres_changes", { event: "*", schema: "public", table: "volunteer_applications" }, () => qc.invalidateQueries({ queryKey: ["admin-drives"] })).subscribe();
    return () => { supabase.removeChannel(ch); };
  }, [qc]);

  async function createDrive(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const { error } = await supabase.from("volunteer_drives").insert({
      title: String(f.get("title")), description: String(f.get("description")),
      slots: Number(f.get("slots")), default_hours: Number(f.get("hours")),
      deadline: new Date(String(f.get("deadline"))).toISOString(),
      event_id: String(f.get("event_id")) || null, created_by: user!.id,
    });
    if (error) { toast.error(error.message); return; }
    toast.success("Volunteer drive opened");
    form.reset();
    qc.invalidateQueries({ queryKey: ["admin-drives"] });
  }

  const drives = data?.drives ?? [];
  const current = drives.find((d) => d.id === (active ?? drives[0]?.id));

  return (
    <div className="grid gap-6 lg:grid-cols-[340px_1fr]">
      <div className="space-y-6">
        <form onSubmit={createDrive} className="pop-card space-y-3 p-6">
          <h2 className="text-xl font-extrabold">Open a volunteer drive</h2>
          <div><Label>Title</Label><Input name="title" required placeholder="HackNight registration desk" /></div>
          <div><Label>Linked event (optional)</Label>
            <select name="event_id" className="h-10 w-full rounded-md border-2 border-ink bg-card px-3">
              <option value="">None</option>
              {data?.events.map((ev) => <option key={ev.id} value={ev.id}>{ev.title} · {ev.event_date}</option>)}
            </select>
          </div>
          <div><Label>What will volunteers do?</Label><Textarea name="description" /></div>
          <div className="grid grid-cols-2 gap-3">
            <div><Label>Volunteers needed</Label><Input name="slots" type="number" min={1} defaultValue={5} required /></div>
            <div><Label>Hours (default)</Label><Input name="hours" type="number" step="0.5" min={0.5} defaultValue={2} required /></div>
          </div>
          <div><Label>Registration closes at</Label><Input name="deadline" type="datetime-local" required /></div>
          <Button type="submit" className="w-full"><Plus /> Open drive</Button>
        </form>
        <div className="pop-card p-4">
          <h3 className="mb-2 font-extrabold">Drives</h3>
          {drives.length === 0 && <p className="text-sm text-muted-foreground">None yet.</p>}
          <ul className="space-y-2">
            {drives.map((d) => {
              const n = data!.apps.filter((a) => a.drive_id === d.id);
              const toReview = n.filter((a) => a.status === "submitted").length;
              return (
                <li key={d.id}>
                  <button onClick={() => setActive(d.id)} className={`w-full rounded-lg border-2 border-ink p-2 text-left ${current?.id === d.id ? "bg-accent" : "bg-card"}`}>
                    <div className="font-bold">{d.title}</div>
                    <div className="text-xs">{n.length} registered{toReview > 0 && ` · ${toReview} photos to review`}</div>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
      {current ? <DriveDetail key={current.id} drive={current} apps={data!.apps.filter((a) => a.drive_id === current.id)} people={data!.people} /> : <div className="pop-card p-6 text-muted-foreground">Open a drive to get started.</div>}
    </div>
  );
}

type App = { id: string; student_id: string; status: string; proof_path: string | null; hours_awarded: number | null };
type Person = { full_name: string; roll_number: string; department: string; year_of_study: string; phone: string };

function DriveDetail({ drive, apps, people }: { drive: { id: string; title: string; slots: number; deadline: string; default_hours: number }; apps: App[]; people: Map<string, Person> }) {
  const { user } = useAuth();
  const qc = useQueryClient();
  const [hours, setHours] = useState<Record<string, number>>({});
  const [proofs, setProofs] = useState<Record<string, string>>({});
  const selectedCount = apps.filter((a) => ["selected", "submitted", "completed", "rejected"].includes(a.status)).length;

  // Load signed links once per photo. Keyed on the photo paths (not the array identity) so it cannot re-run on every render.
  const proofKey = apps.map((a) => `${a.id}:${a.proof_path ?? ""}`).join("|");
  useEffect(() => {
    let cancelled = false;
    apps.filter((a) => a.proof_path).forEach(async (a) => {
      const url = await signedUrl("proofs", a.proof_path!);
      if (url && !cancelled) setProofs((p) => (p[a.id] === url ? p : { ...p, [a.id]: url }));
    });
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [proofKey]);

  async function update(id: string, patch: Record<string, unknown>, msg: string) {
    const { error } = await supabase.from("volunteer_applications").update({ ...patch, reviewed_by: user!.id }).eq("id", id);
    if (error) { toast.error(error.message); return; }
    toast.success(msg);
    qc.invalidateQueries({ queryKey: ["admin-drives"] });
  }
  function rejectProof(id: string) {
    const note = prompt("Reason (shown to the student)")?.trim();
    if (!note) { toast.error("Please give feedback so the student can fix the photo"); return; }
    update(id, { status: "rejected", reviewer_note: note }, "Proof rejected");
  }
  async function removeDrive() {
    if (!confirm("Delete this drive and all its registrations?")) return;
    await supabase.from("volunteer_drives").delete().eq("id", drive.id);
    qc.invalidateQueries({ queryKey: ["admin-drives"] });
  }

  return (
    <div className="pop-card p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-2xl font-extrabold">{drive.title}</h2>
          <div className="mt-2 flex flex-wrap gap-2">
            <Countdown to={drive.deadline} />
            <span className="sticker bg-card">{selectedCount}/{drive.slots} selected</span>
          </div>
        </div>
        <Button size="sm" variant="ghost" onClick={removeDrive}><Trash2 /> Delete</Button>
      </div>
      {apps.length === 0 && <p className="mt-6 text-muted-foreground">No students have registered yet.</p>}
      <ul className="mt-6 space-y-3">
        {apps.map((a) => {
          const p = people.get(a.student_id);
          return (
            <li key={a.id} className="rounded-xl border-2 border-ink p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="font-bold">{p?.full_name || "Student"} <span className="text-sm font-normal text-muted-foreground">· {p?.roll_number}</span></div>
                  <div className="text-xs text-muted-foreground">{p?.department} · {p?.year_of_study} · {p?.phone}</div>
                </div>
                <span className={`sticker ${STATUS_STYLE[a.status]}`}>{a.status.replace("_", " ")}</span>
              </div>
              {a.status === "applied" && (
                <div className="mt-3 flex gap-2">
                  <Button size="sm" variant="success" disabled={selectedCount >= drive.slots} onClick={() => update(a.id, { status: "selected" }, "Student selected")}><Check /> Select</Button>
                  <Button size="sm" variant="outline" onClick={() => update(a.id, { status: "not_selected" }, "Marked not selected")}>Not selected</Button>
                </div>
              )}
              {a.status === "selected" && <p className="mt-2 text-sm text-muted-foreground">Waiting for the student to upload their event photo.</p>}
              {a.proof_path && (
                <div className="mt-3 flex flex-wrap items-end gap-3">
                  {proofs[a.id] ? (
                    <a href={proofs[a.id]} target="_blank" rel="noopener noreferrer"><img src={proofs[a.id]} alt="Volunteer proof" className="h-32 w-44 rounded-lg border-2 border-ink object-cover" /></a>
                  ) : <div className="grid h-32 w-44 place-items-center rounded-lg border-2 border-ink"><ImageIcon /></div>}
                  {a.status === "submitted" && (
                    <div className="flex flex-wrap items-end gap-2">
                      <div><Label className="text-xs">Hours to credit</Label>
                        <Input type="number" step="0.5" min={0.5} className="w-24" value={hours[a.id] ?? Number(drive.default_hours)} onChange={(e) => setHours({ ...hours, [a.id]: Number(e.target.value) })} />
                      </div>
                      <Button size="sm" variant="success" onClick={() => update(a.id, { status: "completed", hours_awarded: hours[a.id] ?? Number(drive.default_hours) }, "Hours credited to student")}><Check /> Approve & credit</Button>
                      <Button size="sm" variant="destructive" onClick={() => rejectProof(a.id)}><X /> Reject</Button>
                    </div>
                  )}
                  {a.status === "completed" && <span className="font-display text-xl font-extrabold">+{Number(a.hours_awarded)} h credited</span>}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
