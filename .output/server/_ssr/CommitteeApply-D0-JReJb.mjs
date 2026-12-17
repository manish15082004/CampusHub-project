import { r as __toESM } from "../_runtime.mjs";
import { o as supabase } from "./client-RYQNx68x.mjs";
import { h as require_react, m as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { t as Button } from "./button-B94c7tYj.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { r as useQueryClient, t as useQuery } from "../_libs/tanstack__react-query.mjs";
import { j as Check, t as X } from "../_libs/lucide-react.mjs";
import { t as Textarea } from "./textarea-BgFAr9Q9.mjs";
import { i as DialogTitle, n as DialogContent, r as DialogHeader, t as Dialog } from "./dialog-CMjqLbbC.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/CommitteeApply-D0-JReJb.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function useCommitteeMembership(userId) {
	return useQuery({
		queryKey: ["committee-membership", userId],
		enabled: !!userId,
		queryFn: async () => {
			const [apps, heads] = await Promise.all([supabase.from("committee_applications").select("committee_id,status").eq("student_id", userId), supabase.from("committee_heads").select("committee_id").eq("user_id", userId)]);
			return {
				apps: new Map((apps.data ?? []).map((a) => [a.committee_id, a.status])),
				heads: new Set((heads.data ?? []).map((h) => h.committee_id))
			};
		}
	});
}
function ApplyDialog({ committee, userId, onClose }) {
	const qc = useQueryClient();
	const [msg, setMsg] = (0, import_react.useState)("");
	async function apply() {
		const { error } = await supabase.from("committee_applications").insert({
			committee_id: committee.id,
			student_id: userId,
			message: msg.trim().slice(0, 1e3)
		});
		if (error) {
			toast.error(error.message);
			return;
		}
		toast.success("Application sent!");
		qc.invalidateQueries({ queryKey: ["committee-membership"] });
		onClose();
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: true,
		onOpenChange: (o) => !o && onClose(),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "border-2 border-ink",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
					className: "font-display text-2xl",
					children: ["Join ", committee.name]
				}) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
					placeholder: "Why do you want to join? Any skills to share?",
					value: msg,
					maxLength: 1e3,
					onChange: (e) => setMsg(e.target.value)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: apply,
					children: "Send application"
				})
			]
		})
	});
}
function ApplicationsDialog({ committee, onClose }) {
	const qc = useQueryClient();
	const { data = [] } = useQuery({
		queryKey: ["committee-apps", committee.id],
		queryFn: async () => {
			const { data: apps } = await supabase.from("committee_applications").select("*").eq("committee_id", committee.id).order("created_at");
			const ids = (apps ?? []).map((a) => a.student_id);
			const { data: people } = ids.length ? await supabase.from("profiles").select("id,full_name,roll_number,department,year_of_study").in("id", ids) : { data: [] };
			const map = new Map((people ?? []).map((p) => [p.id, p]));
			return (apps ?? []).map((a) => ({
				...a,
				p: map.get(a.student_id)
			}));
		}
	});
	async function decide(id, status) {
		const { error } = await supabase.from("committee_applications").update({ status }).eq("id", id);
		if (error) {
			toast.error(error.message);
			return;
		}
		toast.success(status === "accepted" ? "Member added" : "Application declined");
		qc.invalidateQueries({ queryKey: ["committee-apps", committee.id] });
		qc.invalidateQueries({ queryKey: ["committees"] });
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: true,
		onOpenChange: (o) => !o && onClose(),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-h-[85vh] overflow-y-auto border-2 border-ink",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
					className: "font-display text-2xl",
					children: ["Applications · ", committee.name]
				}) }),
				data.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-muted-foreground",
					children: "No applications yet."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "space-y-3",
					children: data.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "rounded-xl border-2 border-ink p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-bold",
								children: a.p?.full_name || "Student"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-xs text-muted-foreground",
								children: [
									a.p?.roll_number,
									" · ",
									a.p?.department,
									" · ",
									a.p?.year_of_study
								]
							})] }), a.status === "pending" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "icon",
									variant: "success",
									"aria-label": "Accept",
									onClick: () => decide(a.id, "accepted"),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "icon",
									variant: "destructive",
									"aria-label": "Decline",
									onClick: () => decide(a.id, "rejected"),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {})
								})]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `sticker ${a.status === "accepted" ? "bg-success" : "bg-muted"}`,
								children: a.status
							})]
						}), a.message && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 text-sm",
							children: [
								"“",
								a.message,
								"”"
							]
						})]
					}, a.id))
				})
			]
		})
	});
}
//#endregion
export { ApplyDialog as n, useCommitteeMembership as r, ApplicationsDialog as t };
