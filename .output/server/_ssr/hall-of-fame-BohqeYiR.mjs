import { r as __toESM } from "../_runtime.mjs";
import { o as supabase } from "./client-RYQNx68x.mjs";
import { h as require_react, m as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { t as Button } from "./button-B94c7tYj.mjs";
import { n as Label, t as Input } from "./label-DBhFN3P4.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { r as useQueryClient, t as useQuery } from "../_libs/tanstack__react-query.mjs";
import { t as useAuth } from "./auth-7oGjulT7.mjs";
import { t as PageHeader } from "./PageHeader-lm9x8RiZ.mjs";
import { i as uploadFile, r as signedUrl } from "./storage-Cf3p6dKE.mjs";
import { c as Star, o as Trophy, p as Plus, s as Trash2 } from "../_libs/lucide-react.mjs";
import { i as DialogTitle, n as DialogContent, r as DialogHeader, t as Dialog } from "./dialog-CMjqLbbC.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/hall-of-fame-BohqeYiR.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Photo({ path, name }) {
	const [url, setUrl] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		signedUrl("hall-of-fame", path).then(setUrl);
	}, [path]);
	return url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		src: url,
		alt: `Photo of ${name}`,
		loading: "lazy",
		className: "mt-4 h-44 w-full rounded-lg border-2 border-ink object-cover"
	}) : null;
}
var COLORS = [
	"bg-primary text-primary-foreground",
	"bg-accent",
	"bg-secondary text-secondary-foreground",
	"bg-success",
	"bg-card"
];
function FamePage() {
	const { user, isFaculty } = useAuth();
	const qc = useQueryClient();
	const [open, setOpen] = (0, import_react.useState)(false);
	const { data = [] } = useQuery({
		queryKey: ["fame"],
		queryFn: async () => (await supabase.from("hall_of_fame").select("*").order("year", { ascending: false }).order("created_at", { ascending: false })).data ?? []
	});
	async function add(e) {
		e.preventDefault();
		const form = e.currentTarget;
		const f = new FormData(form);
		const photo = f.get("photo");
		let photo_path = null;
		if (photo && photo.size) {
			if (!photo.type.startsWith("image/") || photo.size > 5242880) {
				toast.error("Photo must be an image under 5MB");
				return;
			}
			try {
				photo_path = await uploadFile("hall-of-fame", user.id, photo);
			} catch (err) {
				toast.error(err instanceof Error ? err.message : "Photo upload failed");
				return;
			}
		}
		const { error } = await supabase.from("hall_of_fame").insert({
			photo_path,
			name: String(f.get("name")),
			achievement: String(f.get("achievement")),
			category: String(f.get("category")),
			detail: String(f.get("detail")),
			year: Number(f.get("year"))
		});
		if (error) {
			toast.error(error.message);
			return;
		}
		qc.invalidateQueries({ queryKey: ["fame"] });
		setOpen(false);
	}
	async function remove(id) {
		if (!confirm("Remove this honour?")) return;
		await supabase.from("hall_of_fame").delete().eq("id", id);
		qc.invalidateQueries({ queryKey: ["fame"] });
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			kicker: "Campus legends",
			title: "Hall of Fame",
			children: isFaculty && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				onClick: () => setOpen(true),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {}), " Add honour"]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mx-auto grid max-w-6xl gap-5 px-4 py-10 sm:grid-cols-2 lg:grid-cols-3",
			children: data.map((h, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `pop-card pop-lift relative p-6 ${COLORS[i % COLORS.length]} ${i % 2 ? "-rotate-1" : "rotate-1"}`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "sticker bg-card text-foreground",
							children: [
								h.category,
								" · ",
								h.year
							]
						}), i === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { className: "h-7 w-7" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "h-6 w-6" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-4 text-2xl font-extrabold",
						children: h.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 font-semibold",
						children: h.achievement
					}),
					h.detail && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm opacity-80",
						children: h.detail
					}),
					h.photo_path && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Photo, {
						path: h.photo_path,
						name: h.name
					}),
					isFaculty && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						"aria-label": "Remove",
						className: "absolute bottom-3 right-3 opacity-60 hover:opacity-100",
						onClick: () => remove(h.id),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
					})
				]
			}, h.id))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
			open,
			onOpenChange: setOpen,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
				className: "border-2 border-ink",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
					className: "font-display text-2xl",
					children: "Add to Hall of Fame"
				}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: add,
					className: "space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Name / Team" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							name: "name",
							required: true
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Achievement" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							name: "achievement",
							required: true
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Category" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								name: "category",
								className: "h-10 w-full rounded-md border-2 border-ink bg-card px-3",
								children: [
									"Academic",
									"Hackathon",
									"Sports",
									"Cultural"
								].map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: c }, c))
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Year" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								name: "year",
								type: "number",
								defaultValue: (/* @__PURE__ */ new Date()).getFullYear()
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Detail" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, { name: "detail" })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Photo (optional)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							name: "photo",
							type: "file",
							accept: "image/*"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "submit",
							className: "w-full",
							children: "Add"
						})
					]
				})]
			})
		})
	] });
}
//#endregion
export { FamePage as component };
