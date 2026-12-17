import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Lock } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { ProgressRing } from "@/components/ProgressRing";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";
import { MyVolunteering } from "@/components/MyVolunteering";

export const Route = createFileRoute("/_authenticated/hours")({
  head: () => ({
    meta: [
      { title: "My Activity Hours — GNIMS CampusHub" },
      { name: "description", content: "Track your mandatory activity hours toward your degree." },
      { property: "og:title", content: "My Activity Hours — GNIMS CampusHub" },
      { property: "og:description", content: "Track your mandatory activity hours toward your degree." },
    ],
  }),
  component: HoursPage,
});

function HoursPage() {
  const { user } = useAuth();
  const { data } = useQuery({
    queryKey: ["my-hours", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const [p, h, c] = await Promise.all([
        supabase.from("profiles").select("*").eq("id", user!.id).maybeSingle(),
        supabase.from("activity_hours").select("*").eq("student_id", user!.id).order("created_at", { ascending: false }),
        supabase.from("achievement_claims").select("points").eq("student_id", user!.id).eq("status", "approved"),
      ]);
      return { profile: p.data, hours: h.data ?? [], points: (c.data ?? []).reduce((s, x) => s + x.points, 0) };
    },
  });
  const total = (data?.hours ?? []).reduce((s, h) => s + Number(h.hours), 0);
  const target = data?.profile?.target_hours ?? 60;

  return (
    <div>
      <PageHeader kicker="Activity ledger" title={`Hey ${data?.profile?.full_name?.split(" ")[0] || "there"} 👋`} />
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 md:grid-cols-[320px_1fr]">
        <div className="space-y-5">
          <div className="pop-card flex flex-col items-center p-6">
            <ProgressRing value={Math.round(total * 10) / 10} target={target} />
            <p className="mt-4 text-center text-sm font-semibold">
              {total >= target ? "🎉 Requirement complete!" : `${Math.max(target - total, 0)} hours to go`}
            </p>
            <p className="mt-2 flex items-center gap-1 text-xs text-muted-foreground"><Lock className="h-3 w-3" /> Only faculty can update hours</p>
          </div>
          <div className="pop-card bg-accent p-6">
            <div className="text-sm font-bold uppercase">Achievement points</div>
            <div className="font-display text-5xl font-extrabold">{data?.points ?? 0}</div>
          </div>
        </div>
        <div className="space-y-6">
        {user && <MyVolunteering userId={user.id} />}
        <div className="pop-card p-6">
          <h2 className="text-2xl font-extrabold">Hours history</h2>
          {data?.hours.length === 0 && <p className="mt-4 text-muted-foreground">No hours yet. Volunteer at a drive and upload your photo to earn hours.</p>}
          <ul className="mt-4 divide-y-2 divide-muted">
            {data?.hours.map((h) => (
              <li key={h.id} className="flex items-center justify-between py-3">
                <div>
                  <div className="font-semibold">{h.activity}</div>
                  <div className="text-xs text-muted-foreground">{new Date(h.created_at).toLocaleDateString()}</div>
                </div>
                <span className="sticker bg-secondary text-secondary-foreground">+{Number(h.hours)} h</span>
              </li>
            ))}
          </ul>
        </div>
        </div>
      </div>
    </div>
  );
}
