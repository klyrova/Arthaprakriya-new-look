import { i as string, n as object, r as record, t as email } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/enquiry-schema-BgM563PO.js
var optionalText = (max) => string().trim().max(max, { message: `Please keep this under ${max} characters` }).optional().transform((value) => value ? value : void 0);
var enquirySchema = object({
	name: string().trim().min(2, { message: "Please enter your name" }).max(100, { message: "Name must be under 100 characters" }),
	phone: string().trim().regex(/^\+?[0-9][0-9\s-]{6,18}$/, { message: "Please enter a valid phone number" }),
	email: string().trim().max(255, { message: "Email must be under 255 characters" }).refine((value) => value === "" || email().safeParse(value).success, { message: "Please enter a valid email address" }).optional().transform((value) => value ? value : void 0),
	interest: optionalText(100),
	message: optionalText(1e3),
	college: optionalText(150),
	quizAnswers: record(string().max(120), string().max(300)).optional(),
	trap: string().max(200).optional()
});
//#endregion
export { enquirySchema as t };
