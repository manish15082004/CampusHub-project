import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";
import { badgesFor } from "@/lib/badges";

export const Route = createFileRoute("/_authenticated/leaderboard")({
  head: () => ({
    meta: [
      { title: "Leaderboard — GNIMS CampusHub" },
      { name: "description", content: "Top students by achievement points and activity hours." },
      { property: "og:title", content: "Leaderboard — GNIMS CampusHub" },
      { property: "og:description", content: "Top students by achievement points and activity hours." },
    ],
  }),
  component: LeaderboardPage,
});

function LeaderboardPage() {
  const { user } = useAuth();
  const [sort, setSort] = useState<"points" | "hours">("points");
  const { data = [] } = useQuery({ queryKey: ["leaderboard"], queryFn: async () => (await supabase.rpc("leaderboard")).data ?? [] });
  const rows = [...data].sort((a, b) => (sort === "points" ? b.points - a.points || Number(b.hours) - Number(a.hours) : Number(b.hours) - Number(a.hours)));
  const medal = ["bg-accent", "bg-muted", "bg-primary text-primary-foreground"];
  return (
    <div>
      <PageHeader kicker="Who's leading" title="Leaderboard">
        <div className="flex rounded-full border-2 border-ink bg-card p-0.5">
          {(["points", "hours"] as const).map((v) => (
            <button key={v} onClick={() => setSort(v)} className={`rounded-full px-3 py-1 text-sm font-bold capitalize ${sort === v ? "bg-ink text-paper" : ""}`}>{v}</button>
          ))}
        </div>
      </PageHeader>
      <div className="mx-auto max-w-4xl px-4 py-10">
        {rows.length === 0 && <p className="text-muted-foreground">No students on the board yet.</p>}
        <ol className="space-y-3">
          {rows.map((r, i) => (
            <li key={r.student_id} className={`pop-card flex items-center gap-4 p-4 ${r.student_id === user?.id ? "ring-4 ring-secondary" : ""}`}>
              <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-full border-2 border-ink font-display text-xl font-extrabold ${medal[i] ?? "bg-card"}`}>{i + 1}</span>
              <div className="min-w-0 flex-1">
                <div className="font-bold">{r.full_name || "Student"} {r.student_id === user?.id && <span className="text-xs text-secondary">(you)</span>}</div>
                <div className="text-xs text-muted-foreground">{r.department}</div>
                <div className="mt-1 flex flex-wrap gap-1">{badgesFor(Number(r.hours), r.points).map((b) => <span key={b.label} title={b.label}>{b.emoji}</span>)}</div>
              </div>
              <div className="text-right">
                <div className="font-display text-2xl font-extrabold">{sort === "points" ? r.points : Number(r.hours)}</div>
                <div className="text-xs font-bold uppercase text-muted-foreground">{sort}</div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
