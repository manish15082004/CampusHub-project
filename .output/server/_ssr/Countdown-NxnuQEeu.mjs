import { r as __toESM } from "../_runtime.mjs";
import { h as require_react, m as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Countdown-NxnuQEeu.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Countdown({ to }) {
	const [now, setNow] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		setNow(Date.now());
		const t = setInterval(() => setNow(Date.now()), 1e3);
		return () => clearInterval(t);
	}, []);
	if (now === null) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "sticker bg-muted",
		children: "…"
	});
	const ms = new Date(to).getTime() - now;
	if (ms <= 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "sticker bg-destructive text-destructive-foreground",
		children: "Registration closed"
	});
	const d = Math.floor(ms / 864e5);
	const h = Math.floor(ms % 864e5 / 36e5);
	const m = Math.floor(ms % 36e5 / 6e4);
	const s = Math.floor(ms % 6e4 / 1e3);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "sticker bg-accent tabular-nums",
		children: [
			"⏱ ",
			d > 0 && `${d}d `,
			h,
			"h ",
			m,
			"m ",
			s,
			"s left"
		]
	});
}
//#endregion
export { Countdown as t };
