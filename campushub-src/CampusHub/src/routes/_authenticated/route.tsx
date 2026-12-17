import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  beforeLoad: async () => {
    const { data } = await supabase.auth.getUser();
    if (!data.user) throw redirect({ to: "/auth" });
  },
  component: Gate,
});

function Gate() {
  const { user, isFaculty, rolesLoaded } = useAuth();
  const { data: profile, isLoading } = useQuery({
    queryKey: ["my-profile", user?.id],
    enabled: !!user,
    queryFn: async () => (await supabase.from("profiles").select("*").eq("id", user!.id).maybeSingle()).data,
  });
  if (!user || isLoading || !rolesLoaded) return <p className="p-10 text-muted-foreground">Loading…</p>;
  if (!isFaculty && profile && !profile.onboarded) return <Onboarding profile={profile} />;
  return <Outlet />;
}

function Onboarding({ profile }: { profile: { id: string; full_name: string; department: string } }) {
  const qc = useQueryClient();
  const [busy, setBusy] = useState(false);
  async function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setBusy(true);
    const { error } = await supabase.from("profiles").update({
      full_name: String(f.get("full_name")).trim(),
      roll_number: String(f.get("roll_number")).trim(),
      department: String(f.get("department")).trim(),
      year_of_study: String(f.get("year_of_study")),
      phone: String(f.get("phone")).trim(),
      onboarded: true,
    }).eq("id", profile.id);
    setBusy(false);
    if (error) { toast.error(error.message); return; }
    toast.success("Profile complete — welcome!");
    qc.invalidateQueries({ queryKey: ["my-profile"] });
  }
  return (
    <div className="dot-grid flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-12">
      <form onSubmit={save} className="pop-card w-full max-w-lg space-y-4 p-8">
        <span className="sticker bg-accent">Step 2 of 2</span>
        <h1 className="text-3xl font-extrabold">Tell us about you</h1>
        <p className="text-sm text-muted-foreground">Faculty use these details to select volunteers and credit your hours.</p>
        <div><Label>Full name</Label><Input name="full_name" required defaultValue={profile.full_name} /></div>
        <div className="grid grid-cols-2 gap-3">
          <div><Label>Roll number</Label><Input name="roll_number" required /></div>
          <div><Label>Year</Label>
            <select name="year_of_study" required className="h-10 w-full rounded-md border-2 border-ink bg-card px-3">
              {["1st year", "2nd year", "3rd year", "4th year"].map((y) => <option key={y}>{y}</option>)}
            </select>
          </div>
        </div>
        <div><Label>Department</Label><Input name="department" required defaultValue={profile.department} /></div>
        <div><Label>Phone</Label><Input name="phone" type="tel" required /></div>
        <Button type="submit" className="w-full" disabled={busy}>{busy ? "Saving…" : "Finish & enter dashboard"}</Button>
      </form>
    </div>
  );
}
