import { Link } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Camera, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { uploadFile } from "@/lib/storage";

const STYLE: Record<string, string> = {
  applied: "bg-muted", selected: "bg-accent", not_selected: "bg-muted", submitted: "bg-secondary text-secondary-foreground",
  completed: "bg-success", rejected: "bg-destructive text-destructive-foreground",
};
const LABEL: Record<string, string> = {
  applied: "Awaiting selection", selected: "Selected", not_selected: "Not selected", submitted: "Under review", completed: "Hours credited", rejected: "Proof rejected",
};

export function MyVolunteering({ userId }: { userId: string }) {
  const qc = useQueryClient();
  const [busy, setBusy] = useState<string | null>(null);
  const { data = [] } = useQuery({
    queryKey: ["my-volunteering", userId],
    queryFn: async () =>
      (await supabase.from("volunteer_applications").select("*, volunteer_drives(title, default_hours)").eq("student_id", userId).order("created_at", { ascending: false })).data ?? [],
  });

  useEffect(() => {
    const ch = supabase.channel("my-vol").on("postgres_changes", { event: "*", schema: "public", table: "volunteer_applications", filter: `student_id=eq.${userId}` }, () => {
      qc.invalidateQueries({ queryKey: ["my-volunteering"] });
      qc.invalidateQueries({ queryKey: ["my-hours"] });
    }).subscribe();
    return () => { supabase.removeChannel(ch); };
  }, [userId, qc]);

  async function upload(id: string, file?: File) {
    if (!file) return;
    if (!file.type.startsWith("image/")) { toast.error("Please upload an image"); return; }
    if (file.size > 10 * 1024 * 1024) { toast.error("Image must be under 10MB"); return; }
    setBusy(id);
    try {
      const path = await uploadFile("proofs", userId, file);
      const { error } = await supabase.from("volunteer_applications").update({ proof_path: path, status: "submitted" }).eq("id", id);
      if (error) throw error;
      toast.success("Proof uploaded — admin will review and credit your hours");
      qc.invalidateQueries({ queryKey: ["my-volunteering"] });
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Upload failed");
    } finally {
      setBusy(null);
    }
  }

  return (
    <div className="pop-card p-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-extrabold">My volunteering</h2>
        <Link to="/volunteer" className="text-sm font-semibold text-secondary hover:underline">Find drives →</Link>
      </div>
      {data.length === 0 && <p className="mt-4 text-muted-foreground">You haven't registered for any drives yet.</p>}
      <ul className="mt-4 space-y-3">
        {data.map((a) => (
          <li key={a.id} className="rounded-xl border-2 border-ink p-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="font-bold">{a.volunteer_drives?.title}</div>
              <span className={`sticker ${STYLE[a.status]}`}>{LABEL[a.status]}{a.status === "completed" && ` · +${Number(a.hours_awarded)}h`}</span>
            </div>
            {a.reviewer_note && <p className="mt-1 text-xs text-muted-foreground">Admin: “{a.reviewer_note}”</p>}
            {(a.status === "selected" || a.status === "submitted" || a.status === "rejected") && (
              <label className="mt-3 inline-flex">
                <Button size="sm" variant={a.status === "submitted" ? "outline" : "default"} asChild>
                  <span>{busy === a.id ? <Loader2 className="animate-spin" /> : <Camera />}{a.status === "selected" ? "Upload event photo" : a.status === "rejected" ? "Upload a new photo" : "Replace photo"}</span>
                </Button>
                <input type="file" accept="image/*" className="hidden" onChange={(e) => upload(a.id, e.target.files?.[0])} />
              </label>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
