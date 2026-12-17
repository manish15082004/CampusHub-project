import { a as TSS_SERVER_FUNCTION, l as createServerFn } from "./createServerFn-BhqelEmK.mjs";
import { t as requireSupabaseAuth } from "./auth-middleware-CMevzYJH.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/flyer.functions-DX8D7mpq.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var scanFlyer_createServerFn_handler = createServerRpc({
	id: "75a50a089a7def92f815c14f750f0e13e369f4b8027e6fe31ab68cdd8aba07fe",
	name: "scanFlyer",
	filename: "src/lib/flyer.functions.ts"
}, (opts) => scanFlyer.__executeServer(opts));
var scanFlyer = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((input) => {
	if (!/^data:image\/(png|jpe?g|webp|gif);base64,/.test(input.dataUrl)) throw new Error("Please upload a PNG, JPG or WebP image");
	if (input.dataUrl.length > 8e6) throw new Error("Image is too large (max ~6MB)");
	return input;
}).handler(scanFlyer_createServerFn_handler, async ({ data, context }) => {
	const [roles, heads] = await Promise.all([context.supabase.from("user_roles").select("role").eq("user_id", context.userId).eq("role", "faculty"), context.supabase.from("committee_heads").select("id").eq("user_id", context.userId).limit(1)]);
	if (!(roles.data?.length || heads.data?.length)) throw new Error("Only faculty and committee heads can scan flyers");
	const { extractFlyer } = await import("./flyer-ai.server-DTyBQNqa.mjs");
	try {
		return {
			ok: true,
			details: await extractFlyer(data.dataUrl, (/* @__PURE__ */ new Date()).toISOString().slice(0, 10))
		};
	} catch (e) {
		const status = e.statusCode;
		if (status === 429) return {
			ok: false,
			error: "AI is busy right now. Please try again in a minute."
		};
		if (status === 402) return {
			ok: false,
			error: "AI credits have run out for this workspace."
		};
		console.error(e);
		return {
			ok: false,
			error: "Couldn't read this flyer. Please fill the details manually."
		};
	}
});
//#endregion
export { scanFlyer_createServerFn_handler };
