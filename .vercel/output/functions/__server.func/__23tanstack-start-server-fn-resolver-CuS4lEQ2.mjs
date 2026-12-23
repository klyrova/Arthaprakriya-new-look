//#region node_modules/.nitro/vite/services/ssr/assets/__23tanstack-start-server-fn-resolver-CuS4lEQ2.js
var manifest = { "d0b7ff34494ecc226079485956b0d33c55d69167ac69368bbc85c16c9146b49b": {
	functionName: "submitAdvisorEnquiry_createServerFn_handler",
	importer: () => import("./_ssr/enquiries.functions-CY4shA4q.mjs")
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
