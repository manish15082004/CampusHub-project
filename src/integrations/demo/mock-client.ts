// @ts-nocheck - demo-only stand-in; deliberately loosely typed
/* eslint-disable @typescript-eslint/no-explicit-any */
// In-browser stand-in for the Supabase client, used only in demo mode. It mimics the small slice of the API the
// app uses and re-implements the database rules (deadlines, slots, one credit per application, notifications, audit).
import { DEMO_PASSWORD } from "@/lib/demo";

type Row = Record<string, any>;
type DB = Record<string, Row[]>;

const DB_KEY = "campushub-demo-db-v4";
const USER_KEY = "campushub-demo-user";
const DAY = 864e5;

const uid = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : "id-" + Math.random().toString(36).slice(2) + Date.now().toString(36);
const iso = (days = 0, hours = 0) => new Date(Date.now() + days * DAY + hours * 36e5).toISOString();
const day = (days: number) => iso(days).slice(0, 10);

// ---------------------------------------------------------------------------------------------- seed data
function seed(): DB {
  const person = (id: string, full_name: string, department: string, year: string, n: number, extra: Row = {}): Row => ({
    id, full_name, department, year_of_study: year, roll_number: `${department}-DEMO-0${n}`, phone: `900000000${n}`,
    target_hours: 60, onboarded: true, created_at: iso(-60), ...extra,
  });
  const profiles = [
    person("u-fac", "Prof. Demo Faculty", "Faculty", "", 0, { roll_number: "", phone: "" }),
    person("u-stu", "Aarav Demo", "MMS", "2nd year", 1),
    person("u-head", "Riya Kapoor", "MCA", "2nd year", 2),
    person("u-s3", "Kabir Singh", "BMS", "3rd year", 3),
    person("u-s4", "Meera Nair", "MBA", "1st year", 4),
    person("u-s5", "Arjun Desai", "MMS", "1st year", 5),
    person("u-s6", "Sneha Iyer", "MCA", "2nd year", 6),
  ];
  const users = [
    ["u-fac", "faculty@demo.test"], ["u-stu", "student@demo.test"], ["u-head", "head@demo.test"],
    ["u-s3", "kabir@demo.test"], ["u-s4", "meera@demo.test"], ["u-s5", "arjun@demo.test"], ["u-s6", "sneha@demo.test"],
  ].map(([id, email]) => ({ id, email, password: DEMO_PASSWORD }));
  const committees = [
    ["c1", "Code Guild", "Technical", "Coding club running weekly build nights and the annual hackathon.", 40, 31, true],
    ["c2", "Rhythm Collective", "Cultural", "Dance, music and theatre crew behind the cultural fest.", 30, 30, false],
    ["c3", "Green Campus Cell", "Social", "Sustainability drives, plantations and e-waste collection.", 25, 12, true],
    ["c4", "Entrepreneurship Cell", "Technical", "Startup talks, pitch competitions and founder mentorship.", 35, 28, true],
    ["c5", "Sports Council", "Sports", "Inter-college tournaments and intramural leagues.", 50, 44, true],
    ["c6", "Literary Society", "Cultural", "Debates, MUNs, poetry slams and the campus magazine.", 20, 17, false],
  ].map(([id, name, category, description, capacity, members_count, recruiting]) => ({
    id, name, category, description, capacity, members_count, recruiting, contact: "", created_at: iso(-90), updated_at: iso(-30),
  }));
  const ev = (id: string, title: string, d: number, time: string, venue: string, organizer: string, committee_id: string, description: string): Row => ({
    id, title, description, event_date: day(d), start_time: time, venue, organizer, committee_id, flyer_url: null, created_by: "u-fac", created_at: iso(-10),
  });
  const events = [
    ev("e1", "Plantation Drive", 3, "7:30 AM", "Campus gardens", "Green Campus Cell", "c3", "Plant saplings around the campus. Demonstration event."),
    ev("e2", "HackNight", 5, "10:00 AM", "Computer Lab", "Code Guild", "c1", "Overnight hackathon with mentors. Demonstration event."),
    ev("e3", "Founders Fireside", 8, "4:00 PM", "Seminar Hall", "Entrepreneurship Cell", "c4", "Chat with alumni founders. Demonstration event."),
    ev("e4", "Cultural Fest", 12, "5:00 PM", "Auditorium", "Rhythm Collective", "c2", "Dance, music and food stalls. Demonstration event."),
    ev("e5", "Orientation Day", -6, "9:00 AM", "Auditorium", "Sports Council", "c5", "Welcome session for new batches. Demonstration event."),
  ];
  const drive = (id: string, title: string, event_id: string, slots: number, default_hours: number, dl: number, description: string): Row => ({
    id, title, event_id, slots, default_hours, deadline: iso(dl), description, created_by: "u-fac", created_at: iso(-12),
  });
  const volunteer_drives = [
    drive("d1", "Plantation Drive volunteers", "e1", 3, 2, 2, "Help plant and water saplings."),
    drive("d2", "HackNight registration desk", "e2", 2, 3, 4, "Welcome participants and manage the check-in desk."),
    drive("d3", "Orientation Day help desk", "e5", 4, 4, -5, "Guide new students. (Registration closed)"),
    drive("d4", "Cultural Fest backstage crew", "e4", 3, 5, 1, "Backstage coordination during the fest."),
  ];
  const app = (id: string, drive_id: string, student_id: string, status: string, extra: Row = {}): Row => ({
    id, drive_id, student_id, status, proof_path: null, student_note: "", hours_awarded: null, reviewer_note: "", reviewed_by: null, created_at: iso(-7), ...extra,
  });
  const volunteer_applications = [
    app("a1", "d3", "u-stu", "completed", { proof_path: "u-stu/demo-proof.svg", hours_awarded: 4, reviewed_by: "u-fac" }),
    app("a2", "d3", "u-s3", "completed", { proof_path: "u-s3/demo-proof.svg", hours_awarded: 4, reviewed_by: "u-fac" }),
    app("a3", "d3", "u-s4", "submitted", { proof_path: "u-s4/demo-proof.svg" }),
    app("a4", "d1", "u-s5", "applied"),
    app("a5", "d1", "u-s6", "applied"),
    app("a6", "d1", "u-head", "applied"),
    app("a7", "d4", "u-stu", "selected", { reviewed_by: "u-fac" }),
    app("a8", "d4", "u-s6", "selected", { reviewed_by: "u-fac" }),
  ];
  const hr = (student_id: string, hours: number, activity: string, extra: Row = {}): Row => ({
    id: uid(), student_id, hours, activity, logged_by: "u-fac", source_application_id: null, created_at: iso(-20), ...extra,
  });
  const activity_hours = [
    hr("u-stu", 4, "Volunteer: Orientation Day help desk", { source_application_id: "a1", created_at: iso(-5) }),
    hr("u-stu", 8, "Blood donation camp"),
    hr("u-head", 38, "Technical club activities"),
    hr("u-s3", 4, "Volunteer: Orientation Day help desk", { source_application_id: "a2", created_at: iso(-5) }),
    hr("u-s3", 58, "NSS camp and community service"),
    hr("u-s4", 25, "Library digitisation project"),
    hr("u-s5", 47, "Sports day organising"),
    hr("u-s6", 9, "Registration desk"),
  ];
  const claim = (student_id: string, title: string, category: string, status: string, points: number, note = ""): Row => ({
    id: uid(), student_id, title, category, event_date: day(-30), certificate_path: `${student_id}/demo-certificate.svg`, status, points, reviewer_note: note, reviewed_by: status === "pending" ? null : "u-fac", created_at: iso(-14),
  });
  const achievement_claims = [
    claim("u-stu", "2nd place, Inter-college B-Plan contest", "Hackathon", "approved", 30),
    claim("u-stu", "Paper presentation, National Finance Conference", "Paper / Research", "pending", 0),
    claim("u-s3", "Winner, Inter-college Debate", "Cultural", "pending", 0),
    claim("u-s4", "Gold, Inter-college Chess", "Sports", "approved", 20),
  ];
  const committee_heads = [{ id: uid(), committee_id: "c1", user_id: "u-head" }];
  const committee_applications = [
    { id: uid(), committee_id: "c1", student_id: "u-s3", message: "I love building projects and would like to mentor juniors.", status: "pending", created_at: iso(-2) },
    { id: uid(), committee_id: "c1", student_id: "u-s5", message: "Keen to learn web development.", status: "pending", created_at: iso(-1) },
    { id: uid(), committee_id: "c3", student_id: "u-stu", message: "Passionate about sustainability.", status: "accepted", created_at: iso(-20) },
  ];
  const er = (event_id: string, student_id: string, attended = false): Row => ({ id: uid(), event_id, student_id, attended, created_at: iso(-3) });
  const event_registrations = [er("e1", "u-stu"), er("e1", "u-s4"), er("e2", "u-s3"), er("e2", "u-s5"), er("e5", "u-stu", true), er("e5", "u-s3", true), er("e5", "u-s4")];
  const fame = (name: string, achievement: string, category: string, year: number, detail: string, photo_path: string | null = null): Row => ({
    id: uid(), name, achievement, category, year, detail: `${detail} (demonstration content)`, photo_path, created_at: iso(-40),
  });
  const hall_of_fame = [
    fame("Demo Topper One", "University Rank 1, MMS", "Academic", new Date().getFullYear(), "CGPA 9.8", "demo/fame-1.svg"),
    fame("Demo Team Alpha", "Winners, Inter-college Hackathon", "Hackathon", new Date().getFullYear(), "Team of four", "demo/fame-2.svg"),
    fame("Demo Sports Team", "State Inter-College Champions", "Sports", new Date().getFullYear() - 1, "Unbeaten season"),
    fame("Demo Dancer", "Gold, National Classical Dance", "Cultural", new Date().getFullYear() - 1, "Solo performance"),
  ];
  const note = (user_id: string, title: string, body: string, link: string, read = false, d = -1): Row => ({ id: uid(), user_id, title, body, link, read, created_at: iso(d) });
  const notifications = [
    note("u-stu", "You're selected as a volunteer!", "Cultural Fest backstage crew: upload a photo after the event", "/hours", false, -0.2),
    note("u-stu", "+4 activity hours credited", "Volunteer: Orientation Day help desk", "/hours", true, -5),
    note("u-stu", "Achievement approved", "2nd place, Inter-college B-Plan contest (+30 pts)", "/claims", true, -9),
    note("u-fac", "Photo submitted for review", "Orientation Day help desk: Meera Nair", "/faculty", false, -0.5),
  ];
  const issued = (student_id: string, title: string, note: string, d: number): Row => ({ id: uid(), student_id, title, note, file_path: `${student_id}/issued-${title.length}.pdf`, issued_by: "u-fac", created_at: iso(d) });
  const issued_certificates = [
    issued("u-stu", "Certificate of Participation: Annual Day", "Cultural committee volunteer", -12),
    issued("u-stu", "Certificate of Appreciation: Orientation Day", "Help desk volunteer", -4),
    issued("u-stu", "Blood Donation Camp Certificate", "Issued by NSS unit", -18),
    issued("u-s3", "Certificate of Merit: Debate", "Inter-college debate", -9),
  ];
  const audit_log = [
    { id: uid(), actor: "u-fac", action: "volunteer_drives.insert", details: "Cultural Fest backstage crew", created_at: iso(-4) },
    { id: uid(), actor: "u-fac", action: "volunteer.completed", details: "Orientation Day help desk, Aarav Demo", created_at: iso(-5) },
    { id: uid(), actor: "u-fac", action: "committee_heads.insert", details: "Code Guild, Riya Kapoor", created_at: iso(-8) },
  ];
  const user_roles = profiles.map((p) => ({ id: uid(), user_id: p.id, role: p.id === "u-fac" ? "faculty" : "student" }));
  return { users, profiles, user_roles, committees, committee_heads, committee_applications, events, event_registrations, volunteer_drives, volunteer_applications, activity_hours, achievement_claims, issued_certificates, hall_of_fame, notifications, audit_log };
}

