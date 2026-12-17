globalThis.__nitro_main__ = import.meta.url;
import { n as HTTPError, r as defineLazyEventHandler, t as H3Core } from "./_libs/h3+rou3+srvx.mjs";
import { t as HookableCore } from "./_libs/hookable.mjs";
import { r as FastResponse } from "./_libs/h3-v2+rou3+srvx.mjs";
//#region #nitro-vite-setup
function lazyService(loader) {
	let promise, mod;
	return { fetch(req) {
		if (mod) return mod.fetch(req);
		if (!promise) promise = loader().then((_mod) => mod = _mod.default || _mod);
		return promise.then((mod) => mod.fetch(req));
	} };
}
var services = { ["ssr"]: lazyService(() => import("./_ssr/ssr.mjs")) };
globalThis.__nitro_vite_envs__ = services;
//#endregion
//#region #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/assets/award-fnydJDpv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"107-4jnmoxxNC9PggK50lIKuQoJ3Jr0\"",
		"mtime": "2026-10-21T05:19:02.883Z",
		"size": 263,
		"path": "../public/assets/award-fnydJDpv.js"
	},
	"/assets/auth-DfgSKFeg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1a88-8xXqsINxSs+y7f3UUkMQJmHEH3M\"",
		"mtime": "2026-10-21T05:19:02.883Z",
		"size": 6792,
		"path": "../public/assets/auth-DfgSKFeg.js"
	},
	"/assets/download-igahQPeI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"dd-kV+UGxqnY0Y4wwAkLRJC4Xd+Ca8\"",
		"mtime": "2026-10-21T05:19:02.887Z",
		"size": 221,
		"path": "../public/assets/download-igahQPeI.js"
	},
	"/assets/events-ngu3YQng.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4e82-FoPLECmUkkjAD33kVdTIaeXURi8\"",
		"mtime": "2026-10-21T05:19:02.888Z",
		"size": 20098,
		"path": "../public/assets/events-ngu3YQng.js"
	},
	"/assets/committees-CBqZ4_QJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2ba2-OKdzgK+iAErGafjXWMb47Bk1aCs\"",
		"mtime": "2026-10-21T05:19:02.885Z",
		"size": 11170,
		"path": "../public/assets/committees-CBqZ4_QJ.js"
	},
	"/assets/dist-CoOklQkT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1da8-FGZyOukpogauBtcrnY7fHWbrloY\"",
		"mtime": "2026-10-21T05:19:02.886Z",
		"size": 7592,
		"path": "../public/assets/dist-CoOklQkT.js"
	},
	"/assets/clock-Cy8h_OcD.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9e-xoc/k9KWOxejW0plN/rezgKXCJk\"",
		"mtime": "2026-10-21T05:19:02.884Z",
		"size": 158,
		"path": "../public/assets/clock-Cy8h_OcD.js"
	},
	"/assets/CommitteeApply-qdSoboZ3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"dfc-RfOhZw0GCSmXe4GtQbLsaauktLU\"",
		"mtime": "2026-10-21T05:19:02.882Z",
		"size": 3580,
		"path": "../public/assets/CommitteeApply-qdSoboZ3.js"
	},
	"/assets/client-QvAFDgAe.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3da40-c63X5/rJxKJN0nOdg5UAGtynlX4\"",
		"mtime": "2026-10-21T05:19:02.884Z",
		"size": 252480,
		"path": "../public/assets/client-QvAFDgAe.js"
	},
	"/assets/gnims-logo-ByxUQ0xr.png": {
		"type": "image/png",
		"etag": "\"b187-AxakF43KqxiBVWcErww/Q3g5d2I\"",
		"mtime": "2026-10-21T05:19:02.914Z",
		"size": 45447,
		"path": "../public/assets/gnims-logo-ByxUQ0xr.png"
	},
	"/assets/dialog-CIzUQmxx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6c74-i0E/sFpOAoMwjmS/RRICdLCMNAU\"",
		"mtime": "2026-10-21T05:19:02.886Z",
		"size": 27764,
		"path": "../public/assets/dialog-CIzUQmxx.js"
	},
	"/assets/Countdown-l7XO7jx4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2ef-O+Oz1n0d25Dd96W8XFeEqxfE5dU\"",
		"mtime": "2026-10-21T05:19:02.883Z",
		"size": 751,
		"path": "../public/assets/Countdown-l7XO7jx4.js"
	},
	"/assets/csv-C2OcD0ku.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1364-P65oMnwa60W0I+aBCGXQb+kfvtc\"",
		"mtime": "2026-10-21T05:19:02.885Z",
		"size": 4964,
		"path": "../public/assets/csv-C2OcD0ku.js"
	},
	"/assets/claims-CrXS0Tg6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2120-uX7FFFhbeAw5hXPYXlDIFiYi3RU\"",
		"mtime": "2026-10-21T05:19:02.884Z",
		"size": 8480,
		"path": "../public/assets/claims-CrXS0Tg6.js"
	},
	"/assets/hall-of-fame-CexOiGMV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1295-Tzdyq80KAhKv5O7v2D0kOc+Wr3k\"",
		"mtime": "2026-10-21T05:19:02.890Z",
		"size": 4757,
		"path": "../public/assets/hall-of-fame-CexOiGMV.js"
	},
	"/assets/gnims-banner-BIzARIxT.png": {
		"type": "image/png",
		"etag": "\"3ff9e-2nOgoPrJ3m9Bcis7k2rBj6rSB/Q\"",
		"mtime": "2026-10-21T05:19:02.913Z",
		"size": 262046,
		"path": "../public/assets/gnims-banner-BIzARIxT.png"
	},
	"/assets/index-CVuWjWge.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"67c33-U0Wn6hxtpnIW9razWS3TpHn4ytM\"",
		"mtime": "2026-10-21T05:19:02.882Z",
		"size": 425011,
		"path": "../public/assets/index-CVuWjWge.js"
	},
	"/assets/eye-B_v8xLGL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f5-fnKHrL94peGLEQtFZcwyQ5Q0IOY\"",
		"mtime": "2026-10-21T05:19:02.889Z",
		"size": 245,
		"path": "../public/assets/eye-B_v8xLGL.js"
	},
	"/assets/hours-CggepJZn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1b98-uTcuu//KzU5Z1WJXiI3bzjrVkec\"",
		"mtime": "2026-10-21T05:19:02.890Z",
		"size": 7064,
		"path": "../public/assets/hours-CggepJZn.js"
	},
	"/assets/faculty-CCdVH8tG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"bbf4-xc5mVozfccsLiN5Hr+NFB7PGejI\"",
		"mtime": "2026-10-21T05:19:02.889Z",
		"size": 48116,
		"path": "../public/assets/faculty-CCdVH8tG.js"
	},
	"/assets/jsx-runtime-BkSabwWG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3c1-VkW1xFbt56H2FC99QIi6PTzaFIo\"",
		"mtime": "2026-10-21T05:19:02.891Z",
		"size": 961,
		"path": "../public/assets/jsx-runtime-BkSabwWG.js"
	},
	"/assets/label-BQ8OLIvF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6b7-14GBnhTh1Q8MLQ07iuU6+khbv4o\"",
		"mtime": "2026-10-21T05:19:02.892Z",
		"size": 1719,
		"path": "../public/assets/label-BQ8OLIvF.js"
	},
	"/manifest.webmanifest": {
		"type": "application/manifest+json",
		"etag": "\"1fe-FBlapzOspWNTvypOV1Qet62pjA8\"",
		"mtime": "2026-10-21T04:56:23.149Z",
		"size": 510,
		"path": "../public/manifest.webmanifest"
	},
	"/robots.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"a0-CKGXSIe7TSsqDTmGm/nY1t/o5d0\"",
		"mtime": "2026-10-20T23:09:40.000Z",
		"size": 160,
		"path": "../public/robots.txt"
	},
	"/assets/leaderboard-CneUtQ0d.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9ff-ckXfw0JvEfiXRT9gc/+1dgZ3pZg\"",
		"mtime": "2026-10-21T05:19:02.893Z",
		"size": 2559,
		"path": "../public/assets/leaderboard-CneUtQ0d.js"
	},
	"/assets/loader-circle-BjqJDrpz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"85-jp3NI/B/mNqNF5LplDnd8zcubRU\"",
		"mtime": "2026-10-21T05:19:02.894Z",
		"size": 133,
		"path": "../public/assets/loader-circle-BjqJDrpz.js"
	},
	"/assets/lock-TpVIYNAO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c3-q1YTm51CMJEwu8bq/8uWaNx1Hmo\"",
		"mtime": "2026-10-21T05:19:02.895Z",
		"size": 195,
		"path": "../public/assets/lock-TpVIYNAO.js"
	},
	"/assets/not-found-DIgawKw1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"37-RTB6YH5iXRKeXz1Sn6ZQ+vS0lnc\"",
		"mtime": "2026-10-21T05:19:02.896Z",
		"size": 55,
		"path": "../public/assets/not-found-DIgawKw1.js"
	},
	"/assets/PageHeader-mlUaMitm.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"236-E31SJjNILcKPuUs6xecZxmyv7/k\"",
		"mtime": "2026-10-21T05:19:02.883Z",
		"size": 566,
		"path": "../public/assets/PageHeader-mlUaMitm.js"
	},
	"/assets/privacy-CP384ZVv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"577-rfPDNGdTflLax8adsuXeHLRkLpE\"",
		"mtime": "2026-10-21T05:19:02.897Z",
		"size": 1399,
		"path": "../public/assets/privacy-CP384ZVv.js"
	},
	"/assets/profile-BH1YtxNq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"cbc-vgH9scomz1yNqMhLyXKyK7D621o\"",
		"mtime": "2026-10-21T05:19:02.898Z",
		"size": 3260,
		"path": "../public/assets/profile-BH1YtxNq.js"
	},
	"/assets/reset-password-DVYOsFUD.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"843-EJ1wTJrQa48cpTqDGosvfQx9p1s\"",
		"mtime": "2026-10-21T05:19:02.899Z",
		"size": 2115,
		"path": "../public/assets/reset-password-DVYOsFUD.js"
	},
	"/assets/route-CRgRIjT4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a69-bXnN1fjQFxZwFZSp8VspDHBLQhM\"",
		"mtime": "2026-10-21T05:19:02.900Z",
		"size": 2665,
		"path": "../public/assets/route-CRgRIjT4.js"
	},
	"/assets/routes-BB1PXH0G.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"14a9-FIDakP82qE7kkR9D1cvAObIq5Lo\"",
		"mtime": "2026-10-21T05:19:02.901Z",
		"size": 5289,
		"path": "../public/assets/routes-BB1PXH0G.js"
	},
	"/assets/storage-5IBaAUPe.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2da-3C8PYH2WWpj7F7DoroIiKQost+Y\"",
		"mtime": "2026-10-21T05:19:02.902Z",
		"size": 730,
		"path": "../public/assets/storage-5IBaAUPe.js"
	},
	"/assets/styles-BSRVx5hz.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"14108-P4bN9JetqhbfsaH+VrB9xL520YM\"",
		"mtime": "2026-10-21T05:19:02.916Z",
		"size": 82184,
		"path": "../public/assets/styles-BSRVx5hz.css"
	},
	"/assets/terms-DNH_4vI_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3dd-JqX5MxOqrcuqsG1Tx5QjTcduAsM\"",
		"mtime": "2026-10-21T05:19:02.903Z",
		"size": 989,
		"path": "../public/assets/terms-DNH_4vI_.js"
	},
	"/assets/textarea-DfGLw9D8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"49f-q5fN9rKJXpErj9Gk7ZQwHlHLCLU\"",
		"mtime": "2026-10-21T05:19:02.905Z",
		"size": 1183,
		"path": "../public/assets/textarea-DfGLw9D8.js"
	},
	"/assets/trash-2-CgXHYddV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"13d-JfzmInD5kkHwhiGt44v8IUsEZi4\"",
		"mtime": "2026-10-21T05:19:02.907Z",
		"size": 317,
		"path": "../public/assets/trash-2-CgXHYddV.js"
	},
	"/assets/trophy-BuYmxK2s.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1d1-Jrar7b4DbYHqB3a13ot7AZB1tvY\"",
		"mtime": "2026-10-21T05:19:02.909Z",
		"size": 465,
		"path": "../public/assets/trophy-BuYmxK2s.js"
	},
	"/assets/users-C2ZqkASY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"127-WJgNCGtCVJK8Yh+bR0dLFE/77pQ\"",
		"mtime": "2026-10-21T05:19:02.911Z",
		"size": 295,
		"path": "../public/assets/users-C2ZqkASY.js"
	},
	"/assets/volunteer-yeNRxcfU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1026-D0oUIhSzu7gXnlWOsuX7Zi9g0zg\"",
		"mtime": "2026-10-21T05:19:02.912Z",
		"size": 4134,
		"path": "../public/assets/volunteer-yeNRxcfU.js"
	},
	"/icon-192.png": {
		"type": "image/png",
		"etag": "\"64a7-Nzw8vpXdV5bugNbaWwnh8YIQg0Q\"",
		"mtime": "2026-10-21T04:56:05.805Z",
		"size": 25767,
		"path": "../public/icon-192.png"
	},
	"/favicon.ico": {
		"type": "image/vnd.microsoft.icon",
		"etag": "\"4f95-3RXc3p2mhEAs1WBwaIvE0Y0uu0Y\"",
		"mtime": "2026-10-20T23:09:40.000Z",
		"size": 20373,
		"path": "../public/favicon.ico"
	},
	"/icon-512.png": {
		"type": "image/png",
		"etag": "\"244b6-0LZwCExEkZA2Ix6AKB6AwUP79OE\"",
		"mtime": "2026-10-21T04:56:05.801Z",
		"size": 148662,
		"path": "../public/icon-512.png"
	}
};
//#endregion
//#region #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
	if (public_assets_data_default[id]) return true;
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = ((m) => function headersRouteRule(event) {
	for (const [key, value] of Object.entries(m.options || {})) event.res.headers.set(key, value);
});
//#endregion
//#region #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
	const $0 = [{
		name: "headers",
		route: "/assets/**",
		handler: headers,
		options: { "cache-control": "public, max-age=31536000, immutable" }
	}];
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
		let s = p.split("/");
		if (s.length > 1) {
			if (s[1] === "assets") r.unshift({
				data: $0,
				params: { "_": s.slice(2).join("/") }
			});
		}
		return r;
	};
})();
var _lazy_2xb3GJ = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_2xb3GJ
	};
	return ((_m, p) => {
		return {
			data,
			params: { "_": p.slice(1) }
		};
	});
})();
[].filter(Boolean);
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new FastResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) return {
			status: 302,
			headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
		};
	}
	const headers = new Headers(unhandled ? {} : error.headers);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
