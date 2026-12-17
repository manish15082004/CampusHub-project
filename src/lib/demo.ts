/** Demo mode: the whole app runs in the browser on sample data (no backend). Enabled with `bun run dev:demo` / `build:demo`. */
export const isDemo = import.meta.env["VITE_DEMO_MODE"] === "true";

export const DEMO_PASSWORD = "demo1234";
export const DEMO_USERS = {
  faculty: { email: "faculty@demo.test", label: "Faculty", go: "/faculty" },
  student: { email: "student@demo.test", label: "Student", go: "/hours" },
  head: { email: "head@demo.test", label: "Committee head", go: "/committees" },
} as const;

/** Stand-in for the server-side AI flyer scan, so the demo can show the "upload flyer → review → post" flow. */
export async function demoScanFlyer() {
  await new Promise((r) => setTimeout(r, 1400));
  const d = new Date(Date.now() + 9 * 864e5).toISOString().slice(0, 10);
  return {
    ok: true as const,
    details: {
      title: "Inter-Collegiate Business Quiz",
      description: "Teams of two compete in a fast-paced business and current-affairs quiz. Demonstration scan result.",
      event_date: d as string | null,
      start_time: "11:00 AM",
      venue: "Seminar Hall",
      organizer: "Entrepreneurship Cell",
    },
  };
}