// ---------------------------------------------------------------------------------------------- state
let db: DB | null = null;
let currentUserId: string | null = null;
const dataListeners: { table: string; cb: (p: any) => void }[] = [];
const authListeners = new Set<(event: string, session: any) => void>();
const files = new Map<string, string>(); // uploaded files this session (object URLs)
const hasStorage = () => { try { return typeof window !== "undefined" && !!window.localStorage; } catch { return false; } };

function load(): DB {
  if (db) return db;
  if (hasStorage()) {
    try { const raw = localStorage.getItem(DB_KEY); if (raw) db = JSON.parse(raw); } catch { /* fall through to seed */ }
    try { currentUserId = localStorage.getItem(USER_KEY); } catch { currentUserId = null; }
  }
  if (!db) { db = seed(); save(); }
  return db;
}
function save() { if (hasStorage() && db) try { localStorage.setItem(DB_KEY, JSON.stringify(db)); } catch { /* storage full or blocked */ } }
function setUser(id: string | null) {
  currentUserId = id;
  if (hasStorage()) try { id ? localStorage.setItem(USER_KEY, id) : localStorage.removeItem(USER_KEY); } catch { /* ignore */ }
}
const emitTable = (table: string) => setTimeout(() => dataListeners.filter((l) => l.table === table).forEach((l) => l.cb({ eventType: "*", table })), 0);

