import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { ChevronLeft, ChevronRight, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { supabase } from "@/integrations/supabase/client";
import { downloadCsv } from "@/lib/csv";

export function useEventRegistrations(userId?: string) {
  return useQuery({
    queryKey: ["event-regs", userId],
    queryFn: async () => {
      const [c, mine] = await Promise.all([
        supabase.rpc("event_counts"),
        userId ? supabase.from("event_registrations").select("event_id,attended").eq("student_id", userId) : Promise.resolve({ data: [] as { event_id: string; attended: boolean }[] }),
      ]);
      return {
        counts: new Map((c.data ?? []).map((x) => [x.event_id, x])),
        mine: new Map((mine.data ?? []).map((x) => [x.event_id, x.attended])),
      };
    },
  });
}

export function RegisterButton({ eventId, userId, registered, attended }: { eventId: string; userId: string; registered: boolean; attended: boolean }) {
  const qc = useQueryClient();
  async function toggle() {
    const { error } = registered
      ? await supabase.from("event_registrations").delete().eq("event_id", eventId).eq("student_id", userId)
      : await supabase.from("event_registrations").insert({ event_id: eventId, student_id: userId });
    if (error) { toast.error(error.message); return; }
    toast.success(registered ? "Registration cancelled" : "You're registered!");
    qc.invalidateQueries({ queryKey: ["event-regs"] });
  }
  if (attended) return <span className="sticker bg-success">✓ Attended</span>;
  return <Button size="sm" variant={registered ? "outline" : "default"} onClick={toggle}>{registered ? "Cancel registration" : "Register"}</Button>;
}

export function AttendanceDialog({ eventId, title, onClose }: { eventId: string; title: string; onClose: () => void }) {
  const qc = useQueryClient();
  const [busy, setBusy] = useState(false);
  const { data = [] } = useQuery({
    queryKey: ["attendance", eventId],
    queryFn: async () => {
      const { data: regs } = await supabase.from("event_registrations").select("*").eq("event_id", eventId).order("created_at");
      const ids = (regs ?? []).map((r) => r.student_id);
      const { data: people } = ids.length ? await supabase.from("profiles").select("id,full_name,roll_number,department").in("id", ids) : { data: [] };
      const map = new Map((people ?? []).map((p) => [p.id, p]));
      return (regs ?? []).map((r) => ({ ...r, p: map.get(r.student_id) }));
    },
  });
  async function mark(id: string, attended: boolean) {
    setBusy(true);
    const { error } = await supabase.from("event_registrations").update({ attended }).eq("id", id);
    setBusy(false);
    if (error) { toast.error(error.message); return; }
    qc.invalidateQueries({ queryKey: ["attendance", eventId] });
    qc.invalidateQueries({ queryKey: ["event-regs"] });
  }
  return (
    <Dialog open onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-h-[85vh] overflow-y-auto border-2 border-ink">
        <DialogHeader><DialogTitle className="font-display text-2xl">Attendance · {title}</DialogTitle></DialogHeader>
        <div className="flex items-center justify-between text-sm font-semibold">
          <span>{data.filter((d) => d.attended).length}/{data.length} present</span>
          <Button size="sm" variant="outline" disabled={!data.length} onClick={() => downloadCsv(`${title}-attendance.csv`, [["Name", "Roll no", "Department", "Attended"], ...data.map((d) => [d.p?.full_name ?? "", d.p?.roll_number ?? "", d.p?.department ?? "", d.attended ? "Yes" : "No"])])}><Download /> CSV</Button>
        </div>
        {data.length === 0 && <p className="text-muted-foreground">No registrations yet.</p>}
        <ul className="divide-y-2 divide-muted">
          {data.map((r) => (
            <li key={r.id} className="flex items-center gap-3 py-2">
              <Checkbox disabled={busy} checked={r.attended} onCheckedChange={(v) => mark(r.id, !!v)} />
              <div><div className="font-semibold">{r.p?.full_name || "Student"}</div><div className="text-xs text-muted-foreground">{r.p?.roll_number} · {r.p?.department}</div></div>
            </li>
          ))}
        </ul>
      </DialogContent>
    </Dialog>
  );
}

export function MonthCalendar({ events }: { events: { id: string; title: string; event_date: string }[] }) {
  const [cursor, setCursor] = useState(() => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), 1); });
  const start = new Date(cursor); start.setDate(1 - start.getDay());
  const days = Array.from({ length: 42 }, (_, i) => { const d = new Date(start); d.setDate(start.getDate() + i); return d; });
  const key = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const today = key(new Date());
  return (
    <div className="pop-card p-4">
      <div className="mb-3 flex items-center justify-between">
        <Button size="icon" variant="ghost" aria-label="Previous month" onClick={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() - 1, 1))}><ChevronLeft /></Button>
        <h2 className="text-xl font-extrabold">{cursor.toLocaleString("en", { month: "long", year: "numeric" })}</h2>
        <Button size="icon" variant="ghost" aria-label="Next month" onClick={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() + 1, 1))}><ChevronRight /></Button>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-xs font-bold uppercase text-muted-foreground">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => <div key={d}>{d}</div>)}
      </div>
      <div className="mt-1 grid grid-cols-7 gap-1">
        {days.map((d) => {
          const k = key(d);
          const evs = events.filter((e) => e.event_date === k);
          return (
            <div key={k} className={`min-h-20 rounded-lg border-2 p-1 text-left ${d.getMonth() === cursor.getMonth() ? "border-ink bg-card" : "border-muted bg-muted/40 text-muted-foreground"} ${k === today ? "ring-2 ring-primary" : ""}`}>
              <div className="text-xs font-bold">{d.getDate()}</div>
              {evs.map((e) => <div key={e.id} className="mt-0.5 truncate rounded bg-primary px-1 text-[10px] font-semibold text-primary-foreground">{e.title}</div>)}
            </div>
          );
        })}
      </div>
    </div>
  );
}
