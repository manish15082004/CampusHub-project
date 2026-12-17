import { useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { RotateCcw } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { resetDemoData } from "@/integrations/demo/mock-client";
import { DEMO_PASSWORD, DEMO_USERS, isDemo } from "@/lib/demo";

/** Shown only in demo mode: switch between sample accounts in one click and reset the sample data. */
export function DemoBar() {
  const navigate = useNavigate();
  const qc = useQueryClient();
  if (!isDemo) return null;

  async function switchTo(key: keyof typeof DEMO_USERS) {
    const u = DEMO_USERS[key];
    qc.clear();
    await supabase.auth.signInWithPassword({ email: u.email, password: DEMO_PASSWORD });
    navigate({ to: u.go });
  }
  async function reset() {
    if (!confirm("Reset all demo data back to the starting sample?")) return;
    qc.clear();
    resetDemoData();
    await supabase.auth.signOut();
    navigate({ to: "/", replace: true });
  }

  return (
    <div className="border-b-2 border-ink bg-accent text-sm">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-2 px-4 py-1.5">
        <span className="font-extrabold uppercase">Demo mode</span>
        <span className="hidden text-xs sm:inline">Sample data saved in this browser only. Log in as:</span>
        {(Object.keys(DEMO_USERS) as (keyof typeof DEMO_USERS)[]).map((k) => (
          <button key={k} onClick={() => switchTo(k)} className="rounded-full border-2 border-ink bg-card px-3 py-0.5 text-xs font-bold hover:bg-muted">
            {DEMO_USERS[k].label}
          </button>
        ))}
        <button onClick={reset} className="ml-auto flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-bold hover:bg-card">
          <RotateCcw className="h-3 w-3" /> Reset demo
        </button>
      </div>
    </div>
  );
}