export function resetDemoData() {
  db = seed();
  save();
  setUser(null);
  files.clear();
}

// ---------------------------------------------------------------------------------------------- helpers
const isFaculty = (d: DB, id: string | null) => !!id && d.user_roles.some((r) => r.user_id === id && r.role === "faculty");
const headCommittees = (d: DB, id: string | null) => (id ? d.committee_heads.filter((h) => h.user_id === id).map((h) => h.committee_id) : []);
const name = (d: DB, id: string) => d.profiles.find((p) => p.id === id)?.full_name || "a student";
const fail = (message: string, code?: string): never => { throw Object.assign(new Error(message), { code }); };
function notify(d: DB, user_id: string, title: string, body: string, link: string) {
  d.notifications.push({ id: uid(), user_id, title, body, link, read: false, created_at: iso() });
  emitTable("notifications");
}
function audit(d: DB, action: string, details: string) {
  d.audit_log.push({ id: uid(), actor: currentUserId, action, details, created_at: iso() });
}

function canSee(d: DB, t: string, r: Row): boolean {
  const me = currentUserId;
  if (["committees", "events", "volunteer_drives", "hall_of_fame"].includes(t)) return true;
  if (!me) return false;
  if (isFaculty(d, me)) return true;
  switch (t) {
    case "volunteer_applications": case "activity_hours": case "achievement_claims": case "issued_certificates": return r["student_id"] === me;
    case "notifications": return r["user_id"] === me;
    case "user_roles": return r["user_id"] === me;
    case "audit_log": return false;
    case "committee_heads": return true;
    case "committee_applications": return r["student_id"] === me || headCommittees(d, me).includes(r["committee_id"]);
    case "event_registrations": {
      const e = d.events.find((x) => x.id === r["event_id"]);
      return r["student_id"] === me || (!!e && headCommittees(d, me).includes(e["committee_id"]));
    }
    case "profiles": {
      if (r["id"] === me) return true;
      const heads = headCommittees(d, me);
      const apps = d.committee_applications.some((a) => a["student_id"] === r["id"] && heads.includes(a["committee_id"]));
      const regs = d.event_registrations.some((g) => g["student_id"] === r["id"] && heads.includes(d.events.find((e) => e.id === g["event_id"])?.["committee_id"]));
      return apps || regs;
    }
    default: return true;
  }
}

