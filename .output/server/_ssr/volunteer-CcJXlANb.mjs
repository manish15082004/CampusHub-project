import { o as supabase } from "./client-RYQNx68x.mjs";
import { m as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { t as Button } from "./button-B94c7tYj.mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { r as useQueryClient, t as useQuery } from "../_libs/tanstack__react-query.mjs";
import { t as useAuth } from "./auth-7oGjulT7.mjs";
import { t as PageHeader } from "./PageHeader-lm9x8RiZ.mjs";
import { D as Clock, S as HandHeart, n as Users } from "../_libs/lucide-react.mjs";
import { t as Countdown } from "./Countdown-NxnuQEeu.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/volunteer-CcJXlANb.js
var import_jsx_runtime = require_jsx_runtime();
var STATUS_LABEL = {
	applied: "Registered — awaiting selection",
	selected: "Selected! Upload proof after the event",
	not_selected: "Not selected this time",
	submitted: "Proof submitted — under review",
	completed: "Completed",
	rejected: "Proof rejected"
};
function VolunteerPage() {
	const { user, isFaculty } = useAuth();
	const qc = useQueryClient();
	const { data } = useQuery({
		queryKey: ["drives", user?.id],
		queryFn: async () => {
			const [d, c, mine] = await Promise.all([
				supabase.from("volunteer_drives").select("*, events(title, event_date, venue)").order("deadline"),
				supabase.rpc("drive_counts"),
				user ? supabase.from("volunteer_applications").select("drive_id,status").eq("student_id", user.id) : Promise.resolve({ data: [] })
			]);
			const counts = new Map((c.data ?? []).map((x) => [x.drive_id, x]));
			const myStatus = new Map((mine.data ?? []).map((x) => [x.drive_id, x.status]));
			return (d.data ?? []).map((x) => ({
				...x,
				applied: counts.get(x.id)?.applied ?? 0,
				selected: counts.get(x.id)?.selected ?? 0,
				my: myStatus.get(x.id)
			}));
		}
	});
	async function apply(driveId) {
		const { error } = await supabase.from("volunteer_applications").insert({
			drive_id: driveId,
			student_id: user.id
		});
		if (error) {
			toast.error(error.message.includes("closed") ? "Registration has closed" : error.message);
			return;
		}
		toast.success("You're registered! We'll let you know if you're selected.");
		qc.invalidateQueries({ queryKey: ["drives"] });
	}
	async function withdraw(driveId) {
		await supabase.from("volunteer_applications").delete().eq("drive_id", driveId).eq("student_id", user.id);
		qc.invalidateQueries({ queryKey: ["drives"] });
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		kicker: "Earn activity hours",
		title: "Volunteer Drives",
		children: isFaculty && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			asChild: true,
			variant: "secondary",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/faculty",
				children: "Create a drive"
			})
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto grid max-w-6xl gap-5 px-4 py-10 md:grid-cols-2",
		children: [data?.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-muted-foreground",
			children: "No volunteer drives yet. Check back soon!"
		}), data?.map((d) => {
			const open = new Date(d.deadline).getTime() > Date.now();
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pop-card flex flex-col p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Countdown, { to: d.deadline }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "sticker bg-success",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-3 w-3" }),
								Number(d.default_hours),
								" hrs"
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-3 text-2xl font-extrabold",
						children: d.title
					}),
					d.events && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm font-semibold text-secondary",
						children: [
							"For: ",
							d.events.title,
							" · ",
							d.events.event_date
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 flex-1 text-muted-foreground",
						children: d.description
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 flex items-center gap-4 text-sm font-bold",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex items-center gap-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "h-4 w-4" }),
								d.slots,
								" volunteers needed"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-muted-foreground",
							children: [d.applied, " registered"]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4",
						children: !user ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "outline",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/auth",
								children: "Sign in to register"
							})
						}) : isFaculty ? null : d.my ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "sticker bg-muted",
									children: STATUS_LABEL[d.my]
								}),
								d.my === "applied" && open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "sm",
									variant: "ghost",
									onClick: () => withdraw(d.id),
									children: "Withdraw"
								}),
								d.my === "selected" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "sm",
									asChild: true,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/hours",
										children: "Upload proof"
									})
								})
							]
						}) : open ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							onClick: () => apply(d.id),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HandHeart, {}), " Register as volunteer"]
						}) : null
					})
				]
			}, d.id);
		})]
	})] });
}
//#endregion
export { VolunteerPage as component };
