type IcsEvent = { id: string; title: string; description: string; event_date: string; start_time: string; venue: string };

const esc = (s: string) => s.replace(/\\/g, "\\\\").replace(/\r?\n/g, "\\n").replace(/[,;]/g, (m) => `\\${m}`);

/** Parse "10:00 AM" / "4 pm" / "16:30"; returns [h, m] or null. */
function parseTime(s: string): [number, number] | null {
  const m = s.trim().match(/^(\d{1,2})(?::(\d{2}))?\s*([ap]m)?$/i);
  if (!m) return null;
  let h = Number(m[1]);
  const min = Number(m[2] ?? 0);
  const ap = m[3]?.toLowerCase();
  if (ap === "pm" && h < 12) h += 12;
  if (ap === "am" && h === 12) h = 0;
  return h < 24 && min < 60 ? [h, min] : null;
}

/** Download a single-event calendar file with a 1-hour-before reminder. */
export function downloadIcs(e: IcsEvent) {
  const day = e.event_date.replace(/-/g, "");
  const t = parseTime(e.start_time);
  const pad = (n: number) => String(n).padStart(2, "0");
  const when = t
    ? [`DTSTART:${day}T${pad(t[0])}${pad(t[1])}00`, `DTEND:${day}T${pad(Math.min(t[0] + 1, 23))}${pad(t[1])}00`]
    : [`DTSTART;VALUE=DATE:${day}`];
  const lines = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//CampusHub//Events//EN", "BEGIN:VEVENT",
    `UID:${e.id}@campushub`, `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d{3}/g, "")}`,
    ...when, `SUMMARY:${esc(e.title)}`, `DESCRIPTION:${esc(e.description)}`, `LOCATION:${esc(e.venue)}`,
    "BEGIN:VALARM", "ACTION:DISPLAY", `DESCRIPTION:${esc(e.title)}`, "TRIGGER:-PT1H", "END:VALARM",
    "END:VEVENT", "END:VCALENDAR",
  ];
  const blob = new Blob([lines.join("\r\n")], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${e.title.replace(/[^\w.-]+/g, "_")}.ics`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30_000);
}