function canWrite(d: DB, t: string, op: string, row: Row): boolean {
  const me = currentUserId;
  if (!me) return false;
  const fac = isFaculty(d, me);
  const heads = headCommittees(d, me);
  switch (t) {
    case "events": return fac || (!!row["committee_id"] && heads.includes(row["committee_id"]));
    case "hall_of_fame": case "volunteer_drives": case "user_roles": case "committee_heads": case "activity_hours": case "issued_certificates": return fac;
    case "committees": return fac || (op === "update" && heads.includes(row["id"]));
    case "achievement_claims": return op === "insert" ? row["student_id"] === me : op === "delete" ? fac || (row["student_id"] === me && row["status"] === "pending") : fac;
    case "volunteer_applications": return fac || row["student_id"] === me;
    case "committee_applications": return op === "update" ? fac || heads.includes(row["committee_id"]) : row["student_id"] === me || fac;
    case "event_registrations": return op === "update" ? fac || heads.includes(d.events.find((e) => e.id === row["event_id"])?.["committee_id"]) : row["student_id"] === me;
    case "profiles": return row["id"] === me || fac;
    case "notifications": return row["user_id"] === me;
    default: return fac;
  }
}

const DEFAULTS: Record<string, () => Row> = {
  volunteer_applications: () => ({ status: "applied", proof_path: null, student_note: "", hours_awarded: null, reviewer_note: "", reviewed_by: null }),
  achievement_claims: () => ({ status: "pending", points: 0, reviewer_note: "", reviewed_by: null, event_date: null }),
  events: () => ({ description: "", start_time: "", venue: "", organizer: "", flyer_url: null, committee_id: null }),
  hall_of_fame: () => ({ category: "Academic", detail: "", year: new Date().getFullYear(), photo_path: null }),
  committee_applications: () => ({ status: "pending", message: "" }),
  event_registrations: () => ({ attended: false }),
  volunteer_drives: () => ({ description: "", slots: 5, default_hours: 2, event_id: null }),
  committees: () => ({ category: "Club", description: "", capacity: 20, members_count: 0, recruiting: true, contact: "" }),
  activity_hours: () => ({ source_application_id: null }),
};

// ---------------------------------------------------------------------------------------------- "triggers"
function beforeInsert(d: DB, t: string, row: Row) {
  const dup = (k1: string, k2: string) => d[t]!.some((x) => x[k1] === row[k1] && x[k2] === row[k2]) && fail("duplicate key value violates unique constraint", "23505");
  if (t === "volunteer_applications") {
    dup("drive_id", "student_id");
    const dr = d.volunteer_drives.find((x) => x.id === row["drive_id"]);
    if (dr && new Date(dr["deadline"]).getTime() < Date.now()) fail("Registration for this drive has closed");
  }
  if (t === "event_registrations") {
    dup("event_id", "student_id");
    const e = d.events.find((x) => x.id === row["event_id"]);
    if (e && e["event_date"] < day(0)) fail("This event has already taken place");
  }
  if (t === "committee_applications") {
    dup("committee_id", "student_id");
    const c = d.committees.find((x) => x.id === row["committee_id"]);
    if (!c || !c["recruiting"] || c["members_count"] >= c["capacity"]) fail("This committee is not accepting applications");
  }
  if (t === "committee_heads") dup("committee_id", "user_id");
  if (t === "user_roles" && d.user_roles.some((x) => x["user_id"] === row["user_id"] && x["role"] === row["role"])) fail("duplicate key", "23505");
}

