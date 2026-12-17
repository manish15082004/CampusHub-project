import { r as __toESM } from "../_runtime.mjs";
import { o as supabase } from "./client-RYQNx68x.mjs";
import { h as require_react, m as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { n as cn, t as Button } from "./button-B94c7tYj.mjs";
import { n as Label, t as Input } from "./label-DBhFN3P4.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { r as useQueryClient, t as useQuery } from "../_libs/tanstack__react-query.mjs";
import { t as useAuth } from "./auth-7oGjulT7.mjs";
import { t as PageHeader } from "./PageHeader-lm9x8RiZ.mjs";
import { _ as Mail, b as Inbox, m as Pencil, p as Plus } from "../_libs/lucide-react.mjs";
import { t as Textarea } from "./textarea-BgFAr9Q9.mjs";
import { i as DialogTitle, n as DialogContent, r as DialogHeader, t as Dialog } from "./dialog-CMjqLbbC.mjs";
import { n as ApplyDialog, r as useCommitteeMembership, t as ApplicationsDialog } from "./CommitteeApply-D0-JReJb.mjs";
import { n as SwitchThumb, t as Switch$1 } from "../_libs/radix-ui__react-switch.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/committees-BjhEkyIu.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Switch = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch$1, {
	className: cn("peer inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=unchecked]:bg-input", className),
	...props,
	ref,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SwitchThumb, { className: cn("pointer-events-none block h-4 w-4 rounded-full bg-background shadow-lg ring-0 transition-transform data-[state=checked]:translate-x-4 data-[state=unchecked]:translate-x-0") })
}));
Switch.displayName = Switch$1.displayName;
var CATS = [
	"All",
	"Technical",
	"Cultural",
	"Social",
	"Sports",
	"Club"
];
function CommitteesPage() {
	const { user, isFaculty } = useAuth();
	const { data: mem } = useCommitteeMembership(user?.id);
	const [applying, setApplying] = (0, import_react.useState)(null);
	const [reviewing, setReviewing] = (0, import_react.useState)(null);
	const qc = useQueryClient();
	const [cat, setCat] = (0, import_react.useState)("All");
	const [editing, setEditing] = (0, import_react.useState)(null);
	const { data = [] } = useQuery({
		queryKey: ["committees"],
		queryFn: async () => (await supabase.from("committees").select("*").order("name")).data ?? []
	});
	(0, import_react.useEffect)(() => {
		const ch = supabase.channel("committees-live").on("postgres_changes", {
			event: "*",
			schema: "public",
			table: "committees"
		}, () => qc.invalidateQueries({ queryKey: ["committees"] })).subscribe();
		return () => {
			supabase.removeChannel(ch);
		};
	}, [qc]);
	const list = data.filter((c) => cat === "All" || c.category === cat);
	const openTotal = data.reduce((s, c) => s + (c.recruiting ? Math.max(c.capacity - c.members_count, 0) : 0), 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			kicker: `${openTotal} open slots · live`,
			title: "Committee Directory",
			children: isFaculty && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				onClick: () => setEditing({
					category: "Technical",
					capacity: 20,
					members_count: 0,
					recruiting: true
				}),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {}), " Add committee"]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-4 py-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mb-6 flex flex-wrap gap-2",
				children: CATS.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: () => setCat(c),
					className: `sticker ${cat === c ? "bg-ink text-paper" : "bg-card"}`,
					children: c
				}, c))
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-5 md:grid-cols-2 lg:grid-cols-3",
				children: list.map((c) => {
					const open = Math.max(c.capacity - c.members_count, 0);
					const pct = Math.min(100, Math.round(c.members_count / Math.max(c.capacity, 1) * 100));
					const isOpen = c.recruiting && open > 0;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "pop-card flex flex-col p-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "sticker bg-muted",
									children: c.category
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `sticker ${isOpen ? "bg-success" : "bg-destructive text-destructive-foreground"}`,
									children: isOpen ? "Recruiting" : "Closed"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-3 text-xl font-extrabold",
								children: c.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 flex-1 text-sm text-muted-foreground",
								children: c.description
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-between text-sm font-bold",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										c.members_count,
										"/",
										c.capacity,
										" members"
									] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-primary",
										children: [open, " slots open"]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-1 h-3 overflow-hidden rounded-full border-2 border-ink bg-muted",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "h-full bg-secondary",
										style: { width: `${pct}%` }
									})
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 flex flex-wrap items-center justify-between gap-2",
								children: [c.contact && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: `mailto:${c.contact}`,
									className: "flex items-center gap-1 text-sm font-semibold text-secondary hover:underline",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "h-4 w-4" }), "Contact"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap gap-2",
									children: [
										user && !isFaculty && !mem?.heads.has(c.id) && (mem?.apps.get(c.id) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `sticker ${mem.apps.get(c.id) === "accepted" ? "bg-success" : "bg-muted"}`,
											children: mem.apps.get(c.id) === "accepted" ? "Member" : mem.apps.get(c.id)
										}) : isOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "sm",
											onClick: () => setApplying(c),
											children: "Apply"
										})),
										(isFaculty || mem?.heads.has(c.id)) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											size: "sm",
											variant: "outline",
											onClick: () => setReviewing(c),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Inbox, {}), " Applications"]
										}),
										(isFaculty || mem?.heads.has(c.id)) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											size: "sm",
											variant: "outline",
											onClick: () => setEditing(c),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, {}), " Edit"]
										})
									]
								})]
							})
						]
					}, c.id);
				})
			})]
		}),
		editing && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CommitteeDialog, {
			value: editing,
			headOnly: !isFaculty,
			onClose: () => setEditing(null)
		}),
		applying && user && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ApplyDialog, {
			committee: applying,
			userId: user.id,
			onClose: () => setApplying(null)
		}),
		reviewing && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ApplicationsDialog, {
			committee: reviewing,
			onClose: () => setReviewing(null)
		})
	] });
}
function CommitteeDialog({ value, headOnly, onClose }) {
	const [v, setV] = (0, import_react.useState)(value);
	const qc = useQueryClient();
	async function save(e) {
		e.preventDefault();
		const payload = headOnly ? {
			description: v.description ?? "",
			recruiting: !!v.recruiting,
			contact: v.contact ?? "",
			updated_at: (/* @__PURE__ */ new Date()).toISOString()
		} : {
			name: v.name ?? "",
			category: v.category ?? "Club",
			description: v.description ?? "",
			capacity: Number(v.capacity ?? 0),
			members_count: Number(v.members_count ?? 0),
			recruiting: !!v.recruiting,
			contact: v.contact ?? "",
			updated_at: (/* @__PURE__ */ new Date()).toISOString()
		};
		const { error } = v.id ? await supabase.from("committees").update(payload).eq("id", v.id) : await supabase.from("committees").insert({
			name: v.name ?? "",
			...payload
		});
		if (error) {
			toast.error(error.message);
			return;
		}
		qc.invalidateQueries({ queryKey: ["committees"] });
		toast.success("Saved");
		onClose();
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: true,
		onOpenChange: (o) => !o && onClose(),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "border-2 border-ink",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
				className: "font-display text-2xl",
				children: v.id ? "Edit committee" : "New committee"
			}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: save,
				className: "space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Name" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						required: true,
						disabled: headOnly,
						value: v.name ?? "",
						onChange: (e) => setV({
							...v,
							name: e.target.value
						})
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Category" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
						disabled: headOnly,
						className: "h-10 w-full rounded-md border-2 border-ink bg-card px-3",
						value: v.category ?? "Club",
						onChange: (e) => setV({
							...v,
							category: e.target.value
						}),
						children: CATS.slice(1).map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: c }, c))
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Description" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
						value: v.description ?? "",
						onChange: (e) => setV({
							...v,
							description: e.target.value
						})
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Capacity" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							type: "number",
							min: 0,
							disabled: headOnly,
							value: v.capacity ?? 0,
							onChange: (e) => setV({
								...v,
								capacity: Number(e.target.value)
							})
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Members" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							type: "number",
							min: 0,
							disabled: headOnly,
							value: v.members_count ?? 0,
							onChange: (e) => setV({
								...v,
								members_count: Number(e.target.value)
							})
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Contact email" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						value: v.contact ?? "",
						onChange: (e) => setV({
							...v,
							contact: e.target.value
						})
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex items-center gap-3 font-semibold",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
							checked: !!v.recruiting,
							onCheckedChange: (c) => setV({
								...v,
								recruiting: c
							})
						}), " Accepting applications"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "submit",
						className: "w-full",
						children: "Save"
					})
				]
			})]
		})
	});
}
//#endregion
export { CommitteesPage as component };
