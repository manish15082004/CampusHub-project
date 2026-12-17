import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Use — GNIMS CampusHub" },
      { name: "description", content: "Rules for using CampusHub as a student or faculty member." },
      { property: "og:title", content: "Terms of Use — GNIMS CampusHub" },
      { property: "og:description", content: "Rules for using CampusHub as a student or faculty member." },
    ],
  }),
  component: () => (
    <div>
      <PageHeader kicker="Legal" title="Terms of Use" />
      <article className="mx-auto max-w-3xl space-y-4 px-4 py-10 leading-relaxed">
        <p>CampusHub is for students and staff of Guru Nanak Institute of Management Studies (GNIMS), Matunga East, Mumbai. By signing in you agree to:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>Provide accurate details and upload only genuine certificates and photos.</li>
          <li>Not share your account or attempt to change hours, points or roles you are not authorised to.</li>
          <li>Post only real campus events with appropriate content.</li>
        </ul>
        <p>Submitting false proof may lead to removal of credited hours and disciplinary action under college rules.</p>
      </article>
    </div>
  ),
});