function afterInsert(d: DB, t: string, row: Row) {
  if (t === "activity_hours") {
    notify(d, row["student_id"], `+${row["hours"]} activity hours credited`, row["activity"], "/hours");
    audit(d, "hours.logged", `${row["hours"]}h to ${name(d, row["student_id"])}: ${row["activity"]}`);
  }
  if (["events", "volunteer_drives", "committees", "hall_of_fame"].includes(t)) audit(d, `${t}.insert`, row["title"] || row["name"]);
  if (t === "committee_heads") {
    const c = d.committees.find((x) => x.id === row["committee_id"]);
    notify(d, row["user_id"], "You are now a committee head", c?.["name"] ?? "", "/committees");
    audit(d, "committee_heads.insert", `${c?.["name"]}: ${name(d, row["user_id"])}`);
  }
  if (t === "issued_certificates") {
    notify(d, row["student_id"], "A certificate was issued to you", row["title"], "/claims");
    audit(d, "certificate.issued", `${row["title"]} to ${name(d, row["student_id"])}`);
  }
  if (t === "user_roles") audit(d, "role.granted", `${row["role"]} to ${name(d, row["user_id"])}`);
  if (t === "volunteer_applications") {
    const dr = d.volunteer_drives.find((x) => x.id === row["drive_id"]);
    d.user_roles.filter((r) => r["role"] === "faculty").forEach((r) => notify(d, r["user_id"], "New volunteer registration", `${name(d, row["student_id"])}: ${dr?.["title"]}`, "/faculty"));
  }
}

function beforeUpdate(d: DB, t: string, old: Row, nw: Row) {
  const fac = isFaculty(d, currentUserId);
  if (t === "profiles") {
    if (nw["target_hours"] !== old["target_hours"] && !fac) fail("Only faculty can change required hours");
    if (nw["onboarded"] && !fac && ["full_name", "roll_number", "department", "year_of_study", "phone"].some((k) => !String(nw[k] ?? "").trim()))
      fail("Name, roll number, department, year and phone are required");
  }
  if (t === "committees" && !fac && ["name", "category", "capacity", "members_count"].some((k) => nw[k] !== old[k]))
    fail("Committee heads can edit description, contact and recruiting status only");
  if (t === "committee_applications") {
    if (nw["status"] !== old["status"] && old["status"] !== "pending") fail("This application has already been decided");
    if (nw["status"] === "accepted" && nw["status"] !== old["status"]) {
      const c = d.committees.find((x) => x.id === old["committee_id"])!;
      if (c["members_count"] >= c["capacity"]) fail("Committee is full");
    }
  }
  if (t === "volunteer_applications") {
    if (nw["drive_id"] !== old["drive_id"] || nw["student_id"] !== old["student_id"]) fail("Application ownership cannot change");
    const from = old["status"], to = nw["status"];
    if (fac) {
      const ok = from === to || (from === "applied" && ["selected", "not_selected"].includes(to)) || (from === "not_selected" && to === "selected") ||
        (from === "selected" && to === "not_selected") || (from === "submitted" && ["completed", "rejected"].includes(to));
      if (!ok) fail(`Invalid status change: ${from} to ${to}`);
    } else if (currentUserId !== old["student_id"] || !["selected", "submitted", "rejected"].includes(from) || to !== "submitted" || !nw["proof_path"] ||
      nw["hours_awarded"] !== old["hours_awarded"] || nw["reviewed_by"] !== old["reviewed_by"] || nw["reviewer_note"] !== old["reviewer_note"]) {
      fail("You can only upload proof after being selected");
    }
    if (to === "selected" && from !== "selected") {
      const dr = d.volunteer_drives.find((x) => x.id === old["drive_id"])!;
      const taken = d.volunteer_applications.filter((x) => x["drive_id"] === old["drive_id"] && x["id"] !== old["id"] && ["selected", "submitted", "completed", "rejected"].includes(x["status"])).length;
      if (taken >= dr["slots"]) fail("All volunteer slots for this drive are filled");
    }
    if (to === "completed" && from !== "completed" && !(Number(nw["hours_awarded"]) > 0)) fail("Hours awarded must be greater than 0");
  }
}

