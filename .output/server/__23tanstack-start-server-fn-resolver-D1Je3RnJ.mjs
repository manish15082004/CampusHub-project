//#region node_modules/.nitro/vite/services/ssr/assets/__23tanstack-start-server-fn-resolver-D1Je3RnJ.js
var manifest = { "75a50a089a7def92f815c14f750f0e13e369f4b8027e6fe31ab68cdd8aba07fe": {
	functionName: "scanFlyer_createServerFn_handler",
	importer: () => import("./_ssr/flyer.functions-DX8D7mpq.mjs")
} };
async function getServerFnById(id, access) {
	const serverFnInfo = manifest[id];
	if (!serverFnInfo) throw new Error("Server function info not found for " + id);
	const fnModule = serverFnInfo.module ??= await serverFnInfo.importer();
	if (!fnModule) throw new Error("Server function module not resolved for " + id);
	const action = fnModule[serverFnInfo.functionName];
	if (!action) throw new Error("Server function module export not resolved for serverFn ID: " + id);
	return action;
}
//#endregion
export { getServerFnById as t };