//#endregion
//#region #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
//#endregion
//#region #nitro/virtual/app
function createNitroApp() {
	const captureError = (error, errorCtx) => {
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
		}
	};
	const h3App = createH3App({ onError(error, event) {
		return error_handler_default(error, event);
	} });
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks: void 0,
		captureError
	};
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
	h3App["~getMiddleware"] = (event, route) => {
		const pathname = event.url.pathname;
		const method = event.req.method;
		const middleware = [];
		const routeRules = getRouteRules(method, pathname);
		event.context.routeRules = routeRules?.routeRules;
		if (routeRules?.routeRuleMiddleware.length) middleware.push(...routeRules.routeRuleMiddleware);
		if (route?.data?.middleware?.length) middleware.push(...route.data.middleware);
		return middleware;
	};
	return h3App;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	return instance;
}
function useNitroHooks() {
	const nitroApp = useNitroApp();
	const hooks = nitroApp.hooks;
	if (hooks) return hooks;
	return nitroApp.hooks = new HookableCore();
}
function getRouteRules(method, pathname) {
	const m = findRouteRules(method, pathname);
	if (!m?.length) return { routeRuleMiddleware: [] };
	const routeRules = {};
	for (const layer of m) for (const rule of layer.data) {
		const currentRule = routeRules[rule.name];
		if (currentRule) {
			if (rule.options === false) {
				delete routeRules[rule.name];
				continue;
			}
			if (typeof currentRule.options === "object" && typeof rule.options === "object") currentRule.options = {
				...currentRule.options,
				...rule.options
			};
			else currentRule.options = rule.options;
			currentRule.route = rule.route;
			currentRule.params = {
				...currentRule.params,
				...layer.params
			};
		} else if (rule.options !== false) routeRules[rule.name] = {
			...rule,
			params: layer.params
		};
	}
	const middleware = [];
	const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
	for (const rule of orderedRules) {
		if (rule.options === false || !rule.handler) continue;
		middleware.push(rule.handler(rule));
	}
	return {
		routeRules,
		routeRuleMiddleware: middleware
	};
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/_module-handler.mjs
function createHandler(hooks) {
	const nitroApp = useNitroApp();
	const nitroHooks = useNitroHooks();
	return {
		async fetch(request, env, context) {
			globalThis.__env__ = env;
			augmentReq(request, {
				env,
				context
			});
			const ctxExt = {};
			const url = new URL(request.url);
			if (hooks.fetch) {
				const res = await hooks.fetch(request, env, context, url, ctxExt);
				if (res) return res;
			}
			return await nitroApp.fetch(request);
		},
		scheduled(controller, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:scheduled", {
				controller,
				env,
				context
			}) || Promise.resolve());
		},
		email(message, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:email", {
				message,
				event: message,
				env,
				context
			}) || Promise.resolve());
		},
		queue(batch, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:queue", {
				batch,
				event: batch,
				env,
				context
			}) || Promise.resolve());
		},
		tail(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:tail", {
				traces,
				env,
				context
			}) || Promise.resolve());
		},
		trace(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:trace", {
				traces,
				env,
				context
			}) || Promise.resolve());
		}
	};
}
function augmentReq(cfReq, ctx) {
	const req = cfReq;
	req.ip = cfReq.headers.get("cf-connecting-ip") || void 0;
	req.runtime ??= { name: "cloudflare" };
	req.runtime.cloudflare = {
		...req.runtime.cloudflare,
		...ctx
	};
	req.waitUntil = ctx.context?.waitUntil.bind(ctx.context);
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/cloudflare-module.mjs
var cloudflare_module_default = createHandler({ fetch(cfRequest, env, context, url) {
	if (env.ASSETS && isPublicAssetURL(url.pathname)) return env.ASSETS.fetch(cfRequest);
} });
//#endregion
export { cloudflare_module_default as default };