function afterUpdate(d: DB, t: string, old: Row, nw: Row) {
  if (t === "achievement_claims" && nw["status"] !== old["status"] && ["approved", "rejected"].includes(nw["status"])) {
    notify(d, nw["student_id"], `Achievement ${nw["status"]}`, nw["title"] + (nw["status"] === "approved" ? ` (+${nw["points"]} pts)` : nw["reviewer_note"] ? `: ${nw["reviewer_note"]}` : ""), "/claims");
    audit(d, `claim.${nw["status"]}`, `${nw["title"]}: ${name(d, nw["student_id"])}`);
  }
  if (t === "committee_applications" && nw["status"] !== old["status"]) {
    const c = d.committees.find((x) => x.id === nw["committee_id"])!;
    if (nw["status"] === "accepted") {
      c["members_count"] += 1;
      notify(d, nw["student_id"], `Welcome to ${c["name"]}!`, "Your application was accepted", "/committees");
    } else notify(d, nw["student_id"], "Committee application update", `${c["name"]} could not take you this time`, "/committees");
    audit(d, `committee.${nw["status"]}`, `${c["name"]}: ${name(d, nw["student_id"])}`);
    emitTable("committees");
  }
  if (t === "volunteer_applications" && nw["status"] !== old["status"]) {
    const dr = d.volunteer_drives.find((x) => x.id === nw["drive_id"])!;
    const to = nw["status"];
    if (to === "selected") notify(d, nw["student_id"], "You're selected as a volunteer!", `${dr["title"]}: upload a photo after the event`, "/hours");
    if (to === "not_selected") notify(d, nw["student_id"], "Volunteer update", `Not selected for ${dr["title"]} this time`, "/volunteer");
    if (to === "rejected") notify(d, nw["student_id"], "Volunteer proof rejected", dr["title"] + (nw["reviewer_note"] ? `: ${nw["reviewer_note"]}` : ""), "/hours");
    if (to === "submitted") d.user_roles.filter((r) => r["role"] === "faculty").forEach((r) => notify(d, r["user_id"], "Photo submitted for review", `${dr["title"]}: ${name(d, nw["student_id"])}`, "/faculty"));
    if (to === "completed" && !d.activity_hours.some((h) => h["source_application_id"] === nw["id"])) {
      const h = { id: uid(), student_id: nw["student_id"], hours: Number(nw["hours_awarded"]), activity: `Volunteer: ${dr["title"]}`, logged_by: currentUserId, source_application_id: nw["id"], created_at: iso() };
      d.activity_hours.push(h);
      afterInsert(d, "activity_hours", h);
      emitTable("activity_hours");
    }
    if (["selected", "completed", "rejected"].includes(to)) audit(d, `volunteer.${to}`, `${dr["title"]}: ${name(d, nw["student_id"])}`);
  }
  if (["events", "volunteer_drives", "committees", "hall_of_fame"].includes(t) && t !== "committees") audit(d, `${t}.update`, nw["title"] || nw["name"]);
}

// ---------------------------------------------------------------------------------------------- query builder
const REL_FK: Record<string, string> = { volunteer_drives: "drive_id", events: "event_id" };

function project(row: Row, cols: string): Row {
  if (cols.trim() === "*" || cols.trim() === "") return { ...row };
  const out: Row = {};
  for (const c of cols.split(",").map((s) => s.trim()).filter(Boolean)) out[c] = row[c];
  return out;
}

class Builder implements PromiseLike<any> {
  private op: "select" | "insert" | "update" | "delete" = "select";
  private cols = "*";
  private payload: any;
  private filters: ((r: Row) => boolean)[] = [];
  private orders: [string, boolean][] = [];
  private lim?: number;
  private mode: "many" | "single" | "maybe" = "many";
  constructor(private t: string) {}
  select(cols = "*") { if (this.op === "select") this.cols = cols; this.returning = true; return this; }
  private returning = false;
  insert(p: any) { this.op = "insert"; this.payload = p; return this; }
  update(p: any) { this.op = "update"; this.payload = p; return this; }
  delete() { this.op = "delete"; return this; }
  eq(c: string, v: any) { this.filters.push((r) => r[c] === v); return this; }
  in(c: string, v: any[]) { this.filters.push((r) => v.includes(r[c])); return this; }
  gte(c: string, v: any) { this.filters.push((r) => r[c] >= v); return this; }
  order(c: string, o: { ascending?: boolean } = {}) { this.orders.push([c, o.ascending !== false]); return this; }
  limit(n: number) { this.lim = n; return this; }
  maybeSingle() { this.mode = "maybe"; return this; }
  single() { this.mode = "single"; return this; }
  then<R1 = any, R2 = never>(res?: ((v: any) => R1 | PromiseLike<R1>) | null, rej?: ((e: any) => R2 | PromiseLike<R2>) | null) {
    return new Promise((resolve) => setTimeout(() => resolve(this.run()), 60)).then(res, rej);
  }

