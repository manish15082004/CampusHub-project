import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { MapPin, Clock, Sparkles, Plus, Trash2, Loader2, ClipboardCheck, CalendarPlus } from "lucide-react";
import { AttendanceDialog, MonthCalendar, RegisterButton, useEventRegistrations } from "@/components/events/EventExtras";
import { useCommitteeMembership } from "@/components/committees/CommitteeApply";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";
import { fileToDataUrl, signedUrl, uploadFile } from "@/lib/storage";
import { scanFlyer } from "@/lib/flyer.functions";
import { downloadIcs } from "@/lib/ics";
import { demoScanFlyer, isDemo } from "@/lib/demo";

export const Route = createFileRoute("/events")({
  head: () => ({
    meta: [
      { title: "Event Timeline — GNIMS CampusHub" },
      { name: "description", content: "Every upcoming campus event in one timeline. Organizers post with AI flyer scanning." },
      { property: "og:title", content: "Event Timeline — GNIMS CampusHub" },
      { property: "og:description", content: "Every upcoming campus event in one timeline." },
    ],
  }),
  component: EventsPage,
});

type EventRow = { id: string; title: string; description: string; event_date: string; start_time: string; venue: string; organizer: string; flyer_url: string | null; created_by: string | null; committee_id: string | null };

function Flyer({ path }: { path: string }) {
  const [url, setUrl] = useState<string | null>(null);
  useEffect(() => { signedUrl("flyers", path).then(setUrl); }, [path]);
  return url ? <img src={url} alt="Event flyer" loading="lazy" className="h-40 w-full rounded-lg border-2 border-ink object-cover" /> : null;
}

function EventsPage() {
  const { user, isFaculty } = useAuth();
  const [open, setOpen] = useState(false);
  const [view, setView] = useState<"timeline" | "calendar">("timeline");
  const [attendance, setAttendance] = useState<{ id: string; title: string } | null>(null);
  const qc = useQueryClient();
  const { data: events = [], isLoading } = useQuery({
    queryKey: ["events"],
    queryFn: async () =>
      ((await supabase.from("events").select("*").order("event_date")).data ?? []) as EventRow[],
  });
  const { data: regs } = useEventRegistrations(user?.id);
  const { data: mem } = useCommitteeMembership(user?.id);
  const { data: committees = [] } = useQuery({ queryKey: ["committees"], queryFn: async () => (await supabase.from("committees").select("*").order("name")).data ?? [] });
  const postable = committees.filter((c) => isFaculty || mem?.heads.has(c.id));
  const canPost = !!user && (isFaculty || postable.length > 0);
  const todayStr = new Date().toISOString().slice(0, 10);
  const upcoming = events.filter((e) => e.event_date >= todayStr);

  async function remove(id: string) {
    if (!confirm("Remove this event?")) return;
    const { error } = await supabase.from("events").delete().eq("id", id);
    if (error) { toast.error(error.message); return; }
    qc.invalidateQueries({ queryKey: ["events"] });
  }

  return (
    <div>
      <PageHeader kicker="Smart timeline" title="What's happening">
        <div className="flex rounded-full border-2 border-ink bg-card p-0.5">
          {(["timeline", "calendar"] as const).map((v) => (
            <button key={v} onClick={() => setView(v)} className={`rounded-full px-3 py-1 text-sm font-bold capitalize ${view === v ? "bg-ink text-paper" : ""}`}>{v}</button>
          ))}
        </div>
        {canPost ? (
          <Button onClick={() => setOpen(true)}><Plus /> Post an event</Button>
        ) : !user ? (
          <Button asChild variant="outline"><Link to="/auth">Sign in</Link></Button>
        ) : null}
      </PageHeader>
      <div className="mx-auto max-w-6xl px-4 py-10">
        {view === "calendar" ? <MonthCalendar events={events} /> : (
          <>
            {isLoading && <p className="text-muted-foreground">Loading…</p>}
            {!isLoading && upcoming.length === 0 && <p className="text-muted-foreground">No upcoming events yet.</p>}
            <ol className="relative space-y-6 border-l-4 border-ink pl-8">
              {upcoming.map((e) => {
                const d = new Date(e.event_date + "T00:00:00");
                const canManage = isFaculty || (!!e.committee_id && !!mem?.heads.has(e.committee_id));
                const c = regs?.counts.get(e.id);
                return (
                  <li key={e.id} className="relative">
                    <span className="absolute -left-[46px] top-4 h-6 w-6 rounded-full border-4 border-ink bg-primary" />
                    <div className="pop-card grid gap-4 p-5 md:grid-cols-[1fr_220px]">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="sticker bg-accent">{d.toLocaleDateString("en", { weekday: "short", month: "short", day: "numeric" })}</span>
                          {e.organizer && <span className="sticker bg-muted">{e.organizer}</span>}
                          <span className="sticker bg-card">{c?.registered ?? 0} going</span>
                        </div>
                        <h2 className="mt-3 text-2xl font-extrabold">{e.title}</h2>
                        <p className="mt-1 text-muted-foreground">{e.description}</p>
                        <div className="mt-3 flex flex-wrap gap-4 text-sm font-semibold">
                          {e.start_time && <span className="flex items-center gap-1"><Clock className="h-4 w-4" />{e.start_time}</span>}
                          {e.venue && <span className="flex items-center gap-1"><MapPin className="h-4 w-4" />{e.venue}</span>}
                        </div>
                        <div className="mt-4 flex flex-wrap gap-2">
                          {user && !isFaculty && <RegisterButton eventId={e.id} userId={user.id} registered={regs?.mine.has(e.id) ?? false} attended={regs?.mine.get(e.id) ?? false} />}
                          <Button variant="outline" size="sm" onClick={() => downloadIcs(e)}><CalendarPlus /> Add to calendar</Button>
                          {canManage && <Button variant="outline" size="sm" onClick={() => setAttendance({ id: e.id, title: e.title })}><ClipboardCheck /> Attendance</Button>}
                          {canManage && <Button variant="ghost" size="sm" onClick={() => remove(e.id)}><Trash2 /> Remove</Button>}
                        </div>
                      </div>
                      {e.flyer_url && <Flyer path={e.flyer_url} />}
                    </div>
                  </li>
                );
              })}
            </ol>
          </>
        )}
      </div>
      {canPost && <PostEventDialog open={open} onOpenChange={setOpen} userId={user!.id} committees={postable} requireCommittee={!isFaculty} />}
      {attendance && <AttendanceDialog eventId={attendance.id} title={attendance.title} onClose={() => setAttendance(null)} />}
    </div>
  );
}

