import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable/index";
import { isDemo } from "@/lib/demo";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Sign in — GNIMS CampusHub" },
      { name: "description", content: "Sign in or create your CampusHub account." },
      { property: "og:title", content: "Sign in — GNIMS CampusHub" },
      { property: "og:description", content: "Sign in or create your CampusHub account." },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const [mode, setMode] = useState<"in" | "up">("in");
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const navigate = useNavigate();

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const email = String(f.get("email"));
    const password = String(f.get("password"));
    setBusy(true);
    if (mode === "in") {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      setBusy(false);
      if (error) { toast.error(error.message); return; }
      navigate({ to: "/hours" });
    } else {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: window.location.origin,
          data: { full_name: String(f.get("full_name")), department: String(f.get("department")) },
        },
      });
      setBusy(false);
      if (error) { toast.error(error.message); return; }
      setSent(true);
    }
  }

  async function forgot() {
    const email = (document.getElementById("email") as HTMLInputElement | null)?.value.trim();
    if (!email) { toast.error("Enter your email above first"); return; }
    const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/reset-password` });
    if (error) { toast.error(error.message); return; }
    toast.success("If that email has an account, a reset link is on its way.");
  }

  async function google() {
    const result = await lovable.auth.signInWithOAuth("google", { redirect_uri: window.location.origin });
    if (result.error) { toast.error("Google sign-in failed"); return; }
    if (result.redirected) return;
    navigate({ to: "/hours" });
  }

  return (
    <div className="dot-grid flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-12">
      <div className="pop-card w-full max-w-md p-8">
        <h1 className="text-3xl font-extrabold">{mode === "in" ? "Welcome back" : "Join CampusHub"}</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {mode === "in" ? "Sign in to track your hours and claims." : "Create your student account."}
        </p>
        {sent ? (
          <div className="mt-6 rounded-xl border-2 border-ink bg-accent p-4 font-semibold">
            Check your email and click the confirmation link to finish signing up.
          </div>
        ) : (
          <>
            <form onSubmit={onSubmit} className="mt-6 space-y-4">
              {mode === "up" && (
                <>
                  <div><Label htmlFor="full_name">Full name</Label><Input id="full_name" name="full_name" required /></div>
                  <div><Label htmlFor="department">Department</Label><Input id="department" name="department" placeholder="e.g. Computer Science" /></div>
                </>
              )}
              <div><Label htmlFor="email">Email</Label><Input id="email" name="email" type="email" required /></div>
              <div><Label htmlFor="password">Password</Label><Input id="password" name="password" type="password" minLength={6} required /></div>
              <Button type="submit" className="w-full" disabled={busy}>{mode === "in" ? "Sign in" : "Create account"}</Button>
              {mode === "in" && (
                <button type="button" onClick={forgot} className="w-full text-center text-sm font-semibold text-secondary hover:underline">Forgot your password?</button>
              )}
            </form>
            <div className="my-4 text-center text-xs font-bold uppercase text-muted-foreground">or</div>
            {!isDemo && <Button variant="outline" className="w-full" onClick={google}>Continue with Google</Button>}
          </>
        )}
        <button className="mt-6 w-full text-sm font-semibold text-secondary hover:underline" onClick={() => { setMode(mode === "in" ? "up" : "in"); setSent(false); }}>
          {mode === "in" ? "New here? Create an account" : "Already have an account? Sign in"}
        </button>
      </div>
    </div>
  );
}
