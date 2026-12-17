import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";

export const Route = createFileRoute("/_authenticated/profile")({
  head: () => ({
    meta: [
      { title: "My Profile — GNIMS CampusHub" },
      { name: "description", content: "Update your student details and password." },
      { property: "og:title", content: "My Profile — GNIMS CampusHub" },
      { property: "og:description", content: "Update your student details and password." },
    ],
  }),
  component: ProfilePage,
});

function ProfilePage() {
  const { user } = useAuth();
  const qc = useQueryClient();
  const [busy, setBusy] = useState(false);
  const { data: p } = useQuery({
    queryKey: ["my-profile", user?.id],
    enabled: !!user,
    queryFn: async () => (await supabase.from("profiles").select("*").eq("id", user!.id).maybeSingle()).data,
  });

  async function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setBusy(true);
    const { error } = await supabase.from("profiles").update({
      full_name: String(f.get("full_name")).trim(), roll_number: String(f.get("roll_number")).trim(),
      department: String(f.get("department")).trim(), year_of_study: String(f.get("year_of_study")), phone: String(f.get("phone")).trim(),
    }).eq("id", user!.id);
    setBusy(false);
    if (error) { toast.error(error.message); return; }
    toast.success("Profile saved");
    qc.invalidateQueries({ queryKey: ["my-profile"] });
  }

  async function changePassword(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    // Re-check the current password first; updateUser alone does not verify it.
    const check = await supabase.auth.signInWithPassword({ email: user!.email ?? "", password: String(f.get("current")) });
    if (check.error) { toast.error("Current password is incorrect"); return; }
    const { error } = await supabase.auth.updateUser({ password: String(f.get("password")) });
    if (error) { toast.error(error.message); return; }
    toast.success("Password changed");
    form.reset();
  }

  if (!p) return <p className="p-10 text-muted-foreground">Loading…</p>;
  return (
    <div>
      <PageHeader kicker={user?.email ?? ""} title="My Profile" />
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 md:grid-cols-[1fr_340px]">
        <form key={p.id} onSubmit={save} className="pop-card space-y-3 p-6">
          <h2 className="text-xl font-extrabold">Details</h2>
          <div><Label>Full name</Label><Input name="full_name" required defaultValue={p.full_name} /></div>
          <div className="grid grid-cols-2 gap-3">
            <div><Label>Roll number</Label><Input name="roll_number" defaultValue={p.roll_number} /></div>
            <div><Label>Year</Label>
              <select name="year_of_study" defaultValue={p.year_of_study} className="h-10 w-full rounded-md border-2 border-ink bg-card px-3">
                {["", "1st year", "2nd year", "3rd year", "4th year"].map((y) => <option key={y} value={y}>{y || "—"}</option>)}
              </select>
            </div>
          </div>
          <div><Label>Department</Label><Input name="department" defaultValue={p.department} /></div>
          <div><Label>Phone</Label><Input name="phone" type="tel" defaultValue={p.phone} /></div>
          <Button type="submit" disabled={busy}>Save changes</Button>
        </form>
        <form onSubmit={changePassword} className="pop-card h-fit space-y-3 p-6">
          <h2 className="text-xl font-extrabold">Change password</h2>
          <div><Label>Current password</Label><Input name="current" type="password" required /></div>
          <div><Label>New password</Label><Input name="password" type="password" minLength={6} required /></div>
          <Button type="submit" variant="outline">Update password</Button>
        </form>
      </div>
    </div>
  );
}
