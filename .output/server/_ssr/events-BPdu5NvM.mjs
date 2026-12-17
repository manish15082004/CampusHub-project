import { r as __toESM } from "../_runtime.mjs";
import { i as isDemo, o as supabase, r as demoScanFlyer } from "./client-RYQNx68x.mjs";
import { h as require_react, m as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { t as Button } from "./button-B94c7tYj.mjs";
import { n as Label, t as Input } from "./label-DBhFN3P4.mjs";
import { W as isRedirect, x as useRouter, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { r as useQueryClient, t as useQuery } from "../_libs/tanstack__react-query.mjs";
import { t as useAuth } from "./auth-7oGjulT7.mjs";
import { t as PageHeader } from "./PageHeader-lm9x8RiZ.mjs";
import { i as uploadFile, r as signedUrl, t as fileToDataUrl } from "./storage-Cf3p6dKE.mjs";
import { A as ChevronLeft, D as Clock, E as Download, O as ClipboardCheck, P as CalendarPlus, g as MapPin, k as ChevronRight, l as Sparkles, p as Plus, s as Trash2, y as LoaderCircle } from "../_libs/lucide-react.mjs";
import { t as Textarea } from "./textarea-BgFAr9Q9.mjs";
import { i as DialogTitle, n as DialogContent, r as DialogHeader, t as Dialog } from "./dialog-CMjqLbbC.mjs";
import { r as useCommitteeMembership } from "./CommitteeApply-D0-JReJb.mjs";
import { a as TSS_SERVER_FUNCTION, l as createServerFn } from "./createServerFn-BhqelEmK.mjs";
import { t as getServerFnById } from "../__23tanstack-start-server-fn-resolver-D1Je3RnJ.mjs";
import { t as requireSupabaseAuth } from "./auth-middleware-CMevzYJH.mjs";
import { n as downloadCsv, t as Checkbox } from "./csv-Beim7j9R.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/events-BPdu5NvM.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function useServerFn(serverFn) {
	const router = useRouter();
	return import_react.useCallback(async (...args) => {
		try {
			const res = await serverFn(...args);
			if (isRedirect(res)) throw res;
			return res;
		} catch (err) {
			if (isRedirect(err)) {
				err.options._fromLocation = router.stores.location.get();
				return router.navigate(router.resolveRedirect(err).options);
			}
			throw err;
		}
	}, [router, serverFn]);
}
function useEventRegistrations(userId) {
	return useQuery({
		queryKey: ["event-regs", userId],
		queryFn: async () => {
			const [c, mine] = await Promise.all([supabase.rpc("event_counts"), userId ? supabase.from("event_registrations").select("event_id,attended").eq("student_id", userId) : Promise.resolve({ data: [] })]);
			return {
				counts: new Map((c.data ?? []).map((x) => [x.event_id, x])),
				mine: new Map((mine.data ?? []).map((x) => [x.event_id, x.attended]))
			};
		}
	});
}
function RegisterButton({ eventId, userId, registered, attended }) {
	const qc = useQueryClient();
	async function toggle() {
		const { error } = registered ? await supabase.from("event_registrations").delete().eq("event_id", eventId).eq("student_id", userId) : await supabase.from("event_registrations").insert({
			event_id: eventId,
			student_id: userId
		});
		if (error) {
			toast.error(error.message);
			return;
		}
		toast.success(registered ? "Registration cancelled" : "You're registered!");
		qc.invalidateQueries({ queryKey: ["event-regs"] });
	}
	if (attended) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "sticker bg-success",
		children: "✓ Attended"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
		size: "sm",
		variant: registered ? "outline" : "default",
		onClick: toggle,
		children: registered ? "Cancel registration" : "Register"
	});
}
function AttendanceDialog({ eventId, title, onClose }) {
	const qc = useQueryClient();
	const [busy, setBusy] = (0, import_react.useState)(false);
	const { data = [] } = useQuery({
		queryKey: ["attendance", eventId],
		queryFn: async () => {
			const { data: regs } = await supabase.from("event_registrations").select("*").eq("event_id", eventId).order("created_at");
			const ids = (regs ?? []).map((r) => r.student_id);
			const { data: people } = ids.length ? await supabase.from("profiles").select("id,full_name,roll_number,department").in("id", ids) : { data: [] };
			const map = new Map((people ?? []).map((p) => [p.id, p]));
			return (regs ?? []).map((r) => ({
				...r,
				p: map.get(r.student_id)
			}));
		}
	});
	async function mark(id, attended) {
		setBusy(true);
		const { error } = await supabase.from("event_registrations").update({ attended }).eq("id", id);
		setBusy(false);
		if (error) {
			toast.error(error.message);
			return;
		}
		qc.invalidateQueries({ queryKey: ["attendance", eventId] });
		qc.invalidateQueries({ queryKey: ["event-regs"] });
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: true,
		onOpenChange: (o) => !o && onClose(),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-h-[85vh] overflow-y-auto border-2 border-ink",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
					className: "font-display text-2xl",
					children: ["Attendance · ", title]
				}) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between text-sm font-semibold",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						data.filter((d) => d.attended).length,
						"/",
						data.length,
						" present"
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "sm",
						variant: "outline",
						disabled: !data.length,
						onClick: () => downloadCsv(`${title}-attendance.csv`, [[
							"Name",
							"Roll no",
							"Department",
							"Attended"
						], ...data.map((d) => [
							d.p?.full_name ?? "",
							d.p?.roll_number ?? "",
							d.p?.department ?? "",
							d.attended ? "Yes" : "No"
						])]),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {}), " CSV"]
					})]
				}),
				data.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-muted-foreground",
					children: "No registrations yet."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "divide-y-2 divide-muted",
					children: data.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-center gap-3 py-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
							disabled: busy,
							checked: r.attended,
							onCheckedChange: (v) => mark(r.id, !!v)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-semibold",
							children: r.p?.full_name || "Student"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-xs text-muted-foreground",
							children: [
								r.p?.roll_number,
								" · ",
								r.p?.department
							]
						})] })]
					}, r.id))
				})
			]
		})
	});
}
function MonthCalendar({ events }) {
	const [cursor, setCursor] = (0, import_react.useState)(() => {
		const d = /* @__PURE__ */ new Date();
		return new Date(d.getFullYear(), d.getMonth(), 1);
	});
	const start = new Date(cursor);
	start.setDate(1 - start.getDay());
	const days = Array.from({ length: 42 }, (_, i) => {
		const d = new Date(start);
		d.setDate(start.getDate() + i);
		return d;
	});
	const key = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
	const today = key(/* @__PURE__ */ new Date());
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pop-card p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-3 flex items-center justify-between",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "icon",
						variant: "ghost",
						"aria-label": "Previous month",
						onClick: () => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() - 1, 1)),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, {})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-xl font-extrabold",
						children: cursor.toLocaleString("en", {
							month: "long",
							year: "numeric"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "icon",
						variant: "ghost",
						"aria-label": "Next month",
						onClick: () => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() + 1, 1)),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-7 gap-1 text-center text-xs font-bold uppercase text-muted-foreground",
				children: [
					"Sun",
					"Mon",
					"Tue",
					"Wed",
					"Thu",
					"Fri",
					"Sat"
				].map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: d }, d))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-1 grid grid-cols-7 gap-1",
				children: days.map((d) => {
					const k = key(d);
					const evs = events.filter((e) => e.event_date === k);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `min-h-20 rounded-lg border-2 p-1 text-left ${d.getMonth() === cursor.getMonth() ? "border-ink bg-card" : "border-muted bg-muted/40 text-muted-foreground"} ${k === today ? "ring-2 ring-primary" : ""}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-xs font-bold",
							children: d.getDate()
						}), evs.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-0.5 truncate rounded bg-primary px-1 text-[10px] font-semibold text-primary-foreground",
							children: e.title
						}, e.id))]
					}, k);
				})
			})
		]
	});
}
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var scanFlyer = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((input) => {
	if (!/^data:image\/(png|jpe?g|webp|gif);base64,/.test(input.dataUrl)) throw new Error("Please upload a PNG, JPG or WebP image");
	if (input.dataUrl.length > 8e6) throw new Error("Image is too large (max ~6MB)");
	return input;
}).handler(createSsrRpc("75a50a089a7def92f815c14f750f0e13e369f4b8027e6fe31ab68cdd8aba07fe"));
var esc = (s) => s.replace(/\\/g, "\\\\").replace(/\r?\n/g, "\\n").replace(/[,;]/g, (m) => `\\${m}`);
/** Parse "10:00 AM" / "4 pm" / "16:30"; returns [h, m] or null. */
function parseTime(s) {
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
function downloadIcs(e) {
	const day = e.event_date.replace(/-/g, "");
	const t = parseTime(e.start_time);
	const pad = (n) => String(n).padStart(2, "0");
	const when = t ? [`DTSTART:${day}T${pad(t[0])}${pad(t[1])}00`, `DTEND:${day}T${pad(Math.min(t[0] + 1, 23))}${pad(t[1])}00`] : [`DTSTART;VALUE=DATE:${day}`];
	const lines = [
		"BEGIN:VCALENDAR",
		"VERSION:2.0",
		"PRODID:-//CampusHub//Events//EN",
		"BEGIN:VEVENT",
		`UID:${e.id}@campushub`,
		`DTSTAMP:${(/* @__PURE__ */ new Date()).toISOString().replace(/[-:]|\.\d{3}/g, "")}`,
		...when,
		`SUMMARY:${esc(e.title)}`,
		`DESCRIPTION:${esc(e.description)}`,
		`LOCATION:${esc(e.venue)}`,
		"BEGIN:VALARM",
		"ACTION:DISPLAY",
		`DESCRIPTION:${esc(e.title)}`,
		"TRIGGER:-PT1H",
		"END:VALARM",
		"END:VEVENT",
		"END:VCALENDAR"
	];
	const blob = new Blob([lines.join("\r\n")], { type: "text/calendar;charset=utf-8" });
	const url = URL.createObjectURL(blob);
	const a = document.createElement("a");
	a.href = url;
	a.download = `${e.title.replace(/[^\w.-]+/g, "_")}.ics`;
	document.body.appendChild(a);
	a.click();
	a.remove();
	setTimeout(() => URL.revokeObjectURL(url), 3e4);
}
function Flyer({ path }) {
	const [url, setUrl] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		signedUrl("flyers", path).then(setUrl);
	}, [path]);
	return url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		src: url,
		alt: "Event flyer",
		loading: "lazy",
		className: "h-40 w-full rounded-lg border-2 border-ink object-cover"
	}) : null;
}
function EventsPage() {
	const { user, isFaculty } = useAuth();
	const [open, setOpen] = (0, import_react.useState)(false);
	const [view, setView] = (0, import_react.useState)("timeline");
	const [attendance, setAttendance] = (0, import_react.useState)(null);
	const qc = useQueryClient();
	const { data: events = [], isLoading } = useQuery({
		queryKey: ["events"],
		queryFn: async () => (await supabase.from("events").select("*").order("event_date")).data ?? []
	});
	const { data: regs } = useEventRegistrations(user?.id);
	const { data: mem } = useCommitteeMembership(user?.id);
	const { data: committees = [] } = useQuery({
		queryKey: ["committees"],
		queryFn: async () => (await supabase.from("committees").select("*").order("name")).data ?? []
	});
	const postable = committees.filter((c) => isFaculty || mem?.heads.has(c.id));
	const canPost = !!user && (isFaculty || postable.length > 0);
	const todayStr = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
	const upcoming = events.filter((e) => e.event_date >= todayStr);
	async function remove(id) {
		if (!confirm("Remove this event?")) return;
		const { error } = await supabase.from("events").delete().eq("id", id);
		if (error) {
			toast.error(error.message);
			return;
		}
		qc.invalidateQueries({ queryKey: ["events"] });
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PageHeader, {
			kicker: "Smart timeline",
			title: "What's happening",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex rounded-full border-2 border-ink bg-card p-0.5",
				children: ["timeline", "calendar"].map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: () => setView(v),
					className: `rounded-full px-3 py-1 text-sm font-bold capitalize ${view === v ? "bg-ink text-paper" : ""}`,
					children: v
				}, v))
			}), canPost ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				onClick: () => setOpen(true),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {}), " Post an event"]
			}) : !user ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				variant: "outline",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/auth",
					children: "Sign in"
				})
			}) : null]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mx-auto max-w-6xl px-4 py-10",
			children: view === "calendar" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MonthCalendar, { events }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				isLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-muted-foreground",
					children: "Loading…"
				}),
				!isLoading && upcoming.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-muted-foreground",
					children: "No upcoming events yet."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "relative space-y-6 border-l-4 border-ink pl-8",
					children: upcoming.map((e) => {
						const d = /* @__PURE__ */ new Date(e.event_date + "T00:00:00");
						const canManage = isFaculty || !!e.committee_id && !!mem?.heads.has(e.committee_id);
						const c = regs?.counts.get(e.id);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "relative",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute -left-[46px] top-4 h-6 w-6 rounded-full border-4 border-ink bg-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "pop-card grid gap-4 p-5 md:grid-cols-[1fr_220px]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "sticker bg-accent",
												children: d.toLocaleDateString("en", {
													weekday: "short",
													month: "short",
													day: "numeric"
												})
											}),
											e.organizer && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "sticker bg-muted",
												children: e.organizer
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "sticker bg-card",
												children: [c?.registered ?? 0, " going"]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "mt-3 text-2xl font-extrabold",
										children: e.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-muted-foreground",
										children: e.description
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-3 flex flex-wrap gap-4 text-sm font-semibold",
										children: [e.start_time && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "flex items-center gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-4 w-4" }), e.start_time]
										}), e.venue && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "flex items-center gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-4 w-4" }), e.venue]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-4 flex flex-wrap gap-2",
										children: [
											user && !isFaculty && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RegisterButton, {
												eventId: e.id,
												userId: user.id,
												registered: regs?.mine.has(e.id) ?? false,
												attended: regs?.mine.get(e.id) ?? false
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
												variant: "outline",
												size: "sm",
												onClick: () => downloadIcs(e),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarPlus, {}), " Add to calendar"]
											}),
											canManage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
												variant: "outline",
												size: "sm",
												onClick: () => setAttendance({
													id: e.id,
													title: e.title
												}),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardCheck, {}), " Attendance"]
											}),
											canManage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
												variant: "ghost",
												size: "sm",
												onClick: () => remove(e.id),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {}), " Remove"]
											})
										]
									})
								] }), e.flyer_url && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flyer, { path: e.flyer_url })]
							})]
						}, e.id);
					})
				})
			] })
		}),
		canPost && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PostEventDialog, {
			open,
			onOpenChange: setOpen,
			userId: user.id,
			committees: postable,
			requireCommittee: !isFaculty
		}),
		attendance && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AttendanceDialog, {
			eventId: attendance.id,
			title: attendance.title,
			onClose: () => setAttendance(null)
		})
	] });
}
function PostEventDialog({ open, onOpenChange, userId, committees, requireCommittee }) {
	const scan = useServerFn(scanFlyer);
	const qc = useQueryClient();
	const [file, setFile] = (0, import_react.useState)(null);
	const [scanning, setScanning] = (0, import_react.useState)(false);
	const [saving, setSaving] = (0, import_react.useState)(false);
	const empty = {
		title: "",
		description: "",
		event_date: "",
		start_time: "",
		venue: "",
		organizer: "",
		committee_id: ""
	};
	const [form, setForm] = (0, import_react.useState)(empty);
	const set = (k) => (v) => setForm((f) => ({
		...f,
		[k]: v
	}));
	async function onFile(f) {
		if (!f) return;
		setFile(f);
		setScanning(true);
		try {
			const res = isDemo ? await demoScanFlyer() : await scan({ data: { dataUrl: await fileToDataUrl(f) } });
			if (!res.ok) {
				toast.error(res.error);
				return;
			}
			const d = res.details;
			setForm((f) => ({
				...f,
				title: d.title,
				description: d.description,
				event_date: d.event_date ?? "",
				start_time: d.start_time,
				venue: d.venue,
				organizer: d.organizer
			}));
			toast.success("Flyer read by AI � please check every field before posting.");
		} catch (e) {
			toast.error(e instanceof Error ? e.message : "Couldn't read the flyer");
		} finally {
			setScanning(false);
		}
	}
	async function submit(e) {
		e.preventDefault();
		setSaving(true);
		try {
			const flyer_url = file ? await uploadFile("flyers", userId, file) : null;
			const { error } = await supabase.from("events").insert({
				...form,
				committee_id: form.committee_id || null,
				flyer_url,
				created_by: userId
			});
			if (error) throw error;
			toast.success("Event posted");
			qc.invalidateQueries({ queryKey: ["events"] });
			setForm(empty);
			setFile(null);
			onOpenChange(false);
		} catch (err) {
			toast.error(err instanceof Error ? err.message : "Couldn't post event");
		} finally {
			setSaving(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-h-[90vh] overflow-y-auto border-2 border-ink",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
					className: "font-display text-2xl",
					children: "Post an event"
				}) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "flex cursor-pointer flex-col items-center gap-2 rounded-xl border-2 border-dashed border-ink bg-accent/40 p-5 text-center",
					children: [
						scanning ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-6 w-6 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-6 w-6" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-bold",
							children: scanning ? "AI is reading your flyer…" : file ? file.name : "Upload a flyer — AI fills the form"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "file",
							accept: "image/png,image/jpeg,image/webp",
							className: "hidden",
							onChange: (e) => onFile(e.target.files?.[0])
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: submit,
					className: "space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Title" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							required: true,
							value: form.title,
							onChange: (e) => set("title")(e.target.value)
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Description" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
							value: form.description,
							onChange: (e) => set("description")(e.target.value)
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Date" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								type: "date",
								required: true,
								value: form.event_date,
								onChange: (e) => set("event_date")(e.target.value)
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Time" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								placeholder: "10:00 AM",
								value: form.start_time,
								onChange: (e) => set("start_time")(e.target.value)
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Venue" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							value: form.venue,
							onChange: (e) => set("venue")(e.target.value)
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Organizer" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							value: form.organizer,
							onChange: (e) => set("organizer")(e.target.value)
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, { children: ["Committee", requireCommittee ? "" : " (optional)"] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							className: "h-10 w-full rounded-md border-2 border-ink bg-card px-3",
							required: requireCommittee,
							value: form.committee_id,
							onChange: (e) => set("committee_id")(e.target.value),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "",
								children: requireCommittee ? "Choose�" : "None"
							}), committees.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: c.id,
								children: c.name
							}, c.id))]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "submit",
							className: "w-full",
							disabled: saving || scanning,
							children: saving ? "Posting…" : "Post event"
						})
					]
				})
			]
		})
	});
}
//#endregion
export { EventsPage as component };
