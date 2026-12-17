import { r as __toESM } from "../_runtime.mjs";
import { a as resetDemoData, i as isDemo, n as DEMO_USERS, o as supabase, t as DEMO_PASSWORD } from "./client-RYQNx68x.mjs";
import { h as require_react, m as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { t as Button } from "./button-B94c7tYj.mjs";
import { K as redirect, _ as createFileRoute, b as useNavigate, d as Scripts, f as HeadContent, g as lazyRouteComponent, h as Outlet, m as createRouter, v as createRootRouteWithContext, x as useRouter, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Toaster } from "../_libs/sonner.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { n as QueryClientProvider, r as useQueryClient, t as useQuery } from "../_libs/tanstack__react-query.mjs";
import { t as useAuth } from "./auth-7oGjulT7.mjs";
import { F as Bell, f as RotateCcw, h as Menu, r as UserRound, t as X } from "../_libs/lucide-react.mjs";
import { t as gnims_logo_default } from "./gnims-logo-DqXY5ZY8.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-ByDammZH.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-BSRVx5hz.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
	const stack = error instanceof Error ? error.stack : void 0;
	window.__lovableReportRuntimeError?.({
		message: describeThrown(error),
		...stack !== void 0 && { stack },
		filename: window.location.pathname
	});
}
var MAX_SERIALIZED_LENGTH = 2e3;
function describeThrown(error) {
	if (error instanceof Response) return `Response ${error.status}${error.url ? ` at ${error.url}` : ""}`;
	if (error instanceof Error) return error.message;
	if (typeof error === "string") return error;
	const { message } = error ?? {};
	if (typeof message === "string" && message.length > 0) return message;
	try {
		return JSON.stringify(error)?.slice(0, MAX_SERIALIZED_LENGTH) ?? String(error);
	} catch {
		return String(error);
	}
}
function NotificationBell({ userId }) {
	const qc = useQueryClient();
	const [open, setOpen] = (0, import_react.useState)(false);
	const ref = (0, import_react.useRef)(null);
	const { data = [] } = useQuery({
		queryKey: ["notifications", userId],
		queryFn: async () => (await supabase.from("notifications").select("*").eq("user_id", userId).order("created_at", { ascending: false }).limit(20)).data ?? []
	});
	const unread = data.filter((n) => !n.read).length;
	(0, import_react.useEffect)(() => {
		const ch = supabase.channel(`notif-${userId}`).on("postgres_changes", {
			event: "INSERT",
			schema: "public",
			table: "notifications",
			filter: `user_id=eq.${userId}`
		}, () => {
			qc.invalidateQueries({ queryKey: ["notifications", userId] });
			qc.invalidateQueries({ queryKey: ["my-hours"] });
			qc.invalidateQueries({ queryKey: ["my-claims"] });
			qc.invalidateQueries({ queryKey: ["my-volunteering"] });
		}).subscribe();
		return () => {
			supabase.removeChannel(ch);
		};
	}, [userId, qc]);
	(0, import_react.useEffect)(() => {
		const close = (e) => {
			if (ref.current && !ref.current.contains(e.target)) setOpen(false);
		};
		document.addEventListener("mousedown", close);
		return () => document.removeEventListener("mousedown", close);
	}, []);
	async function toggle() {
		setOpen(!open);
		if (!open && unread) {
			await supabase.from("notifications").update({ read: true }).eq("user_id", userId).eq("read", false);
			qc.invalidateQueries({ queryKey: ["notifications", userId] });
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative",
		ref,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			onClick: toggle,
			"aria-label": "Notifications",
			className: "relative grid h-10 w-10 place-items-center rounded-full border-2 border-ink bg-card",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "h-5 w-5" }), unread > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full border-2 border-ink bg-primary px-1 text-[10px] font-bold text-primary-foreground",
				children: unread
			})]
		}), open && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "pop-card absolute right-0 top-12 z-50 max-h-96 w-80 overflow-y-auto p-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "px-2 py-1 font-display font-extrabold",
					children: "Notifications"
				}),
				data.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "p-3 text-sm text-muted-foreground",
					children: "Nothing yet."
				}),
				data.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: n.link || "/hours",
					onClick: () => setOpen(false),
					className: `block rounded-lg p-2 hover:bg-muted ${n.read ? "" : "bg-accent/40"}`,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-sm font-bold",
							children: n.title
						}),
						n.body && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-xs text-muted-foreground",
							children: n.body
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-0.5 text-[10px] text-muted-foreground",
							children: new Date(n.created_at).toLocaleString()
						})
					]
				}, n.id))
			]
		})]
	});
}
var linkCls = "whitespace-nowrap rounded-full px-2.5 py-1.5 text-sm font-semibold hover:bg-muted [&.active]:bg-ink [&.active]:text-paper";
function SiteHeader() {
	const { user, isFaculty } = useAuth();
	const [open, setOpen] = (0, import_react.useState)(false);
	const navigate = useNavigate();
	const qc = useQueryClient();
	async function signOut() {
		await qc.cancelQueries();
		qc.clear();
		await supabase.auth.signOut();
		setOpen(false);
		navigate({
			to: "/auth",
			replace: true
		});
	}
	const close = () => setOpen(false);
	const links = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/events",
			className: linkCls,
			onClick: close,
			children: "Events"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/committees",
			className: linkCls,
			onClick: close,
			children: "Committees"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/volunteer",
			className: linkCls,
			onClick: close,
			children: "Volunteer"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/hall-of-fame",
			className: linkCls,
			onClick: close,
			children: "Hall of Fame"
		}),
		user && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/hours",
			className: linkCls,
			onClick: close,
			children: "My Dashboard"
		}),
		user && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/claims",
			className: linkCls,
			onClick: close,
			children: "Certificates"
		}),
		user && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/leaderboard",
			className: linkCls,
			onClick: close,
			children: "Leaderboard"
		}),
		isFaculty && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/faculty",
			className: linkCls,
			onClick: close,
			children: "Admin Panel"
		})
	] });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "sticky top-0 z-40 border-b-2 border-ink bg-background/95 backdrop-blur",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex h-16 max-w-6xl items-center gap-3 px-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/",
					className: "flex items-center gap-2 font-display text-xl font-extrabold",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: gnims_logo_default,
						alt: "GNIMS logo",
						width: 44,
						height: 38,
						className: "h-10 w-auto"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "leading-none",
						children: ["CampusHub", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "hidden text-[10px] font-semibold uppercase tracking-wide text-muted-foreground sm:block",
							children: "Guru Nanak Institute of Management Studies"
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "ml-4 hidden items-center gap-1 lg:flex",
					children: links
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "ml-auto flex items-center gap-2",
					children: [
						user && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NotificationBell, { userId: user.id }),
						user && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/profile",
							"aria-label": "My profile",
							className: "grid h-10 w-10 place-items-center rounded-full border-2 border-ink bg-card hover:bg-muted",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserRound, { className: "h-5 w-5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "hidden lg:block",
							children: user ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outline",
								size: "sm",
								onClick: signOut,
								children: "Sign out"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								size: "sm",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/auth",
									children: "Sign in"
								})
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "lg:hidden",
							onClick: () => setOpen(!open),
							"aria-label": "Menu",
							"aria-expanded": open,
							children: open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, {})
						})
					]
				})
			]
		}), open && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col gap-1 border-t-2 border-ink px-4 py-3 lg:hidden",
			children: [links, user ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "outline",
				size: "sm",
				onClick: signOut,
				children: "Sign out"
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				size: "sm",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/auth",
					onClick: close,
					children: "Sign in"
				})
			})]
		})]
	});
}
/** Shown only in demo mode: switch between sample accounts in one click and reset the sample data. */
function DemoBar() {
	const navigate = useNavigate();
	const qc = useQueryClient();
	if (!isDemo) return null;
	async function switchTo(key) {
		const u = DEMO_USERS[key];
		qc.clear();
		await supabase.auth.signInWithPassword({
			email: u.email,
			password: DEMO_PASSWORD
		});
		navigate({ to: u.go });
	}
	async function reset() {
		if (!confirm("Reset all demo data back to the starting sample?")) return;
		qc.clear();
		resetDemoData();
		await supabase.auth.signOut();
		navigate({
			to: "/",
			replace: true
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "border-b-2 border-ink bg-accent text-sm",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex max-w-6xl flex-wrap items-center gap-2 px-4 py-1.5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-extrabold uppercase",
					children: "Demo mode"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "hidden text-xs sm:inline",
					children: "Sample data saved in this browser only. Log in as:"
				}),
				Object.keys(DEMO_USERS).map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: () => switchTo(k),
					className: "rounded-full border-2 border-ink bg-card px-3 py-0.5 text-xs font-bold hover:bg-muted",
					children: DEMO_USERS[k].label
				}, k)),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					onClick: reset,
					className: "ml-auto flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-bold hover:bg-card",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-3 w-3" }), " Reset demo"]
				})
			]
		})
	});
}
var gnims_banner_default = "/assets/gnims-banner-BIzARIxT.png";
function SiteFooter() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
		className: "border-t-2 border-ink bg-card",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-4 py-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: gnims_banner_default,
				alt: "Shiromani Gurdwara Parbandhak Committee's Guru Nanak Institute of Management Studies, Nathalal Parekh Marg, Matunga East, Mumbai, Maharashtra 400019",
				width: 1125,
				height: 242,
				loading: "lazy",
				className: "h-auto w-full max-w-3xl"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 flex flex-wrap items-center justify-between gap-3 text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-semibold",
					children: "CampusHub for GNIMS · demonstration build"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					className: "flex gap-4 font-semibold",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/privacy",
						className: "hover:underline",
						children: "Privacy"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/terms",
						className: "hover:underline",
						children: "Terms"
					})]
				})]
			})]
		})
	});
}
var Toaster$1 = ({ ...props }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
		className: "toaster group",
		toastOptions: { classNames: {
			toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
			description: "group-[.toast]:text-muted-foreground",
			actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
			cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
		} },
		...props
	});
};
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong on our end. You can try refreshing or head back home."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$15 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "GNIMS CampusHub — Your College, In One Place" },
			{
				name: "description",
				content: "Events, committees, activity hours and achievements for your whole campus."
			},
			{
				name: "theme-color",
				content: "#f7f1e3"
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@500;700;800&family=Figtree:wght@400;500;600;700&display=swap"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "icon",
				href: "/icon-192.png",
				type: "image/png"
			},
			{
				rel: "manifest",
				href: "/manifest.webmanifest"
			},
			{
				rel: "apple-touch-icon",
				href: "/icon-192.png"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$15.useRouteContext();
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		const { data } = supabase.auth.onAuthStateChange((event) => {
			if (event !== "SIGNED_IN" && event !== "SIGNED_OUT" && event !== "USER_UPDATED") return;
			router.invalidate();
			if (event !== "SIGNED_OUT") queryClient.invalidateQueries();
		});
		return () => data.subscription.unsubscribe();
	}, [router, queryClient]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(QueryClientProvider, {
		client: queryClient,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DemoBar, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				className: "min-h-[calc(100vh-4rem)]",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster$1, {
				richColors: true,
				position: "top-center"
			})
		]
	});
}
var $$splitComponentImporter$14 = () => import("./routes-TlDMANup.mjs");
var Route$14 = createFileRoute("/")({
	head: () => ({ meta: [
		{ title: "GNIMS CampusHub — Your College, In One Place" },
		{
			name: "description",
			content: "Every campus event, committee opening, activity hour and achievement in one live feed."
		},
		{
			property: "og:title",
			content: "GNIMS CampusHub — Your College, In One Place"
		},
		{
			property: "og:description",
			content: "Every campus event, committee opening, activity hour and achievement in one live feed."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$14, "component")
});
var $$splitComponentImporter$13 = () => import("./route-Cj63d42i.mjs");
var Route$13 = createFileRoute("/_authenticated")({
	ssr: false,
	beforeLoad: async () => {
		const { data } = await supabase.auth.getUser();
		if (!data.user) throw redirect({ to: "/auth" });
	},
	component: lazyRouteComponent($$splitComponentImporter$13, "component")
});
var $$splitComponentImporter$12 = () => import("./auth-Dng9ZC_L.mjs");
var Route$12 = createFileRoute("/auth")({
	head: () => ({ meta: [
		{ title: "Sign in — GNIMS CampusHub" },
		{
			name: "description",
			content: "Sign in or create your CampusHub account."
		},
		{
			property: "og:title",
			content: "Sign in — GNIMS CampusHub"
		},
		{
			property: "og:description",
			content: "Sign in or create your CampusHub account."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$12, "component")
});
var $$splitComponentImporter$11 = () => import("./committees-BjhEkyIu.mjs");
var Route$11 = createFileRoute("/committees")({
	head: () => ({ meta: [
		{ title: "Committee Directory — GNIMS CampusHub" },
		{
			name: "description",
			content: "Live recruitment status and open slots for every student club and committee."
		},
		{
			property: "og:title",
			content: "Committee Directory — GNIMS CampusHub"
		},
		{
			property: "og:description",
			content: "Live recruitment status and open slots for every student club."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$11, "component")
});
var $$splitComponentImporter$10 = () => import("./events-BPdu5NvM.mjs");
var Route$10 = createFileRoute("/events")({
	head: () => ({ meta: [
		{ title: "Event Timeline — GNIMS CampusHub" },
		{
			name: "description",
			content: "Every upcoming campus event in one timeline. Organizers post with AI flyer scanning."
		},
		{
			property: "og:title",
			content: "Event Timeline — GNIMS CampusHub"
		},
		{
			property: "og:description",
			content: "Every upcoming campus event in one timeline."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$10, "component")
});
var $$splitComponentImporter$9 = () => import("./hall-of-fame-BohqeYiR.mjs");
var Route$9 = createFileRoute("/hall-of-fame")({
	head: () => ({ meta: [
		{ title: "Hall of Fame — GNIMS CampusHub" },
		{
			name: "description",
			content: "Celebrating our university toppers, hackathon winners and tournament champions."
		},
		{
			property: "og:title",
			content: "Hall of Fame — GNIMS CampusHub"
		},
		{
			property: "og:description",
			content: "Celebrating our toppers, winners and champions."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
var $$splitComponentImporter$8 = () => import("./privacy-6N4_SOwE.mjs");
var Route$8 = createFileRoute("/privacy")({
	head: () => ({ meta: [
		{ title: "Privacy Policy — GNIMS CampusHub" },
		{
			name: "description",
			content: "How CampusHub collects, uses and protects student data."
		},
		{
			property: "og:title",
			content: "Privacy Policy — GNIMS CampusHub"
		},
		{
			property: "og:description",
			content: "How CampusHub collects, uses and protects student data."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
var $$splitComponentImporter$7 = () => import("./reset-password-BHqwjknV.mjs");
var Route$7 = createFileRoute("/reset-password")({
	head: () => ({ meta: [
		{ title: "Reset password — GNIMS CampusHub" },
		{
			name: "description",
			content: "Choose a new password for your CampusHub account."
		},
		{
			property: "og:title",
			content: "Reset password — GNIMS CampusHub"
		},
		{
			property: "og:description",
			content: "Choose a new password for your CampusHub account."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
var $$splitComponentImporter$6 = () => import("./terms-r-d0NQxt.mjs");
var Route$6 = createFileRoute("/terms")({
	head: () => ({ meta: [
		{ title: "Terms of Use — GNIMS CampusHub" },
		{
			name: "description",
			content: "Rules for using CampusHub as a student or faculty member."
		},
		{
			property: "og:title",
			content: "Terms of Use — GNIMS CampusHub"
		},
		{
			property: "og:description",
			content: "Rules for using CampusHub as a student or faculty member."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./volunteer-CcJXlANb.mjs");
var Route$5 = createFileRoute("/volunteer")({
	head: () => ({ meta: [
		{ title: "Volunteer Drives — GNIMS CampusHub" },
		{
			name: "description",
			content: "Sign up to volunteer at campus events and earn activity hours."
		},
		{
			property: "og:title",
			content: "Volunteer Drives — GNIMS CampusHub"
		},
		{
			property: "og:description",
			content: "Sign up to volunteer at campus events and earn activity hours."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./claims-B4GwfbLL.mjs");
var Route$4 = createFileRoute("/_authenticated/claims")({
	head: () => ({ meta: [
		{ title: "Certificates — GNIMS CampusHub" },
		{
			name: "description",
			content: "Upload your own certificates for verification and download the e-certificates issued to you by faculty."
		},
		{
			property: "og:title",
			content: "Certificates — GNIMS CampusHub"
		},
		{
			property: "og:description",
			content: "Your uploaded certificates and e-certificates issued by faculty."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
/** Section 1: certificates the student uploads themselves, verified by faculty. */
/** Section 2: e-certificates uploaded by faculty. Read-only for the student: view and download only. */
var $$splitComponentImporter$3 = () => import("./faculty-Dv4_Ywuu.mjs");
var Route$3 = createFileRoute("/_authenticated/faculty")({
	head: () => ({ meta: [
		{ title: "Admin Panel — GNIMS CampusHub" },
		{
			name: "description",
			content: "Verify achievement claims, log activity hours and view campus analytics."
		},
		{
			property: "og:title",
			content: "Admin Panel — GNIMS CampusHub"
		},
		{
			property: "og:description",
			content: "Verify claims, log hours and view campus analytics."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./hours-CAX9UlXv.mjs");
var Route$2 = createFileRoute("/_authenticated/hours")({
	head: () => ({ meta: [
		{ title: "My Activity Hours — GNIMS CampusHub" },
		{
			name: "description",
			content: "Track your mandatory activity hours toward your degree."
		},
		{
			property: "og:title",
			content: "My Activity Hours — GNIMS CampusHub"
		},
		{
			property: "og:description",
			content: "Track your mandatory activity hours toward your degree."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./leaderboard-C6Rt6Q69.mjs");
var Route$1 = createFileRoute("/_authenticated/leaderboard")({
	head: () => ({ meta: [
		{ title: "Leaderboard — GNIMS CampusHub" },
		{
			name: "description",
			content: "Top students by achievement points and activity hours."
		},
		{
			property: "og:title",
			content: "Leaderboard — GNIMS CampusHub"
		},
		{
			property: "og:description",
			content: "Top students by achievement points and activity hours."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./profile-BKPionjp.mjs");
var Route = createFileRoute("/_authenticated/profile")({
	head: () => ({ meta: [
		{ title: "My Profile — GNIMS CampusHub" },
		{
			name: "description",
			content: "Update your student details and password."
		},
		{
			property: "og:title",
			content: "My Profile — GNIMS CampusHub"
		},
		{
			property: "og:description",
			content: "Update your student details and password."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var IndexRoute = Route$14.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$15
});
var AuthenticatedRouteRoute = Route$13.update({
	id: "/_authenticated",
	getParentRoute: () => Route$15
});
var AuthRoute = Route$12.update({
	id: "/auth",
	path: "/auth",
	getParentRoute: () => Route$15
});
var CommitteesRoute = Route$11.update({
	id: "/committees",
	path: "/committees",
	getParentRoute: () => Route$15
});
var EventsRoute = Route$10.update({
	id: "/events",
	path: "/events",
	getParentRoute: () => Route$15
});
var HallOfFameRoute = Route$9.update({
	id: "/hall-of-fame",
	path: "/hall-of-fame",
	getParentRoute: () => Route$15
});
var PrivacyRoute = Route$8.update({
	id: "/privacy",
	path: "/privacy",
	getParentRoute: () => Route$15
});
var ResetPasswordRoute = Route$7.update({
	id: "/reset-password",
	path: "/reset-password",
	getParentRoute: () => Route$15
});
var TermsRoute = Route$6.update({
	id: "/terms",
	path: "/terms",
	getParentRoute: () => Route$15
});
var VolunteerRoute = Route$5.update({
	id: "/volunteer",
	path: "/volunteer",
	getParentRoute: () => Route$15
});
var AuthenticatedRouteRouteChildren = {
	AuthenticatedClaimsRoute: Route$4.update({
		id: "/claims",
		path: "/claims",
		getParentRoute: () => AuthenticatedRouteRoute
	}),
	AuthenticatedFacultyRoute: Route$3.update({
		id: "/faculty",
		path: "/faculty",
		getParentRoute: () => AuthenticatedRouteRoute
	}),
	AuthenticatedHoursRoute: Route$2.update({
		id: "/hours",
		path: "/hours",
		getParentRoute: () => AuthenticatedRouteRoute
	}),
	AuthenticatedLeaderboardRoute: Route$1.update({
		id: "/leaderboard",
		path: "/leaderboard",
		getParentRoute: () => AuthenticatedRouteRoute
	}),
	AuthenticatedProfileRoute: Route.update({
		id: "/profile",
		path: "/profile",
		getParentRoute: () => AuthenticatedRouteRoute
	})
};
var rootRouteChildren = {
	IndexRoute,
	AuthenticatedRouteRoute: AuthenticatedRouteRoute._addFileChildren(AuthenticatedRouteRouteChildren),
	AuthRoute,
	CommitteesRoute,
	EventsRoute,
	HallOfFameRoute,
	PrivacyRoute,
	ResetPasswordRoute,
	TermsRoute,
	VolunteerRoute
};
var routeTree = Route$15._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	const queryClient = new QueryClient();
	return createRouter({
		routeTree,
		context: { queryClient },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
