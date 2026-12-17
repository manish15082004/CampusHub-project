import { r as __toESM } from "../_runtime.mjs";
import { o as supabase } from "./client-RYQNx68x.mjs";
import { h as require_react, m as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { t as Button } from "./button-B94c7tYj.mjs";
import { n as Label, t as Input } from "./label-DBhFN3P4.mjs";
import { h as Outlet } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { r as useQueryClient, t as useQuery } from "../_libs/tanstack__react-query.mjs";
import { t as useAuth } from "./auth-7oGjulT7.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/route-Cj63d42i.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Gate() {
	const { user, isFaculty, rolesLoaded } = useAuth();
	const { data: profile, isLoading } = useQuery({
		queryKey: ["my-profile", user?.id],
		enabled: !!user,
		queryFn: async () => (await supabase.from("profiles").select("*").eq("id", user.id).maybeSingle()).data
	});
	if (!user || isLoading || !rolesLoaded) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "p-10 text-muted-foreground",
		children: "Loading…"
	});
	if (!isFaculty && profile && !profile.onboarded) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Onboarding, { profile });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {});
}
function Onboarding({ profile }) {
	const qc = useQueryClient();
	const [busy, setBusy] = (0, import_react.useState)(false);
	async function save(e) {
		e.preventDefault();
		const f = new FormData(e.currentTarget);
		setBusy(true);
		const { error } = await supabase.from("profiles").update({
			full_name: String(f.get("full_name")).trim(),
			roll_number: String(f.get("roll_number")).trim(),
			department: String(f.get("department")).trim(),
			year_of_study: String(f.get("year_of_study")),
			phone: String(f.get("phone")).trim(),
			onboarded: true
		}).eq("id", profile.id);
		setBusy(false);
		if (error) {
			toast.error(error.message);
			return;
		}
		toast.success("Profile complete — welcome!");
		qc.invalidateQueries({ queryKey: ["my-profile"] });
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "dot-grid flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-12",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: save,
			className: "pop-card w-full max-w-lg space-y-4 p-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "sticker bg-accent",
					children: "Step 2 of 2"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-3xl font-extrabold",
					children: "Tell us about you"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: "Faculty use these details to select volunteers and credit your hours."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Full name" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					name: "full_name",
					required: true,
					defaultValue: profile.full_name
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Roll number" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						name: "roll_number",
						required: true
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Year" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
						name: "year_of_study",
						required: true,
						className: "h-10 w-full rounded-md border-2 border-ink bg-card px-3",
						children: [
							"1st year",
							"2nd year",
							"3rd year",
							"4th year"
						].map((y) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: y }, y))
					})] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Department" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					name: "department",
					required: true,
					defaultValue: profile.department
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Phone" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					name: "phone",
					type: "tel",
					required: true
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "submit",
					className: "w-full",
					disabled: busy,
					children: busy ? "Saving…" : "Finish & enter dashboard"
				})
			]
		})
	});
}
//#endregion
export { Gate as component };
