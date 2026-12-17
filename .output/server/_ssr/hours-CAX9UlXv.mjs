import { r as __toESM } from "../_runtime.mjs";
import { o as supabase } from "./client-RYQNx68x.mjs";
import { h as require_react, m as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { t as Button } from "./button-B94c7tYj.mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { r as useQueryClient, t as useQuery } from "../_libs/tanstack__react-query.mjs";
import { t as useAuth } from "./auth-7oGjulT7.mjs";
import { t as PageHeader } from "./PageHeader-lm9x8RiZ.mjs";
import { i as uploadFile } from "./storage-Cf3p6dKE.mjs";
import { M as Camera, v as Lock, y as LoaderCircle } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/hours-CAX9UlXv.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ProgressRing({ value, target, size = 220 }) {
	const stroke = 22;
	const r = (size - stroke) / 2;
	const c = 2 * Math.PI * r;
	const pct = Math.min(1, value / Math.max(target, 1));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative",
		style: {
			width: size,
			height: size
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			width: size,
			height: size,
			className: "-rotate-90",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: size / 2,
					cy: size / 2,
					r,
					fill: "none",
					strokeWidth: 26,
					className: "stroke-ink"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: size / 2,
					cy: size / 2,
					r,
					fill: "none",
					strokeWidth: stroke,
					className: "stroke-muted"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: size / 2,
					cy: size / 2,
					r,
					fill: "none",
					strokeWidth: stroke,
					strokeLinecap: "round",
					strokeDasharray: c,
					strokeDashoffset: c * (1 - pct),
					className: "stroke-primary transition-all duration-700"
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "absolute inset-0 grid place-items-center text-center",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "font-display text-5xl font-extrabold",
				children: value
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "text-sm font-bold text-muted-foreground",
				children: [
					"of ",
					target,
					" hrs"
				]
			})] })
		})]
	});
}
var STYLE = {
	applied: "bg-muted",
	selected: "bg-accent",
	not_selected: "bg-muted",
	submitted: "bg-secondary text-secondary-foreground",
	completed: "bg-success",
	rejected: "bg-destructive text-destructive-foreground"
};
var LABEL = {
	applied: "Awaiting selection",
	selected: "Selected",
	not_selected: "Not selected",
	submitted: "Under review",
	completed: "Hours credited",
	rejected: "Proof rejected"
};
function MyVolunteering({ userId }) {
	const qc = useQueryClient();
	const [busy, setBusy] = (0, import_react.useState)(null);
	const { data = [] } = useQuery({
		queryKey: ["my-volunteering", userId],
		queryFn: async () => (await supabase.from("volunteer_applications").select("*, volunteer_drives(title, default_hours)").eq("student_id", userId).order("created_at", { ascending: false })).data ?? []
	});
	(0, import_react.useEffect)(() => {
		const ch = supabase.channel("my-vol").on("postgres_changes", {
			event: "*",
			schema: "public",
			table: "volunteer_applications",
			filter: `student_id=eq.${userId}`
		}, () => {
			qc.invalidateQueries({ queryKey: ["my-volunteering"] });
			qc.invalidateQueries({ queryKey: ["my-hours"] });
		}).subscribe();
		return () => {
			supabase.removeChannel(ch);
		};
	}, [userId, qc]);
	async function upload(id, file) {
		if (!file) return;
		if (!file.type.startsWith("image/")) {
			toast.error("Please upload an image");
			return;
		}
		if (file.size > 10485760) {
			toast.error("Image must be under 10MB");
			return;
		}
		setBusy(id);
		try {
			const path = await uploadFile("proofs", userId, file);
			const { error } = await supabase.from("volunteer_applications").update({
				proof_path: path,
				status: "submitted"
			}).eq("id", id);
			if (error) throw error;
			toast.success("Proof uploaded — admin will review and credit your hours");
			qc.invalidateQueries({ queryKey: ["my-volunteering"] });
		} catch (e) {
			toast.error(e instanceof Error ? e.message : "Upload failed");
		} finally {
			setBusy(null);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pop-card p-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-2xl font-extrabold",
					children: "My volunteering"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/volunteer",
					className: "text-sm font-semibold text-secondary hover:underline",
					children: "Find drives →"
				})]
			}),
			data.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-muted-foreground",
				children: "You haven't registered for any drives yet."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-4 space-y-3",
				children: data.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "rounded-xl border-2 border-ink p-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-bold",
								children: a.volunteer_drives?.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: `sticker ${STYLE[a.status]}`,
								children: [LABEL[a.status], a.status === "completed" && ` · +${Number(a.hours_awarded)}h`]
							})]
						}),
						a.reviewer_note && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-xs text-muted-foreground",
							children: [
								"Admin: “",
								a.reviewer_note,
								"”"
							]
						}),
						(a.status === "selected" || a.status === "submitted" || a.status === "rejected") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "mt-3 inline-flex",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: a.status === "submitted" ? "outline" : "default",
								asChild: true,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [busy === a.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, {}), a.status === "selected" ? "Upload event photo" : a.status === "rejected" ? "Upload a new photo" : "Replace photo"] })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "file",
								accept: "image/*",
								className: "hidden",
								onChange: (e) => upload(a.id, e.target.files?.[0])
							})]
						})
					]
				}, a.id))
			})
		]
	});
}
function HoursPage() {
	const { user } = useAuth();
	const { data } = useQuery({
		queryKey: ["my-hours", user?.id],
		enabled: !!user,
		queryFn: async () => {
			const [p, h, c] = await Promise.all([
				supabase.from("profiles").select("*").eq("id", user.id).maybeSingle(),
				supabase.from("activity_hours").select("*").eq("student_id", user.id).order("created_at", { ascending: false }),
				supabase.from("achievement_claims").select("points").eq("student_id", user.id).eq("status", "approved")
			]);
			return {
				profile: p.data,
				hours: h.data ?? [],
				points: (c.data ?? []).reduce((s, x) => s + x.points, 0)
			};
		}
	});
	const total = (data?.hours ?? []).reduce((s, h) => s + Number(h.hours), 0);
	const target = data?.profile?.target_hours ?? 60;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		kicker: "Activity ledger",
		title: `Hey ${data?.profile?.full_name?.split(" ")[0] || "there"} 👋`
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto grid max-w-6xl gap-6 px-4 py-10 md:grid-cols-[320px_1fr]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pop-card flex flex-col items-center p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgressRing, {
						value: Math.round(total * 10) / 10,
						target
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-center text-sm font-semibold",
						children: total >= target ? "🎉 Requirement complete!" : `${Math.max(target - total, 0)} hours to go`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2 flex items-center gap-1 text-xs text-muted-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "h-3 w-3" }), " Only faculty can update hours"]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pop-card bg-accent p-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-sm font-bold uppercase",
					children: "Achievement points"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "font-display text-5xl font-extrabold",
					children: data?.points ?? 0
				})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-6",
			children: [user && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MyVolunteering, { userId: user.id }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pop-card p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-2xl font-extrabold",
						children: "Hours history"
					}),
					data?.hours.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-muted-foreground",
						children: "No hours yet. Volunteer at a drive and upload your photo to earn hours."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-4 divide-y-2 divide-muted",
						children: data?.hours.map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-center justify-between py-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-semibold",
								children: h.activity
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs text-muted-foreground",
								children: new Date(h.created_at).toLocaleDateString()
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "sticker bg-secondary text-secondary-foreground",
								children: [
									"+",
									Number(h.hours),
									" h"
								]
							})]
						}, h.id))
					})
				]
			})]
		})]
	})] });
}
//#endregion
export { HoursPage as component };
