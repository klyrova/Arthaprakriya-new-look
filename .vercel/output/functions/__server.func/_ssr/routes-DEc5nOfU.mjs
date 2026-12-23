import { r as __toESM } from "../_runtime.mjs";
import { a as supportedRegionOptions, i as questions, n as courseOptionsByStream, r as getPersonalizedMatches, t as colleges } from "./colleges-B4i2ok7b.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { Wt as isRedirect, x as useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { A as Eye, B as Bookmark, C as LogIn, D as Images, F as ChevronRight, G as ArrowLeft, I as ChevronLeft, L as ChevronDown, O as Heart, P as CircleCheck, R as Check, S as LogOut, U as ArrowUpRight, V as BookOpen, W as ArrowRight, _ as MessageCircle, a as Star, b as MapPin, d as Scale, f as Save, h as Phone, i as Trophy, j as EyeOff, k as GraduationCap, l as Send, n as UsersRound, o as Sparkles, r as UserRound, s as SlidersHorizontal, t as X, u as Search, v as Menu, x as Mail, y as Maximize2 } from "../_libs/lucide-react.mjs";
import { a as TSS_SERVER_FUNCTION, l as createServerFn } from "./createServerFn-yTfeHp1H.mjs";
import { t as enquirySchema } from "./enquiry-schema-BgM563PO.mjs";
import { t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { t as getServerFnById } from "../__23tanstack-start-server-fn-resolver-CuS4lEQ2.mjs";
import { a as DialogOverlay, i as DialogDescription, n as DialogClose, o as DialogPortal, r as DialogContent, s as DialogTitle, t as Dialog } from "../_libs/@radix-ui/react-dialog+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-DEc5nOfU.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function useServerFn(serverFn) {
	const router = useRouter();
	return import_react.useCallback(async (...args) => {
		try {
			const res = await serverFn(...args);
			if (isRedirect(res)) throw res;
			return res;
		} catch (err) {
			if (isRedirect(err)) {
				err.options._fromLocation = router.stores.location.get();
				return router.navigate(router.resolveRedirect(err).options);
			}
			throw err;
		}
	}, [router, serverFn]);
}
var AuthContext = (0, import_react.createContext)(null);
var demoAccounts = /* @__PURE__ */ new Map();
var sampleUser = {
	id: "sample-advisor",
	username: "SampleAdvisor",
	email: "sample@arthaprakriya.demo",
	phone: "",
	fullName: "Sample Advisor",
	region: "",
	studyArea: "",
	createdAt: "2026-01-15T00:00:00.000Z"
};
demoAccounts.set(sampleUser.id, {
	user: sampleUser,
	password: ""
});
function findAccount(identifier) {
	const normalizedIdentifier = identifier.trim().toLowerCase();
	const phoneDigits = normalizePhone(identifier);
	return [...demoAccounts.values()].find(({ user }) => user.username.toLowerCase() === normalizedIdentifier || user.email.toLowerCase() === normalizedIdentifier || phoneDigits.length >= 8 && normalizePhone(user.phone) === phoneDigits);
}
function normalizePhone(phone) {
	const digits = phone.replace(/\D/g, "");
	return digits.length === 12 && digits.startsWith("91") ? digits.slice(2) : digits;
}
function isValidPhone(phone) {
	const digits = phone.replace(/\D/g, "");
	return /^\+?[\d\s().-]+$/.test(phone.trim()) && digits.length >= 8 && digits.length <= 15;
}
function isUsernameAvailable(username, exceptUserId) {
	const normalizedUsername = username.trim().toLowerCase();
	return [...demoAccounts.values()].every(({ user }) => user.id === exceptUserId || user.username.toLowerCase() !== normalizedUsername);
}
function isEmailAvailable(email, exceptUserId) {
	const normalizedEmail = email.trim().toLowerCase();
	return [...demoAccounts.values()].every(({ user }) => user.id === exceptUserId || user.email.toLowerCase() !== normalizedEmail);
}
function isPhoneAvailable(phone, exceptUserId) {
	const normalizedPhone = normalizePhone(phone);
	if (!normalizedPhone) return true;
	return [...demoAccounts.values()].every(({ user }) => user.id === exceptUserId || normalizePhone(user.phone) !== normalizedPhone);
}
function createUsername(fullName, email) {
	const preferred = fullName.toLowerCase().replace(/[^a-z0-9_]/g, "");
	const emailName = email.split("@")[0].toLowerCase().replace(/[^a-z0-9_]/g, "");
	const base = (preferred || emailName || "student").slice(0, 20);
	let suffix = 1;
	let username = base.length >= 3 ? base : `student${base}`;
	while (!isUsernameAvailable(username)) {
		suffix += 1;
		username = `${base.slice(0, 24 - String(suffix).length)}${suffix}`;
	}
	return username;
}
async function registerDemoAccount(credentials) {
	if (!credentials.fullName.trim()) throw new Error("Enter your full name.");
	if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(credentials.email.trim())) throw new Error("Enter a valid email address.");
	if (!isValidPhone(credentials.phone)) throw new Error("Enter a valid mobile number with 8–15 digits.");
	if (!isEmailAvailable(credentials.email)) throw new Error("An account already uses that email address.");
	if (!isPhoneAvailable(credentials.phone)) throw new Error("An account already uses that mobile number.");
	const user = {
		id: `demo-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
		username: createUsername(credentials.fullName, credentials.email),
		email: credentials.email.trim(),
		phone: credentials.phone.trim(),
		fullName: credentials.fullName.trim(),
		region: credentials.region,
		studyArea: credentials.studyArea,
		createdAt: (/* @__PURE__ */ new Date()).toISOString()
	};
	demoAccounts.set(user.id, {
		user,
		password: credentials.password
	});
	return user;
}
async function loginDemoAccount(identifier, password) {
	const account = findAccount(identifier);
	if (!account || account.password !== password) throw new Error("The email, mobile number, or password is incorrect.");
	return account.user;
}
async function loginSampleAccount() {
	demoAccounts.set(sampleUser.id, {
		user: sampleUser,
		password: ""
	});
	return sampleUser;
}
function restoreDemoAccount(user) {
	if (!demoAccounts.has(user.id)) demoAccounts.set(user.id, {
		user,
		password: ""
	});
}
function updateDemoProfile(userId, changes) {
	const account = demoAccounts.get(userId);
	if (!account) throw new Error("This demo account is no longer available. Use Sample login or sign up again.");
	if (!isEmailAvailable(changes.email, userId)) throw new Error("An account already uses that email address.");
	if (!isPhoneAvailable(changes.phone, userId)) throw new Error("An account already uses that mobile number.");
	const updatedUser = {
		...account.user,
		fullName: changes.fullName.trim(),
		email: changes.email.trim(),
		phone: changes.phone.trim()
	};
	demoAccounts.set(userId, {
		...account,
		user: updatedUser
	});
	return updatedUser;
}
var SESSION_PROFILE_KEY = "arthaprakriya_demo_profile";
function isAuthUser(value) {
	if (!value || typeof value !== "object") return false;
	return "id" in value && typeof value.id === "string" && "username" in value && typeof value.username === "string" && "email" in value && typeof value.email === "string" && "phone" in value && typeof value.phone === "string" && "createdAt" in value && typeof value.createdAt === "string" && (!("fullName" in value) || typeof value.fullName === "string") && (!("region" in value) || typeof value.region === "string") && (!("studyArea" in value) || typeof value.studyArea === "string");
}
function readDemoProfile() {
	if (typeof window === "undefined") return null;
	const savedProfile = window.sessionStorage.getItem(SESSION_PROFILE_KEY);
	if (!savedProfile) return null;
	try {
		const profile = JSON.parse(savedProfile);
		if (isAuthUser(profile)) return {
			...profile,
			fullName: profile.fullName || profile.username,
			region: profile.region || "",
			studyArea: profile.studyArea || ""
		};
		window.sessionStorage.removeItem(SESSION_PROFILE_KEY);
		console.warn("Discarded an invalid temporary profile session.");
		return null;
	} catch (error) {
		window.sessionStorage.removeItem(SESSION_PROFILE_KEY);
		console.error("Could not read the temporary profile session.", error);
		return null;
	}
}
function saveDemoProfile(profile) {
	if (typeof window === "undefined") throw new Error("Temporary demo profiles can only be saved in a browser session.");
	window.sessionStorage.setItem(SESSION_PROFILE_KEY, JSON.stringify(profile));
}
function clearDemoProfile() {
	if (typeof window === "undefined") return;
	window.sessionStorage.removeItem(SESSION_PROFILE_KEY);
}
function AuthProvider({ children }) {
	const [user, setUser] = (0, import_react.useState)(null);
	const [isReady, setIsReady] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		try {
			const savedProfile = readDemoProfile();
			if (savedProfile) restoreDemoAccount(savedProfile);
			setUser(savedProfile);
		} catch (error) {
			console.error("Could not restore the temporary demo profile.", error);
		} finally {
			setIsReady(true);
		}
	}, []);
	const signUp = async (credentials) => {
		const newUser = await registerDemoAccount(credentials);
		saveDemoProfile(newUser);
		setUser(newUser);
		return newUser;
	};
	const signIn = async (identifier, password) => {
		const authenticatedUser = await loginDemoAccount(identifier, password);
		saveDemoProfile(authenticatedUser);
		setUser(authenticatedUser);
		return authenticatedUser;
	};
	const signInSample = async () => {
		const sampleAccount = await loginSampleAccount();
		saveDemoProfile(sampleAccount);
		setUser(sampleAccount);
		return sampleAccount;
	};
	const updateProfile = async (changes) => {
		if (!user) throw new Error("You need to be logged in to edit your profile.");
		const updatedUser = updateDemoProfile(user.id, changes);
		saveDemoProfile(updatedUser);
		setUser(updatedUser);
		return updatedUser;
	};
	const signOut = () => {
		setUser(null);
		try {
			clearDemoProfile();
		} catch (error) {
			console.error("Could not clear the temporary demo profile from this browser session.", error);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthContext.Provider, {
		value: {
			user,
			isReady,
			signUp,
			signIn,
			signInSample,
			updateProfile,
			isUsernameAvailable,
			isEmailAvailable,
			isPhoneAvailable,
			signOut
		},
		children
	});
}
var counsellors = [
	{
		initials: "KA",
		name: "Vidya",
		phone: "9032926925",
		state: "Karnataka",
		location: "Bengaluru & autonomous colleges",
		option: "Bengaluru (Karnataka) — Vidya",
		image: "/assets/counsellor-nayla-BoGWWT46.webp"
	},
	{
		initials: "AP",
		name: "Kumar",
		phone: "9837678909",
		state: "Andhra Pradesh",
		location: "Engineering & management admissions",
		option: "Andhra Pradesh — Kumar",
		image: "/assets/counsellor-ali-DABAIvhx.webp"
	},
	{
		initials: "TN",
		name: "Hema Sri",
		phone: "6938307976",
		state: "Tamil Nadu",
		location: "Chennai medical & allied health",
		option: "Chennai (Tamil Nadu) — Hema Sri",
		image: "/assets/counsellor-gabriel-Dy8MA53W.webp"
	}
];
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var submitAdvisorEnquiry = createServerFn({ method: "POST" }).inputValidator((input) => enquirySchema.parse(input)).handler(createSsrRpc("d0b7ff34494ecc226079485956b0d33c55d69167ac69368bbc85c16c9146b49b"));
var AdvisorFormContext = (0, import_react.createContext)(() => void 0);
var AdvisorFormPageContext = (0, import_react.createContext)(null);
function useAdvisorForm() {
	return (0, import_react.useContext)(AdvisorFormContext);
}
var interests = [
	"Engineering & Technology",
	"Business & Management",
	"Medicine & Healthcare",
	"Design & Creative Arts",
	"Law & Public Policy",
	"Arts & Humanities",
	"Not sure yet"
];
var emptyValues = {
	name: "",
	phone: "",
	email: "",
	interest: "",
	message: "",
	region: "",
	budget: "",
	callbackSlot: "",
	trap: ""
};
function AdvisorFormProvider({ children }) {
	const [open, setOpen] = (0, import_react.useState)(false);
	const [options, setOptions] = (0, import_react.useState)({});
	const [values, setValues] = (0, import_react.useState)(emptyValues);
	const [errors, setErrors] = (0, import_react.useState)({});
	const [sent, setSent] = (0, import_react.useState)(false);
	const [failed, setFailed] = (0, import_react.useState)(false);
	const submit = useServerFn(submitAdvisorEnquiry);
	const mutation = useMutation({
		mutationFn: submit,
		onSuccess: (result) => {
			if (!result.ok) return setFailed(true);
			setSent(true);
			setValues(emptyValues);
			options.onSubmitted?.();
		},
		onError: () => setFailed(true)
	});
	const openForm = (0, import_react.useCallback)((next = {}) => {
		setOptions(next);
		setSent(false);
		setFailed(false);
		setErrors({});
		setValues({
			...emptyValues,
			interest: next.quizAnswers?.["Study area"] ?? "",
			region: "",
			budget: next.quizAnswers?.["Annual tuition budget"] ?? "",
			callbackSlot: next.presentation === "page" ? "Morning (10 AM – 1 PM)" : "",
			message: next.college ? `I need More Information about ${next.college}${next.city ? `, ${next.city}` : ""}` : ""
		});
		setOpen(next.presentation !== "page");
	}, []);
	const updateField = (field, value) => setValues((current) => ({
		...current,
		[field]: value
	}));
	const setField = (field) => (event) => updateField(field, event.target.value);
	const onSubmit = (event) => {
		event.preventDefault();
		if (mutation.isPending) return;
		setFailed(false);
		const pageErrors = {};
		if (options.presentation === "page") {
			if (!values.region.trim()) pageErrors.region = "Choose your preferred region.";
			if (!values.interest.trim()) pageErrors.interest = "Choose a study area.";
			if (Object.keys(pageErrors).length > 0) {
				setErrors(pageErrors);
				return;
			}
		}
		const { region, budget, callbackSlot, ...enquiryValues } = values;
		const pageAnswers = {
			...region ? { "Preferred region": region } : {},
			...budget ? { "Annual tuition budget": budget } : {},
			...callbackSlot ? { "Preferred callback slot": callbackSlot } : {}
		};
		const input = {
			...enquiryValues,
			...options.college ? { college: options.college } : {},
			...Object.keys({
				...options.quizAnswers,
				...pageAnswers
			}).length ? { quizAnswers: {
				...options.quizAnswers,
				...pageAnswers
			} } : {}
		};
		const parsed = enquirySchema.safeParse(input);
		if (!parsed.success) {
			const next = pageErrors;
			for (const issue of parsed.error.issues) {
				const field = issue.path[0];
				if (typeof field === "string" && field in emptyValues && !next[field]) next[field] = issue.message;
			}
			setErrors(next);
			return;
		}
		setErrors({});
		mutation.mutate({ data: input });
	};
	const contextValue = (0, import_react.useMemo)(() => openForm, [openForm]);
	const pageContextValue = {
		values,
		errors,
		failed,
		sent,
		isPending: mutation.isPending,
		updateField,
		setField,
		onSubmit
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdvisorFormContext.Provider, {
		value: contextValue,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AdvisorFormPageContext.Provider, {
			value: pageContextValue,
			children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
				open,
				onOpenChange: setOpen,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, { className: "adv-overlay" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
					className: "adv-dialog",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "adv-sheet-handle",
							"aria-hidden": "true"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogClose, {
							className: "adv-close",
							"aria-label": "Close form",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 18 })
						}),
						sent ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "adv-success",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "adv-success-icon",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { size: 26 })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
									className: "adv-title",
									children: "Thank you. Your enquiry is with us."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
									className: "adv-desc",
									children: "An advisor will get in touch with you on the phone number you shared."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogClose, {
									className: "button-primary adv-submit",
									children: "Done"
								})
							]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "adv-kicker",
								children: "TALK TO AN ADVISOR"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
								className: "adv-title",
								children: ["Let’s find your ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "right fit." })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
								className: "adv-desc",
								children: options.college ? `Share your details and an advisor will contact you about ${options.college}${options.city ? `, ${options.city}` : ""}.` : "Share your details and an advisor will contact you."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								className: "adv-form",
								onSubmit,
								noValidate: true,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "adv-field",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												htmlFor: "adv-name",
												children: "Full name"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												id: "adv-name",
												name: "name",
												autoComplete: "name",
												maxLength: 100,
												value: values.name,
												onChange: setField("name"),
												"aria-invalid": Boolean(errors.name),
												"aria-describedby": errors.name ? "adv-name-error" : void 0
											}),
											errors.name && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												id: "adv-name-error",
												className: "adv-error",
												children: errors.name
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "adv-field",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												htmlFor: "adv-phone",
												children: "Phone number"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												id: "adv-phone",
												name: "phone",
												type: "tel",
												inputMode: "tel",
												autoComplete: "tel",
												maxLength: 20,
												placeholder: "+91",
												value: values.phone,
												onChange: setField("phone"),
												"aria-invalid": Boolean(errors.phone),
												"aria-describedby": errors.phone ? "adv-phone-error" : void 0
											}),
											errors.phone && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												id: "adv-phone-error",
												className: "adv-error",
												children: errors.phone
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "adv-field",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												htmlFor: "adv-email",
												children: ["Email ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Optional" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												id: "adv-email",
												name: "email",
												type: "email",
												autoComplete: "email",
												maxLength: 255,
												value: values.email,
												onChange: setField("email"),
												"aria-invalid": Boolean(errors.email),
												"aria-describedby": errors.email ? "adv-email-error" : void 0
											}),
											errors.email && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												id: "adv-email-error",
												className: "adv-error",
												children: errors.email
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "adv-field",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											htmlFor: "adv-interest",
											children: ["Interested in ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Optional" })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
											id: "adv-interest",
											name: "interest",
											value: values.interest,
											onChange: setField("interest"),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "",
												children: "Choose an area"
											}), interests.map((interest) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: interest }, interest))]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "adv-field adv-wide",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												htmlFor: "adv-message",
												children: ["Your question ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Optional" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
												id: "adv-message",
												name: "message",
												rows: 3,
												maxLength: 1e3,
												value: values.message,
												onChange: setField("message"),
												"aria-invalid": Boolean(errors.message)
											}),
											errors.message && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "adv-error",
												children: errors.message
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "adv-trap",
										"aria-hidden": "true",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											htmlFor: "adv-company",
											children: "Company"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											id: "adv-company",
											name: "company",
											tabIndex: -1,
											autoComplete: "off",
											value: values.trap,
											onChange: setField("trap")
										})]
									}),
									failed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "adv-error adv-wide",
										role: "alert",
										children: "We could not send your enquiry. Please try again."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "submit",
										className: "button-primary adv-submit adv-wide",
										disabled: mutation.isPending,
										children: [
											mutation.isPending ? "Sending…" : "Request a call back",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 16 })
										]
									})
								]
							})
						] })
					]
				})] })
			})]
		})
	});
}
function AdvisorCounsellingPage({ onDone }) {
	const form = (0, import_react.useContext)(AdvisorFormPageContext);
	if (!form) throw new Error("AdvisorCounsellingPage must be used within AdvisorFormProvider.");
	const selectedAdvisor = counsellors.find((advisor) => advisor.option === form.values.region) ?? counsellors[0];
	const fieldError = (field, id) => form.errors[field] ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "adv-error",
		id,
		children: form.errors[field]
	}) : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "counselling-page",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "counselling-intro",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "counselling-kicker",
					children: "FREE, PERSONAL ADMISSION GUIDANCE"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { children: [
					"Your next step,",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "made clearer." })
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "counselling-intro-copy",
					children: "Tell us what you’re looking for. A regional advisor will help you explore the right courses, colleges, and next steps."
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "counselling-layout",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "counselling-form-card",
				"aria-labelledby": "counselling-form-title",
				children: form.sent ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "counselling-success",
					role: "status",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "counselling-success-icon",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { size: 26 })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							id: "counselling-form-title",
							children: "Your request is on its way."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "An advisor will call you on the number you shared to plan your next steps." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "button-primary",
							onClick: onDone,
							children: ["Back to exploring ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 16 })]
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "counselling-form-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "01" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						id: "counselling-form-title",
						children: "Let’s get to know you"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "We’ll connect you with an advisor who knows your region." })] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "counselling-form",
					onSubmit: form.onSubmit,
					noValidate: true,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "counselling-field",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "counselling-name",
									children: "Full name"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: "counselling-name",
									name: "name",
									autoComplete: "name",
									maxLength: 100,
									placeholder: "Your name",
									value: form.values.name,
									onChange: form.setField("name"),
									"aria-invalid": Boolean(form.errors.name),
									"aria-describedby": form.errors.name ? "counselling-name-error" : void 0
								}),
								fieldError("name", "counselling-name-error")
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "counselling-field",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "counselling-phone",
									children: "Phone number"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: "counselling-phone",
									name: "phone",
									type: "tel",
									inputMode: "tel",
									autoComplete: "tel",
									maxLength: 20,
									placeholder: "+91 98765 43210",
									value: form.values.phone,
									onChange: form.setField("phone"),
									"aria-invalid": Boolean(form.errors.phone),
									"aria-describedby": form.errors.phone ? "counselling-phone-error" : void 0
								}),
								fieldError("phone", "counselling-phone-error")
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "counselling-field counselling-email",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									htmlFor: "counselling-email",
									children: ["Email ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Optional" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: "counselling-email",
									name: "email",
									type: "email",
									autoComplete: "email",
									maxLength: 255,
									placeholder: "you@example.com",
									value: form.values.email,
									onChange: form.setField("email"),
									"aria-invalid": Boolean(form.errors.email),
									"aria-describedby": form.errors.email ? "counselling-email-error" : void 0
								}),
								fieldError("email", "counselling-email-error")
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "counselling-field",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "counselling-region",
									children: "Preferred region"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									id: "counselling-region",
									name: "region",
									value: form.values.region,
									onChange: form.setField("region"),
									"aria-invalid": Boolean(form.errors.region),
									"aria-describedby": form.errors.region ? "counselling-region-error" : void 0,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "",
										children: "Choose your region"
									}), counsellors.map((advisor) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: advisor.option,
										children: advisor.option
									}, advisor.option))]
								}),
								fieldError("region", "counselling-region-error")
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "counselling-field",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "counselling-interest",
									children: "What would you like to study?"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									id: "counselling-interest",
									name: "interest",
									value: form.values.interest,
									onChange: form.setField("interest"),
									"aria-invalid": Boolean(form.errors.interest),
									"aria-describedby": form.errors.interest ? "counselling-interest-error" : void 0,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "",
										children: "Choose a study area"
									}), interests.map((interest) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: interest }, interest))]
								}),
								fieldError("interest", "counselling-interest-error")
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "counselling-field counselling-budget",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "counselling-budget",
								children: "Annual tuition budget"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								id: "counselling-budget",
								name: "budget",
								value: form.values.budget,
								onChange: form.setField("budget"),
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "",
										children: "Choose a budget"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Under ₹1 lakh" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "₹1–3 lakh" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "₹3–5 lakh" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "₹5 lakh+" })
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
							className: "counselling-slots",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", { children: "Best time to call" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "counselling-slot-options",
								children: [
									"Morning (10 AM – 1 PM)",
									"Afternoon (1 PM – 4 PM)",
									"Evening (4 PM – 7 PM)"
								].map((slot) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: form.values.callbackSlot === slot ? "is-selected" : "",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "radio",
										name: "callbackSlot",
										value: slot,
										checked: form.values.callbackSlot === slot,
										onChange: form.setField("callbackSlot")
									}), slot]
								}, slot))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "counselling-field counselling-wide",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									htmlFor: "counselling-message",
									children: ["Anything you’d like us to know? ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Optional" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									id: "counselling-message",
									name: "message",
									rows: 3,
									maxLength: 1e3,
									placeholder: "Questions, target colleges, or anything else...",
									value: form.values.message,
									onChange: form.setField("message"),
									"aria-invalid": Boolean(form.errors.message),
									"aria-describedby": form.errors.message ? "counselling-message-error" : void 0
								}),
								fieldError("message", "counselling-message-error")
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "adv-trap",
							"aria-hidden": "true",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "counselling-company",
								children: "Company"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "counselling-company",
								name: "company",
								tabIndex: -1,
								autoComplete: "off",
								value: form.values.trap,
								onChange: form.setField("trap")
							})]
						}),
						form.failed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "adv-error counselling-wide",
							role: "alert",
							children: "We could not send your request. Please try again."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "submit",
							className: "button-primary counselling-submit counselling-wide",
							disabled: form.isPending,
							children: [form.isPending ? "Sending your request…" : "Request free counselling", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 17 })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "counselling-privacy counselling-wide",
							children: "No spam, ever. Your details are only shared with your advisor."
						})
					]
				})] })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "counselling-advisor-card",
				"aria-label": "Your regional counselling team",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "counselling-advisor-topline",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {
							size: 16,
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "HERE WHEN YOU NEED US" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: [
						"Real people.",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
						"Local knowledge."
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "counselling-advisor-intro",
						children: "Speak directly with advisors who understand the colleges and admission process in your region."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "counselling-advisor-list",
						children: counsellors.map((advisor) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "counselling-advisor",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: advisor.image,
									alt: ""
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: advisor.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: advisor.location })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "counselling-advisor-region",
									children: advisor.state
								})
							]
						}, advisor.name))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "counselling-direct",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Prefer to talk now?" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Message or call your regional advisor directly." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "counselling-contact-actions",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									className: "counselling-whatsapp",
									href: `https://wa.me/91${selectedAdvisor.phone}?text=${encodeURIComponent("Hi, I would like free admission counselling.")}`,
									target: "_blank",
									rel: "noreferrer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, {
										size: 17,
										"aria-hidden": "true"
									}), " WhatsApp"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									className: "counselling-call",
									href: `tel:+91${selectedAdvisor.phone}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, {
										size: 17,
										"aria-hidden": "true"
									}), " Call now"]
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "counselling-advisor-footnote",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
							size: 15,
							"aria-hidden": "true"
						}), " Free guidance, no obligation."]
					})
				]
			})]
		})]
	});
}
var marquee_apollo_default = "/assets/marquee-apollo-DNWLcq5j.jpg";
var marquee_nh_default = "/assets/marquee-nh-C6plrVLz.png";
var marquee_bms_default = "/assets/marquee-bms-Cws6sy4_.png";
var marquee_mother_teresa_default = "/assets/marquee-mother-teresa-QRAY2Kom.png";
var marquee_vvism_default = "/assets/marquee-vvism-DSo1-Eqi.png";
var marquee_siddhartha_default = "/assets/marquee-siddhartha-CmPSrrPo.jpg";
var marquee_vemu_default = "/assets/marquee-vemu-CR9QNY2H.jpg";
var marquee_svce_default = "/assets/marquee-svce-CDt9gfB7.png";
var marquee_mits_default = "/assets/marquee-mits-CUTzJ_ET.jfif";
var pexels_clmcdk_fejcn_2057437867_29646491_default = "/assets/pexels-clmcdk-fejcn-2057437867-29646491-Dgrs0O8J.jpg";
var arthaprakriya_butterfly_logo_transparent_default = "/assets/arthaprakriya-butterfly-logo-transparent-1qK6xFnG.png";
function useAuth() {
	const context = (0, import_react.useContext)(AuthContext);
	if (!context) throw new Error("useAuth must be used within AuthProvider.");
	return context;
}
function ButterflyLogo({ size = 20 }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		className: "butterfly-logo-image",
		src: "/arthaprakriya-butterfly-logo.jpg",
		width: size,
		height: size,
		alt: "",
		"aria-hidden": "true"
	});
}
function BrandLockup({ compact = false, onClick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		className: `brand ${compact ? "compact" : ""}`,
		onClick,
		"aria-label": "Arthaprakriya Advisors LLP — Return to home",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "brand-mark",
			"aria-hidden": "true",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ButterflyLogo, { size: compact ? 17 : 20 })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "brand-text",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Arthaprakriya" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Advisors LLP" })]
		})]
	});
}
function messageFrom$2(error) {
	return error instanceof Error ? error.message : "Unable to sign in. Please try again.";
}
function LoginPage({ onLogin, onSampleLogin, onSignUp, onHome }) {
	const [identifier, setIdentifier] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [showPassword, setShowPassword] = (0, import_react.useState)(false);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const [notice, setNotice] = (0, import_react.useState)("");
	const submit = async (event) => {
		event.preventDefault();
		setError("");
		setNotice("");
		if (!identifier.trim() || !password) {
			setError("Enter your email or mobile number and password.");
			return;
		}
		setBusy(true);
		try {
			await onLogin(identifier, password);
		} catch (loginError) {
			setError(messageFrom$2(loginError));
			setBusy(false);
		}
	};
	const trySampleLogin = async () => {
		setError("");
		setNotice("");
		setBusy(true);
		try {
			await onSampleLogin();
		} catch (loginError) {
			setError(messageFrom$2(loginError));
			setBusy(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "auth-page",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "auth-page-header",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandLockup, { onClick: onHome }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: "auth-back-link",
					onClick: onHome,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {
							size: 16,
							"aria-hidden": "true"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "auth-home-desktop",
							children: "Back to home"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "auth-home-mobile",
							children: "Home"
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "auth-card",
				"aria-labelledby": "login-title",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "auth-card-heading",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "auth-kicker",
								children: "Student portal"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								id: "login-title",
								children: "Welcome back"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Sign in to access your saved colleges, match shortlist, and counsellor notes." })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						className: "auth-form",
						onSubmit: submit,
						noValidate: true,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "auth-field",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Email or mobile number" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									name: "identifier",
									autoComplete: "username",
									value: identifier,
									onChange: (event) => setIdentifier(event.target.value),
									placeholder: "Enter your email or mobile number",
									"aria-invalid": Boolean(error),
									required: true
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "auth-field",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "auth-field-title-row",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										htmlFor: "login-password",
										children: "Password"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "auth-text-link",
										"aria-label": "Forgot password?",
										onClick: () => setNotice("Password reset is not available in this frontend demo. Use Sample login or create an account."),
										children: "Forgot?"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "auth-password-wrap",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										id: "login-password",
										type: showPassword ? "text" : "password",
										name: "password",
										autoComplete: "current-password",
										value: password,
										onChange: (event) => setPassword(event.target.value),
										placeholder: "Enter your password",
										required: true
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "auth-password-toggle",
										"aria-label": showPassword ? "Hide password" : "Show password",
										onClick: () => setShowPassword((visible) => !visible),
										children: showPassword ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { size: 17 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { size: 17 })
									})]
								})]
							}),
							error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "auth-message auth-message-error",
								role: "alert",
								children: error
							}),
							notice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "auth-message auth-message-info",
								role: "status",
								children: notice
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								className: "auth-submit",
								disabled: busy,
								children: busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "auth-spinner",
									"aria-hidden": "true"
								}), "Signing in…"] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["Sign in ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
									size: 17,
									"aria-hidden": "true"
								})] })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "auth-alternative-divider",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "or continue with" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "auth-sample-login",
								onClick: trySampleLogin,
								disabled: busy,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogIn, {
									size: 16,
									"aria-hidden": "true"
								}), "Sample login"]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "auth-switch",
						children: [
							"New to Arthaprakriya?",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "auth-text-link",
								onClick: onSignUp,
								children: "Create a free account"
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "auth-page-disclosure",
				role: "note",
				children: "Demo authentication only: passwords are temporary and no email or phone is verified."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
				className: "auth-page-footer",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "auth-footer-desktop",
					children: [
						"© ",
						(/* @__PURE__ */ new Date()).getFullYear(),
						" Arthaprakriya Advisors LLP · Personal guidance for better educational choices"
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "auth-footer-mobile",
					children: [
						"© ",
						(/* @__PURE__ */ new Date()).getFullYear(),
						" Arthaprakriya Advisors LLP"
					]
				})]
			})
		]
	});
}
function messageFrom$1(error) {
	return error instanceof Error ? error.message : "Unable to save your profile. Please try again.";
}
function ProfilePage({ user, onSave, onViewSavedColleges, onViewSavedCourses, onLogout, onHome }) {
	const [editing, setEditing] = (0, import_react.useState)(false);
	const [fullName, setFullName] = (0, import_react.useState)(user.fullName || user.username);
	const [email, setEmail] = (0, import_react.useState)(user.email);
	const [phone, setPhone] = (0, import_react.useState)(user.phone);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const [notice, setNotice] = (0, import_react.useState)("");
	const cancelChanges = () => {
		setFullName(user.fullName || user.username);
		setEmail(user.email);
		setPhone(user.phone);
		setError("");
		setNotice("");
		setEditing(false);
	};
	const saveChanges = async (event) => {
		event.preventDefault();
		setError("");
		setNotice("");
		if (!fullName.trim() || !email.trim()) {
			setError("Full name and email address are required.");
			return;
		}
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
			setError("Enter a valid email address.");
			return;
		}
		setBusy(true);
		try {
			await onSave({
				fullName: fullName.trim(),
				email: email.trim(),
				phone: phone.trim()
			});
			setNotice("Profile changes saved for this demo session.");
			setEditing(false);
		} catch (saveError) {
			setError(messageFrom$1(saveError));
		} finally {
			setBusy(false);
		}
	};
	const createdDate = new Intl.DateTimeFormat("en", {
		month: "long",
		day: "numeric",
		year: "numeric"
	}).format(new Date(user.createdAt));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "auth-page auth-profile-page",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "auth-page-header",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				className: "auth-back-link",
				onClick: onHome,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {
					size: 16,
					"aria-hidden": "true"
				}), "Back to home"]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				className: "auth-header-logout",
				onClick: onLogout,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, {
					size: 16,
					"aria-hidden": "true"
				}), "Log out"]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "auth-profile-card",
			"aria-labelledby": "profile-title",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "auth-profile-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "auth-profile-avatar",
						"aria-hidden": "true",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserRound, { size: 25 })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "auth-kicker",
							children: "Your account"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							id: "profile-title",
							children: "My profile"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Manage your Arthaprakriya demo profile and saved items." })
					] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "auth-profile-note",
					role: "note",
					children: "Temporary demo profile. Details stay in this browser session and are not verified."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "auth-account-section",
					"aria-labelledby": "account-info-title",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "auth-section-heading",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "auth-kicker",
							children: "Account information"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							id: "account-info-title",
							children: "Personal details"
						})] }), !editing && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "auth-outline-button",
							onClick: () => {
								setNotice("");
								setEditing(true);
							},
							children: "Edit profile"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						className: "auth-form auth-profile-form",
						onSubmit: saveChanges,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "auth-field",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Full name" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: fullName,
									onChange: (event) => setFullName(event.target.value),
									readOnly: !editing,
									autoComplete: "name"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "auth-field",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Email address" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "email",
									value: email,
									onChange: (event) => setEmail(event.target.value),
									readOnly: !editing,
									autoComplete: "email"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "auth-field",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Phone number ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Optional" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "tel",
									value: phone,
									onChange: (event) => setPhone(event.target.value),
									readOnly: !editing,
									autoComplete: "tel",
									placeholder: "Add a phone number"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "auth-profile-date",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Account created" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: createdDate })]
							}),
							error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "auth-message auth-message-error",
								role: "alert",
								children: error
							}),
							notice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "auth-message auth-message-success",
								role: "status",
								children: notice
							}),
							editing && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "auth-profile-actions",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "auth-outline-button",
									onClick: cancelChanges,
									children: "Cancel changes"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "submit",
									className: "auth-submit auth-save-button",
									disabled: busy,
									children: [busy ? "Saving…" : "Save changes", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, {
										size: 16,
										"aria-hidden": "true"
									})]
								})]
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "auth-profile-shortcuts",
					"aria-label": "Saved items",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: onViewSavedColleges,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, {
								size: 19,
								"aria-hidden": "true"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "My saved colleges" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Review your college shortlist" })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
								size: 17,
								"aria-hidden": "true"
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: onViewSavedCourses,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, {
								size: 19,
								"aria-hidden": "true"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "My saved courses" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "See courses you have saved" })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
								size: 17,
								"aria-hidden": "true"
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: "auth-logout-link",
					onClick: onLogout,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, {
						size: 16,
						"aria-hidden": "true"
					}), "Log out"]
				})
			]
		})]
	});
}
function SavedCoursesPage({ courses, onRemove, onBrowse, onProfile }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "auth-page auth-saved-courses-page",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "auth-page-header",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				className: "auth-back-link",
				onClick: onProfile,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {
					size: 16,
					"aria-hidden": "true"
				}), "Back to profile"]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "auth-session-label",
				children: "Temporary demo account"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "auth-profile-card",
			"aria-labelledby": "saved-courses-title",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "auth-profile-heading",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "auth-profile-avatar",
					"aria-hidden": "true",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { size: 24 })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "auth-kicker",
						children: "Your shortlist"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						id: "saved-courses-title",
						children: "My saved courses"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Keep the programmes you are considering together in one place." })
				] })]
			}), courses.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "auth-saved-course-list",
				children: courses.map((course) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "auth-course-icon",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, {
							size: 17,
							fill: "currentColor",
							"aria-hidden": "true"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: course }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "auth-remove-course",
						"aria-label": `Remove ${course} from saved courses`,
						onClick: () => onRemove(course),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
							size: 17,
							"aria-hidden": "true"
						})
					})
				] }, course))
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "auth-empty-state",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "auth-empty-icon",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, {
							size: 24,
							"aria-hidden": "true"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "No saved courses yet" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Browse courses and use the heart button to add programmes to your shortlist." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "auth-submit",
						onClick: onBrowse,
						children: ["Browse courses ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
							size: 16,
							"aria-hidden": "true"
						})]
					})
				]
			})]
		})]
	});
}
function messageFrom(error) {
	return error instanceof Error ? error.message : "Unable to create your account. Please try again.";
}
var studyAreaOptions = Object.keys(courseOptionsByStream);
function regionLabel(region) {
	if (region === "Bengaluru, Karnataka") return "Bengaluru (Karnataka)";
	if (region === "Chennai, Tamil Nadu") return "Chennai (Tamil Nadu)";
	return region;
}
function SignupPage({ onSignUp, onAuthenticated, onLogin, onHome, isEmailAvailable, isPhoneAvailable }) {
	const [fullName, setFullName] = (0, import_react.useState)("");
	const [phone, setPhone] = (0, import_react.useState)("");
	const [email, setEmail] = (0, import_react.useState)("");
	const [region, setRegion] = (0, import_react.useState)("Bengaluru, Karnataka");
	const [studyArea, setStudyArea] = (0, import_react.useState)("Engineering & Technology");
	const [password, setPassword] = (0, import_react.useState)("");
	const [showPassword, setShowPassword] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const [invalidField, setInvalidField] = (0, import_react.useState)(null);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [success, setSuccess] = (0, import_react.useState)(false);
	const onAuthenticatedRef = (0, import_react.useRef)(onAuthenticated);
	onAuthenticatedRef.current = onAuthenticated;
	(0, import_react.useEffect)(() => {
		if (!success) return;
		const timeout = window.setTimeout(() => onAuthenticatedRef.current(), 700);
		return () => window.clearTimeout(timeout);
	}, [success]);
	const submit = async (event) => {
		event.preventDefault();
		setError("");
		setInvalidField(null);
		if (!fullName.trim()) {
			setInvalidField("fullName");
			setError("Enter your full name.");
			return;
		}
		if (!phone.trim()) {
			setInvalidField("phone");
			setError("Enter your mobile or WhatsApp number.");
			return;
		}
		const phoneDigits = phone.replace(/\D/g, "");
		if (!/^\+?[\d\s().-]+$/.test(phone.trim()) || phoneDigits.length < 8 || phoneDigits.length > 15) {
			setInvalidField("phone");
			setError("Enter a valid mobile number with 8–15 digits.");
			return;
		}
		if (!email.trim()) {
			setInvalidField("email");
			setError("Enter your email address.");
			return;
		}
		if (!region) {
			setInvalidField("region");
			setError("Choose your preferred region.");
			return;
		}
		if (!studyArea) {
			setInvalidField("studyArea");
			setError("Choose a study area.");
			return;
		}
		if (!password) {
			setInvalidField("password");
			setError("Create a password.");
			return;
		}
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
			setInvalidField("email");
			setError("Enter a valid email address.");
			return;
		}
		if (!isEmailAvailable(email.trim())) {
			setInvalidField("email");
			setError("An account already uses that email address.");
			return;
		}
		if (!isPhoneAvailable(phone)) {
			setInvalidField("phone");
			setError("An account already uses that mobile number.");
			return;
		}
		if (password.length < 8 || !/[A-Za-z]/.test(password) || !/\d/.test(password)) {
			setInvalidField("password");
			setError("Use at least 8 characters and include at least one letter and one number.");
			return;
		}
		setBusy(true);
		try {
			await onSignUp({
				fullName: fullName.trim(),
				phone: phone.trim(),
				email: email.trim().toLowerCase(),
				region,
				studyArea: window.innerWidth <= 620 ? "" : studyArea,
				password
			});
			setSuccess(true);
		} catch (signupError) {
			setError(messageFrom(signupError));
			setBusy(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "auth-page",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "auth-page-header",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandLockup, { onClick: onHome }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: "auth-back-link",
					onClick: onHome,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {
							size: 16,
							"aria-hidden": "true"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "auth-home-desktop",
							children: "Back to home"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "auth-home-mobile",
							children: "Home"
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "auth-card auth-card-signup",
				"aria-labelledby": "signup-title",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "auth-card-heading",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "auth-kicker",
								children: "Free student account"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
								id: "signup-title",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "auth-signup-title-desktop",
									children: "Create your shortlist account"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "auth-signup-title-mobile",
									children: "Create your account"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "auth-signup-copy-desktop",
								children: "Save college comparisons, track admission deadlines, and connect with your regional counsellor."
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "auth-signup-copy-mobile",
								children: "Save colleges, compare tuition, and connect with your regional advisor."
							})] })
						]
					}),
					success ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "auth-success-state",
						role: "status",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
								size: 28,
								"aria-hidden": "true"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Account created successfully." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Signing you in and returning you to your page…" })
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						className: "auth-form auth-signup-form",
						onSubmit: submit,
						noValidate: true,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "auth-field",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Full name" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									name: "name",
									autoComplete: "name",
									value: fullName,
									onChange: (event) => setFullName(event.target.value),
									placeholder: "Your full name",
									"aria-invalid": invalidField === "fullName",
									required: true
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "auth-field",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Mobile / WhatsApp" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "tel",
									name: "tel",
									autoComplete: "tel",
									inputMode: "tel",
									value: phone,
									onChange: (event) => setPhone(event.target.value),
									placeholder: "+91 98450 12345",
									"aria-invalid": invalidField === "phone",
									required: true
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "auth-field auth-signup-wide",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Email address" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "email",
									name: "email",
									autoComplete: "email",
									value: email,
									onChange: (event) => setEmail(event.target.value),
									placeholder: "you@example.com",
									"aria-invalid": invalidField === "email",
									required: true
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "auth-field",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Preferred region" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									name: "region",
									value: region,
									onChange: (event) => setRegion(event.target.value),
									"aria-invalid": invalidField === "region",
									required: true,
									children: supportedRegionOptions.map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: option,
										children: regionLabel(option)
									}, option))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "auth-field auth-study-area-field",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Study area" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									name: "study-area",
									value: studyArea,
									onChange: (event) => setStudyArea(event.target.value),
									"aria-invalid": invalidField === "studyArea",
									required: true,
									children: studyAreaOptions.map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: option,
										children: option
									}, option))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "auth-field auth-signup-wide",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "signup-password",
									children: "Create password"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "auth-password-wrap",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										id: "signup-password",
										type: showPassword ? "text" : "password",
										name: "new-password",
										autoComplete: "new-password",
										value: password,
										onChange: (event) => setPassword(event.target.value),
										placeholder: "Minimum 8 characters",
										"aria-invalid": invalidField === "password",
										required: true
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "auth-password-toggle",
										"aria-label": showPassword ? "Hide password" : "Show password",
										onClick: () => setShowPassword((visible) => !visible),
										children: showPassword ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { size: 17 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { size: 17 })
									})]
								})]
							}),
							error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "auth-message auth-message-error auth-signup-wide",
								role: "alert",
								children: error
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								className: "auth-submit auth-signup-wide",
								disabled: busy,
								children: busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "auth-spinner",
									"aria-hidden": "true"
								}), "Creating account…"] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["Create student account ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
									size: 17,
									"aria-hidden": "true"
								})] })
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "auth-switch",
						children: [
							"Already have an account?",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "auth-text-link",
								onClick: onLogin,
								children: "Sign in"
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "auth-page-disclosure",
				role: "note",
				children: "Demo account only: details are not verified and stay in this browser session."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
				className: "auth-page-footer",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "auth-footer-desktop",
					children: [
						"© ",
						(/* @__PURE__ */ new Date()).getFullYear(),
						" Arthaprakriya Advisors LLP · Personal guidance for better educational choices"
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "auth-footer-mobile",
					children: [
						"© ",
						(/* @__PURE__ */ new Date()).getFullYear(),
						" Arthaprakriya Advisors LLP"
					]
				})]
			})
		]
	});
}
function AmaravatiStupaIcon(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 120 120",
		fill: "none",
		stroke: "currentColor",
		...props,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M60 11v17m-5-12h10M57 11h6" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M35 51c0-14 11-24 25-24s25 10 25 24" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M32 51h56M36 59h48M32 68h56M38 59v9m12-9v9m20-9v9m12-9v9" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M38 68v9m12-9v9m20-9v9m12-9v9M28 78h64M34 78v7m52-7v7M24 86h72" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "45",
				cy: "43",
				r: "2",
				fill: "#2fb6d6",
				stroke: "none"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "75",
				cy: "43",
				r: "2",
				fill: "#2fb6d6",
				stroke: "none"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "60",
				cy: "35",
				r: "2",
				fill: "#2fb6d6",
				stroke: "none"
			})
		]
	});
}
function VidhanaSoudhaIcon(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 120 120",
		fill: "none",
		stroke: "currentColor",
		...props,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M60 16v9m-4-9h8" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M46 47c0-11 6-20 14-20s14 9 14 20M51 47c0-7 4-13 9-13s9 6 9 13" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M25 51h70M31 51v8m58-8v8M22 59h76M27 59v27m66-27v27M22 86h76M17 92h86" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M37 59v27m10-27v27m26-27v27m10-27v27M27 67h66M27 77h66" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "35",
				cy: "55",
				r: "2",
				fill: "#2fb6d6",
				stroke: "none"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "85",
				cy: "55",
				r: "2",
				fill: "#2fb6d6",
				stroke: "none"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "60",
				cy: "22",
				r: "2",
				fill: "#2fb6d6",
				stroke: "none"
			})
		]
	});
}
function ChennaiGopuramIcon(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 120 120",
		fill: "none",
		stroke: "currentColor",
		...props,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M60 14v10m-4-10h8" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M50 37h20l-3-8H53l-3 8Zm-5 11h30l-5-11H50l-5 11Zm-6 12h42l-6-12H45l-6 12Zm-6 13h54l-6-13H39l-6 13Z" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M29 73h62v13H29zM24 86h72v7H24z" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M55 93V79c0-4 2-7 5-7s5 3 5 7v14M45 79v7m30-7v7" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "60",
				cy: "33",
				r: "2",
				fill: "#2fb6d6",
				stroke: "none"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "47",
				cy: "55",
				r: "2",
				fill: "#2fb6d6",
				stroke: "none"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "73",
				cy: "55",
				r: "2",
				fill: "#2fb6d6",
				stroke: "none"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "40",
				cy: "68",
				r: "2",
				fill: "#2fb6d6",
				stroke: "none"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "80",
				cy: "68",
				r: "2",
				fill: "#2fb6d6",
				stroke: "none"
			})
		]
	});
}
var cities = [
	{
		name: "Andhra Pradesh",
		description: "Regional engineering, medical, and degree institutions.",
		shortDescription: "Engineering & degree colleges",
		Icon: AmaravatiStupaIcon
	},
	{
		name: "Bengaluru (Karnataka)",
		description: "Tech campuses, management schools, and liberal arts.",
		shortDescription: "Tech, management & liberal arts",
		Icon: VidhanaSoudhaIcon
	},
	{
		name: "Chennai (Tamil Nadu)",
		description: "Health sciences, research universities, and engineering.",
		shortDescription: "Health sciences & engineering",
		Icon: ChennaiGopuramIcon
	}
];
function CitySelector({ onSelect }) {
	const [selectedCity, setSelectedCity] = (0, import_react.useState)(null);
	const selectCity = (city) => {
		setSelectedCity(city);
		onSelect(city);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "city-selector-section",
		"aria-labelledby": "city-selector-title",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "city-selector-content",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "city-selector-heading",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						id: "city-selector-title",
						children: "Choose your city"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "city-selector-description-desktop",
						children: "Select a region to filter featured colleges and local advisors."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "city-selector-description-mobile",
						children: "Tap a region to filter featured colleges."
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "city-selector-grid",
				children: cities.map(({ name, description, shortDescription, Icon }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: `city-selector-card${selectedCity === name ? " is-selected" : ""}`,
					onClick: () => selectCity(name),
					"aria-label": `Choose ${name}`,
					"aria-pressed": selectedCity === name,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "city-selector-icon-wrap",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
								className: "city-selector-icon",
								"aria-hidden": "true",
								focusable: "false"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "city-selector-copy",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "city-selector-name",
									children: name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "city-selector-description city-selector-description-full",
									children: description
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "city-selector-description city-selector-description-short",
									children: shortDescription
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
							className: "city-selector-arrow",
							size: 18,
							"aria-hidden": "true"
						})
					]
				}, name))
			})]
		})
	});
}
var CONTACT_EMAIL = "hello@arthaprakriya.com";
var WHATSAPP_MESSAGE = "Hello Arthaprakriya, I would like help finding the right college.";
function whatsappLink(phone = "", message = WHATSAPP_MESSAGE) {
	return `https://wa.me/${phone.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
}
function getProtectedScreenDecision(isAuthenticated, destination) {
	if (isAuthenticated) return { allowed: true };
	return {
		allowed: false,
		redirectTo: "login",
		destination
	};
}
var SCREEN_HISTORY_KEY = "__arthaprakriyaScreen";
var screens = [
	"home",
	"quiz",
	"loading",
	"results",
	"directory",
	"details",
	"profile",
	"saved-courses",
	"counselling"
];
function isScreen(value) {
	return screens.some((screen) => screen === value);
}
function readScreenHistoryState(state) {
	if (!state || typeof state !== "object") return null;
	const value = state[SCREEN_HISTORY_KEY];
	if (!value || typeof value !== "object") return null;
	const navigation = value;
	const screen = navigation.screen;
	const step = navigation.step;
	const savedOnly = navigation.savedOnly;
	const returnScreen = navigation.returnScreen;
	const selectedCollegeId = navigation.selectedCollegeId;
	if (!isScreen(screen) || typeof step !== "number" || typeof savedOnly !== "boolean" || returnScreen !== "results" && returnScreen !== "directory" || typeof selectedCollegeId !== "string") return null;
	return {
		screen,
		step,
		savedOnly,
		returnScreen,
		selectedCollegeId
	};
}
function mergeScreenHistoryState(state, navigation) {
	return {
		...state && typeof state === "object" ? state : {},
		[SCREEN_HISTORY_KEY]: navigation
	};
}
var SAVED_STORAGE_KEY = "arthaprakriya_saved_colleges";
var featuredDisciplines = [...new Set(colleges.map((college) => college.discipline))];
var courseDirectoryItems = [
	{
		name: "B.Tech",
		disciplines: ["Engineering & Technology"]
	},
	{
		name: "MBA",
		disciplines: ["Business & Management"]
	},
	{
		name: "M.Tech",
		disciplines: ["Engineering & Technology"]
	},
	{
		name: "MBBS",
		disciplines: ["Medical & Health Sciences"]
	},
	{
		name: "B.Com",
		disciplines: ["Business & Management"]
	},
	{
		name: "B.Sc",
		disciplines: ["Medical & Health Sciences", "Arts & Humanities"]
	},
	{
		name: "B.Sc (Nursing)",
		disciplines: ["Medical & Health Sciences"]
	},
	{
		name: "BA",
		disciplines: ["Arts & Humanities", "Law & Public Policy"]
	},
	{
		name: "BBA",
		disciplines: ["Business & Management"]
	},
	{
		name: "BCA",
		disciplines: ["Engineering & Technology"]
	}
];
var loadMessages = [
	"Understanding your goals",
	"Shortlisting relevant courses",
	"Finding colleges that fit"
];
var loadingDurationMs = 5e3;
var quizStepLabels = [
	"Study area",
	"Course",
	"Location",
	"Education",
	"College priorities"
];
var quizOptionDescriptions = {
	"Engineering & Technology": "BTech, BE, Computer Science, AI",
	"Medical & Health Sciences": "MBBS, Allied Health, Pharmacy",
	"Business & Management": "BBA, MBA, BCom, Finance"
};
function QuizDropdown({ label, value, placeholder, options, onChange }) {
	const detailsRef = (0, import_react.useRef)(null);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "quiz-dropdown-wrap",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: label }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
			ref: detailsRef,
			className: "quiz-dropdown",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: value ? "" : "placeholder",
					children: value || placeholder
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
					size: 18,
					"aria-hidden": "true"
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "quiz-dropdown-backdrop",
					"aria-label": `Close ${label} options`,
					onClick: () => {
						if (detailsRef.current) detailsRef.current.open = false;
					}
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "quiz-dropdown-menu",
					role: "listbox",
					"aria-label": label,
					children: options.map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						role: "option",
						"aria-selected": value === option,
						className: value === option ? "selected" : "",
						onClick: () => {
							onChange(option);
							if (detailsRef.current) detailsRef.current.open = false;
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: option }), value === option ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
							size: 16,
							"aria-hidden": "true"
						}) : null]
					}, option))
				})
			]
		})]
	});
}
function MultiSelectDropdown({ active, options, onChange }) {
	const detailsRef = (0, import_react.useRef)(null);
	const values = Array.isArray(active) ? active : [];
	const summary = values.length > 0 ? `${values.length} selected: ${values.join(", ")}` : "Select up to 3 options";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
		ref: detailsRef,
		className: "multi-select-dropdown",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: summary }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
				size: 18,
				"aria-hidden": "true"
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "quiz-dropdown-backdrop",
				"aria-label": "Close options",
				onClick: () => {
					if (detailsRef.current) detailsRef.current.open = false;
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "multi-select-options",
				children: options.map((option) => {
					const selected = values.includes(option);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: selected ? "selected" : "",
						"aria-pressed": selected,
						onClick: () => {
							if (!selected && values.length >= 3) return;
							onChange(option);
							if (!selected && values.length + 1 === 3) window.requestAnimationFrame(() => {
								if (detailsRef.current) detailsRef.current.open = false;
							});
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: option }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "multi-select-check",
							"aria-hidden": "true",
							children: selected ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 15 }) : null
						})]
					}, option);
				})
			})
		]
	});
}
function CounsellorCarousel() {
	const railRef = (0, import_react.useRef)(null);
	const [activeIndex, setActiveIndex] = (0, import_react.useState)(0);
	const scrollToCard = (index) => {
		const rail = railRef.current;
		const card = rail?.children.item(index);
		if (!rail || !card) return;
		rail.scrollTo({
			left: card.offsetLeft,
			behavior: "smooth"
		});
	};
	const move = (direction) => {
		const next = Math.max(0, Math.min(counsellors.length - 1, activeIndex + direction));
		setActiveIndex(next);
		scrollToCard(next);
	};
	const updateActiveCard = () => {
		const rail = railRef.current;
		if (!rail) return;
		const cards = Array.from(rail.children);
		const railLeft = rail.getBoundingClientRect().left;
		let closest = 0;
		let closestDistance = Number.POSITIVE_INFINITY;
		cards.forEach((card, index) => {
			const cardLeft = card.getBoundingClientRect().left;
			const distance = Math.abs(cardLeft - railLeft);
			if (distance < closestDistance) {
				closest = index;
				closestDistance = distance;
			}
		});
		setActiveIndex(closest);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "counsellor-carousel",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			ref: railRef,
			className: "counsellor-rail",
			onScroll: () => updateActiveCard(),
			children: counsellors.map((counsellor) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "counsellor-card",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "counsellor-portrait",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "counsellor-state-badge",
						children: counsellor.initials
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: counsellor.image,
						alt: `${counsellor.name}, ${counsellor.state} counsellor`,
						width: 400,
						height: 400,
						loading: "lazy",
						decoding: "async"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "counsellor-card-details",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "counsellor-name",
						children: [counsellor.name, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "counsellor-state-inline",
							children: counsellor.initials
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "counsellor-state",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {
							size: 13,
							"aria-hidden": "true"
						}), counsellor.state]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: `tel:+91${counsellor.phone}`,
						className: "counsellor-call",
						"aria-label": `Call ${counsellor.name} in ${counsellor.state}`,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, {
							size: 17,
							"aria-hidden": "true"
						})
					})]
				})]
			}, counsellor.name))
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "counsellor-carousel-controls",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "counsellor-dots",
				"aria-hidden": "true",
				children: counsellors.map((counsellor, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { className: index === activeIndex ? "active" : "" }, counsellor.name))
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "counsellor-arrows",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => move(-1),
					disabled: activeIndex === 0,
					"aria-label": "Previous counsellor",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { size: 20 })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => move(1),
					disabled: activeIndex === counsellors.length - 1,
					"aria-label": "Next counsellor",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { size: 20 })
				})]
			})]
		})]
	});
}
function CollegeLogoMarquee({ inHeader = false }) {
	const logos = [
		["Apollo University", marquee_apollo_default],
		["New Horizons", marquee_nh_default],
		["BMS College of Engineering", marquee_bms_default],
		["Mother Teresa College", marquee_mother_teresa_default],
		["VVISM", marquee_vvism_default],
		["Siddhartha Institutions", marquee_siddhartha_default],
		["Vemu Institute of Technology", marquee_vemu_default],
		["SVCE", marquee_svce_default],
		["Madanapalle Institute of Technology", marquee_mits_default]
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: `college-logo-marquee${inHeader ? " college-logo-marquee-in-header" : ""}`,
		"aria-label": "Featured colleges",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "college-logo-marquee-track",
			children: [0, 1].map((copyIndex) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "college-logo-marquee-group",
				"aria-hidden": copyIndex === 1 ? "true" : void 0,
				children: logos.map(([name, logo]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "college-logo-wordmark",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: logo,
						alt: name
					})
				}, `${copyIndex}-${name}`))
			}, copyIndex))
		})
	});
}
function FeaturedCollegesSection({ onCollegeSelect, savedIds, onToggleSave }) {
	const [disciplineFilter, setDisciplineFilter] = (0, import_react.useState)(null);
	const featuredColleges = colleges.filter((college) => disciplineFilter === null || college.discipline === disciplineFilter).slice(0, 10);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "top-colleges-panel home-featured-colleges",
		"aria-labelledby": "featured-colleges-title",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "top-colleges-panel-heading",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, {
					size: 21,
					"aria-hidden": "true"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow",
					children: "Explore by study area"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					id: "featured-colleges-title",
					children: "Featured colleges"
				})] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "top-colleges-disciplines",
				role: "group",
				"aria-label": "Filter featured colleges by study area",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: disciplineFilter === null ? "active" : "",
					"aria-pressed": disciplineFilter === null,
					onClick: () => setDisciplineFilter(null),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "filter-label-desktop",
						children: "All study areas"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "filter-label-mobile",
						children: "All"
					})]
				}), featuredDisciplines.map((discipline) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: disciplineFilter === discipline ? "active" : "",
					"aria-pressed": disciplineFilter === discipline,
					onClick: () => setDisciplineFilter((current) => current === discipline ? null : discipline),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "filter-label-desktop",
						children: discipline
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "filter-label-mobile",
						children: discipline.startsWith("Engineering") ? "Engineering" : discipline.startsWith("Medical") ? "Medical" : discipline.startsWith("Arts") ? "Arts" : discipline
					})]
				}, discipline))]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "top-colleges-table-wrap",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "top-colleges-table",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("colgroup", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("col", { className: "top-colleges-col-name" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("col", { className: "top-colleges-col-ranking" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("col", { className: "top-colleges-col-location" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("col", { className: "top-colleges-col-study-area" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("col", { className: "top-colleges-col-shortlist" })
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								scope: "col",
								children: "College"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								scope: "col",
								children: "Ranking"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								scope: "col",
								children: "Location"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								scope: "col",
								children: "Study area"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								scope: "col",
								children: "Shortlist"
							})
						] }) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: featuredColleges.map((college) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								"data-label": "College",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "top-college-identity",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: college.image,
										alt: "",
										loading: "lazy"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "top-college-name",
										onClick: () => onCollegeSelect(college.id),
										children: college.name
									})]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								"data-label": "Ranking",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "top-college-ranking",
									"aria-label": "Ranking not yet provided",
									children: "—"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								"data-label": "Location",
								children: college.location
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								"data-label": "Study area",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "top-college-discipline",
									children: college.discipline
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								"data-label": "Shortlist",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: `top-college-save${savedIds.includes(college.id) ? " is-saved" : ""}`,
									"aria-label": `${savedIds.includes(college.id) ? "Remove" : "Save"} ${college.name}`,
									"aria-pressed": savedIds.includes(college.id),
									onClick: () => onToggleSave(college.id),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bookmark, {
										size: 14,
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: savedIds.includes(college.id) ? "Saved" : "Save" })]
								})
							})
						] }, college.id)) })
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "top-colleges-disclaimer",
				children: "Showing available college profiles. Rankings will be added by the admin."
			})
		]
	});
}
function DiscoveryExperience() {
	const { user, signUp, signIn, signInSample, updateProfile, isEmailAvailable, isPhoneAvailable, signOut } = useAuth();
	const [screen, setScreen] = (0, import_react.useState)("home");
	const [pendingScreen, setPendingScreen] = (0, import_react.useState)("home");
	const [authDialogMode, setAuthDialogMode] = (0, import_react.useState)(null);
	const [returnScreen, setReturnScreen] = (0, import_react.useState)("directory");
	const [step, setStep] = (0, import_react.useState)(0);
	const [answers, setAnswers] = (0, import_react.useState)({});
	const [preferredSubject, setPreferredSubject] = (0, import_react.useState)("");
	const [selectedCollegeId, setSelectedCollegeId] = (0, import_react.useState)(colleges[0]?.id ?? "");
	const [savedIds, setSavedIds] = (0, import_react.useState)([]);
	const [comparedIds, setComparedIds] = (0, import_react.useState)([]);
	const [compareOpen, setCompareOpen] = (0, import_react.useState)(false);
	const [websiteModalCollege, setWebsiteModalCollege] = (0, import_react.useState)(null);
	const [galleryIndex, setGalleryIndex] = (0, import_react.useState)(null);
	const [mobileMenuOpen, setMobileMenuOpen] = (0, import_react.useState)(false);
	const [enquired, setEnquired] = (0, import_react.useState)(false);
	const [search, setSearch] = (0, import_react.useState)("");
	const [selectedStudyCity, setSelectedStudyCity] = (0, import_react.useState)(null);
	const [savedCourseNames, setSavedCourseNames] = (0, import_react.useState)([]);
	const [profileMenuOpen, setProfileMenuOpen] = (0, import_react.useState)(false);
	const [courseDrawerOpen, setCourseDrawerOpen] = (0, import_react.useState)(false);
	const [courseDrawerView, setCourseDrawerView] = (0, import_react.useState)("courses");
	const [courseDrawerSearch, setCourseDrawerSearch] = (0, import_react.useState)("");
	const [selectedDirectoryCourse, setSelectedDirectoryCourse] = (0, import_react.useState)(null);
	const [selectedCourseCity, setSelectedCourseCity] = (0, import_react.useState)(null);
	const [selectedCourseProgram, setSelectedCourseProgram] = (0, import_react.useState)(null);
	const [courseCitiesOpen, setCourseCitiesOpen] = (0, import_react.useState)(true);
	const [courseStreamsOpen, setCourseStreamsOpen] = (0, import_react.useState)(false);
	const [savedOnly, setSavedOnly] = (0, import_react.useState)(false);
	const [directoryDiscipline, setDirectoryDiscipline] = (0, import_react.useState)("All study areas");
	const [directoryLimit, setDirectoryLimit] = (0, import_react.useState)(9);
	const [loadingLine, setLoadingLine] = (0, import_react.useState)(0);
	const [loadingProgress, setLoadingProgress] = (0, import_react.useState)(0);
	const [resultsLimit, setResultsLimit] = (0, import_react.useState)(4);
	const [homeGuidance, setHomeGuidance] = (0, import_react.useState)(null);
	const searchInputRef = (0, import_react.useRef)(null);
	const stickyHeaderRef = (0, import_react.useRef)(null);
	const touchStartXRef = (0, import_react.useRef)(null);
	const profileMenuRef = (0, import_react.useRef)(null);
	const openAdvisorForm = useAdvisorForm();
	const [locationCity, setLocationCity] = (0, import_react.useState)("");
	const [openToRelocating, setOpenToRelocating] = (0, import_react.useState)("");
	const [entranceExam, setEntranceExam] = (0, import_react.useState)("");
	const [scoreRankRange, setScoreRankRange] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		const handlePopState = (event) => {
			const navigation = readScreenHistoryState(event.state);
			if (!navigation) return;
			setScreen(navigation.screen);
			setStep(navigation.step);
			setSavedOnly(navigation.savedOnly);
			setReturnScreen(navigation.returnScreen);
			setSelectedCollegeId(navigation.selectedCollegeId);
			setGalleryIndex(null);
			setCompareOpen(false);
			setCourseDrawerOpen(false);
			setMobileMenuOpen(false);
			setProfileMenuOpen(false);
		};
		window.addEventListener("popstate", handlePopState);
		return () => window.removeEventListener("popstate", handlePopState);
	}, []);
	(0, import_react.useEffect)(() => {
		if (screen === "loading") return;
		const navigation = {
			screen,
			step: screen === "quiz" ? step : 0,
			savedOnly: screen === "directory" && savedOnly,
			returnScreen: screen === "details" ? returnScreen : "directory",
			selectedCollegeId: screen === "details" ? selectedCollegeId : ""
		};
		const current = readScreenHistoryState(window.history.state);
		if (current && current.screen === navigation.screen && current.step === navigation.step && current.savedOnly === navigation.savedOnly && current.returnScreen === navigation.returnScreen && current.selectedCollegeId === navigation.selectedCollegeId) return;
		const nextState = mergeScreenHistoryState(window.history.state, navigation);
		if (!current) window.history.replaceState(nextState, "", window.location.href);
		else window.history.pushState(nextState, "", window.location.href);
	}, [
		screen,
		step,
		savedOnly,
		returnScreen,
		selectedCollegeId
	]);
	(0, import_react.useEffect)(() => {
		try {
			const raw = window.localStorage.getItem(SAVED_STORAGE_KEY);
			if (!raw) return;
			const parsed = JSON.parse(raw);
			if (Array.isArray(parsed)) {
				const valid = parsed.filter((id) => typeof id === "string" && colleges.some((c) => c.id === id));
				setSavedIds(valid);
			}
		} catch {}
	}, []);
	(0, import_react.useEffect)(() => {
		try {
			window.localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(savedIds));
		} catch {}
	}, [savedIds]);
	(0, import_react.useEffect)(() => {
		if (screen !== "directory") return;
		const onKeyDown = (event) => {
			if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
				event.preventDefault();
				searchInputRef.current?.focus();
			}
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [screen]);
	(0, import_react.useEffect)(() => {
		if (screen !== "loading") return;
		setLoadingProgress(0);
		const startedAt = Date.now();
		const interval = window.setInterval(() => setLoadingLine((line) => (line + 1) % loadMessages.length), 850);
		const progressInterval = window.setInterval(() => {
			setLoadingProgress(Math.min(100, Math.floor((Date.now() - startedAt) / loadingDurationMs * 100)));
		}, 100);
		const timeout = window.setTimeout(() => {
			setLoadingProgress(100);
			setScreen("results");
		}, loadingDurationMs);
		return () => {
			window.clearInterval(interval);
			window.clearInterval(progressInterval);
			window.clearTimeout(timeout);
		};
	}, [screen]);
	(0, import_react.useEffect)(() => {
		if (screen !== "details") setGalleryIndex(null);
	}, [screen]);
	(0, import_react.useEffect)(() => {
		if (!profileMenuOpen) return;
		const closeOnOutsideClick = (event) => {
			if (event.target instanceof Node && !profileMenuRef.current?.contains(event.target)) setProfileMenuOpen(false);
		};
		const closeOnEscape = (event) => {
			if (event.key === "Escape") setProfileMenuOpen(false);
		};
		document.addEventListener("pointerdown", closeOnOutsideClick);
		document.addEventListener("keydown", closeOnEscape);
		return () => {
			document.removeEventListener("pointerdown", closeOnOutsideClick);
			document.removeEventListener("keydown", closeOnEscape);
		};
	}, [profileMenuOpen]);
	(0, import_react.useEffect)(() => {
		if (screen !== "home") return;
		const observer = new IntersectionObserver((entries) => {
			entries.forEach((entry) => {
				if (entry.isIntersecting) {
					entry.target.classList.add("is-visible");
					observer.unobserve(entry.target);
				}
			});
		}, { threshold: .15 });
		document.querySelectorAll(".scroll-reveal, .home-premium-reveal").forEach((el) => observer.observe(el));
		return () => observer.disconnect();
	}, [screen]);
	(0, import_react.useEffect)(() => {
		window.scrollTo(0, 0);
	}, [screen, step]);
	(0, import_react.useEffect)(() => {
		const header = stickyHeaderRef.current;
		const pageShell = header?.parentElement;
		if (!header || !pageShell) return;
		const updateHeaderHeight = () => {
			pageShell.style.setProperty("--header-height", `${header.getBoundingClientRect().height}px`);
		};
		updateHeaderHeight();
		const observer = new ResizeObserver(updateHeaderHeight);
		observer.observe(header);
		return () => observer.disconnect();
	}, [screen]);
	(0, import_react.useEffect)(() => {
		if (user || screen !== "profile" && screen !== "saved-courses") return;
		setPendingScreen(screen);
		setAuthDialogMode("login");
		setScreen("home");
	}, [screen, user]);
	const answerSummary = () => {
		const summary = {};
		questions.forEach((question, index) => {
			const answer = answers[index];
			if (answer && answer.length) summary[question.title] = Array.isArray(answer) ? answer.join(", ") : answer;
		});
		if (locationCity.trim()) summary["Preferred Study Region"] = locationCity.trim();
		if (openToRelocating) summary["Open to relocating"] = openToRelocating;
		if (entranceExam.trim()) summary["Entrance Exam Taken"] = entranceExam.trim();
		if (scoreRankRange.trim()) summary["Score / Rank Range"] = scoreRankRange.trim();
		return summary;
	};
	const talkToAdvisor = (college, city) => {
		setMobileMenuOpen(false);
		openAdvisorForm({
			quizAnswers: answerSummary(),
			...college ? {
				college,
				city,
				onSubmitted: () => setEnquired(true)
			} : {}
		});
	};
	const openCounsellingPage = () => {
		setMobileMenuOpen(false);
		setProfileMenuOpen(false);
		openAdvisorForm({
			quizAnswers: answerSummary(),
			presentation: "page"
		});
		setScreen("counselling");
	};
	const requestLogin = (destination, authPage = "login") => {
		setPendingScreen(destination);
		setHomeGuidance(null);
		setMobileMenuOpen(false);
		setProfileMenuOpen(false);
		setAuthDialogMode(authPage);
	};
	const requireAuthentication = (destination) => {
		const decision = getProtectedScreenDecision(Boolean(user), destination);
		if (decision.allowed) return true;
		requestLogin(decision.destination, decision.redirectTo);
		return false;
	};
	const completeAuthentication = () => {
		const destination = pendingScreen;
		setProfileMenuOpen(destination === "home");
		setAuthDialogMode(null);
		setScreen(destination);
		setPendingScreen("home");
	};
	const closeAuthDialog = () => {
		setAuthDialogMode(null);
		setPendingScreen("home");
	};
	const handleLogin = async (identifier, password) => {
		await signIn(identifier, password);
		completeAuthentication();
	};
	const handleSampleLogin = async () => {
		await signInSample();
		completeAuthentication();
	};
	const logout = () => {
		try {
			signOut();
		} finally {
			setProfileMenuOpen(false);
			setHomeGuidance(null);
			setSavedOnly(false);
			if (readScreenHistoryState(window.history.state)) window.history.replaceState(mergeScreenHistoryState(window.history.state, {
				screen: "home",
				step: 0,
				savedOnly: false,
				returnScreen: "directory",
				selectedCollegeId: ""
			}), "", window.location.href);
			setScreen("home");
		}
	};
	const startQuiz = (fromBeginning = false) => {
		if (fromBeginning) setStep(0);
		else {
			const firstUnanswered = questions.findIndex((_, index) => {
				const value = answers[index];
				return !value || Array.isArray(value) && value.length === 0;
			});
			setStep(firstUnanswered === -1 ? 0 : firstUnanswered);
		}
		if (!requireAuthentication("quiz")) return;
		setMobileMenuOpen(false);
		setScreen("quiz");
	};
	const openDirectory = (onlySaved = false) => {
		setMobileMenuOpen(false);
		setSavedOnly(onlySaved);
		if (!requireAuthentication("directory")) return;
		setScreen("directory");
	};
	const requestHomeAction = (action) => {
		if (!user) {
			requestLogin(action === "matches" ? "quiz" : "directory");
			return;
		}
		if (screen === "home" || !user && (screen === "profile" || screen === "saved-courses")) {
			setMobileMenuOpen(false);
			setHomeGuidance(action);
			return;
		}
		if (action === "matches") startQuiz(false);
		else openDirectory(false);
	};
	const continueHomeAction = () => {
		const action = homeGuidance;
		setHomeGuidance(null);
		if (action === "matches") startQuiz(false);
		if (action === "colleges") openDirectory(false);
	};
	const selectOption = (option) => {
		const current = answers[step];
		if (questions[step]?.multi) {
			const values = Array.isArray(current) ? current : [];
			if (values.includes(option)) setAnswers({
				...answers,
				[step]: values.filter((item) => item !== option)
			});
			else {
				if (values.length >= 3) return;
				setAnswers({
					...answers,
					[step]: [...values, option]
				});
			}
		} else setAnswers({
			...answers,
			[step]: option
		});
	};
	const next = () => {
		if (step < questions.length - 1) setStep(step + 1);
		else {
			setLoadingLine(0);
			setResultsLimit(4);
			setScreen("loading");
		}
	};
	const toggleSaved = (id) => setSavedIds((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
	const toggleSavedCourse = (course) => setSavedCourseNames((current) => current.includes(course) ? current.filter((item) => item !== course) : [...current, course]);
	const toggleCompare = (id) => setComparedIds((current) => {
		if (current.includes(id)) return current.filter((item) => item !== id);
		if (current.length >= 3) return [...current.slice(1), id];
		return [...current, id];
	});
	const openDetails = (id, source) => {
		setSelectedCollegeId(id);
		setReturnScreen(source);
		setEnquired(false);
		setGalleryIndex(null);
		if (!requireAuthentication("details")) return;
		setMobileMenuOpen(false);
		setScreen("details");
	};
	const goHome = () => {
		setMobileMenuOpen(false);
		setProfileMenuOpen(false);
		setScreen("home");
	};
	const goBackWithinApp = (fallback) => {
		if (readScreenHistoryState(window.history.state) && window.history.length > 1) {
			window.history.back();
			return;
		}
		fallback();
	};
	const resetDirectoryFilters = () => {
		setSearch("");
		setSelectedStudyCity(null);
		setSelectedDirectoryCourse(null);
		setSelectedCourseCity(null);
		setSelectedCourseProgram(null);
		setDirectoryDiscipline("All study areas");
		setSavedOnly(false);
		setDirectoryLimit(9);
	};
	const selectStudyCity = (city) => {
		resetDirectoryFilters();
		setSelectedStudyCity(city);
		requestHomeAction("colleges");
	};
	const browseSavedCourses = () => {
		setScreen("directory");
		setCourseDrawerView("courses");
		setCourseDrawerOpen(true);
	};
	const matchedColleges = (0, import_react.useMemo)(() => getPersonalizedMatches(answers, preferredSubject), [answers, preferredSubject]);
	const visibleColleges = (0, import_react.useMemo)(() => colleges.filter((college) => {
		const matchesSearch = `${college.name} ${college.location} ${college.course} ${college.discipline} ${college.highlights.join(" ")}`.toLowerCase().includes(search.trim().toLowerCase());
		const selectedCourse = courseDirectoryItems.find((course) => course.name === selectedDirectoryCourse);
		const matchesCourse = !selectedCourse || selectedCourse.disciplines.includes(college.discipline);
		const matchesStudyCity = !selectedStudyCity || (selectedStudyCity === "Andhra Pradesh" ? college.location.toLowerCase().includes("andhra pradesh") : college.city === selectedStudyCity.split(" (")[0]);
		const matchesCity = !selectedCourseCity || college.city === selectedCourseCity;
		const matchesProgram = !selectedCourseProgram || college.course === selectedCourseProgram;
		const matchesSaved = !savedOnly || savedIds.includes(college.id);
		const matchesDiscipline = directoryDiscipline === "All study areas" || college.discipline === directoryDiscipline || directoryDiscipline === "Arts & Humanities" && college.discipline.includes("Arts");
		return matchesSearch && matchesCourse && matchesStudyCity && matchesCity && matchesProgram && matchesSaved && matchesDiscipline;
	}), [
		search,
		selectedStudyCity,
		selectedDirectoryCourse,
		selectedCourseCity,
		selectedCourseProgram,
		savedOnly,
		savedIds,
		directoryDiscipline
	]);
	const savedColleges = (0, import_react.useMemo)(() => colleges.filter((college) => savedIds.includes(college.id)), [savedIds]);
	const comparedColleges = (0, import_react.useMemo)(() => comparedIds.map((id) => {
		const matched = matchedColleges.find((item) => item.id === id);
		if (matched) return matched;
		const profile = colleges.find((item) => item.id === id);
		if (!profile) return void 0;
		return {
			...profile,
			matchScore: profile.baseScore,
			match: `${profile.baseScore}%`,
			tag: profile.defaultTag
		};
	}).filter((item) => Boolean(item)), [comparedIds, matchedColleges]);
	const activeNav = screen === "home" ? "home" : screen === "results" || screen === "quiz" ? "discover" : screen === "directory" && savedOnly ? "saved" : "colleges";
	const renderProfileMenu = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "header-profile-menu",
		ref: profileMenuRef,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			className: "header-profile-trigger",
			"aria-label": user ? `Open profile menu for ${user.fullName || user.username}` : "Open login and signup menu",
			"aria-haspopup": "menu",
			"aria-expanded": profileMenuOpen,
			onClick: () => setProfileMenuOpen((open) => !open),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "header-profile-avatar",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserRound, { size: 18 })
			})
		}), profileMenuOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "header-profile-dropdown",
			role: "menu",
			"aria-label": "Account options",
			children: user ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "header-profile-dropdown-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: user.fullName || user.username }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: user.email })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					role: "menuitem",
					onClick: () => {
						setProfileMenuOpen(false);
						setScreen("profile");
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserRound, {
						size: 16,
						"aria-hidden": "true"
					}), "My Profile"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					role: "menuitem",
					onClick: () => {
						setProfileMenuOpen(false);
						openDirectory(true);
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, {
						size: 16,
						"aria-hidden": "true"
					}), "My Saved Colleges"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					role: "menuitem",
					onClick: () => {
						setProfileMenuOpen(false);
						setScreen("saved-courses");
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, {
						size: 16,
						"aria-hidden": "true"
					}), "My Saved Courses"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					role: "menuitem",
					className: "header-profile-logout",
					onClick: logout,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, {
						size: 16,
						"aria-hidden": "true"
					}), "Logout"]
				})
			] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				role: "menuitem",
				onClick: () => {
					setProfileMenuOpen(false);
					setPendingScreen("home");
					setAuthDialogMode("login");
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserRound, {
					size: 16,
					"aria-hidden": "true"
				}), "Login"]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				role: "menuitem",
				onClick: () => {
					setProfileMenuOpen(false);
					setPendingScreen("home");
					setAuthDialogMode("signup");
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
					size: 16,
					"aria-hidden": "true"
				}), "Sign Up"]
			})] })
		})]
	});
	const renderStickyHeader = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		ref: stickyHeaderRef,
		className: "site-header",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "site-header-inner",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandLockup, { onClick: goHome }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
						className: "desktop-nav",
						"aria-label": "Primary navigation",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: `nav-link ${activeNav === "home" ? "active" : ""}`,
								onClick: goHome,
								children: "Home"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: `nav-link ${activeNav === "discover" ? "active" : ""}`,
								onClick: () => requestHomeAction("matches"),
								children: "Find matches"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: `nav-link ${activeNav === "colleges" ? "active" : ""}`,
								onClick: () => requestHomeAction("colleges"),
								children: "Colleges"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: `nav-link ${activeNav === "saved" ? "active" : ""}`,
								onClick: () => openDirectory(true),
								children: ["Saved", savedIds.length > 0 ? ` (${savedIds.length})` : ""]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "header-actions",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "mobile-saved-link",
								onClick: () => openDirectory(true),
								children: ["Saved ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: savedIds.length })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "button-primary header-cta",
								onClick: openCounsellingPage,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "header-cta-icon",
										"aria-hidden": "true",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { size: 16 })
									}),
									"Free counselling",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "header-cta-dot",
										"aria-hidden": "true"
									})
								]
							}),
							renderProfileMenu(),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "mobile-menu",
								"aria-label": mobileMenuOpen ? "Close menu" : "Open menu",
								"aria-expanded": mobileMenuOpen,
								onClick: () => setMobileMenuOpen((open) => !open),
								children: mobileMenuOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 21 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { size: 21 })
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `mobile-nav-drawer ${mobileMenuOpen ? "open" : ""}`,
				"aria-hidden": !mobileMenuOpen,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mobile-nav-drawer-inner",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
						className: "mobile-nav-panel",
						"aria-label": "Mobile navigation",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: activeNav === "home" ? "active" : "",
								onClick: goHome,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Home" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 16 })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: activeNav === "discover" ? "active" : "",
								onClick: () => requestHomeAction("matches"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Help me find my college" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 16 })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: activeNav === "colleges" ? "active" : "",
								onClick: () => requestHomeAction("colleges"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Explore colleges" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 16 })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: activeNav === "saved" ? "active" : "",
								onClick: () => openDirectory(true),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Saved shortlist", savedIds.length > 0 ? ` (${savedIds.length})` : ""] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { size: 16 })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									setMobileMenuOpen(false);
									if (user) setScreen("profile");
									else {
										setPendingScreen("home");
										setAuthDialogMode("login");
									}
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: user ? "My profile" : "Log in or sign up" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserRound, { size: 16 })]
							})
						]
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "admissions-marquee",
				role: "region",
				"aria-label": "Admissions announcements",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "admissions-marquee-badge",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Admissions Open 2027–28" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "NEW" })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "admissions-marquee-window",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "admissions-marquee-track",
						children: [0, 1].map((copyIndex) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "admissions-marquee-group",
							"aria-hidden": copyIndex === 1 ? "true" : void 0,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Explore Top Colleges" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {
									"aria-hidden": "true",
									children: "✦"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Personalised Admission Guidance" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {
									"aria-hidden": "true",
									children: "✦"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Engineering | Medical | Management" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {
									"aria-hidden": "true",
									children: "✦"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Book Your Free Counselling" })
							]
						}, copyIndex))
					})
				})]
			})
		]
	}), authDialogMode && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: true,
		onOpenChange: (open) => {
			if (!open) closeAuthDialog();
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, { className: "auth-dialog-overlay" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "auth-dialog-content",
			"data-mode": authDialogMode,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
					className: "sr-only",
					children: authDialogMode === "signup" ? "Create a student account" : "Student sign in"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
					className: "sr-only",
					children: "Sign in or create an account to access your saved colleges and student profile."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogClose, {
					asChild: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "auth-dialog-close",
						"aria-label": "Close account dialog",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
							size: 18,
							"aria-hidden": "true"
						})
					})
				}),
				authDialogMode === "signup" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SignupPage, {
					onSignUp: async (credentials) => {
						await signUp(credentials);
					},
					onAuthenticated: completeAuthentication,
					onLogin: () => setAuthDialogMode("login"),
					onHome: closeAuthDialog,
					isEmailAvailable,
					isPhoneAvailable
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoginPage, {
					onLogin: handleLogin,
					onSampleLogin: handleSampleLogin,
					onSignUp: () => setAuthDialogMode("signup"),
					onHome: closeAuthDialog
				})
			]
		})] })
	})] });
	const renderCompareTray = () => {
		if (comparedColleges.length === 0) return null;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "compare-tray",
			role: "region",
			"aria-label": "Selected colleges for comparison",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "compare-tray-info",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scale, { size: 16 }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: comparedColleges.length }),
					" ",
					comparedColleges.length === 1 ? "college" : "colleges",
					" selected"
				] })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "compare-tray-actions",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "compare-clear",
					onClick: () => setComparedIds([]),
					children: "Clear"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: "button-primary compare-launch",
					onClick: () => setCompareOpen(true),
					children: [
						"Compare (",
						comparedColleges.length,
						") ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 14 })
					]
				})]
			})]
		});
	};
	const compareModal = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: compareOpen,
		onOpenChange: setCompareOpen,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, { className: "adv-overlay" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "adv-dialog compare-dialog",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogClose, {
					className: "adv-close",
					"aria-label": "Close comparison",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 18 })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "adv-kicker",
					children: "Side-by-side comparison"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
					className: "adv-title",
					children: ["Compare your ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "shortlist." })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
					className: "adv-desc",
					children: "Review courses, fees, locations, and key highlights together. Profiles are illustrative for guidance."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "compare-grid",
					children: comparedColleges.map((college) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "compare-col",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "compare-col-head",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "compare-match",
									children: [college.match, " match"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "compare-remove",
									"aria-label": `Remove ${college.name} from comparison`,
									onClick: () => toggleCompare(college.id),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 14 })
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: college.name }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
								className: "compare-specs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Discipline" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: college.discipline })] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Programme" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: college.course })] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Location" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: college.location })] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Duration" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: college.duration })] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Key highlight" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: college.tag })] })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "compare-col-actions",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: "button-secondary",
									onClick: () => {
										setCompareOpen(false);
										openDetails(college.id, screen === "results" ? "results" : "directory");
									},
									children: ["View profile ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 14 })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: "button-primary",
									onClick: () => {
										setCompareOpen(false);
										talkToAdvisor(college.name, college.city);
									},
									children: ["Ask advisor ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 14 })]
								})]
							})
						]
					}, college.id))
				})
			]
		})] })
	});
	if (screen === "profile" && user) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProfilePage, {
		user,
		onSave: async (changes) => {
			await updateProfile(changes);
		},
		onViewSavedColleges: () => openDirectory(true),
		onViewSavedCourses: () => setScreen("saved-courses"),
		onLogout: logout,
		onHome: () => goBackWithinApp(goHome)
	});
	if (screen === "saved-courses" && user) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SavedCoursesPage, {
		courses: savedCourseNames,
		onRemove: toggleSavedCourse,
		onBrowse: browseSavedCourses,
		onProfile: () => goBackWithinApp(() => setScreen("profile"))
	});
	if (screen === "counselling") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "page-shell counselling-shell",
		children: [
			renderStickyHeader(),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdvisorCounsellingPage, { onDone: goHome }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
				className: "site-footer counselling-footer",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "site-footer-main",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "site-footer-contact",
						"aria-labelledby": "counselling-footer-title",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "site-footer-kicker",
								children: "We are here to help"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								id: "counselling-footer-title",
								children: "A clearer path starts here."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "site-footer-note",
								children: "Talk with our team for personal guidance on courses, colleges, and admissions."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								className: "site-footer-email",
								href: `mailto:${CONTACT_EMAIL}`,
								children: CONTACT_EMAIL
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
						className: "site-footer-links",
						"aria-label": "Footer navigation",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Keep exploring" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: goHome,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
									size: 16,
									"aria-hidden": "true"
								}), " Home"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => requestHomeAction("matches"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
									size: 16,
									"aria-hidden": "true"
								}), " Find your matches"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => requestHomeAction("colleges"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
									size: 16,
									"aria-hidden": "true"
								}), " Explore colleges"]
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "site-footer-bottom",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						"© ",
						(/* @__PURE__ */ new Date()).getFullYear(),
						" Arthaprakriya Advisors LLP. All rights reserved."
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Personal guidance for better educational choices" })]
				})]
			})
		]
	});
	if (screen === "home") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "page-shell bg-[#f6f6f1] min-h-screen flex flex-col",
		children: [renderStickyHeader(), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			className: "flex-1",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "home-hero-section",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "home-hero-grid",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "home-hero-copy",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "animate-hero-eyebrow home-hero-eyebrow",
									children: "THOUGHTFUL ADMISSION GUIDANCE"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
									className: "animate-hero-headline home-hero-title",
									children: [
										"Find the college that",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-serif italic font-normal text-[#1f4a3a] relative inline-block",
											children: ["shapes", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "animate-copper-underline absolute left-0 -bottom-1 w-full h-[2px] bg-[#b9814a] block" })]
										}),
										" ",
										"your future."
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "animate-hero-paragraph home-hero-lede",
									children: "Tell us what you want to study and your budget. We shortlist colleges that fit, then guide you to admission."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "animate-hero-buttons home-hero-actions",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										className: "hover-btn-lift home-primary-action",
										onClick: () => startQuiz(false),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Help me find my college" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 18 })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										className: "hover-btn-lift home-secondary-action",
										onClick: () => requestHomeAction("colleges"),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Explore colleges" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 18 })]
									})]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "home-hero-visual",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "animate-hero-photo home-hero-image rounded-[24px] overflow-hidden border border-[#dfe2d9] shadow-sm aspect-[4/3] relative bg-[#c9e4de]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: "/__l5e/assets-v1/80a0d074-98f9-4997-b931-71404375b664/campus-students-walking-poster.webp",
									alt: "Students walking together through a leafy college campus",
									width: 1280,
									height: 800,
									decoding: "async",
									fetchPriority: "high",
									referrerPolicy: "no-referrer",
									className: "w-full h-full object-cover"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "animate-floating-quote home-hero-quote",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Beyond admissions" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
									"More than a college.",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									"A place to become."
								] })]
							})]
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CitySelector, { onSelect: selectStudyCity }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeaturedCollegesSection, {
					onCollegeSelect: (collegeId) => openDetails(collegeId, "directory"),
					savedIds,
					onToggleSave: toggleSaved
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "home-how-section border-y border-[#dfe2d9] bg-white py-16 px-5 md:px-12",
					"aria-labelledby": "how-it-works-title",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "home-premium-reveal max-w-[1200px] mx-auto",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[#b9814a] font-semibold tracking-widest text-xs uppercase mb-2",
								children: "A SIMPLE WAY FORWARD"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								id: "how-it-works-title",
								className: "text-3xl md:text-4xl font-serif text-[#14261e] mb-10",
								children: "How it works"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6",
								children: [
									[
										"01",
										"Share your goals",
										"Answer six quick questions about study area and budget."
									],
									[
										"02",
										"Review your matches",
										"See shortlisted colleges ranked around your preferences."
									],
									[
										"03",
										"Compare clearly",
										"Inspect tuition, programmes and campus highlights side by side."
									],
									[
										"04",
										"Get personal support",
										"Connect directly with an Arthaprakriya counsellor."
									]
								].map(([number, title, detail]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
									className: "home-premium-reveal home-work-step",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "home-work-step-number",
										children: number
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "home-work-step-copy",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: title }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: detail })]
									})]
								}, number))
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CollegeLogoMarquee, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "counsellor-support-wrap",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "counsellor-support-panel",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "counsellor-support-copy",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "counsellor-support-kicker",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}), " Personal support across our regions"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { children: ["Caring counsellors for ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "every step" })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "counsellor-support-lede",
									children: "Get clear, personal guidance from counsellors who understand local admissions and institutions."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "counsellor-happy-count",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UsersRound, {
											size: 30,
											"aria-hidden": "true"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "500+" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "happy students guided" })
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: "counsellor-support-cta",
									onClick: openCounsellingPage,
									children: ["Meet our counsellors ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 18 })]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CounsellorCarousel, {})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
					className: "site-footer",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "site-footer-main",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								className: "site-footer-contact",
								"aria-labelledby": "footer-contact-title",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "site-footer-kicker",
										children: "We are here to help"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										id: "footer-contact-title",
										children: "How to reach us"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "site-footer-contact-label",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {
											size: 17,
											"aria-hidden": "true"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Email us" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										className: "site-footer-email",
										href: `mailto:${CONTACT_EMAIL}`,
										children: CONTACT_EMAIL
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "site-footer-note",
										children: "Talk with our team for personal guidance on courses, colleges, and admissions."
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
								className: "site-footer-links",
								"aria-label": "Footer navigation",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Important links" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: goHome,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
											size: 16,
											"aria-hidden": "true"
										}), " Home"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => startQuiz(false),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
											size: 16,
											"aria-hidden": "true"
										}), " Find your matches"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => openDirectory(false),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
											size: 16,
											"aria-hidden": "true"
										}), " Explore colleges"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: openCounsellingPage,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
											size: 16,
											"aria-hidden": "true"
										}), " Free counselling"]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "site-footer-map",
								role: "img",
								"aria-label": "Arthaprakriya supports students across Andhra Pradesh, Bengaluru, and Chennai",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "site-footer-map-grid",
										"aria-hidden": "true"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "site-footer-map-card",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "site-footer-map-pin",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { size: 18 })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Personal guidance across our supported regions" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Andhra Pradesh · Bengaluru · Chennai" })] })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "site-footer-map-route",
										"aria-hidden": "true"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "site-footer-map-caption",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ARTHAPRAKRIYA ADVISORS" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Guidance that moves you forward." })]
									})
								]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "site-footer-bottom",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"© ",
							(/* @__PURE__ */ new Date()).getFullYear(),
							" Arthaprakriya Advisors LLP. All rights reserved."
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Personal guidance for better educational choices" })]
					})]
				})
			]
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: homeGuidance !== null,
		onOpenChange: (open) => !open && setHomeGuidance(null),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, { className: "home-guidance-overlay" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "home-guidance-modal",
			"aria-describedby": "home-guidance-description",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogClose, {
					asChild: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "home-guidance-close",
						"aria-label": "Close",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 18 })
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "home-guidance-icon",
					"aria-hidden": "true",
					children: homeGuidance === "matches" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { size: 22 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, { size: 22 })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "home-guidance-kicker",
					children: homeGuidance === "matches" ? "Personal college matching" : "College directory"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: homeGuidance === "matches" ? "Hey, I’m here to find your best-fit college." : "Ready to explore your options?" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
					id: "home-guidance-description",
					children: homeGuidance === "matches" ? "Answer a few quick questions about your goals, course, location and budget. We’ll turn them into a thoughtful shortlist." : "Browse colleges by location and study area, compare programmes and tuition, and save the ones worth exploring."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "home-guidance-actions",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogClose, {
						asChild: true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "home-guidance-secondary",
							children: "Maybe later"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "home-guidance-primary",
						onClick: continueHomeAction,
						children: [homeGuidance === "matches" ? "Start finding matches" : "Explore colleges", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 16 })]
					})]
				})
			]
		})] })
	})] });
	if (screen === "quiz") {
		const q = questions[step];
		if (!q) return null;
		const selectedStream = typeof answers[0] === "string" ? answers[0] : "Engineering & Technology";
		const currentOptions = step === 1 ? courseOptionsByStream[selectedStream] ?? courseOptionsByStream["Engineering & Technology"] : q.options;
		const active = answers[step];
		const isSelected = (option) => Array.isArray(active) ? active.includes(option) : active === option;
		const canContinue = step === 2 ? Boolean(active || locationCity.trim() || openToRelocating) : Boolean(active && (!Array.isArray(active) || active.length > 0));
		const previewMatches = matchedColleges.slice(0, 3);
		const previewAdvisor = counsellors[0];
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "page-shell quiz-shell quiz-page-shell",
			children: [
				renderStickyHeader(),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
					className: "quiz-experience",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "quiz-intro",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "quiz-intro-kicker",
								children: [questions.length, "-STEP COLLEGE MATCHER"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "quiz-title-desktop",
								children: [
									"Find colleges tailored",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									" to your ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "goals & budget." })
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "quiz-title-mobile",
								children: "Find your best-fit colleges"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								"Answer ",
								questions.length,
								" quick questions below. We rank South India colleges around your preferences and connect you with a regional advisor."
							] })
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "quiz-workspace",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "quiz-card",
							"aria-labelledby": "quiz-current-question",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "quiz-card-progress",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											"Step ",
											step + 1,
											" of ",
											questions.length
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "progress-track",
											"aria-hidden": "true",
											children: questions.map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { className: i <= step ? "filled" : "" }, i))
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "quiz-stage-label",
											children: quizStepLabels[step] ?? "Preferences"
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "quiz-question",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											id: "quiz-current-question",
											children: q.title
										}, step),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "question-desc",
											children: [q.description, q.multi ? " (Select up to 3.)" : ""]
										}),
										step === 1 || currentOptions.length > 3 && !q.multi ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuizDropdown, {
											label: step === 1 ? "Course" : "Selection",
											value: typeof active === "string" ? active : "",
											placeholder: step === 1 ? "Select a course" : "Select one option",
											options: currentOptions,
											onChange: selectOption
										}) : q.multi && currentOptions.length > 3 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MultiSelectDropdown, {
											active,
											options: currentOptions,
											onChange: selectOption
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "option-grid quiz-choice-grid",
											role: q.multi ? "group" : "radiogroup",
											"aria-label": q.title,
											children: currentOptions.map((option) => {
												const ChoiceIcon = option.includes("Medical") ? Heart : option.includes("Business") ? BookOpen : GraduationCap;
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													className: `choice ${isSelected(option) ? "selected" : ""}`,
													"aria-pressed": isSelected(option),
													onClick: () => selectOption(option),
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "choice-icon",
															"aria-hidden": "true",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChoiceIcon, { size: 17 })
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "choice-copy",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "choice-label",
																children: option
															}), quizOptionDescriptions[option] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: quizOptionDescriptions[option] })]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: `choice-check ${q.multi ? "multi" : ""}`,
															"aria-hidden": "true",
															children: isSelected(option) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 14 }) : null
														})
													]
												}, option);
											})
										}),
										step === 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "qualification-extra",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
													htmlFor: "location-city",
													children: ["Preferred Study Region ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Optional" })]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
													id: "location-city",
													value: locationCity,
													onChange: (event) => setLocationCity(event.target.value),
													"aria-label": "Preferred study region",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "",
														children: "Select a supported region"
													}), supportedRegionOptions.map((region) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: region,
														children: region
													}, region))]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "relocation-options",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Open to relocating?" }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															className: `button-secondary ${openToRelocating === "Yes" ? "selected" : ""}`,
															onClick: () => setOpenToRelocating("Yes"),
															children: "Yes"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															className: `button-secondary ${openToRelocating === "No" ? "selected" : ""}`,
															onClick: () => setOpenToRelocating("No"),
															children: "No"
														})
													]
												})
											]
										}),
										step === 3 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "qualification-extra",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
													htmlFor: "entrance-exam",
													children: ["Entrance Exam Taken ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Optional" })]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													id: "entrance-exam",
													value: entranceExam,
													onChange: (event) => setEntranceExam(event.target.value),
													placeholder: "e.g. KCET, JEE Main, NEET, CAT, MAT",
													maxLength: 80
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
													htmlFor: "score-rank",
													className: "score-rank-label",
													children: ["Score or Rank Range ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Optional" })]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													id: "score-rank",
													value: scoreRankRange,
													onChange: (event) => setScoreRankRange(event.target.value),
													placeholder: "e.g. 95th Percentile / Top 5000 Rank",
													maxLength: 80
												})
											]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "quiz-controls",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											className: "back-button quiz-previous",
											onClick: () => goBackWithinApp(() => step === 0 ? goHome() : setStep(step - 1)),
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { size: 16 }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "quiz-previous-desktop",
													children: "Previous"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "quiz-previous-mobile",
													children: "Back"
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "answer-hint",
											children: q.multi ? "Select all that apply" : "Choose one option to continue"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											className: "button-primary next-button",
											disabled: !canContinue,
											onClick: next,
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "quiz-next-desktop",
													children: step === questions.length - 1 ? "See my matches" : "Next question"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "quiz-next-mobile",
													children: step === questions.length - 1 ? "See matches" : "Next"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 16 })
											]
										})
									]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
							className: "quiz-match-preview",
							"aria-label": "Live match preview",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "quiz-preview-kicker",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "LIVE MATCH PREVIEW" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [previewMatches.length, " fits"] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "quiz-preview-heading",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Your shortlisted matches" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "TOP MATCHES FOR YOU" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "quiz-preview-list",
									children: previewMatches.map((college) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
										className: "quiz-preview-college",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: college.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											college.city,
											" · ",
											college.discipline
										] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: college.match })]
									}, college.id))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "quiz-preview-advisor",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: previewAdvisor.image,
											alt: ""
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [
											previewAdvisor.name,
											" · ",
											previewAdvisor.state,
											" Advisor"
										] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Ready to review your shortlist" })] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: `tel:+91${previewAdvisor.phone}`,
											"aria-label": `Call ${previewAdvisor.name}`,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, {
												size: 16,
												"aria-hidden": "true"
											})
										})
									]
								})
							]
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
					className: "site-footer quiz-site-footer",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "site-footer-main",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								className: "site-footer-contact",
								"aria-labelledby": "quiz-footer-title",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "site-footer-kicker",
										children: "We are here to help"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										id: "quiz-footer-title",
										children: "How to reach us"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "site-footer-contact-label",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {
											size: 17,
											"aria-hidden": "true"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Email us" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										className: "site-footer-email",
										href: `mailto:${CONTACT_EMAIL}`,
										children: CONTACT_EMAIL
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "site-footer-note",
										children: "Talk with our team for personal guidance on courses, colleges, and admissions."
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
								className: "site-footer-links",
								"aria-label": "Footer navigation",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Important links" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: goHome,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
											size: 16,
											"aria-hidden": "true"
										}), " Home"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => requestHomeAction("matches"),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
											size: 16,
											"aria-hidden": "true"
										}), " Find your matches"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => openDirectory(false),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
											size: 16,
											"aria-hidden": "true"
										}), " Explore colleges"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: openCounsellingPage,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
											size: 16,
											"aria-hidden": "true"
										}), " Free counselling"]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "site-footer-map",
								role: "img",
								"aria-label": "Arthaprakriya supports students across Andhra Pradesh, Bengaluru, and Chennai",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "site-footer-map-grid",
										"aria-hidden": "true"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "site-footer-map-card",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "site-footer-map-pin",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { size: 18 })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Personal guidance across our supported regions" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Andhra Pradesh · Bengaluru · Chennai" })] })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "site-footer-map-route",
										"aria-hidden": "true"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "site-footer-map-caption",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ARTHAPRAKRIYA ADVISORS" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Guidance that moves you forward." })]
									})
								]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "site-footer-bottom",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"© ",
							(/* @__PURE__ */ new Date()).getFullYear(),
							" Arthaprakriya Advisors LLP. All rights reserved."
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Personal guidance for better educational choices" })]
					})]
				})
			]
		});
	}
	if (screen === "loading") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "loading-screen",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				className: "loading-background-image",
				src: pexels_clmcdk_fejcn_2057437867_29646491_default,
				alt: "",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "loading-brand",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "loading-brand-mark",
					"aria-hidden": "true",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						className: "loading-brand-logo",
						src: arthaprakriya_butterfly_logo_transparent_default,
						alt: ""
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "loading-brand-copy",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Arthaprakriya" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Advisors LLP" })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "loading-badge",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, {
					size: 14,
					"aria-hidden": "true"
				}), "Building your shortlist"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "loading-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { children: [
						"Finding your",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "college" }),
						" matches."
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Comparing your goals, budget, and preferred locations." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "orbit",
						"aria-hidden": "true",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "orbit-spinner" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "orbit-content",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [loadingProgress, "%"] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: loadMessages[loadingLine] })]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "loading-benefits",
				"aria-label": "What we help you find",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, {
						size: 18,
						"aria-hidden": "true"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Top Colleges" })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, {
						size: 17,
						"aria-hidden": "true"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Expert Guidance" })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, {
						size: 17,
						"aria-hidden": "true"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Better Future" })] })
				]
			})
		]
	});
	if (screen === "results") {
		const preferenceCount = Object.keys(answers).length + (preferredSubject.trim() ? 1 : 0);
		const visibleMatches = matchedColleges.slice(0, resultsLimit);
		const hasMoreMatches = visibleMatches.length < matchedColleges.length;
		const preferenceChips = [];
		const addPreferenceChip = (key, label, value) => {
			if (value?.trim()) preferenceChips.push({
				key,
				label,
				value
			});
		};
		if (typeof answers[0] === "string") addPreferenceChip("study", "Study", answers[0]);
		if (typeof answers[1] === "string") addPreferenceChip("course", "Course", answers[1]);
		if (typeof answers[2] === "string") addPreferenceChip("region", "Region", answers[2]);
		else addPreferenceChip("region", "Region", locationCity.trim());
		if (typeof answers[3] === "string") addPreferenceChip("education", "Education", answers[3]);
		if (Array.isArray(answers[4])) answers[4].forEach((priority, index) => addPreferenceChip(`priority-${index}`, "Priority", priority));
		if (openToRelocating) addPreferenceChip("relocation", "Relocation", openToRelocating);
		if (entranceExam.trim()) addPreferenceChip("exam", "Exam", entranceExam.trim());
		if (scoreRankRange.trim()) addPreferenceChip("score", "Score / rank", scoreRankRange.trim());
		if (preferredSubject.trim()) addPreferenceChip("interest", "Interest", preferredSubject.trim());
		const browseDirectoryFromResults = () => {
			resetDirectoryFilters();
			openDirectory(false);
		};
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: `page-shell ${comparedColleges.length ? "has-compare-tray" : ""}`,
			children: [
				renderStickyHeader(),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
					className: "results-shell",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "results-heading",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "results-heading-copy",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "eyebrow",
										children: "PERSONALISED RESULTS"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { children: ["Your top ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "college matches" })] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Ranked dynamically from your quiz preferences across study area, location, and campus priorities." })
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "results-heading-actions",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: "button-secondary results-edit-button",
									onClick: () => startQuiz(true),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, {
										size: 15,
										"aria-hidden": "true"
									}), "Edit answers"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: "button-primary results-advisor-button",
									onClick: () => talkToAdvisor(),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, {
										size: 15,
										"aria-hidden": "true"
									}), "Review with advisor"]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "match-summary",
							"aria-label": "Preferences used for your matches",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "match-summary-heading",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "match-summary-lead",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "match-summary-icon",
										"aria-hidden": "true",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, { size: 16 })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [
										"Matched against your ",
										preferenceCount,
										" ",
										preferenceCount === 1 ? "answer" : "answers"
									] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Sample college profiles · Fees are approximate" })] })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "match-summary-count",
									children: [
										"Showing top ",
										visibleMatches.length,
										" of ",
										matchedColleges.length,
										" matches"
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "match-preference-tags",
								children: preferenceChips.map(({ key, label, value }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "match-preference-chip",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [label, ":"] }),
										" ",
										value
									]
								}, key))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
							className: "college-grid",
							"aria-label": "Recommended colleges",
							children: visibleMatches.map((college) => {
								const isSaved = savedIds.includes(college.id);
								const isCompared = comparedIds.includes(college.id);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
									className: "college-card",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "college-image",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: college.image,
												alt: `${college.name} campus`,
												loading: "lazy",
												decoding: "async",
												width: 700,
												height: 467,
												referrerPolicy: "no-referrer"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "match-badge",
												children: [college.match, " Match"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												className: `save-button ${isSaved ? "saved" : ""}`,
												"aria-label": isSaved ? `Remove ${college.name} from saved` : `Save ${college.name}`,
												"aria-pressed": isSaved,
												onClick: () => toggleSaved(college.id),
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, {
													size: 17,
													fill: isSaved ? "currentColor" : "none"
												})
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "college-content",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: college.name }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "college-location",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {
													size: 14,
													"aria-hidden": "true"
												}), college.location]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "match-course-tags",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: college.course }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: college.discipline })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
												className: "match-facts",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Annual fee" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: college.fee })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Accreditation" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: college.accreditation })] })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												className: "college-show-more",
												onClick: () => openDetails(college.id, "results"),
												"aria-label": `View details for ${college.name}`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "View College Details" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
													size: 17,
													"aria-hidden": "true"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "card-footer-action",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													className: `compare-button ${isCompared ? "active" : ""}`,
													"aria-pressed": isCompared,
													onClick: () => toggleCompare(college.id),
													children: [isCompared ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 14 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "empty-check" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isCompared ? "Selected to compare" : "Add to compare" })]
												})
											})
										]
									})]
								}, college.id);
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "results-recommendations",
							"aria-labelledby": "results-recommendations-title",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "results-recommendations-kicker",
									children: "MORE RECOMMENDATIONS"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									id: "results-recommendations-title",
									children: "Want to see more matches?"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Explore more options or browse the full college directory." })
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "results-recommendation-actions",
								children: [hasMoreMatches && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: "results-more-button",
									onClick: () => setResultsLimit((limit) => Math.min(limit + 4, matchedColleges.length)),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
										size: 16,
										"aria-hidden": "true"
									}), "Explore More Colleges"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: "results-directory-button",
									onClick: browseDirectoryFromResults,
									children: ["Browse full directory", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
										size: 16,
										"aria-hidden": "true"
									})]
								})]
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
					className: "site-footer results-site-footer",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "site-footer-main",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								className: "site-footer-contact",
								"aria-labelledby": "results-footer-title",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "site-footer-kicker",
										children: "We are here to help"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										id: "results-footer-title",
										children: "How to reach us"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										className: "site-footer-email",
										href: `mailto:${CONTACT_EMAIL}`,
										children: CONTACT_EMAIL
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
								className: "site-footer-links",
								"aria-label": "Footer navigation",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Important links" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: goHome,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
											size: 16,
											"aria-hidden": "true"
										}), " Home"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => startQuiz(true),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
											size: 16,
											"aria-hidden": "true"
										}), " Find your matches"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: browseDirectoryFromResults,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
											size: 16,
											"aria-hidden": "true"
										}), " Explore colleges"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => openDirectory(true),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
											size: 16,
											"aria-hidden": "true"
										}), " Saved shortlist"]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "site-footer-map",
								role: "img",
								"aria-label": "Arthaprakriya supports students across Andhra Pradesh, Bengaluru, and Chennai",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "site-footer-map-grid",
										"aria-hidden": "true"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "site-footer-map-card",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "site-footer-map-pin",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { size: 18 })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Personal guidance across our supported regions" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Andhra Pradesh · Bengaluru · Chennai" })] })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "site-footer-map-route",
										"aria-hidden": "true"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "site-footer-map-caption",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ARTHAPRAKRIYA ADVISORS" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Guidance that moves you forward." })]
									})
								]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "site-footer-bottom",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"© ",
							(/* @__PURE__ */ new Date()).getFullYear(),
							" Arthaprakriya Advisors LLP. All rights reserved."
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Personal guidance for better educational choices" })]
					})]
				}),
				renderCompareTray(),
				compareModal
			]
		});
	}
	if (screen === "directory") {
		const activeCourse = courseDirectoryItems.find((course) => course.name === selectedDirectoryCourse);
		const courseProfileResults = activeCourse ? colleges.filter((college) => activeCourse.disciplines.includes(college.discipline)) : [];
		const courseCities = [...new Set(courseProfileResults.map((college) => college.city))];
		const coursePrograms = [...new Set(courseProfileResults.map((college) => college.course))];
		const filteredCourseOptions = courseDirectoryItems.filter((course) => course.name.toLowerCase().includes(courseDrawerSearch.trim().toLowerCase()));
		if (savedOnly) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "page-shell saved-shortlist-page",
			children: [
				renderStickyHeader(),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
					className: "saved-shortlist-shell",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "saved-shortlist-heading",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "eyebrow",
									children: "Your shortlist"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "Saved colleges" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Compare tuition, study areas, and highlights side by side, then share them with your counsellor." })
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "button-secondary saved-shortlist-add",
								onClick: () => {
									resetDirectoryFilters();
									setScreen("directory");
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
									size: 16,
									"aria-hidden": "true"
								}), "Add more colleges"]
							})]
						}),
						savedColleges.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "saved-shortlist-table-wrap",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
								className: "saved-shortlist-table",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										scope: "col",
										children: "College"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										scope: "col",
										children: "Location"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										scope: "col",
										children: "Study area"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										scope: "col",
										children: "Est. annual tuition"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										scope: "col",
										children: "Remove"
									})
								] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: savedColleges.map((college) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "saved-shortlist-college",
										onClick: () => openDetails(college.id, "directory"),
										children: college.name
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: college.location }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "saved-shortlist-discipline",
										children: college.discipline
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: college.fee }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										className: "saved-shortlist-remove",
										"aria-label": `Remove ${college.name}`,
										onClick: () => toggleSaved(college.id),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
											size: 14,
											"aria-hidden": "true"
										}), "Remove"]
									}) })
								] }, college.id)) })]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "saved-shortlist-cards",
							children: savedColleges.map((college) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "saved-shortlist-card",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "saved-shortlist-card-heading",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "saved-shortlist-college",
										onClick: () => openDetails(college.id, "directory"),
										children: college.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: college.location })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "saved-shortlist-remove-icon",
										"aria-label": `Remove ${college.name}`,
										onClick: () => toggleSaved(college.id),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
											size: 18,
											"aria-hidden": "true"
										})
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "saved-shortlist-card-meta",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "saved-shortlist-discipline",
										children: college.discipline
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: college.fee })]
								})]
							}, college.id))
						})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "saved-shortlist-empty",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"aria-hidden": "true",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { size: 22 })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Your shortlist is ready to grow" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Save a college to compare its location, study area, and estimated tuition here." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: "button-primary",
									onClick: () => {
										resetDirectoryFilters();
										setScreen("directory");
									},
									children: ["Explore colleges ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
										size: 15,
										"aria-hidden": "true"
									})]
								})
							]
						}),
						savedColleges.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "saved-shortlist-next",
							"aria-labelledby": "saved-shortlist-next-title",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "saved-shortlist-kicker",
									children: "Next step"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									id: "saved-shortlist-next-title",
									children: "Ready to review your shortlist with an advisor?"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Get clear guidance on course fit, fees, and the next steps for your preferred colleges." })
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "saved-shortlist-actions",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: "saved-shortlist-chat",
									onClick: () => talkToAdvisor(),
									children: ["Talk with an advisor ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
										size: 15,
										"aria-hidden": "true"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: "saved-shortlist-call",
									onClick: () => openDirectory(false),
									children: ["Explore more colleges ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
										size: 15,
										"aria-hidden": "true"
									})]
								})]
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
					className: "site-footer saved-shortlist-footer",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "site-footer-main",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								className: "site-footer-contact",
								"aria-labelledby": "saved-footer-contact-title",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "site-footer-kicker",
										children: "We are here to help"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										id: "saved-footer-contact-title",
										children: "How to reach us"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										className: "site-footer-email",
										href: `mailto:${CONTACT_EMAIL}`,
										children: CONTACT_EMAIL
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "site-footer-note",
										children: "Talk with our team for personal guidance on courses, colleges, and admissions."
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
								className: "site-footer-links",
								"aria-label": "Footer navigation",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Important links" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: goHome,
										children: "Home"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => startQuiz(false),
										children: "Find your matches"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => {
											resetDirectoryFilters();
											setScreen("directory");
										},
										children: "Explore colleges"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: openCounsellingPage,
										children: "Free counselling"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "site-footer-map",
								role: "img",
								"aria-label": "Arthaprakriya supports students across Andhra Pradesh, Bengaluru, and Chennai",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "site-footer-map-grid",
										"aria-hidden": "true"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "site-footer-map-card",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "site-footer-map-pin",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { size: 18 })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Personal guidance across our supported regions" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Andhra Pradesh · Bengaluru · Chennai" })] })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "site-footer-map-route",
										"aria-hidden": "true"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "site-footer-map-caption",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ARTHAPRAKRIYA ADVISORS" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Guidance that moves you forward." })]
									})
								]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "site-footer-bottom",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"© ",
							(/* @__PURE__ */ new Date()).getFullYear(),
							" Arthaprakriya Advisors LLP. All rights reserved."
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Personal guidance for better educational choices" })]
					})]
				})
			]
		});
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: `page-shell ${comparedColleges.length ? "has-compare-tray" : ""}`,
			children: [
				renderStickyHeader(),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
					className: "directory-shell",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
							open: courseDrawerOpen,
							onOpenChange: setCourseDrawerOpen,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, { className: "course-drawer-overlay" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
								className: "course-drawer",
								children: courseDrawerView === "courses" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "course-drawer-header",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
											className: "course-drawer-title",
											children: "All Courses"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
											className: "course-drawer-description",
											children: "Choose a course to browse matching college profiles."
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogClose, {
											asChild: true,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												className: "course-drawer-close",
												"aria-label": "Close courses",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 21 })
											})
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "course-drawer-search",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
											size: 17,
											"aria-hidden": "true"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "search",
											value: courseDrawerSearch,
											onChange: (event) => setCourseDrawerSearch(event.target.value),
											placeholder: "Search All Courses",
											"aria-label": "Search all courses"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
										className: "course-drawer-list",
										"aria-label": "All courses",
										children: filteredCourseOptions.length > 0 ? filteredCourseOptions.map((course) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "course-drawer-course-row",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												className: "course-drawer-course-select",
												onClick: () => {
													setSelectedDirectoryCourse(course.name);
													setSelectedCourseCity(null);
													setSelectedCourseProgram(null);
													setSearch("");
													setDirectoryLimit(9);
													setCourseDrawerView("categories");
													setCourseCitiesOpen(true);
													setCourseStreamsOpen(false);
												},
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: course.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
													size: 19,
													"aria-hidden": "true"
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												className: `course-drawer-course-save${savedCourseNames.includes(course.name) ? " saved" : ""}`,
												"aria-label": `${savedCourseNames.includes(course.name) ? "Remove" : "Save"} ${course.name} ${savedCourseNames.includes(course.name) ? "from" : "to"} saved courses`,
												"aria-pressed": savedCourseNames.includes(course.name),
												onClick: () => toggleSavedCourse(course.name),
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, {
													size: 17,
													fill: savedCourseNames.includes(course.name) ? "currentColor" : "none",
													"aria-hidden": "true"
												})
											})]
										}, course.name)) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "course-drawer-empty",
											children: "No courses match your search."
										})
									})
								] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "course-drawer-header course-drawer-category-header",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												className: "course-drawer-back",
												"aria-label": "Back to all courses",
												onClick: () => setCourseDrawerView("courses"),
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { size: 22 })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
												className: "course-drawer-title",
												children: "All Categories"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogClose, {
												asChild: true,
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													className: "course-drawer-close",
													"aria-label": "Close categories",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 21 })
												})
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "course-drawer-selected-course",
										children: selectedDirectoryCourse
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "course-drawer-categories",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													className: "course-category-toggle",
													"aria-expanded": courseCitiesOpen,
													onClick: () => setCourseCitiesOpen((open) => !open),
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Top Cities & States" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
														size: 18,
														className: courseCitiesOpen ? "expanded" : "",
														"aria-hidden": "true"
													})]
												}),
												courseCitiesOpen && courseCities.map((city) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													className: "course-category-item",
													onClick: () => {
														setSelectedCourseCity(city);
														setSelectedCourseProgram(null);
														setCourseDrawerOpen(false);
													},
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
														"Top ",
														selectedDirectoryCourse,
														" Colleges In ",
														city
													] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
														size: 18,
														"aria-hidden": "true"
													})]
												}, city)),
												courseCitiesOpen && courseCities.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "course-drawer-empty",
													children: "No matching cities in the current college profiles."
												})
											] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												className: "course-category-toggle",
												"aria-expanded": courseStreamsOpen,
												onClick: () => setCourseStreamsOpen((open) => !open),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
													"Browse By ",
													selectedDirectoryCourse,
													" Streams"
												] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
													size: 18,
													className: courseStreamsOpen ? "expanded" : "",
													"aria-hidden": "true"
												})]
											}), courseStreamsOpen && coursePrograms.map((program) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												className: "course-category-item",
												onClick: () => {
													setSelectedCourseProgram(program);
													setSelectedCourseCity(null);
													setCourseDrawerOpen(false);
												},
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: program }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
													size: 18,
													"aria-hidden": "true"
												})]
											}, program))] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												className: "course-category-toggle",
												onClick: () => {
													setCourseDrawerOpen(false);
													startQuiz();
												},
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "College Predictor" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
													size: 18,
													"aria-hidden": "true"
												})]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "course-drawer-footer",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											className: "button-primary",
											onClick: () => {
												setSelectedCourseCity(null);
												setSelectedCourseProgram(null);
												setCourseDrawerOpen(false);
											},
											children: [
												"Show ",
												selectedDirectoryCourse,
												" colleges",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
													size: 16,
													"aria-hidden": "true"
												})
											]
										})
									})
								] })
							})] })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "directory-heading",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "eyebrow",
								children: "Verified profiles"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "Explore colleges" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "directory-tools",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "search-field",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { size: 17 }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											ref: searchInputRef,
											"aria-label": "Search colleges or courses",
											value: search,
											onChange: (event) => setSearch(event.target.value),
											placeholder: "Search college or city..."
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("kbd", { children: "⌘K" })
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: "course-picker-trigger",
									"aria-label": selectedDirectoryCourse ? `All courses. Current filter: ${selectedDirectoryCourse}` : "All courses",
									onClick: () => {
										setCourseDrawerView(selectedDirectoryCourse ? "categories" : "courses");
										setCourseDrawerOpen(true);
									},
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, {
											size: 18,
											"aria-hidden": "true"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "All Courses" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
											size: 16,
											"aria-hidden": "true"
										})
									]
								}),
								selectedDirectoryCourse && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "course-active-filter",
									children: [
										selectedDirectoryCourse,
										selectedCourseCity ? ` · ${selectedCourseCity}` : "",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											"aria-label": "Clear course filter",
											onClick: () => {
												setSelectedDirectoryCourse(null);
												setSelectedCourseCity(null);
												setSelectedCourseProgram(null);
											},
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
												size: 13,
												"aria-hidden": "true"
											})
										})
									]
								}),
								selectedStudyCity && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "course-active-filter",
									children: [selectedStudyCity, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										"aria-label": `Clear ${selectedStudyCity} filter`,
										onClick: () => setSelectedStudyCity(null),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
											size: 13,
											"aria-hidden": "true"
										})
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: `filter-saved-toggle ${savedOnly ? "active" : ""}`,
									"aria-pressed": savedOnly,
									onClick: () => setSavedOnly((value) => !value),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, {
										size: 14,
										fill: savedOnly ? "currentColor" : "none"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Saved", savedIds.length > 0 ? ` (${savedIds.length})` : ""] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "directory-count",
									children: [
										visibleColleges.length,
										" ",
										visibleColleges.length === 1 ? "college" : "colleges"
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "directory-filter-bar",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "directory-discipline-pills",
								"aria-label": "Filter colleges by study area",
								children: [
									"All study areas",
									"Engineering & Technology",
									"Medical & Health Sciences",
									"Arts & Humanities"
								].map((discipline) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: directoryDiscipline === discipline ? "active" : "",
									"aria-pressed": directoryDiscipline === discipline,
									onClick: () => setDirectoryDiscipline(discipline),
									children: discipline === "All study areas" ? "All study areas" : discipline === "Engineering & Technology" ? "Engineering & Technology" : discipline === "Medical & Health Sciences" ? "Medical & Health Sciences" : "Arts & Humanities"
								}, discipline))
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "directory-region-filter",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "sr-only",
										children: "Region"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										value: selectedStudyCity ?? "",
										onChange: (event) => setSelectedStudyCity(event.target.value || null),
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "",
												children: "All regions"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "Andhra Pradesh",
												children: "Andhra Pradesh"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "Bengaluru (Karnataka)",
												children: "Bengaluru (Karnataka)"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "Chennai (Tamil Nadu)",
												children: "Chennai (Tamil Nadu)"
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
										size: 15,
										"aria-hidden": "true"
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
							className: "directory-list directory-college-grid",
							children: visibleColleges.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "directory-empty",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "No colleges match your current search or filters." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "button-secondary",
									onClick: resetDirectoryFilters,
									children: "Reset filters"
								})]
							}) : visibleColleges.slice(0, directoryLimit).map((college) => {
								const isSaved = savedIds.includes(college.id);
								const isCompared = comparedIds.includes(college.id);
								const collegeMonogram = college.name.split(/\s+/).slice(0, 2).map((word) => word[0]).join("").toUpperCase();
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
									className: "directory-college-card",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "directory-card-visual",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: college.image,
												alt: `${college.name} campus`,
												loading: "lazy",
												width: 700,
												height: 467,
												referrerPolicy: "no-referrer"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "directory-card-overlay",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "directory-card-monogram",
													"aria-hidden": "true",
													children: collegeMonogram
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: college.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
													college.location,
													" · ",
													college.accreditation
												] })] })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												className: `save-button ${isSaved ? "saved" : ""}`,
												"aria-label": isSaved ? `Remove ${college.name} from saved` : `Save ${college.name}`,
												"aria-pressed": isSaved,
												onClick: () => toggleSaved(college.id),
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, {
													size: 17,
													fill: isSaved ? "currentColor" : "none"
												})
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "directory-card-content",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												className: "directory-card-title",
												onClick: () => openDetails(college.id, "directory"),
												children: college.name
											}) }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "directory-card-location",
												children: college.location
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "directory-card-discipline",
												children: college.discipline
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: college.course }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "directory-card-facts",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Tuition" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: college.fee })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Ranking" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
													className: "directory-card-rank",
													children: "Pending admin data"
												})] })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												className: `directory-card-save ${isSaved ? "saved" : ""}`,
												"aria-pressed": isSaved,
												onClick: () => toggleSaved(college.id),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, {
													size: 15,
													fill: isSaved ? "currentColor" : "none"
												}), isSaved ? "Saved" : "Save"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												className: "directory-card-action",
												onClick: () => openDetails(college.id, "directory"),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "View all courses and fees" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
													size: 18,
													"aria-hidden": "true"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												className: "directory-card-action",
												onClick: () => setWebsiteModalCollege(college),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Request verified brochure" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
													size: 18,
													"aria-hidden": "true"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												className: `directory-card-action ${isCompared ? "compared" : ""}`,
												"aria-pressed": isCompared,
												onClick: () => toggleCompare(college.id),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isCompared ? "Added to compare" : "Compare" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
													size: 18,
													"aria-hidden": "true"
												})]
											})
										]
									})]
								}, college.id);
							})
						}),
						visibleColleges.length > directoryLimit && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "directory-load-more",
							onClick: () => setDirectoryLimit((limit) => limit + 9),
							children: "Load more colleges"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "directory-quiz",
							onClick: () => startQuiz(false),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "directory-quiz-copy",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 17 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Prefer personalized recommendations based on your goals?" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "directory-quiz-cta",
								children: ["Start your discovery ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 14 })]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "sample-note",
							children: "College profiles and fees shown are illustrative samples for discovery guidance."
						})
					]
				}),
				renderCompareTray(),
				compareModal
			]
		});
	}
	const matchedDetail = matchedColleges.find((item) => item.id === selectedCollegeId);
	const college = matchedDetail ?? colleges.find((item) => item.id === selectedCollegeId) ?? colleges[0];
	if (!college) return null;
	const isSaved = savedIds.includes(college.id);
	const displayMatch = matchedDetail?.match ?? `${college.baseScore}%`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "page-shell",
		children: [
			renderStickyHeader(),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "detail-shell",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "detail-breadcrumb",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "back-button",
							onClick: () => goBackWithinApp(() => setScreen(returnScreen)),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { size: 16 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: returnScreen === "results" ? "Back to matches" : "Back to colleges" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "detail-breadcrumb-course",
							children: college.discipline
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "detail-hero",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: college.image,
								alt: `Campus at ${college.name}`,
								referrerPolicy: "no-referrer"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "detail-overlay" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "admissions-status",
								role: "status",
								"aria-label": "Admissions open for 2027",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "admissions-status-dot",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "admissions-status-copy",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Admissions" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Open · 2027" })]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "detail-hero-copy",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "detail-location",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { size: 14 }),
											" ",
											college.location
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: college.name }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: college.course }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "detail-hero-actions",
										children: [college.website ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											className: "button-primary",
											href: college.website,
											target: "_blank",
											rel: "noopener noreferrer",
											children: ["Visit college website ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 15 })]
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											className: "button-primary",
											onClick: () => setWebsiteModalCollege(college),
											children: ["Visit college website ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 15 })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											className: `detail-save ${isSaved ? "saved" : ""}`,
											onClick: () => toggleSaved(college.id),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, {
												size: 16,
												fill: isSaved ? "currentColor" : "none"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isSaved ? "Saved to shortlist" : "Save college" })]
										})]
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "detail-gallery",
						"aria-labelledby": "campus-gallery-heading",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "detail-gallery-head",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "eyebrow",
								children: "Campus gallery"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								id: "campus-gallery-heading",
								children: "Life around campus"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "gallery-quick-btn",
								onClick: () => setGalleryIndex(0),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Images, { size: 15 }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"Quick view (",
									college.gallery.length,
									")"
								] })]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "detail-gallery-grid",
							children: college.gallery.map((photo, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "gallery-thumb-card",
								onClick: () => setGalleryIndex(index),
								"aria-label": `Open ${photo.label} photo for ${college.name}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "gallery-thumb-media",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: photo.src,
										alt: `${photo.label} at ${college.name}`,
										loading: "lazy",
										width: 800,
										height: 600,
										referrerPolicy: "no-referrer"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "gallery-thumb-zoom",
										"aria-hidden": "true",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Maximize2, { size: 14 })
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "gallery-thumb-meta",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: photo.label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: photo.caption })]
								})]
							}, photo.label))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "detail-body",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "detail-intro",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "eyebrow",
										children: "A closer look"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: [
										"Find your next",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "possibility." })
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "detail-overview",
										children: college.overview
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										className: "button-primary",
										onClick: () => talkToAdvisor(college.name, college.city),
										children: [
											enquired ? "We’ll be in touch" : "Speak with a counsellor",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 15 })
										]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "detail-facts",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Programme" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: college.course }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: college.duration })
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Location & accreditation" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: college.location }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: college.accreditation })
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Fit & highlights" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [displayMatch, " alignment"] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: college.highlights.join(" · ") })
									] })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
								className: "detail-advisor-card",
								"aria-label": "Regional college advisor",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [college.city, " advisor"] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "detail-advisor-person",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: counsellors[0].image,
											alt: ""
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: counsellors[0].name }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [counsellors[0].state, " · Regional advisor"] })] })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "detail-advisor-copy",
										children: "Get expert 2027 admission guidance for supported regions and colleges."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										className: "detail-advisor-whatsapp",
										href: `https://wa.me/91${counsellors[0].phone}`,
										target: "_blank",
										rel: "noreferrer",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { size: 15 }),
											"Ask ",
											counsellors[0].name,
											" on WhatsApp"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => talkToAdvisor(college.name, college.city),
										children: "Request a free call"
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "detail-disclaimer",
						children: "Illustrative sample profile for guidance only. No official rankings or placement statistics are represented."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
				open: galleryIndex !== null,
				onOpenChange: (open) => {
					if (!open) setGalleryIndex(null);
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, { className: "adv-overlay" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
					className: "adv-dialog gallery-dialog",
					onKeyDown: (event) => {
						if (galleryIndex === null) return;
						if (event.key === "ArrowRight") {
							event.preventDefault();
							setGalleryIndex((galleryIndex + 1) % college.gallery.length);
						} else if (event.key === "ArrowLeft") {
							event.preventDefault();
							setGalleryIndex((galleryIndex - 1 + college.gallery.length) % college.gallery.length);
						}
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "adv-sheet-handle",
							"aria-hidden": "true"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogClose, {
							className: "adv-close",
							"aria-label": "Close campus gallery",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 18 })
						}),
						galleryIndex !== null && college.gallery[galleryIndex] && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "adv-kicker",
								children: [
									"Campus gallery · ",
									galleryIndex + 1,
									" of ",
									college.gallery.length
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
								className: "adv-title gallery-dialog-title",
								children: college.gallery[galleryIndex].label
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogDescription, {
								className: "adv-desc",
								children: [
									college.name,
									" — ",
									college.gallery[galleryIndex].caption
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "gallery-stage",
								onTouchStart: (event) => {
									touchStartXRef.current = event.touches[0]?.clientX ?? null;
								},
								onTouchEnd: (event) => {
									if (touchStartXRef.current === null || galleryIndex === null) return;
									const deltaX = (event.changedTouches[0]?.clientX ?? touchStartXRef.current) - touchStartXRef.current;
									touchStartXRef.current = null;
									if (Math.abs(deltaX) < 36) return;
									if (deltaX < 0) setGalleryIndex((galleryIndex + 1) % college.gallery.length);
									else setGalleryIndex((galleryIndex - 1 + college.gallery.length) % college.gallery.length);
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: college.gallery[galleryIndex].src,
										alt: `${college.gallery[galleryIndex].label} at ${college.name}`,
										referrerPolicy: "no-referrer"
									}, college.gallery[galleryIndex].src),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "gallery-nav-btn prev",
										"aria-label": "Previous photo",
										onClick: () => setGalleryIndex((galleryIndex - 1 + college.gallery.length) % college.gallery.length),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { size: 20 })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "gallery-nav-btn next",
										"aria-label": "Next photo",
										onClick: () => setGalleryIndex((galleryIndex + 1) % college.gallery.length),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { size: 20 })
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "gallery-strip",
								role: "tablist",
								"aria-label": "Choose campus photo",
								children: college.gallery.map((photo, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									role: "tab",
									"aria-selected": index === galleryIndex,
									className: `gallery-strip-btn ${index === galleryIndex ? "active" : ""}`,
									onClick: () => setGalleryIndex(index),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: photo.src,
										alt: photo.label,
										referrerPolicy: "no-referrer"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: photo.label })]
								}, photo.label))
							})
						] })
					]
				})] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
				open: Boolean(websiteModalCollege),
				onOpenChange: (open) => {
					if (!open) setWebsiteModalCollege(null);
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, { className: "adv-overlay" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
					className: "adv-dialog website-dialog",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "adv-sheet-handle",
							"aria-hidden": "true"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogClose, {
							className: "adv-close",
							"aria-label": "Close portal details",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 18 })
						}),
						websiteModalCollege && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "adv-kicker",
								children: "Official college portal"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
								className: "adv-title",
								children: websiteModalCollege.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
								className: "adv-desc",
								children: "This listing is an illustrative sample profile for discovery guidance. Search the web for official admissions updates or ask an advisor to share verified college links and brochures."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "website-dialog-meta",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Programme" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: websiteModalCollege.course })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Location" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: websiteModalCollege.location })] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "website-dialog-actions",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									className: "button-primary",
									href: `https://www.google.com/search?q=${encodeURIComponent(`${websiteModalCollege.name} ${websiteModalCollege.city} official website`)}`,
									target: "_blank",
									rel: "noopener noreferrer",
									onClick: () => setWebsiteModalCollege(null),
									children: ["Search official website ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 15 })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: "button-secondary",
									onClick: () => {
										const targetName = websiteModalCollege.name;
										setWebsiteModalCollege(null);
										talkToAdvisor(targetName, websiteModalCollege.city);
									},
									children: ["Request verified brochure ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 15 })]
								})]
							})
						] })
					]
				})] })
			})
		]
	});
}
function FloatingConnect() {
	const href = whatsappLink("", WHATSAPP_MESSAGE);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "float-dock",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
			href,
			target: "_blank",
			rel: "noopener noreferrer",
			className: "float-button whatsapp",
			"aria-label": "Chat with Arthaprakriya on WhatsApp",
			title: "Chat on WhatsApp",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
				className: "whatsapp-brand-icon",
				viewBox: "0 0 32 32",
				width: "27",
				height: "27",
				fill: "none",
				"aria-hidden": "true",
				focusable: "false",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M16.03 3.5c-6.92 0-12.54 5.56-12.54 12.42 0 2.2.58 4.27 1.6 6.06L3.5 28.5l6.72-1.75a12.65 12.65 0 0 0 5.81 1.4c6.92 0 12.54-5.56 12.54-12.42S22.95 3.5 16.03 3.5Z",
					stroke: "currentColor",
					strokeWidth: "1.8",
					strokeLinecap: "round",
					strokeLinejoin: "round"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M11.18 8.9c-.32-.72-.66-.73-.97-.74-.25-.01-.53-.01-.81-.01-.28 0-.73.1-1.11.53-.38.43-1.46 1.42-1.46 3.45s1.49 4 1.69 4.28c.21.27 2.86 4.51 7.06 6.14 3.49 1.35 4.2 1.08 4.96 1.01.76-.07 2.45-.99 2.8-1.97.35-.97.35-1.81.24-1.98-.1-.17-.38-.27-.8-.48-.42-.21-2.45-1.2-2.83-1.33-.38-.14-.66-.21-.93.21-.28.41-1.07 1.33-1.31 1.6-.24.28-.48.31-.9.1-.41-.2-1.75-.64-3.34-2.03-1.23-1.08-2.06-2.42-2.3-2.83-.24-.41-.03-.64.18-.84.18-.18.41-.48.62-.72.21-.24.28-.41.42-.69.14-.27.07-.52-.03-.72-.11-.21-.93-2.22-1.28-3.04Z",
					fill: "currentColor"
				})]
			})
		})
	});
}
var BRAND_LETTERS = "Arthaprakriya".split("");
function IntroLoader() {
	const [phase, setPhase] = (0, import_react.useState)("showing");
	const [playCount, setPlayCount] = (0, import_react.useState)(0);
	const [hasPointer, setHasPointer] = (0, import_react.useState)(false);
	const containerRef = (0, import_react.useRef)(null);
	const tiltRef = (0, import_react.useRef)(null);
	const triggerRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		const holdDuration = prefersReducedMotion ? 900 : 6200;
		const unmountDuration = prefersReducedMotion ? 1100 : 7050;
		const leaveTimer = window.setTimeout(() => setPhase("leaving"), holdDuration);
		const removeTimer = window.setTimeout(() => setPhase("gone"), unmountDuration);
		return () => {
			window.clearTimeout(leaveTimer);
			window.clearTimeout(removeTimer);
		};
	}, [playCount]);
	if (phase === "gone") return null;
	const handlePointerMove = (event) => {
		const root = containerRef.current;
		if (!root) return;
		const rect = root.getBoundingClientRect();
		root.style.setProperty("--mx", `${event.clientX - rect.left}px`);
		root.style.setProperty("--my", `${event.clientY - rect.top}px`);
		if (!hasPointer) setHasPointer(true);
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		const tilt = tiltRef.current;
		const trigger = triggerRef.current;
		if (!tilt || !trigger) return;
		const bfRect = trigger.getBoundingClientRect();
		const cx = bfRect.left + bfRect.width / 2;
		const cy = bfRect.top + bfRect.height / 2;
		const dx = Math.max(-1, Math.min(1, (event.clientX - cx) / Math.max(window.innerWidth * .45, 1)));
		const dy = Math.max(-1, Math.min(1, (event.clientY - cy) / Math.max(window.innerHeight * .45, 1)));
		tilt.style.transform = `translate3d(${(dx * 5).toFixed(2)}px, ${(dy * 4).toFixed(2)}px, 0) rotate(${(dx * 11).toFixed(2)}deg)`;
	};
	const handlePointerLeave = () => {
		setHasPointer(false);
		if (tiltRef.current) tiltRef.current.style.transform = "";
	};
	const replayAnimation = () => {
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		setPhase("showing");
		setPlayCount((count) => count + 1);
	};
	const handleKeyDown = (event) => {
		if (event.key === "Enter" || event.key === " ") {
			event.preventDefault();
			replayAnimation();
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref: containerRef,
		className: `intro-loader ${hasPointer ? "has-pointer" : ""} ${phase === "leaving" ? "leaving" : ""}`,
		role: "status",
		"aria-live": "polite",
		"aria-label": "Arthaprakriya Advisors LLP",
		onPointerMove: handlePointerMove,
		onPointerLeave: handlePointerLeave,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "intro-dot-field",
			"aria-hidden": "true"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "intro-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "bf-slot",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "bf-flight",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "bf-tilt",
							ref: tiltRef,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								ref: triggerRef,
								type: "button",
								className: "bf-trigger",
								"aria-label": "Replay intro animation",
								onClick: replayAnimation,
								onKeyDown: handleKeyDown,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
									viewBox: "0 0 100 100",
									fill: "none",
									"aria-hidden": "true",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
											transform: "translate(50 52)",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
												className: "bf-wing-left",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
													d: "M -2 -5 C -6 -26, -28 -38, -38 -28 C -46 -20, -40 0, -21 1 C -11 1.5, -5 0, -2 -2 Z",
													fill: "#1d3a2e"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
													d: "M -2 1 C -8 2, -26 4, -30 16 C -33 26, -22 32, -12 25 C -6 20, -3 12, -2 5 Z",
													fill: "#1d3a2e"
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
												className: "bf-wing-right",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
													d: "M 2 -5 C 6 -26, 28 -38, 38 -28 C 46 -20, 40 0, 21 1 C 11 1.5, 5 0, 2 -2 Z",
													fill: "#b08d45"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
													d: "M 2 1 C 8 2, 26 4, 30 16 C 33 26, 22 32, 12 25 C 6 20, 3 12, 2 5 Z",
													fill: "#b08d45"
												})]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
											d: "M50 38 C51.8 38 52.2 43 51.9 50 C51.6 59 50.8 68 50 69 C49.2 68 48.4 59 48.1 50 C47.8 43 48.2 38 50 38 Z",
											fill: "#1d3a2e"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
											cx: "50",
											cy: "36.5",
											r: "2.2",
											fill: "#1d3a2e"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
											d: "M49 35.5 C46.5 29.5, 42.5 25.5, 38.5 23.5",
											stroke: "#1d3a2e",
											strokeWidth: "1.35",
											strokeLinecap: "round"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
											d: "M51 35.5 C53.5 29.5, 57.5 25.5, 61.5 23.5",
											stroke: "#1d3a2e",
											strokeWidth: "1.35",
											strokeLinecap: "round"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
											cx: "38.5",
											cy: "23.5",
											r: "1.2",
											fill: "#1d3a2e"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
											cx: "61.5",
											cy: "23.5",
											r: "1.2",
											fill: "#1d3a2e"
										})
									]
								})
							})
						})
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "intro-wordmark-mask",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "intro-wordmark",
						"aria-label": "Arthaprakriya",
						children: BRAND_LETTERS.map((char, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "intro-letter",
							"aria-hidden": "true",
							children: char
						}, `${char}-${index}`))
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "intro-divider",
					"aria-hidden": "true"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "intro-copy",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "intro-entity",
						children: "Advisors LLP"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "intro-tagline",
						children: "Clear guidance for choosing the right college and course."
					})]
				})
			]
		}, playCount)]
	});
}
function Index() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AdvisorFormProvider, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IntroLoader, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DiscoveryExperience, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FloatingConnect, {})
	] }) });
}
//#endregion
export { Index as component };
