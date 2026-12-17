import { o as supabase } from "./client-RYQNx68x.mjs";
import { m as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { t as Button } from "./button-B94c7tYj.mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as useQuery } from "../_libs/tanstack__react-query.mjs";
import { D as Clock, I as Award, L as ArrowRight, N as Calendar, n as Users, o as Trophy } from "../_libs/lucide-react.mjs";
import { t as gnims_logo_default } from "./gnims-logo-DqXY5ZY8.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-TlDMANup.js
var import_jsx_runtime = require_jsx_runtime();
var features = [
	{
		icon: Calendar,
		title: "Event Timeline",
		text: "Drop a flyer, AI fills in the details.",
		to: "/events",
		bg: "bg-primary text-primary-foreground"
	},
	{
		icon: Users,
		title: "Committees",
		text: "Live open slots for every club.",
		to: "/committees",
		bg: "bg-secondary text-secondary-foreground"
	},
	{
		icon: Clock,
		title: "Activity Hours",
		text: "Your 60/120 hour progress ring.",
		to: "/hours",
		bg: "bg-accent text-accent-foreground"
	},
	{
		icon: Award,
		title: "Certificates",
		text: "Upload yours; download the ones faculty issue.",
		to: "/claims",
		bg: "bg-success text-success-foreground"
	},
	{
		icon: Trophy,
		title: "Hall of Fame",
		text: "Toppers and champions, celebrated.",
		to: "/hall-of-fame",
		bg: "bg-card"
	}
];
function Index() {
	const { data: events } = useQuery({
		queryKey: ["events-preview"],
		queryFn: async () => (await supabase.from("events").select("id,title,event_date,venue,organizer").gte("event_date", (/* @__PURE__ */ new Date()).toISOString().slice(0, 10)).order("event_date").limit(3)).data ?? []
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "dot-grid border-b-2 border-ink",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 md:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "sticker bg-accent",
						children: "Guru Nanak Institute of Management Studies"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
						className: "mt-4 text-5xl font-extrabold leading-[0.95] md:text-7xl",
						children: [
							"Your whole campus.",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-primary",
								children: "One feed."
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-5 max-w-md text-lg text-muted-foreground",
						children: "Events, committee openings, activity hours and achievements at Guru Nanak Institute of Management Studies — live, in one place."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8 flex flex-wrap gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							size: "lg",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/events",
								children: ["See what's on ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							size: "lg",
							variant: "outline",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/auth",
								children: "Sign in"
							})
						})]
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "pop-card relative overflow-hidden bg-secondary p-8 text-secondary-foreground md:rotate-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "absolute -right-10 -top-10 h-40 w-40 rounded-full bg-accent opacity-90",
							"aria-hidden": true
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "absolute -bottom-12 -left-8 h-36 w-36 rounded-full bg-primary",
							"aria-hidden": true
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative flex flex-col items-center text-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "rounded-2xl border-2 border-ink bg-card p-4 shadow-pop",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: gnims_logo_default,
										alt: "GNIMS logo",
										width: 218,
										height: 190,
										className: "h-32 w-auto md:h-40"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-5 font-display text-2xl font-extrabold leading-tight",
									children: "Shiromani Gurdwara Parbandhak Committee's"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-display text-xl font-bold text-accent",
									children: "Guru Nanak Institute of Management Studies"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-sm opacity-90",
									children: "Matunga East, Mumbai"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-4 flex flex-wrap justify-center gap-2",
									children: [
										"MBA",
										"MMS",
										"MCA",
										"BMS"
									].map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "sticker bg-card text-foreground",
										children: c
									}, c))
								})
							]
						})
					]
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "mx-auto max-w-6xl px-4 py-14",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-5",
				children: features.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: f.to,
					className: `pop-card pop-lift flex flex-col gap-3 p-5 ${f.bg}`,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(f.icon, { className: "h-7 w-7" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-lg font-bold",
							children: f.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm opacity-85",
							children: f.text
						})
					]
				}, f.title))
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto max-w-6xl px-4 pb-16",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-5 flex items-end justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-3xl font-extrabold",
					children: "Coming up"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/events",
					className: "font-semibold text-secondary hover:underline",
					children: "All events →"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-4 md:grid-cols-3",
				children: events?.map((e) => {
					const d = /* @__PURE__ */ new Date(e.event_date + "T00:00:00");
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "pop-card flex gap-4 p-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid h-16 w-16 shrink-0 place-items-center rounded-xl border-2 border-ink bg-accent text-center leading-none",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs font-bold uppercase",
								children: d.toLocaleString("en", { month: "short" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-display text-2xl font-extrabold",
								children: d.getDate()
							})] })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-bold",
							children: e.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-muted-foreground",
							children: [
								e.venue,
								" · ",
								e.organizer
							]
						})] })]
					}, e.id);
				})
			})]
		})
	] });
}
//#endregion
export { Index as component };
