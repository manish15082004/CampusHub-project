import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — GNIMS CampusHub" },
      { name: "description", content: "How CampusHub collects, uses and protects student data." },
      { property: "og:title", content: "Privacy Policy — GNIMS CampusHub" },
      { property: "og:description", content: "How CampusHub collects, uses and protects student data." },
    ],
  }),
  component: () => (
    <div>
      <PageHeader kicker="Legal" title="Privacy Policy" />
      <article className="mx-auto max-w-3xl space-y-4 px-4 py-10 leading-relaxed">
        <p><b>What we collect.</b> Your name, email, roll number, department, year, phone number, activity hours, achievement certificates and volunteer photos you upload.</p>
        <p><b>Why.</b> Only to run campus activities: crediting hours, verifying achievements, selecting volunteers and contacting you about events you signed up for.</p>
        <p><b>Who can see it.</b> You see your own data. Faculty see student records to verify and credit them. Committee heads and event organisers see the names and roll numbers of students who applied or registered with them. Leaderboard shows only your name, department, hours and points.</p>
        <p><b>Storage.</b> Files are stored privately and shown only through short-lived secure links.</p>
        <p><b>Your choices.</b> You can edit your details anytime from My Profile. To delete your account, contact the college administration.</p>
      </article>
    </div>
  ),
});
