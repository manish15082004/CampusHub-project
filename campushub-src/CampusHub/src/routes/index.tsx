import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Calendar, Users, Clock, Award, Trophy, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import hero from "@/assets/hero-campus.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CampusHub — Your College, In One Place" },
      { name: "description", content: "Every campus event, committee opening, activity hour and achievement in one live feed." },
      { property: "og:title", content: "CampusHub — Your College, In One Place" },
      { property: "og:description", content: "Every campus event, committee opening, activity hour and achievement in one live feed." },
    ],
  }),
  component: Index,
});

const features = [
  { icon: Calendar, title: "Event Timeline", text: "Drop a flyer, AI fills in the details.", to: "/events", bg: "bg-primary text-primary-foreground" },
  { icon: Users, title: "Committees", text: "Live open slots for every club.", to: "/committees", bg: "bg-secondary text-secondary-foreground" },
  { icon: Clock, title: "Activity Hours", text: "Your 60/120 hour progress ring.", to: "/hours", bg: "bg-accent text-accent-foreground" },
  { icon: Award, title: "Achievements", text: "Upload certificates, earn points.", to: "/claims", bg: "bg-success text-success-foreground" },
  { icon: Trophy, title: "Hall of Fame", text: "Toppers and champions, celebrated.", to: "/hall-of-fame", bg: "bg-card" },
] as const;

function Index() {
  const { data: events } = useQuery({
    queryKey: ["events-preview"],
    queryFn: async () =>
      (await supabase.from("events").select("id,title,event_date,venue,organizer").gte("event_date", new Date().toISOString().slice(0, 10)).order("event_date").limit(3)).data ?? [],
  });

  return (
    <div>
      <section className="dot-grid border-b-2 border-ink">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 md:grid-cols-2">
          <div>
            <span className="sticker bg-accent">No more lost WhatsApp forwards</span>
            <h1 className="mt-4 text-5xl font-extrabold leading-[0.95] md:text-7xl">
              Your whole campus.<br />
              <span className="text-primary">One feed.</span>
            </h1>
            <p className="mt-5 max-w-md text-lg text-muted-foreground">
              Events, committee openings, activity hours and achievements — live, in one place.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg"><Link to="/events">See what's on <ArrowRight /></Link></Button>
              <Button asChild size="lg" variant="outline"><Link to="/auth">Sign in</Link></Button>
            </div>
          </div>
          <div className="pop-card rotate-1 overflow-hidden p-0">
            <img src={hero} alt="Students celebrating on campus" width={1280} height={1024} className="h-full w-full object-cover" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {features.map((f) => (
            <Link key={f.title} to={f.to} className={`pop-card pop-lift flex flex-col gap-3 p-5 ${f.bg}`}>
              <f.icon className="h-7 w-7" />
              <h3 className="text-lg font-bold">{f.title}</h3>
              <p className="text-sm opacity-85">{f.text}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16">
        <div className="mb-5 flex items-end justify-between">
          <h2 className="text-3xl font-extrabold">Coming up</h2>
          <Link to="/events" className="font-semibold text-secondary hover:underline">All events →</Link>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {events?.map((e) => {
            const d = new Date(e.event_date + "T00:00:00");
            return (
              <div key={e.id} className="pop-card flex gap-4 p-5">
                <div className="grid h-16 w-16 shrink-0 place-items-center rounded-xl border-2 border-ink bg-accent text-center leading-none">
                  <div>
                    <div className="text-xs font-bold uppercase">{d.toLocaleString("en", { month: "short" })}</div>
                    <div className="font-display text-2xl font-extrabold">{d.getDate()}</div>
                  </div>
                </div>
                <div>
                  <h3 className="font-bold">{e.title}</h3>
                  <p className="text-sm text-muted-foreground">{e.venue} · {e.organizer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
