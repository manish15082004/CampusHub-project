import { r as __toESM } from "../_runtime.mjs";
import { o as supabase } from "./client-RYQNx68x.mjs";
import { h as require_react, m as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { t as Button } from "./button-B94c7tYj.mjs";
import { n as Label, t as Input } from "./label-DBhFN3P4.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { r as useQueryClient, t as useQuery } from "../_libs/tanstack__react-query.mjs";
import { t as useAuth } from "./auth-7oGjulT7.mjs";
import { t as PageHeader } from "./PageHeader-lm9x8RiZ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/profile-BKPionjp.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ProfilePage() {
	const { user } = useAuth();
	const qc = useQueryClient();
	const [busy, setBusy] = (0, import_react.useState)(false);
	const { data: p } = useQuery({
		queryKey: ["my-profile", user?.id],
		enabled: !!user,
		queryFn: async () => (await supabase.from("profiles").select("*").eq("id", user.id).maybeSingle()).data
	});
	async function save(e) {
		e.preventDefault();
		const f = new FormData(e.currentTarget);
		setBusy(true);
		const { error } = await supabase.from("profiles").update({
			full_name: String(f.get("full_name")).trim(),
			roll_number: String(f.get("roll_number")).trim(),
			department: String(f.get("department")).trim(),
			year_of_study: String(f.get("year_of_study")),
			phone: String(f.get("phone")).trim()
		}).eq("id", user.id);
		setBusy(false);
		if (error) {
			toast.error(error.message);
			return;
		}
		toast.success("Profile saved");
		qc.invalidateQueries({ queryKey: ["my-profile"] });
	}
	async function changePassword(e) {
		e.preventDefault();
		const form = e.currentTarget;
		const f = new FormData(form);
		if ((await supabase.auth.signInWithPassword({
			email: user.email ?? "",
			password: String(f.get("current"))
		})).error) {
			toast.error("Current password is incorrect");
			return;
		}
		const { error } = await supabase.auth.updateUser({ password: String(f.get("password")) });
		if (error) {
			toast.error(error.message);
			return;
		}
		toast.success("Password changed");
		form.reset();
	}
	if (!p) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "p-10 text-muted-foreground",
		children: "Loading…"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		kicker: user?.email ?? "",
		title: "My Profile"
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto grid max-w-6xl gap-6 px-4 py-10 md:grid-cols-[1fr_340px]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: save,
			className: "pop-card space-y-3 p-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-xl font-extrabold",
					children: "Details"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Full name" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					name: "full_name",
					required: true,
					defaultValue: p.full_name
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Roll number" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						name: "roll_number",
						defaultValue: p.roll_number
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Year" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
						name: "year_of_study",
						defaultValue: p.year_of_study,
						className: "h-10 w-full rounded-md border-2 border-ink bg-card px-3",
						children: [
							"",
							"1st year",
							"2nd year",
							"3rd year",
							"4th year"
						].map((y) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: y,
							children: y || "—"
						}, y))
					})] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Department" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					name: "department",
					defaultValue: p.department
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Phone" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					name: "phone",
					type: "tel",
					defaultValue: p.phone
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "submit",
					disabled: busy,
					children: "Save changes"
				})
			]
		}, p.id), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: changePassword,
			className: "pop-card h-fit space-y-3 p-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-xl font-extrabold",
					children: "Change password"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Current password" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					name: "current",
					type: "password",
					required: true
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "New password" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					name: "password",
					type: "password",
					minLength: 6,
					required: true
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "submit",
					variant: "outline",
					children: "Update password"
				})
			]
		})]
	})] });
}
//#endregion
export { ProfilePage as component };
