import { r as __toESM } from "../_runtime.mjs";
import { d as Slot, h as require_react, m as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/button-B94c7tYj.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-bold cursor-pointer transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", {
	variants: {
		variant: {
			default: "bg-primary text-primary-foreground border-2 border-ink shadow-pop hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none",
			destructive: "bg-destructive text-destructive-foreground border-2 border-ink shadow-pop active:shadow-none",
			outline: "border-2 border-ink bg-card text-foreground hover:bg-accent",
			secondary: "bg-secondary text-secondary-foreground border-2 border-ink shadow-pop hover:-translate-x-0.5 hover:-translate-y-0.5 active:shadow-none",
			accent: "bg-accent text-accent-foreground border-2 border-ink shadow-pop hover:-translate-x-0.5 hover:-translate-y-0.5 active:shadow-none",
			success: "bg-success text-success-foreground border-2 border-ink shadow-pop active:shadow-none",
			ghost: "hover:bg-muted",
			link: "text-secondary underline-offset-4 hover:underline"
		},
		size: {
			default: "h-10 px-5",
			sm: "h-8 px-3 text-xs",
			lg: "h-12 px-8 text-base",
			icon: "h-10 w-10"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
var Button = import_react.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		className: cn(buttonVariants({
			variant,
			size,
			className
		})),
		ref,
		...props
	});
});
Button.displayName = "Button";
//#endregion
export { cn as n, Button as t };
