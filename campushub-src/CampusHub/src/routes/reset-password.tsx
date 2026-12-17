import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/reset-password")({
  head: () => ({
    meta: [
      { title: "Reset password — CampusHub" },
      { name: "description", content: "Choose a new password for your CampusHub account." },
      { property: "og:title", content: "Reset password — CampusHub" },
      { property: "og:description", content: "Choose a new password for your CampusHub account." },
    ],
  }),
  component: ResetPage,
});

function ResetPage() {
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const password = String(f.get("password"));
    if (password !== String(f.get("confirm"))) { toast.error("Passwords don't match"); return; }
    setBusy(true);
    const { error } = await supabase.auth.updateUser({ password });
    setBusy(false);
    if (error) { toast.error(error.message); return; }
    toast.success("Password updated");
    navigate({ to: "/hours" });
  }
  return (
    <div className="dot-grid flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-12">
      <form onSubmit={submit} className="pop-card w-full max-w-md space-y-4 p-8">
        <h1 className="text-3xl font-extrabold">Set a new password</h1>
        <div><Label>New password</Label><Input name="password" type="password" minLength={6} required /></div>
        <div><Label>Confirm password</Label><Input name="confirm" type="password" minLength={6} required /></div>
        <Button type="submit" className="w-full" disabled={busy}>Update password</Button>
      </form>
    </div>
  );
}
