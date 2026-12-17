import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { supabase } from "@/integrations/supabase/client";

export function useCommitteeMembership(userId?: string) {
  return useQuery({
    queryKey: ["committee-membership", userId],
    enabled: !!userId,
    queryFn: async () => {
      const [apps, heads] = await Promise.all([
        supabase.from("committee_applications").select("committee_id,status").eq("student_id", userId!),
        supabase.from("committee_heads").select("committee_id").eq("user_id", userId!),
      ]);
      return {
        apps: new Map((apps.data ?? []).map((a) => [a.committee_id, a.status])),
        heads: new Set((heads.data ?? []).map((h) => h.committee_id)),
      };
    },
  });
}

export function ApplyDialog({ committee, userId, onClose }: { committee: { id: string; name: string }; userId: string; onClose: () => void }) {
  const qc = useQueryClient();
  const [msg, setMsg] = useState("");
  async function apply() {
    const { error } = await supabase.from("committee_applications").insert({ committee_id: committee.id, student_id: userId, message: msg.trim().slice(0, 1000) });
    if (error) { toast.error(error.message); return; }
    toast.success("Application sent!");
    qc.invalidateQueries({ queryKey: ["committee-membership"] });
    onClose();
  }
  return (
    <Dialog open onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="border-2 border-ink">
        <DialogHeader><DialogTitle className="font-display text-2xl">Join {committee.name}</DialogTitle></DialogHeader>
        <Textarea placeholder="Why do you want to join? Any skills to share?" value={msg} maxLength={1000} onChange={(e) => setMsg(e.target.value)} />
        <Button onClick={apply}>Send application</Button>
      </DialogContent>
    </Dialog>
  );
}

export function ApplicationsDialog({ committee, onClose }: { committee: { id: string; name: string }; onClose: () => void }) {
  const qc = useQueryClient();
  const { data = [] } = useQuery({
    queryKey: ["committee-apps", committee.id],
    queryFn: async () => {
      const { data: apps } = await supabase.from("committee_applications").select("*").eq("committee_id", committee.id).order("created_at");
      const ids = (apps ?? []).map((a) => a.student_id);
      const { data: people } = ids.length ? await supabase.from("profiles").select("id,full_name,roll_number,department,year_of_study").in("id", ids) : { data: [] };
      const map = new Map((people ?? []).map((p) => [p.id, p]));
      return (apps ?? []).map((a) => ({ ...a, p: map.get(a.student_id) }));
    },
  });
  async function decide(id: string, status: "accepted" | "rejected") {
    const { error } = await supabase.from("committee_applications").update({ status }).eq("id", id);
    if (error) { toast.error(error.message); return; }
    toast.success(status === "accepted" ? "Member added" : "Application declined");
    qc.invalidateQueries({ queryKey: ["committee-apps", committee.id] });
    qc.invalidateQueries({ queryKey: ["committees"] });
  }
  return (
    <Dialog open onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-h-[85vh] overflow-y-auto border-2 border-ink">
        <DialogHeader><DialogTitle className="font-display text-2xl">Applications · {committee.name}</DialogTitle></DialogHeader>
        {data.length === 0 && <p className="text-muted-foreground">No applications yet.</p>}
        <ul className="space-y-3">
          {data.map((a) => (
            <li key={a.id} className="rounded-xl border-2 border-ink p-3">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div className="font-bold">{a.p?.full_name || "Student"}</div>
                  <div className="text-xs text-muted-foreground">{a.p?.roll_number} · {a.p?.department} · {a.p?.year_of_study}</div>
                </div>
                {a.status === "pending" ? (
                  <div className="flex gap-1">
                    <Button size="icon" variant="success" aria-label="Accept" onClick={() => decide(a.id, "accepted")}><Check /></Button>
                    <Button size="icon" variant="destructive" aria-label="Decline" onClick={() => decide(a.id, "rejected")}><X /></Button>
                  </div>
                ) : <span className={`sticker ${a.status === "accepted" ? "bg-success" : "bg-muted"}`}>{a.status}</span>}
              </div>
              {a.message && <p className="mt-2 text-sm">“{a.message}”</p>}
            </li>
          ))}
        </ul>
      </DialogContent>
    </Dialog>
  );
}
