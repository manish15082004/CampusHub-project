import { r as __toESM } from "../_runtime.mjs";
import { o as supabase } from "./client-RYQNx68x.mjs";
import { h as require_react, m as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { t as Button } from "./button-B94c7tYj.mjs";
import { n as Label, t as Input } from "./label-DBhFN3P4.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { r as useQueryClient, t as useQuery } from "../_libs/tanstack__react-query.mjs";
import { t as useAuth } from "./auth-7oGjulT7.mjs";
import { t as PageHeader } from "./PageHeader-lm9x8RiZ.mjs";
import { i as uploadFile, n as openFile } from "./storage-Cf3p6dKE.mjs";
import { C as GraduationCap, E as Download, I as Award, T as Eye, a as Upload, s as Trash2, v as Lock } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/claims-B4GwfbLL.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var STATUS_STYLE = {
	pending: "bg-accent",
	approved: "bg-success",
	rejected: "bg-destructive text-destructive-foreground"
};
var FILTERS = [
	"all",
	"pending",
	"approved",
	"rejected"
];
var fileName = (title, path) => `${title.replace(/[^\w.-]+/g, "_")}.${path.split(".").pop() || "file"}`;
function CertificatesPage() {
	const [tab, setTab] = (0, import_react.useState)("mine");
	const { user } = useAuth();
	const { data: issuedCount = 0 } = useQuery({
		queryKey: ["issued-certificates", user?.id],
		enabled: !!user,
		queryFn: async () => (await supabase.from("issued_certificates").select("id").eq("student_id", user.id)).data?.length ?? 0
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		kicker: "Your records",
		title: "Certificates",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex rounded-full border-2 border-ink bg-card p-0.5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				onClick: () => setTab("mine"),
				className: `rounded-full px-3 py-1 text-sm font-bold ${tab === "mine" ? "bg-ink text-paper" : ""}`,
				children: "My uploads"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				onClick: () => setTab("issued"),
				className: `rounded-full px-3 py-1 text-sm font-bold ${tab === "issued" ? "bg-ink text-paper" : ""}`,
				children: ["From faculty", issuedCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "ml-1 rounded-full bg-primary px-1.5 text-xs text-primary-foreground",
					children: issuedCount
				})]
			})]
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mx-auto max-w-6xl px-4 py-10",
		children: tab === "mine" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MyUploads, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IssuedByFaculty, {})
	})] });
}
/** Section 1: certificates the student uploads themselves, verified by faculty. */
function MyUploads() {
	const { user } = useAuth();
	const qc = useQueryClient();
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [filter, setFilter] = (0, import_react.useState)("all");
	const { data = [] } = useQuery({
		queryKey: ["my-claims", user?.id],
		enabled: !!user,
		queryFn: async () => (await supabase.from("achievement_claims").select("*").eq("student_id", user.id).order("created_at", { ascending: false })).data ?? []
	});
	async function submit(e) {
		e.preventDefault();
		const form = e.currentTarget;
		const f = new FormData(form);
		const file = f.get("certificate");
		if (!file || !file.size) {
			toast.error("Attach your certificate");
			return;
		}
		if (file.size > 10485760) {
			toast.error("File must be under 10MB");
			return;
		}
		setBusy(true);
		try {
			const path = await uploadFile("certificates", user.id, file);
			const { error } = await supabase.from("achievement_claims").insert({
				student_id: user.id,
				title: String(f.get("title")),
				category: String(f.get("category")),
				event_date: String(f.get("event_date")) || null,
				certificate_path: path
			});
			if (error) throw error;
			toast.success("Submitted for verification");
			form.reset();
			qc.invalidateQueries({ queryKey: ["my-claims"] });
		} catch (err) {
			toast.error(err instanceof Error ? err.message : "Upload failed");
		} finally {
			setBusy(false);
		}
	}
	async function withdraw(id) {
		if (!confirm("Withdraw this pending submission?")) return;
		const { error } = await supabase.from("achievement_claims").delete().eq("id", id);
		if (error) {
			toast.error(error.message);
			return;
		}
		toast.success("Submission withdrawn");
		qc.invalidateQueries({ queryKey: ["my-claims"] });
	}
	const points = data.filter((c) => c.status === "approved").reduce((s, c) => s + c.points, 0);
	const shown = data.filter((c) => filter === "all" || c.status === filter);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-6 md:grid-cols-[380px_1fr]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: submit,
			className: "pop-card h-fit space-y-3 p-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-xl font-extrabold",
					children: "Upload a certificate"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted-foreground",
					children: [
						"Faculty will verify it and award points. You currently have ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: points }),
						" points."
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "What did you achieve?" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					name: "title",
					required: true,
					placeholder: "2nd place, Inter-college Hackathon"
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Category" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
						name: "category",
						className: "h-10 w-full rounded-md border-2 border-ink bg-card px-3",
						children: [
							"Hackathon",
							"Cultural",
							"Sports",
							"Paper / Research",
							"Other"
						].map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: c }, c))
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Date" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						name: "event_date",
						type: "date"
					})] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Certificate (image or PDF)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					name: "certificate",
					type: "file",
					accept: "image/*,application/pdf",
					required: true
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					type: "submit",
					className: "w-full",
					disabled: busy,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, {}),
						" ",
						busy ? "Uploading…" : "Submit for review"
					]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "pop-card p-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-xl font-extrabold",
						children: "Your uploads"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap gap-1",
						children: FILTERS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => setFilter(s),
							className: `sticker capitalize ${filter === s ? "bg-ink text-paper" : "bg-card"}`,
							children: [s, s !== "all" && ` (${data.filter((c) => c.status === s).length})`]
						}, s))
					})]
				}),
				shown.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-muted-foreground",
					children: data.length === 0 ? "Nothing submitted yet." : "Nothing in this filter."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-4 space-y-3",
					children: shown.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex flex-wrap items-center justify-between gap-3 rounded-xl border-2 border-ink p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-bold",
									children: c.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-xs text-muted-foreground",
									children: [c.category, c.event_date ? ` · ${c.event_date}` : ""]
								}),
								c.reviewer_note && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-xs text-muted-foreground",
									children: [
										"Faculty: “",
										c.reviewer_note,
										"”"
									]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex shrink-0 flex-wrap items-center gap-2",
							children: [
								c.status === "approved" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-display text-lg font-extrabold",
									children: ["+", c.points]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `sticker ${STATUS_STYLE[c.status]}`,
									children: c.status
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "icon",
									variant: "outline",
									"aria-label": "View file",
									onClick: () => openFile("certificates", c.certificate_path),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, {})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "icon",
									variant: "outline",
									"aria-label": "Download file",
									onClick: () => openFile("certificates", c.certificate_path, fileName(c.title, c.certificate_path)),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {})
								}),
								c.status === "pending" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "icon",
									variant: "ghost",
									"aria-label": "Withdraw submission",
									onClick: () => withdraw(c.id),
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
/** Section 2: e-certificates uploaded by faculty. Read-only for the student: view and download only. */
function IssuedByFaculty() {
	const { user } = useAuth();
	const { data = [], isLoading } = useQuery({
		queryKey: ["issued-list", user?.id],
		enabled: !!user,
		queryFn: async () => (await supabase.from("issued_certificates").select("*").eq("student_id", user.id).order("created_at", { ascending: false })).data ?? []
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mb-5 flex items-center gap-2 text-sm text-muted-foreground",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "h-4 w-4" }), " Issued by faculty. You can view and download these; only faculty can change them."]
		}),
		!isLoading && data.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "pop-card p-6 text-muted-foreground",
			children: "No certificates have been issued to you yet."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-5 sm:grid-cols-2 lg:grid-cols-3",
			children: data.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pop-card flex flex-col p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "grid h-10 w-10 place-items-center rounded-full border-2 border-ink bg-accent",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, { className: "h-5 w-5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "sticker bg-success",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "h-3 w-3" }), " Issued"]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "mt-3 text-lg font-extrabold",
						children: c.title
					}),
					c.note && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 flex-1 text-sm text-muted-foreground",
						children: c.note
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-1 text-xs text-muted-foreground",
						children: new Date(c.created_at).toLocaleDateString()
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 flex gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							size: "sm",
							variant: "outline",
							onClick: () => openFile("certificates", c.file_path),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, {}), " View"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							size: "sm",
							onClick: () => openFile("certificates", c.file_path, fileName(c.title, c.file_path)),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {}), " Download"]
						})]
					})
				]
			}, c.id))
		})
	] });
}
//#endregion
export { CertificatesPage as component };
