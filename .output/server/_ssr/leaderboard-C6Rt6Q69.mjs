import { r as __toESM } from "../_runtime.mjs";
import { o as supabase } from "./client-RYQNx68x.mjs";
import { h as require_react, m as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { t as useQuery } from "../_libs/tanstack__react-query.mjs";
import { t as useAuth } from "./auth-7oGjulT7.mjs";
import { t as PageHeader } from "./PageHeader-lm9x8RiZ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/leaderboard-C6Rt6Q69.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/** Badges earned from total activity hours and achievement points. */
function badgesFor(hours, points, target = 60) {
	const b = [];
	if (hours >= 10) b.push({
		label: "Getting Started",
		emoji: "🌱"
	});
	if (hours >= 30) b.push({
		label: "Halfway Hero",
		emoji: "⚡"
	});
	if (hours >= target) b.push({
		label: "Requirement Done",
		emoji: "🎓"
	});
	if (hours >= 100) b.push({
		label: "Century Club",
		emoji: "💯"
	});
	if (points >= 50) b.push({
		label: "Achiever",
		emoji: "🏅"
	});
	if (points >= 150) b.push({
		label: "Campus Legend",
		emoji: "🏆"
	});
	return b;
}
function LeaderboardPage() {
	const { user } = useAuth();
	const [sort, setSort] = (0, import_react.useState)("points");
	const { data = [] } = useQuery({
		queryKey: ["leaderboard"],
		queryFn: async () => (await supabase.rpc("leaderboard")).data ?? []
	});
	const rows = [...data].sort((a, b) => sort === "points" ? b.points - a.points || Number(b.hours) - Number(a.hours) : Number(b.hours) - Number(a.hours));
	const medal = [
		"bg-accent",
		"bg-muted",
		"bg-primary text-primary-foreground"
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		kicker: "Who's leading",
		title: "Leaderboard",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex rounded-full border-2 border-ink bg-card p-0.5",
			children: ["points", "hours"].map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				onClick: () => setSort(v),
				className: `rounded-full px-3 py-1 text-sm font-bold capitalize ${sort === v ? "bg-ink text-paper" : ""}`,
				children: v
			}, v))
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-4xl px-4 py-10",
		children: [rows.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-muted-foreground",
			children: "No students on the board yet."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
			className: "space-y-3",
			children: rows.map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: `pop-card flex items-center gap-4 p-4 ${r.student_id === user?.id ? "ring-4 ring-secondary" : ""}`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: `grid h-12 w-12 shrink-0 place-items-center rounded-full border-2 border-ink font-display text-xl font-extrabold ${medal[i] ?? "bg-card"}`,
						children: i + 1
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "font-bold",
								children: [
									r.full_name || "Student",
									" ",
									r.student_id === user?.id && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs text-secondary",
										children: "(you)"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs text-muted-foreground",
								children: r.department
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-1 flex flex-wrap gap-1",
								children: badgesFor(Number(r.hours), r.points).map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									title: b.label,
									children: b.emoji
								}, b.label))
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-right",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-display text-2xl font-extrabold",
							children: sort === "points" ? r.points : Number(r.hours)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-xs font-bold uppercase text-muted-foreground",
							children: sort
						})]
					})
				]
			}, r.student_id))
		})]
	})] });
}
//#endregion
export { LeaderboardPage as component };
