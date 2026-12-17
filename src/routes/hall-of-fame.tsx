import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Trophy, Plus, Trash2, Star } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";
import { signedUrl, uploadFile } from "@/lib/storage";

export const Route = createFileRoute("/hall-of-fame")({
  head: () => ({
    meta: [
      { title: "Hall of Fame — GNIMS CampusHub" },
      { name: "description", content: "Celebrating our university toppers, hackathon winners and tournament champions." },
      { property: "og:title", content: "Hall of Fame — GNIMS CampusHub" },
      { property: "og:description", content: "Celebrating our toppers, winners and champions." },
    ],
  }),
  component: FamePage,
});

function Photo({ path, name }: { path: string; name: string }) {
  const [url, setUrl] = useState<string | null>(null);
  useEffect(() => { signedUrl("hall-of-fame", path).then(setUrl); }, [path]);
  return url ? <img src={url} alt={`Photo of ${name}`} loading="lazy" className="mt-4 h-44 w-full rounded-lg border-2 border-ink object-cover" /> : null;
}

const COLORS = ["bg-primary text-primary-foreground", "bg-accent", "bg-secondary text-secondary-foreground", "bg-success", "bg-card"];

function FamePage() {
  const { user, isFaculty } = useAuth();
  const qc = useQueryClient();
  const [open, setOpen] = useState(false);
  const { data = [] } = useQuery({
    queryKey: ["fame"],
    queryFn: async () => (await supabase.from("hall_of_fame").select("*").order("year", { ascending: false }).order("created_at", { ascending: false })).data ?? [],
  });

  async function add(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const photo = f.get("photo") as File | null;
    let photo_path: string | null = null;
    if (photo && photo.size) {
      if (!photo.type.startsWith("image/") || photo.size > 5 * 1024 * 1024) { toast.error("Photo must be an image under 5MB"); return; }
      try { photo_path = await uploadFile("hall-of-fame", user!.id, photo); } catch (err) { toast.error(err instanceof Error ? err.message : "Photo upload failed"); return; }
    }
    const { error } = await supabase.from("hall_of_fame").insert({
      photo_path,
      name: String(f.get("name")), achievement: String(f.get("achievement")),
      category: String(f.get("category")), detail: String(f.get("detail")), year: Number(f.get("year")),
    });
    if (error) { toast.error(error.message); return; }
    qc.invalidateQueries({ queryKey: ["fame"] });
    setOpen(false);
  }
  async function remove(id: string) {
    if (!confirm("Remove this honour?")) return;
    await supabase.from("hall_of_fame").delete().eq("id", id);
    qc.invalidateQueries({ queryKey: ["fame"] });
  }

  return (
    <div>
      <PageHeader kicker="Campus legends" title="Hall of Fame">
        {isFaculty && <Button onClick={() => setOpen(true)}><Plus /> Add honour</Button>}
      </PageHeader>
      <div className="mx-auto grid max-w-6xl gap-5 px-4 py-10 sm:grid-cols-2 lg:grid-cols-3">
        {data.map((h, i) => (
          <div key={h.id} className={`pop-card pop-lift relative p-6 ${COLORS[i % COLORS.length]} ${i % 2 ? "-rotate-1" : "rotate-1"}`}>
            <div className="flex items-center justify-between">
              <span className="sticker bg-card text-foreground">{h.category} · {h.year}</span>
              {i === 0 ? <Trophy className="h-7 w-7" /> : <Star className="h-6 w-6" />}
            </div>
            <h2 className="mt-4 text-2xl font-extrabold">{h.name}</h2>
            <p className="mt-1 font-semibold">{h.achievement}</p>
            {h.detail && <p className="mt-2 text-sm opacity-80">{h.detail}</p>}
            {h.photo_path && <Photo path={h.photo_path} name={h.name} />}
            {isFaculty && <button aria-label="Remove" className="absolute bottom-3 right-3 opacity-60 hover:opacity-100" onClick={() => remove(h.id)}><Trash2 className="h-4 w-4" /></button>}
          </div>
        ))}
      </div>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="border-2 border-ink">
          <DialogHeader><DialogTitle className="font-display text-2xl">Add to Hall of Fame</DialogTitle></DialogHeader>
          <form onSubmit={add} className="space-y-3">
            <div><Label>Name / Team</Label><Input name="name" required /></div>
            <div><Label>Achievement</Label><Input name="achievement" required /></div>
            <div className="grid grid-cols-2 gap-3">
              <div><Label>Category</Label>
                <select name="category" className="h-10 w-full rounded-md border-2 border-ink bg-card px-3">
                  {["Academic", "Hackathon", "Sports", "Cultural"].map((c) => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div><Label>Year</Label><Input name="year" type="number" defaultValue={new Date().getFullYear()} /></div>
            </div>
            <div><Label>Detail</Label><Input name="detail" /></div>
            <div><Label>Photo (optional)</Label><Input name="photo" type="file" accept="image/*" /></div>
            <Button type="submit" className="w-full">Add</Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
