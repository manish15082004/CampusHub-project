import { r as __toESM } from "../_runtime.mjs";
import { o as supabase } from "./client-RYQNx68x.mjs";
import { h as require_react, m as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { n as cn, t as Button } from "./button-B94c7tYj.mjs";
import { n as Label, t as Input } from "./label-DBhFN3P4.mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { r as useQueryClient, t as useQuery } from "../_libs/tanstack__react-query.mjs";
import { t as useAuth } from "./auth-7oGjulT7.mjs";
import { t as PageHeader } from "./PageHeader-lm9x8RiZ.mjs";
import { i as uploadFile, n as openFile, r as signedUrl } from "./storage-Cf3p6dKE.mjs";
import { E as Download, T as Eye, d as Send, i as UserPlus, j as Check, p as Plus, s as Trash2, t as X, u as ShieldCheck, w as FileText, x as Image } from "../_libs/lucide-react.mjs";
import { t as Textarea } from "./textarea-BgFAr9Q9.mjs";
import { n as downloadCsv, t as Checkbox } from "./csv-Beim7j9R.mjs";
import { t as Countdown } from "./Countdown-NxnuQEeu.mjs";
import { i as Trigger, n as List, r as Root2, t as Content } from "../_libs/radix-ui__react-tabs.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/faculty-Dv4_Ywuu.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Tabs = Root2;
var TabsList = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(List, {
	ref,
	className: cn("inline-flex h-9 items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground", className),
	...props
}));
TabsList.displayName = List.displayName;
var TabsTrigger = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trigger, {
	ref,
	className: cn("inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1 text-sm font-medium ring-offset-background cursor-pointer transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow", className),
	...props
}));
TabsTrigger.displayName = Trigger.displayName;
var TabsContent = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Content, {
	ref,
	className: cn("mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", className),
	...props
}));
TabsContent.displayName = Content.displayName;
var STATUS_STYLE = {
	applied: "bg-muted",
	selected: "bg-accent",
	not_selected: "bg-muted",
	submitted: "bg-secondary text-secondary-foreground",
	completed: "bg-success",
	rejected: "bg-destructive text-destructive-foreground"
};
function VolunteerAdmin() {
	const { user } = useAuth();
	const qc = useQueryClient();
	const [active, setActive] = (0, import_react.useState)(null);
	const { data } = useQuery({
		queryKey: ["admin-drives"],
		queryFn: async () => {
			const [d, a, p, e] = await Promise.all([
				supabase.from("volunteer_drives").select("*").order("created_at", { ascending: false }),
				supabase.from("volunteer_applications").select("*").order("created_at"),
				supabase.from("profiles").select("id,full_name,roll_number,department,year_of_study,phone"),
				supabase.from("events").select("id,title,event_date").order("event_date")
			]);
			return {
				drives: d.data ?? [],
				apps: a.data ?? [],
				people: new Map((p.data ?? []).map((x) => [x.id, x])),
				events: e.data ?? []
			};
		}
	});
	(0, import_react.useEffect)(() => {
		const ch = supabase.channel("admin-vol").on("postgres_changes", {
			event: "*",
			schema: "public",
			table: "volunteer_applications"
		}, () => qc.invalidateQueries({ queryKey: ["admin-drives"] })).subscribe();
		return () => {
			supabase.removeChannel(ch);
		};
	}, [qc]);
	async function createDrive(e) {
		e.preventDefault();
		const form = e.currentTarget;
		const f = new FormData(form);
		const { error } = await supabase.from("volunteer_drives").insert({
			title: String(f.get("title")),
			description: String(f.get("description")),
			slots: Number(f.get("slots")),
			default_hours: Number(f.get("hours")),
			deadline: new Date(String(f.get("deadline"))).toISOString(),
			event_id: String(f.get("event_id")) || null,
			created_by: user.id
		});
		if (error) {
			toast.error(error.message);
			return;
		}
		toast.success("Volunteer drive opened");
		form.reset();
		qc.invalidateQueries({ queryKey: ["admin-drives"] });
	}
	const drives = data?.drives ?? [];
	const current = drives.find((d) => d.id === (active ?? drives[0]?.id));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-6 lg:grid-cols-[340px_1fr]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: createDrive,
				className: "pop-card space-y-3 p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-xl font-extrabold",
						children: "Open a volunteer drive"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Title" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						name: "title",
						required: true,
						placeholder: "HackNight registration desk"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Linked event (optional)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						name: "event_id",
						className: "h-10 w-full rounded-md border-2 border-ink bg-card px-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "",
							children: "None"
						}), data?.events.map((ev) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
							value: ev.id,
							children: [
								ev.title,
								" · ",
								ev.event_date
							]
						}, ev.id))]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "What will volunteers do?" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, { name: "description" })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Volunteers needed" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							name: "slots",
							type: "number",
							min: 1,
							defaultValue: 5,
							required: true
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Hours (default)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							name: "hours",
							type: "number",
							step: "0.5",
							min: .5,
							defaultValue: 2,
							required: true
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Registration closes at" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						name: "deadline",
						type: "datetime-local",
						required: true
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						type: "submit",
						className: "w-full",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {}), " Open drive"]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pop-card p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "mb-2 font-extrabold",
						children: "Drives"
					}),
					drives.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground",
						children: "None yet."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "space-y-2",
						children: drives.map((d) => {
							const n = data.apps.filter((a) => a.drive_id === d.id);
							const toReview = n.filter((a) => a.status === "submitted").length;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => setActive(d.id),
								className: `w-full rounded-lg border-2 border-ink p-2 text-left ${current?.id === d.id ? "bg-accent" : "bg-card"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-bold",
									children: d.title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-xs",
									children: [
										n.length,
										" registered",
										toReview > 0 && ` · ${toReview} photos to review`
									]
								})]
							}) }, d.id);
						})
					})
				]
			})]
		}), current ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DriveDetail, {
			drive: current,
			apps: data.apps.filter((a) => a.drive_id === current.id),
			people: data.people
		}, current.id) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "pop-card p-6 text-muted-foreground",
			children: "Open a drive to get started."
		})]
	});
}
function DriveDetail({ drive, apps, people }) {
	const { user } = useAuth();
	const qc = useQueryClient();
	const [hours, setHours] = (0, import_react.useState)({});
	const [proofs, setProofs] = (0, import_react.useState)({});
	const selectedCount = apps.filter((a) => [
		"selected",
		"submitted",
		"completed",
		"rejected"
	].includes(a.status)).length;
	(0, import_react.useEffect)(() => {
		apps.filter((a) => a.proof_path && !proofs[a.id]).forEach(async (a) => {
			const url = await signedUrl("proofs", a.proof_path);
			if (url) setProofs((p) => ({
				...p,
				[a.id]: url
			}));
		});
	}, [apps, proofs]);
	async function update(id, patch, msg) {
		const { error } = await supabase.from("volunteer_applications").update({
			...patch,
			reviewed_by: user.id
		}).eq("id", id);
		if (error) {
			toast.error(error.message);
			return;
		}
		toast.success(msg);
		qc.invalidateQueries({ queryKey: ["admin-drives"] });
	}
	function rejectProof(id) {
		const note = prompt("Reason (shown to the student)")?.trim();
		if (!note) {
			toast.error("Please give feedback so the student can fix the photo");
			return;
		}
		update(id, {
			status: "rejected",
			reviewer_note: note
		}, "Proof rejected");
	}
	async function removeDrive() {
		if (!confirm("Delete this drive and all its registrations?")) return;
		await supabase.from("volunteer_drives").delete().eq("id", drive.id);
		qc.invalidateQueries({ queryKey: ["admin-drives"] });
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pop-card p-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-start justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-2xl font-extrabold",
					children: drive.title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-2 flex flex-wrap gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Countdown, { to: drive.deadline }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "sticker bg-card",
						children: [
							selectedCount,
							"/",
							drive.slots,
							" selected"
						]
					})]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					size: "sm",
					variant: "ghost",
					onClick: removeDrive,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {}), " Delete"]
				})]
			}),
			apps.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-6 text-muted-foreground",
				children: "No students have registered yet."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-6 space-y-3",
				children: apps.map((a) => {
					const p = people.get(a.student_id);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "rounded-xl border-2 border-ink p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "font-bold",
									children: [
										p?.full_name || "Student",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-sm font-normal text-muted-foreground",
											children: ["· ", p?.roll_number]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-xs text-muted-foreground",
									children: [
										p?.department,
										" · ",
										p?.year_of_study,
										" · ",
										p?.phone
									]
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `sticker ${STATUS_STYLE[a.status]}`,
									children: a.status.replace("_", " ")
								})]
							}),
							a.status === "applied" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 flex gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									size: "sm",
									variant: "success",
									disabled: selectedCount >= drive.slots,
									onClick: () => update(a.id, { status: "selected" }, "Student selected"),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {}), " Select"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "sm",
									variant: "outline",
									onClick: () => update(a.id, { status: "not_selected" }, "Marked not selected"),
									children: "Not selected"
								})]
							}),
							a.status === "selected" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-muted-foreground",
								children: "Waiting for the student to upload their event photo."
							}),
							a.proof_path && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 flex flex-wrap items-end gap-3",
								children: [
									proofs[a.id] ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: proofs[a.id],
										target: "_blank",
										rel: "noopener noreferrer",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: proofs[a.id],
											alt: "Volunteer proof",
											className: "h-32 w-44 rounded-lg border-2 border-ink object-cover"
										})
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid h-32 w-44 place-items-center rounded-lg border-2 border-ink",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, {})
									}),
									a.status === "submitted" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-end gap-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												className: "text-xs",
												children: "Hours to credit"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												type: "number",
												step: "0.5",
												min: .5,
												className: "w-24",
												value: hours[a.id] ?? Number(drive.default_hours),
												onChange: (e) => setHours({
													...hours,
													[a.id]: Number(e.target.value)
												})
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
												size: "sm",
												variant: "success",
												onClick: () => update(a.id, {
													status: "completed",
													hours_awarded: hours[a.id] ?? Number(drive.default_hours)
												}, "Hours credited to student"),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {}), " Approve & credit"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
												size: "sm",
												variant: "destructive",
												onClick: () => rejectProof(a.id),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {}), " Reject"]
											})
										]
									}),
									a.status === "completed" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-display text-xl font-extrabold",
										children: [
											"+",
											Number(a.hours_awarded),
											" h credited"
										]
									})
								]
							})
						]
					}, a.id);
				})
			})
		]
	});
}
var selectCls = "h-10 w-full rounded-md border-2 border-ink bg-card px-3";
/** Student progress report with department filter and CSV export. */
function ReportsAdmin() {
	const [dept, setDept] = (0, import_react.useState)("");
	const { data } = useQuery({
		queryKey: ["report-students"],
		queryFn: async () => {
			const [p, r, h, c] = await Promise.all([
				supabase.from("profiles").select("id,full_name,roll_number,department,year_of_study,phone,target_hours"),
				supabase.from("user_roles").select("user_id").eq("role", "faculty"),
				supabase.from("activity_hours").select("student_id,hours"),
				supabase.from("achievement_claims").select("student_id,points,status")
			]);
			const faculty = new Set((r.data ?? []).map((x) => x.user_id));
			const hours = /* @__PURE__ */ new Map();
			(h.data ?? []).forEach((x) => hours.set(x.student_id, (hours.get(x.student_id) ?? 0) + Number(x.hours)));
			const points = /* @__PURE__ */ new Map();
			(c.data ?? []).filter((x) => x.status === "approved").forEach((x) => points.set(x.student_id, (points.get(x.student_id) ?? 0) + x.points));
			return (p.data ?? []).filter((x) => !faculty.has(x.id)).map((x) => ({
				...x,
				hours: hours.get(x.id) ?? 0,
				points: points.get(x.id) ?? 0
			}));
		}
	});
	const departments = (0, import_react.useMemo)(() => [...new Set((data ?? []).map((s) => s.department.trim()).filter(Boolean))].sort(), [data]);
	const rows = (data ?? []).filter((s) => !dept || s.department.trim() === dept);
	const done = rows.filter((s) => s.hours >= s.target_hours).length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pop-card p-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-end justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-xl font-extrabold",
				children: "Student report"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm text-muted-foreground",
				children: [
					rows.length,
					" students · ",
					done,
					" met their target"
				]
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-end gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Department" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
					className: selectCls,
					value: dept,
					onChange: (e) => setDept(e.target.value),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: "",
						children: "All departments"
					}), departments.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: d }, d))]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "outline",
					disabled: !rows.length,
					onClick: () => downloadCsv(`campushub-report${dept ? `-${dept}` : ""}.csv`, [[
						"Name",
						"Roll no",
						"Department",
						"Year",
						"Phone",
						"Hours",
						"Target",
						"Status",
						"Points"
					], ...rows.map((s) => [
						s.full_name,
						s.roll_number,
						s.department,
						s.year_of_study,
						s.phone,
						s.hours,
						s.target_hours,
						s.hours >= s.target_hours ? "Complete" : "In progress",
						s.points
					])]),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {}), " CSV"]
				})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 overflow-x-auto",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
				className: "w-full text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
					className: "border-b-2 border-ink text-left",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "py-2",
							children: "Name"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Roll" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Dept" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Year" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Hours" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Target" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Points" })
					]
				}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: rows.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
					className: "border-b border-muted",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "py-2 font-semibold",
							children: s.full_name || "—"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: s.roll_number || "—" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: s.department || "—" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: s.year_of_study || "—" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: s.hours >= s.target_hours ? "font-bold text-success" : "",
							children: s.hours
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: s.target_hours }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: s.points })
					]
				}, s.id)) })]
			}), rows.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-muted-foreground",
				children: "No students match."
			})]
		})]
	});
}
/** Assign and remove committee heads. Heads only get powers over their own committee. */
function HeadsAdmin() {
	const qc = useQueryClient();
	const [committee, setCommittee] = (0, import_react.useState)("");
	const [student, setStudent] = (0, import_react.useState)("");
	const { data } = useQuery({
		queryKey: ["head-admin"],
		queryFn: async () => {
			const [c, h, p, r] = await Promise.all([
				supabase.from("committees").select("id,name").order("name"),
				supabase.from("committee_heads").select("*"),
				supabase.from("profiles").select("id,full_name,roll_number,department"),
				supabase.from("user_roles").select("user_id").eq("role", "faculty")
			]);
			const faculty = new Set((r.data ?? []).map((x) => x.user_id));
			return {
				committees: c.data ?? [],
				heads: h.data ?? [],
				people: (p.data ?? []).filter((x) => !faculty.has(x.id))
			};
		}
	});
	const names = new Map((data?.people ?? []).map((p) => [p.id, p.full_name || p.roll_number || p.id.slice(0, 8)]));
	async function assign() {
		if (!committee || !student) {
			toast.error("Choose a committee and a student");
			return;
		}
		const { error } = await supabase.from("committee_heads").insert({
			committee_id: committee,
			user_id: student
		});
		if (error) {
			toast.error(error.code === "23505" ? "Already a head of this committee" : error.message);
			return;
		}
		toast.success("Committee head assigned");
		setStudent("");
		qc.invalidateQueries({ queryKey: ["head-admin"] });
		qc.invalidateQueries({ queryKey: ["committee-membership"] });
	}
	async function remove(id) {
		const { error } = await supabase.from("committee_heads").delete().eq("id", id);
		if (error) {
			toast.error(error.message);
			return;
		}
		qc.invalidateQueries({ queryKey: ["head-admin"] });
		qc.invalidateQueries({ queryKey: ["committee-membership"] });
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-6 md:grid-cols-[340px_1fr]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "pop-card h-fit space-y-3 p-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-xl font-extrabold",
					children: "Assign a committee head"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: "Heads review applications and event registrations for their own committee only."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Committee" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
					className: selectCls,
					value: committee,
					onChange: (e) => setCommittee(e.target.value),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: "",
						children: "Choose…"
					}), data?.committees.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: c.id,
						children: c.name
					}, c.id))]
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Student" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
					className: selectCls,
					value: student,
					onChange: (e) => setStudent(e.target.value),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: "",
						children: "Choose…"
					}), data?.people.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
						value: p.id,
						children: [p.full_name || p.id.slice(0, 8), p.roll_number ? ` · ${p.roll_number}` : ""]
					}, p.id))]
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					className: "w-full",
					onClick: assign,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, {}), " Assign head"]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "pop-card p-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-xl font-extrabold",
				children: "Current heads"
			}), data?.committees.map((c) => {
				const hs = data.heads.filter((h) => h.committee_id === c.id);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-bold",
							children: c.name
						}),
						hs.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground",
							children: "No head assigned."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-1 space-y-1",
							children: hs.map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex items-center justify-between rounded-lg border-2 border-ink px-3 py-1.5 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold",
									children: names.get(h.user_id) ?? h.user_id.slice(0, 8)
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "icon",
									variant: "ghost",
									"aria-label": "Remove head",
									onClick: () => remove(h.id),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {})
								})]
							}, h.id))
						})
					]
				}, c.id);
			})]
		})]
	});
}
/** Read-only change history written by database triggers. */
function AuditAdmin() {
	const [q, setQ] = (0, import_react.useState)("");
	const { data = [] } = useQuery({
		queryKey: ["audit-log"],
		queryFn: async () => {
			const [a, p] = await Promise.all([supabase.from("audit_log").select("*").order("created_at", { ascending: false }).limit(300), supabase.from("profiles").select("id,full_name")]);
			const names = new Map((p.data ?? []).map((x) => [x.id, x.full_name]));
			return (a.data ?? []).map((x) => ({
				...x,
				who: x.actor ? names.get(x.actor) || "Unknown user" : "System"
			}));
		}
	});
	const rows = data.filter((r) => !q || `${r.action} ${r.details} ${r.who}`.toLowerCase().includes(q.toLowerCase()));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pop-card p-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-xl font-extrabold",
					children: "Change history"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: "h-10 rounded-md border-2 border-ink bg-card px-3",
						placeholder: "Filter…",
						value: q,
						onChange: (e) => setQ(e.target.value),
						"aria-label": "Filter history"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "outline",
						disabled: !rows.length,
						onClick: () => downloadCsv("campushub-history.csv", [[
							"When",
							"Who",
							"Action",
							"Details"
						], ...rows.map((r) => [
							new Date(r.created_at).toISOString(),
							r.who,
							r.action,
							r.details
						])]),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {}), " CSV"]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-4 divide-y-2 divide-muted text-sm",
				children: rows.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex flex-wrap items-baseline justify-between gap-2 py-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "sticker bg-muted",
							children: r.action
						}),
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "ml-1",
							children: r.details
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-xs text-muted-foreground",
						children: [
							r.who,
							" · ",
							new Date(r.created_at).toLocaleString()
						]
					})]
				}, r.id))
			}),
			rows.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-muted-foreground",
				children: "No history yet."
			})
		]
	});
}
/** Faculty issue e-certificates to students. Students can view/download them but never edit or delete them. */
function CertificatesAdmin() {
	const { user } = useAuth();
	const qc = useQueryClient();
	const [target, setTarget] = (0, import_react.useState)("");
	const [dept, setDept] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const { data } = useQuery({
		queryKey: ["issued-admin"],
		queryFn: async () => {
			const [c, p, r] = await Promise.all([
				supabase.from("issued_certificates").select("*").order("created_at", { ascending: false }),
				supabase.from("profiles").select("id,full_name,roll_number,department"),
				supabase.from("user_roles").select("user_id").eq("role", "faculty")
			]);
			const faculty = new Set((r.data ?? []).map((x) => x.user_id));
			return {
				issued: c.data ?? [],
				students: (p.data ?? []).filter((x) => !faculty.has(x.id))
			};
		}
	});
	const students = data?.students ?? [];
	const departments = [...new Set(students.map((s) => s.department.trim()).filter(Boolean))].sort();
	const names = new Map(students.map((s) => [s.id, s.full_name || s.id.slice(0, 8)]));
	async function issue(e) {
		e.preventDefault();
		const form = e.currentTarget;
		const f = new FormData(form);
		const file = f.get("file");
		const recipients = target === "__dept" ? students.filter((s) => s.department.trim() === dept) : students.filter((s) => s.id === target);
		if (!recipients.length) {
			toast.error("Choose who receives it");
			return;
		}
		if (!file || !file.size) {
			toast.error("Attach the certificate file");
			return;
		}
		if (file.size > 10485760) {
			toast.error("File must be under 10MB");
			return;
		}
		setBusy(true);
		try {
			for (const s of recipients) {
				const path = await uploadFile("certificates", s.id, file);
				const { error } = await supabase.from("issued_certificates").insert({
					student_id: s.id,
					title: String(f.get("title")).trim(),
					note: String(f.get("note")).trim(),
					file_path: path,
					issued_by: user.id
				});
				if (error) throw error;
			}
			toast.success(`Issued to ${recipients.length} student${recipients.length > 1 ? "s" : ""}`);
			form.reset();
			qc.invalidateQueries({ queryKey: ["issued-admin"] });
		} catch (err) {
			toast.error(err instanceof Error ? err.message : "Couldn't issue the certificate");
		} finally {
			setBusy(false);
		}
	}
	async function revoke(id) {
		if (!confirm("Remove this certificate from the student?")) return;
		const { error } = await supabase.from("issued_certificates").delete().eq("id", id);
		if (error) {
			toast.error(error.message);
			return;
		}
		qc.invalidateQueries({ queryKey: ["issued-admin"] });
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-6 md:grid-cols-[360px_1fr]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: issue,
			className: "pop-card h-fit space-y-3 p-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-xl font-extrabold",
					children: "Issue an e-certificate"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: "Students see it under Certificates → From faculty. They can view and download it, but not change it."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Recipient" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
					className: selectCls,
					value: target,
					onChange: (e) => setTarget(e.target.value),
					required: true,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "",
							children: "Choose…"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "__dept",
							children: "Everyone in a department…"
						}),
						students.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
							value: s.id,
							children: [s.full_name || s.id.slice(0, 8), s.roll_number ? ` · ${s.roll_number}` : ""]
						}, s.id))
					]
				})] }),
				target === "__dept" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Department" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
					className: selectCls,
					value: dept,
					onChange: (e) => setDept(e.target.value),
					required: true,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: "",
						children: "Choose…"
					}), departments.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: d }, d))]
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Certificate title" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					name: "title",
					required: true,
					placeholder: "Certificate of Participation"
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Note (optional)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					name: "note",
					placeholder: "Annual Day 2026"
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "File (PDF or image)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					name: "file",
					type: "file",
					accept: "image/*,application/pdf",
					required: true
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					type: "submit",
					className: "w-full",
					disabled: busy,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, {}),
						" ",
						busy ? "Issuing…" : "Issue certificate"
					]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "pop-card p-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-xl font-extrabold",
					children: "Issued certificates"
				}),
				(data?.issued.length ?? 0) === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-muted-foreground",
					children: "Nothing issued yet."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-4 space-y-2",
					children: data?.issued.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex flex-wrap items-center justify-between gap-2 rounded-xl border-2 border-ink p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-bold",
							children: c.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-xs text-muted-foreground",
							children: [
								names.get(c.student_id) ?? "Student",
								" · ",
								new Date(c.created_at).toLocaleDateString(),
								c.note ? ` · ${c.note}` : ""
							]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "icon",
									variant: "outline",
									"aria-label": "View",
									onClick: () => openFile("certificates", c.file_path),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, {})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "icon",
									variant: "outline",
									"aria-label": "Download",
									onClick: () => openFile("certificates", c.file_path, `${c.title.replace(/[^\w.-]+/g, "_")}.${c.file_path.split(".").pop()}`),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "icon",
									variant: "ghost",
									"aria-label": "Remove",
									onClick: () => revoke(c.id),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {})
								})
							]
						})]
					}, c.id))
				})
			]
		})]
	});
}
function useDirectory() {
	return useQuery({
		queryKey: ["directory"],
		queryFn: async () => {
			const [p, r, h, c] = await Promise.all([
				supabase.from("profiles").select("*").order("full_name"),
				supabase.from("user_roles").select("*"),
				supabase.from("activity_hours").select("student_id,hours"),
				supabase.from("achievement_claims").select("*").order("created_at")
			]);
			const hours = /* @__PURE__ */ new Map();
			(h.data ?? []).forEach((x) => hours.set(x.student_id, (hours.get(x.student_id) ?? 0) + Number(x.hours)));
			const faculty = new Set((r.data ?? []).filter((x) => x.role === "faculty").map((x) => x.user_id));
			return {
				profiles: (p.data ?? []).map((x) => ({
					...x,
					hours: hours.get(x.id) ?? 0,
					isFaculty: faculty.has(x.id)
				})),
				claims: c.data ?? []
			};
		}
	});
}
function FacultyPage() {
	const { isFaculty, rolesLoaded } = useAuth();
	if (!rolesLoaded) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "p-10 text-muted-foreground",
		children: "Loading…"
	});
	if (!isFaculty) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-md p-10 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-3xl font-extrabold",
				children: "Faculty only"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-muted-foreground",
				children: "Ask a faculty member to grant you access."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				className: "mt-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/hours",
					children: "Back to my hours"
				})
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		kicker: "Faculty desk",
		title: "Admin Panel"
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mx-auto max-w-6xl px-4 py-8",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
			defaultValue: "volunteers",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, {
					className: "mb-6 h-auto flex-wrap gap-1 border-2 border-ink bg-card p-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "volunteers",
							children: "Volunteers"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "claims",
							children: "Claims queue"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "hours",
							children: "Hours ledger"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "analytics",
							children: "Analytics"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "certs",
							children: "Certificates"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "reports",
							children: "Reports"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "heads",
							children: "Committee heads"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "history",
							children: "History"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "people",
							children: "People"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					value: "volunteers",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolunteerAdmin, {})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					value: "claims",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClaimsQueue, {})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					value: "hours",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HoursLedger, {})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					value: "analytics",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Analytics, {})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					value: "certs",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CertificatesAdmin, {})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					value: "reports",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReportsAdmin, {})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					value: "heads",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadsAdmin, {})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					value: "history",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuditAdmin, {})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					value: "people",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(People, {})
				})
			]
		})
	})] });
}
function ClaimsQueue() {
	const { user } = useAuth();
	const { data } = useDirectory();
	const qc = useQueryClient();
	const [selected, setSelected] = (0, import_react.useState)(/* @__PURE__ */ new Set());
	const [points, setPoints] = (0, import_react.useState)({});
	const names = new Map(data?.profiles.map((p) => [p.id, p.full_name || "Unnamed student"]));
	const pending = (data?.claims ?? []).filter((c) => c.status === "pending");
	async function review(ids, status) {
		const note = status === "rejected" ? prompt("Reason for rejection (shown to the student)") ?? "" : "";
		if (status === "rejected" && !note.trim()) {
			toast.error("Please give a reason");
			return;
		}
		for (const id of ids) {
			const { error } = await supabase.from("achievement_claims").update({
				status,
				points: status === "approved" ? points[id] ?? 10 : 0,
				reviewed_by: user.id,
				reviewer_note: note.trim()
			}).eq("id", id);
			if (error) {
				toast.error(error.message);
				return;
			}
		}
		toast.success(`${ids.length} claim(s) ${status}`);
		setSelected(/* @__PURE__ */ new Set());
		qc.invalidateQueries({ queryKey: ["directory"] });
	}
	async function view(path) {
		const url = await signedUrl("certificates", path);
		if (url) window.open(url, "_blank", "noopener");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pop-card p-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "text-2xl font-extrabold",
					children: [pending.length, " pending"]
				}), selected.size > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "success",
						size: "sm",
						onClick: () => review([...selected], "approved"),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {}),
							" Approve ",
							selected.size
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "destructive",
						size: "sm",
						onClick: () => review([...selected], "rejected"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {}), " Reject"]
					})]
				})]
			}),
			pending.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-muted-foreground",
				children: "All caught up! 🎉"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-4 space-y-3",
				children: pending.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex flex-wrap items-center gap-3 rounded-xl border-2 border-ink p-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
							checked: selected.has(c.id),
							onCheckedChange: (v) => {
								const s = new Set(selected);
								v ? s.add(c.id) : s.delete(c.id);
								setSelected(s);
							}
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-bold",
								children: c.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-xs text-muted-foreground",
								children: [
									names.get(c.student_id),
									" · ",
									c.category
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							size: "sm",
							variant: "outline",
							onClick: () => view(c.certificate_path),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, {}), " View"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							size: "sm",
							variant: "outline",
							onClick: () => openFile("certificates", c.certificate_path, `${c.title.replace(/[^\w.-]+/g, "_")}.${c.certificate_path.split(".").pop()}`),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {}), " Download"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							type: "number",
							min: 0,
							className: "w-20",
							value: points[c.id] ?? 10,
							onChange: (e) => setPoints({
								...points,
								[c.id]: Number(e.target.value)
							}),
							"aria-label": "Points"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "icon",
							variant: "success",
							onClick: () => review([c.id], "approved"),
							"aria-label": "Approve",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "icon",
							variant: "destructive",
							onClick: () => review([c.id], "rejected"),
							"aria-label": "Reject",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {})
						})
					]
				}, c.id))
			})
		]
	});
}
function HoursLedger() {
	const { user } = useAuth();
	const { data } = useDirectory();
	const qc = useQueryClient();
	const [student, setStudent] = (0, import_react.useState)("");
	const students = (data?.profiles ?? []).filter((p) => !p.isFaculty);
	async function log(e) {
		e.preventDefault();
		const form = e.currentTarget;
		const f = new FormData(form);
		const ids = student === "__all" ? students.map((s) => s.id) : [student];
		if (!ids[0]) {
			toast.error("Pick a student");
			return;
		}
		const rows = ids.map((id) => ({
			student_id: id,
			hours: Number(f.get("hours")),
			activity: String(f.get("activity")),
			logged_by: user.id
		}));
		const { error } = await supabase.from("activity_hours").insert(rows);
		if (error) {
			toast.error(error.message);
			return;
		}
		toast.success(`Logged for ${rows.length} student(s)`);
		form.reset();
		qc.invalidateQueries({ queryKey: ["directory"] });
	}
	async function setTarget(id, target_hours) {
		const { error } = await supabase.from("profiles").update({ target_hours }).eq("id", id);
		if (error) {
			toast.error(error.message);
			return;
		}
		qc.invalidateQueries({ queryKey: ["directory"] });
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-6 md:grid-cols-[340px_1fr]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: log,
			className: "pop-card h-fit space-y-3 p-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-xl font-extrabold",
					children: "Log hours"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Student" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
					className: "h-10 w-full rounded-md border-2 border-ink bg-card px-3",
					value: student,
					onChange: (e) => setStudent(e.target.value),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "",
							children: "Choose…"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "__all",
							children: "Everyone (batch)"
						}),
						students.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: s.id,
							children: s.full_name || s.id.slice(0, 8)
						}, s.id))
					]
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Activity" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					name: "activity",
					required: true,
					placeholder: "Plantation Drive volunteer"
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Hours" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					name: "hours",
					type: "number",
					step: "0.5",
					min: "0.5",
					required: true
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "submit",
					className: "w-full",
					children: "Add hours"
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "pop-card overflow-x-auto p-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-xl font-extrabold",
					children: "Students"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "mt-4 w-full text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: "border-b-2 border-ink text-left",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "py-2",
								children: "Name"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Dept" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Hours" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Required" })
						]
					}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: students.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: "border-b border-muted",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-2 font-semibold",
								children: s.full_name || "—"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: s.department || "—" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: s.hours >= s.target_hours ? "font-bold text-success" : "",
								children: s.hours
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								className: "rounded border-2 border-ink bg-card px-1",
								value: s.target_hours,
								onChange: (e) => setTarget(s.id, Number(e.target.value)),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: 60,
									children: "60"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: 120,
									children: "120"
								})]
							}) })
						]
					}, s.id)) })]
				}),
				students.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-muted-foreground",
					children: "No students have signed up yet."
				})
			]
		})]
	});
}
function Analytics() {
	const { data } = useDirectory();
	const committees = useQuery({
		queryKey: ["committees"],
		queryFn: async () => (await supabase.from("committees").select("*").order("name")).data ?? []
	});
	const students = (data?.profiles ?? []).filter((p) => !p.isFaculty);
	const done = students.filter((s) => s.hours >= s.target_hours).length;
	const claims = data?.claims ?? [];
	const stats = [
		{
			label: "Students",
			value: students.length,
			bg: "bg-card"
		},
		{
			label: "Hours complete",
			value: students.length ? `${Math.round(done / students.length * 100)}%` : "—",
			bg: "bg-accent"
		},
		{
			label: "Claims approved",
			value: claims.filter((c) => c.status === "approved").length,
			bg: "bg-success"
		},
		{
			label: "Claims pending",
			value: claims.filter((c) => c.status === "pending").length,
			bg: "bg-primary text-primary-foreground"
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
			children: stats.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `pop-card p-5 ${s.bg}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-xs font-bold uppercase",
					children: s.label
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "font-display text-4xl font-extrabold",
					children: s.value
				})]
			}, s.label))
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "pop-card p-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-xl font-extrabold",
				children: "Committee fill rate"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 space-y-3",
				children: committees.data?.map((c) => {
					const pct = Math.min(100, Math.round(c.members_count / Math.max(c.capacity, 1) * 100));
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex justify-between text-sm font-semibold",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: c.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [pct, "%"] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-3 overflow-hidden rounded-full border-2 border-ink bg-muted",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-full bg-primary",
							style: { width: `${pct}%` }
						})
					})] }, c.id);
				})
			})]
		})]
	});
}
function People() {
	const { user } = useAuth();
	const { data } = useDirectory();
	const qc = useQueryClient();
	async function toggle(id, makeFaculty) {
		if (makeFaculty) {
			const { error } = await supabase.from("user_roles").insert({
				user_id: id,
				role: "faculty"
			});
			if (error) {
				toast.error(error.message);
				return;
			}
		} else {
			const { error } = await supabase.from("user_roles").delete().eq("user_id", id).eq("role", "faculty");
			if (error) {
				toast.error(error.message);
				return;
			}
		}
		toast.success("Access updated");
		qc.invalidateQueries({ queryKey: ["directory"] });
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pop-card p-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-xl font-extrabold",
				children: "Faculty access"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted-foreground",
				children: "Faculty can verify claims, log hours and manage committees."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-4 divide-y-2 divide-muted",
				children: data?.profiles.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex items-center justify-between py-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 font-semibold",
						children: [
							p.full_name || p.id.slice(0, 8),
							" ",
							p.isFaculty && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "sticker bg-secondary text-secondary-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-3 w-3" }), "Faculty"]
							})
						]
					}), p.id !== user?.id && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "sm",
						variant: "outline",
						onClick: () => toggle(p.id, !p.isFaculty),
						children: p.isFaculty ? "Remove faculty" : "Make faculty"
					})]
				}, p.id))
			})
		]
	});
}
//#endregion
export { FacultyPage as component };