  private shape(rows: Row[], d: DB) {
    let out = rows;
    for (const [c, asc] of [...this.orders].reverse()) {
      out = [...out].sort((a, b) => (a[c] === b[c] ? 0 : a[c] == null ? 1 : b[c] == null ? -1 : (a[c] > b[c] ? 1 : -1) * (asc ? 1 : -1)));
    }
    if (this.lim != null) out = out.slice(0, this.lim);
    const rels = [...this.cols.matchAll(/(\w+)\(([^)]*)\)/g)];
    const base = this.cols.replace(/\w+\([^)]*\)/g, "").replace(/,\s*,/g, ",").replace(/^[\s,]+|[\s,]+$/g, "") || "*";
    out = out.map((r) => {
      const p = project(r, base);
      for (const m of rels) {
        const rel = m[1]!;
        const target = d[rel]?.find((x) => x["id"] === r[REL_FK[rel] ?? ""]);
        p[rel] = target ? project(target, m[2]!) : null;
      }
      return p;
    });
    if (this.mode === "many") return { data: out, error: null };
    if (out.length > 1 && this.mode === "single") return { data: null, error: { message: "Multiple rows returned" } };
    if (out.length === 0) return this.mode === "single" ? { data: null, error: { message: "No rows found", code: "PGRST116" } } : { data: null, error: null };
    return { data: out[0], error: null };
  }

  private run(): any {
    const d = load();
    const t = this.t;
    if (!d[t]) return { data: null, error: { message: `Unknown table ${t}` } };
    try {
      if (this.op === "select") return this.shape(d[t].filter((r) => canSee(d, t, r) && this.filters.every((f) => f(r))), d);

      if (this.op === "insert") {
        const rows: Row[] = (Array.isArray(this.payload) ? this.payload : [this.payload]).map((p: Row) => ({ id: uid(), created_at: iso(), ...DEFAULTS[t]?.(), ...p }));
        for (const r of rows) {
          if (!canWrite(d, t, "insert", r)) fail('new row violates row-level security policy for table "' + t + '"', "42501");
          beforeInsert(d, t, r);
        }
        for (const r of rows) { d[t].push(r); afterInsert(d, t, r); }
        save(); emitTable(t);
        return this.returning ? this.shape(rows, d) : { data: null, error: null };
      }

      const targets = d[t].filter((r) => canSee(d, t, r) && this.filters.every((f) => f(r)));
      if (this.op === "update") {
        const done: Row[] = [];
        for (const old of targets) {
          if (!canWrite(d, t, "update", old)) continue;
          const nw = { ...old, ...this.payload };
          beforeUpdate(d, t, old, nw);
          const before = { ...old };
          Object.assign(old, nw);
          afterUpdate(d, t, before, nw);
          done.push(old);
        }
        save(); emitTable(t);
        return this.returning ? this.shape(done, d) : { data: null, error: null };
      }

      // delete
      const removed = targets.filter((r) => canWrite(d, t, "delete", r));
      if (!removed.length && targets.length) fail("permission denied", "42501");
      d[t] = d[t].filter((r) => !removed.includes(r));
      for (const r of removed) {
        if (t === "volunteer_drives") d.volunteer_applications = d.volunteer_applications.filter((a) => a["drive_id"] !== r["id"]);
        if (t === "events") { d.event_registrations = d.event_registrations.filter((a) => a["event_id"] !== r["id"]); d.volunteer_drives.forEach((x) => { if (x["event_id"] === r["id"]) x["event_id"] = null; }); }
        if (t === "committees") d.committee_heads = d.committee_heads.filter((h) => h["committee_id"] !== r["id"]);
        if (["events", "volunteer_drives", "hall_of_fame", "committees"].includes(t)) audit(d, `${t}.delete`, r["title"] || r["name"]);
        if (t === "committee_heads") audit(d, "committee_heads.delete", `${d.committees.find((c) => c.id === r["committee_id"])?.["name"]}: ${name(d, r["user_id"])}`);
        if (t === "issued_certificates") audit(d, "certificate.revoked", `${r["title"]} from ${name(d, r["student_id"])}`);
        if (t === "user_roles") audit(d, "role.removed", `${r["role"]} from ${name(d, r["user_id"])}`);
      }
      save(); emitTable(t);
      return { data: null, error: null };
    } catch (e: any) {
      return { data: null, error: { message: e?.message ?? "Error", code: e?.code } };
    }
  }
}


// ---------------------------------------------------------------------------------------------- client
function sessionFor(id: string | null) {
  const d = load();
  const u = id ? d.users.find((x) => x["id"] === id) : null;
  return u ? { user: { id: u["id"], email: u["email"], user_metadata: {} }, access_token: "demo", refresh_token: "demo" } : null;
}