function PostEventDialog({ open, onOpenChange, userId, committees, requireCommittee }: { open: boolean; onOpenChange: (o: boolean) => void; userId: string; committees: { id: string; name: string }[]; requireCommittee: boolean }) {
  const scan = useServerFn(scanFlyer);
  const qc = useQueryClient();
  const [file, setFile] = useState<File | null>(null);
  const [scanning, setScanning] = useState(false);
  const [saving, setSaving] = useState(false);
  const empty = { title: "", description: "", event_date: "", start_time: "", venue: "", organizer: "", committee_id: "" };
  const [form, setForm] = useState(empty);
  const set = (k: keyof typeof form) => (v: string) => setForm((f) => ({ ...f, [k]: v }));

  async function onFile(f: File | undefined) {
    if (!f) return;
    setFile(f);
    setScanning(true);
    try {
      const res = isDemo ? await demoScanFlyer() : await scan({ data: { dataUrl: await fileToDataUrl(f) } });
      if (!res.ok) { toast.error(res.error); return; }
      const d = res.details;
      setForm((f) => ({ ...f, title: d.title, description: d.description, event_date: d.event_date ?? "", start_time: d.start_time, venue: d.venue, organizer: d.organizer }));
      toast.success("Flyer read by AI � please check every field before posting.");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Couldn't read the flyer");
    } finally {
      setScanning(false);
    }
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const flyer_url = file ? await uploadFile("flyers", userId, file) : null;
      const { error } = await supabase.from("events").insert({ ...form, committee_id: form.committee_id || null, flyer_url, created_by: userId });
      if (error) throw error;
      toast.success("Event posted");
      qc.invalidateQueries({ queryKey: ["events"] });
      setForm(empty);
      setFile(null);
      onOpenChange(false);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Couldn't post event");
    } finally {
      setSaving(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto border-2 border-ink">
        <DialogHeader><DialogTitle className="font-display text-2xl">Post an event</DialogTitle></DialogHeader>
        <label className="flex cursor-pointer flex-col items-center gap-2 rounded-xl border-2 border-dashed border-ink bg-accent/40 p-5 text-center">
          {scanning ? <Loader2 className="h-6 w-6 animate-spin" /> : <Sparkles className="h-6 w-6" />}
          <span className="font-bold">{scanning ? "AI is reading your flyer…" : file ? file.name : "Upload a flyer — AI fills the form"}</span>
          <input type="file" accept="image/png,image/jpeg,image/webp" className="hidden" onChange={(e) => onFile(e.target.files?.[0])} />
        </label>
        <form onSubmit={submit} className="space-y-3">
          <div><Label>Title</Label><Input required value={form.title} onChange={(e) => set("title")(e.target.value)} /></div>
          <div><Label>Description</Label><Textarea value={form.description} onChange={(e) => set("description")(e.target.value)} /></div>
          <div className="grid grid-cols-2 gap-3">
            <div><Label>Date</Label><Input type="date" required value={form.event_date} onChange={(e) => set("event_date")(e.target.value)} /></div>
            <div><Label>Time</Label><Input placeholder="10:00 AM" value={form.start_time} onChange={(e) => set("start_time")(e.target.value)} /></div>
          </div>
          <div><Label>Venue</Label><Input value={form.venue} onChange={(e) => set("venue")(e.target.value)} /></div>
          <div><Label>Organizer</Label><Input value={form.organizer} onChange={(e) => set("organizer")(e.target.value)} /></div>
          <div><Label>Committee{requireCommittee ? "" : " (optional)"}</Label>
            <select className="h-10 w-full rounded-md border-2 border-ink bg-card px-3" required={requireCommittee} value={form.committee_id} onChange={(e) => set("committee_id")(e.target.value)}>
              <option value="">{requireCommittee ? "Choose�" : "None"}</option>
              {committees.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <Button type="submit" className="w-full" disabled={saving || scanning}>{saving ? "Posting…" : "Post event"}</Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
