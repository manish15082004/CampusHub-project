import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { HandHeart, Users, Clock } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Countdown } from "@/components/Countdown";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";

export const Route = createFileRoute("/volunteer")({
  head: () => ({
    meta: [
      { title: "Volunteer Drives — GNIMS CampusHub" },
      { name: "description", content: "Sign up to volunteer at campus events and earn activity hours." },
      { property: "og:title", content: "Volunteer Drives — GNIMS CampusHub" },
      { property: "og:description", content: "Sign up to volunteer at campus events and earn activity hours." },
    ],
  }),
  component: VolunteerPage,
});

const STATUS_LABEL: Record<string, string> = {
  applied: "Registered — awaiting selection",
  selected: "Selected! Upload proof after the event",
  not_selected: "Not selected this time",
  submitted: "Proof submitted — under review",
  completed: "Completed",
  rejected: "Proof rejected",
};

function VolunteerPage() {
  const { user, isFaculty } = useAuth();
  const qc = useQueryClient();
  const { data } = useQuery({
    queryKey: ["drives", user?.id],
    queryFn: async () => {
      const [d, c, mine] = await Promise.all([
        supabase.from("volunteer_drives").select("*, events(title, event_date, venue)").order("deadline"),
        supabase.rpc("drive_counts"),
        user ? supabase.from("volunteer_applications").select("drive_id,status").eq("student_id", user.id) : Promise.resolve({ data: [] as { drive_id: string; status: string }[] }),
      ]);
      const counts = new Map((c.data ?? []).map((x) => [x.drive_id, x]));
      const myStatus = new Map((mine.data ?? []).map((x) => [x.drive_id, x.status]));
      return (d.data ?? []).map((x) => ({ ...x, applied: counts.get(x.id)?.applied ?? 0, selected: counts.get(x.id)?.selected ?? 0, my: myStatus.get(x.id) }));
    },
  });

  async function apply(driveId: string) {
    const { error } = await supabase.from("volunteer_applications").insert({ drive_id: driveId, student_id: user!.id });
    if (error) { toast.error(error.message.includes("closed") ? "Registration has closed" : error.message); return; }
    toast.success("You're registered! We'll let you know if you're selected.");
    qc.invalidateQueries({ queryKey: ["drives"] });
  }
  async function withdraw(driveId: string) {
    await supabase.from("volunteer_applications").delete().eq("drive_id", driveId).eq("student_id", user!.id);
    qc.invalidateQueries({ queryKey: ["drives"] });
  }

  return (
    <div>
      <PageHeader kicker="Earn activity hours" title="Volunteer Drives">
        {isFaculty && <Button asChild variant="secondary"><Link to="/faculty">Create a drive</Link></Button>}
      </PageHeader>
      <div className="mx-auto grid max-w-6xl gap-5 px-4 py-10 md:grid-cols-2">
        {data?.length === 0 && <p className="text-muted-foreground">No volunteer drives yet. Check back soon!</p>}
        {data?.map((d) => {
          const open = new Date(d.deadline).getTime() > Date.now();
          return (
            <div key={d.id} className="pop-card flex flex-col p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Countdown to={d.deadline} />
                <span className="sticker bg-success"><Clock className="h-3 w-3" />{Number(d.default_hours)} hrs</span>
              </div>
              <h2 className="mt-3 text-2xl font-extrabold">{d.title}</h2>
              {d.events && <p className="text-sm font-semibold text-secondary">For: {d.events.title} · {d.events.event_date}</p>}
              <p className="mt-2 flex-1 text-muted-foreground">{d.description}</p>
              <div className="mt-4 flex items-center gap-4 text-sm font-bold">
                <span className="flex items-center gap-1"><Users className="h-4 w-4" />{d.slots} volunteers needed</span>
                <span className="text-muted-foreground">{d.applied} registered</span>
              </div>
              <div className="mt-4">
                {!user ? (
                  <Button asChild variant="outline"><Link to="/auth">Sign in to register</Link></Button>
                ) : isFaculty ? null : d.my ? (
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="sticker bg-muted">{STATUS_LABEL[d.my]}</span>
                    {d.my === "applied" && open && <Button size="sm" variant="ghost" onClick={() => withdraw(d.id)}>Withdraw</Button>}
                    {d.my === "selected" && <Button size="sm" asChild><Link to="/hours">Upload proof</Link></Button>}
                  </div>
                ) : open ? (
                  <Button onClick={() => apply(d.id)}><HandHeart /> Register as volunteer</Button>
                ) : null}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