export function createDemoClient(): any {
  load();
  const rpc = async (fn: string) => {
    const d = load();
    if (fn === "event_counts")
      return { data: d.events.map((e) => ({ event_id: e["id"], registered: d.event_registrations.filter((r) => r["event_id"] === e["id"]).length, attended: d.event_registrations.filter((r) => r["event_id"] === e["id"] && r["attended"]).length })), error: null };
    if (fn === "drive_counts")
      return { data: d.volunteer_drives.map((x) => { const a = d.volunteer_applications.filter((v) => v["drive_id"] === x["id"]); return { drive_id: x["id"], applied: a.length, selected: a.filter((v) => ["selected", "submitted", "completed"].includes(v["status"])).length }; }), error: null };
    if (fn === "leaderboard") {
      if (!currentUserId) return { data: null, error: { message: "permission denied" } };
      const rows = d.profiles.filter((p) => p["onboarded"] && !isFaculty(d, p["id"])).map((p) => ({
        student_id: p["id"], full_name: p["full_name"], department: p["department"],
        hours: d.activity_hours.filter((h) => h["student_id"] === p["id"]).reduce((s, h) => s + Number(h["hours"]), 0),
        points: d.achievement_claims.filter((c) => c["student_id"] === p["id"] && c["status"] === "approved").reduce((s, c) => s + c["points"], 0),
      }));
      return { data: rows.sort((a, b) => b.points - a.points || b.hours - a.hours).slice(0, 50), error: null };
    }
    return { data: null, error: { message: `Unknown function ${fn}` } };
  };

  const fire = (event: string) => authListeners.forEach((cb) => cb(event, sessionFor(currentUserId)));

  return {
    from: (t: string) => new Builder(t),
    rpc,
    channel: () => {
      const mine: { table: string; cb: (p: any) => void }[] = [];
      const ch: any = {
        on: (_type: string, cfg: { table: string }, cb: (p: any) => void) => { const l = { table: cfg.table, cb }; mine.push(l); dataListeners.push(l); return ch; },
        subscribe: () => ch, _mine: mine,
      };
      return ch;
    },
    removeChannel: (ch: any) => { for (const l of ch?._mine ?? []) { const i = dataListeners.indexOf(l); if (i >= 0) dataListeners.splice(i, 1); } },
    storage: {
      from: (_bucket: string) => ({
        upload: async (path: string, file: File) => { files.set(path, URL.createObjectURL(file)); return { data: { path }, error: null }; },
        createSignedUrl: async (path: string) => ({ data: { signedUrl: files.get(path) ?? placeholderImage(path) }, error: null }),
      }),
    },
    auth: {
      getUser: async () => ({ data: { user: sessionFor(currentUserId)?.user ?? null }, error: null }),
      getSession: async () => ({ data: { session: sessionFor(currentUserId) }, error: null }),
      getClaims: async () => ({ data: { claims: { sub: currentUserId } }, error: null }),
      onAuthStateChange: (cb: (e: string, s: any) => void) => {
        authListeners.add(cb);
        setTimeout(() => cb("INITIAL_SESSION", sessionFor(currentUserId)), 0);
        return { data: { subscription: { unsubscribe: () => authListeners.delete(cb) } } };
      },
      signInWithPassword: async ({ email, password }: { email: string; password: string }) => {
        const u = load().users.find((x) => x["email"] === String(email).trim().toLowerCase());
        if (!u || u["password"] !== password) return { data: { user: null, session: null }, error: { message: "Invalid login credentials" } };
        setUser(u["id"]); fire("SIGNED_IN");
        return { data: { user: sessionFor(u["id"])!.user, session: sessionFor(u["id"]) }, error: null };
      },
      signUp: async ({ email, password, options }: { email: string; password: string; options?: { data?: Row } }) => {
        const d = load();
        const e = String(email).trim().toLowerCase();
        if (d.users.some((x) => x["email"] === e)) return { data: { user: null, session: null }, error: { message: "User already registered" } };
        const id = uid();
        d.users.push({ id, email: e, password });
        d.profiles.push({ id, full_name: options?.data?.["full_name"] ?? "", department: options?.data?.["department"] ?? "", target_hours: 60, roll_number: "", year_of_study: "", phone: "", onboarded: false, created_at: iso() });
        d.user_roles.push({ id: uid(), user_id: id, role: "student" });
        save();
        return { data: { user: { id, email: e }, session: null }, error: null };
      },
      signOut: async () => { setUser(null); fire("SIGNED_OUT"); return { error: null }; },
      updateUser: async ({ password }: { password?: string }) => {
        const u = load().users.find((x) => x["id"] === currentUserId);
        if (u && password) { u["password"] = password; save(); }
        fire("USER_UPDATED");
        return { data: { user: sessionFor(currentUserId)?.user ?? null }, error: null };
      },
      resetPasswordForEmail: async () => ({ data: {}, error: null }),
      setSession: async () => ({ data: { session: sessionFor(currentUserId) }, error: null }),
    },
  };
}

function placeholderImage(path: string) {
  const label = path.includes("issued") ? "Sample e-certificate" : path.includes("certificate") ? "Sample certificate" : path.includes("fame") ? "Sample photo" : path.includes("proof") ? "Sample event photo" : "Sample image";
  const hue = [...path].reduce((s, c) => s + c.charCodeAt(0), 0) % 360;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="420"><rect width="640" height="420" fill="hsl(${hue},70%,85%)"/><circle cx="320" cy="170" r="70" fill="hsl(${hue},60%,60%)" stroke="#1d1a2b" stroke-width="6"/><text x="320" y="320" font-family="sans-serif" font-size="30" font-weight="700" text-anchor="middle" fill="#1d1a2b">${label}</text><text x="320" y="360" font-family="sans-serif" font-size="18" text-anchor="middle" fill="#1d1a2b">demonstration image</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}
