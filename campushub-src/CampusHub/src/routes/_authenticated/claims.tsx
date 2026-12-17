import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Upload } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";
import { uploadFile } from "@/lib/storage";

export const Route = createFileRoute("/_authenticated/claims")({
  head: () => ({
    meta: [
      { title: "Achievement Claims — CampusHub" },
      { name: "description", content: "Submit certificates from external events for verification and points." },
      { property: "og:title", content: "Achievement Claims — CampusHub" },
      { property: "og:description", content: "Submit certificates for verification and points." },
    ],
  }),
  component: ClaimsPage,
});

const STATUS_STYLE: Record<string, string> = {
  pending: "bg-accent",
  approved: "bg-success",
  rejected: "bg-destructive text-destructive-foreground",
};

function ClaimsPage() {
  const { user } = useAuth();
  const qc = useQueryClient();
  const [busy, setBusy] = useState(false);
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

  const points = data.filter((c) => c.status === "approved").reduce((s, c) => s + c.points, 0);

  return (
    <div>
      <PageHeader kicker={`${points} points earned`} title="Achievement Claims" />
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 md:grid-cols-[380px_1fr]">
        <form onSubmit={submit} className="pop-card h-fit space-y-3 p-6">
          <h2 className="text-xl font-extrabold">New claim</h2>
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
          <h2 className="text-xl font-extrabold">Your claims</h2>
          {data.length === 0 && <p className="mt-4 text-muted-foreground">Nothing submitted yet.</p>}
          <ul className="mt-4 space-y-3">
            {data.map((c) => (
              <li key={c.id} className="flex items-center justify-between gap-3 rounded-xl border-2 border-ink p-3">
                <div>
                  <div className="font-bold">{c.title}</div>
                  <div className="text-xs text-muted-foreground">{c.category}{c.reviewer_note ? ` · “${c.reviewer_note}”` : ""}</div>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  {c.status === "approved" && <span className="font-display text-lg font-extrabold">+{c.points}</span>}
                  <span className={`sticker ${STATUS_STYLE[c.status]}`}>{c.status}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
