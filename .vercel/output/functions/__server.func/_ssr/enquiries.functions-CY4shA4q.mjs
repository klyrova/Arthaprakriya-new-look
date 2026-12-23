import { a as TSS_SERVER_FUNCTION, l as createServerFn } from "./createServerFn-yTfeHp1H.mjs";
import { t as enquirySchema } from "./enquiry-schema-BgM563PO.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/enquiries.functions-CY4shA4q.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var mockEnquiries = [];
var submitAdvisorEnquiry_createServerFn_handler = createServerRpc({
	id: "d0b7ff34494ecc226079485956b0d33c55d69167ac69368bbc85c16c9146b49b",
	name: "submitAdvisorEnquiry",
	filename: "src/lib/enquiries.functions.ts"
}, (opts) => submitAdvisorEnquiry.__executeServer(opts));
var submitAdvisorEnquiry = createServerFn({ method: "POST" }).inputValidator((input) => enquirySchema.parse(input)).handler(submitAdvisorEnquiry_createServerFn_handler, async ({ data }) => {
	const record = {
		id: crypto.randomUUID(),
		name: data.name,
		phone: data.phone,
		email: data.email ?? null,
		interest: data.interest ?? null,
		message: data.message ?? null,
		college: data.college ?? null,
		quiz_answers: data.quizAnswers ?? null
	};
	if (process.env["SUPABASE_URL"] && process.env["SUPABASE_SERVICE_ROLE_KEY"]) {
		const { supabaseAdmin } = await import("./client.server-C0E70bBw.mjs");
		const { error } = await supabaseAdmin.from("advisor_enquiries").insert(record);
		if (error) {
			console.error("advisor enquiry not stored:", error.message);
			return { ok: false };
		}
	} else {
		console.warn("[AI Studio] Supabase not configured — storing advisor enquiry in memory");
		mockEnquiries.push({
			...record,
			created_at: (/* @__PURE__ */ new Date()).toISOString()
		});
	}
	if (data.trap) return { ok: true };
	console.info("[Enquiry] Stored successfully; external owner notification is not configured.");
	return { ok: true };
});
//#endregion
export { submitAdvisorEnquiry_createServerFn_handler };
