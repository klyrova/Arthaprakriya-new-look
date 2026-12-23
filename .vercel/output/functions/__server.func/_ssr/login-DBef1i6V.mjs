import { r as __toESM } from "../_runtime.mjs";
import { supabase } from "./client-DhqTHwr2.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { b as useNavigate, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { A as Eye, G as ArrowLeft, W as ArrowRight, c as ShieldCheck, j as EyeOff, k as GraduationCap, w as LoaderCircle } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/login-DBef1i6V.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function AdminLogin() {
	const navigate = useNavigate();
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [showPassword, setShowPassword] = (0, import_react.useState)(false);
	const [keepSignedIn, setKeepSignedIn] = (0, import_react.useState)(true);
	const [error, setError] = (0, import_react.useState)("");
	const [submitting, setSubmitting] = (0, import_react.useState)(false);
	const submit = async (event) => {
		event.preventDefault();
		setError("");
		if (!email.trim() || !password) {
			setError("Enter both your admin email and password.");
			return;
		}
		setSubmitting(true);
		const { data, error: signInError } = await supabase.auth.signInWithPassword({
			email: email.trim(),
			password
		});
		if (signInError) {
			setSubmitting(false);
			setError(signInError.message || "We couldn't sign you in. Check your credentials.");
			return;
		}
		if (!data.session) {
			setSubmitting(false);
			setError("Sign-in completed without a session. Please try again.");
			return;
		}
		const { data: profile, error: profileError } = await supabase.from("admin_profiles").select("role").eq("id", data.user.id).maybeSingle();
		setSubmitting(false);
		if (profileError || !profile || !["admin", "editor"].includes(profile.role)) {
			await supabase.auth.signOut();
			setError("This account does not have an admin role.");
			return;
		}
		await navigate({ to: "/admin" });
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "admin-login-page",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "admin-login-header",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/",
					className: "admin-login-brand",
					"aria-label": "Arthaprakriya home",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "admin-login-brand-mark",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: "/arthaprakriya-butterfly-logo.jpg",
							alt: ""
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Arthaprakriya" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "ADMIN PORTAL" })] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "admin-login-header-actions",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Student login" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/",
						className: "admin-login-back",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { size: 15 }), " Back to website"]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "admin-login-stage",
				"aria-labelledby": "admin-login-title",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "admin-login-card",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
						className: "admin-login-story",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "CENTRAL MANAGEMENT" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Manage colleges, courses & matches in one place." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Sign in with an authorized Supabase account. Database synchronization remains pending until the required schema and policies are available." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "admin-login-status",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { size: 17 }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Secure staff access" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Supabase Auth ready" })] })]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						className: "admin-login-form",
						onSubmit: submit,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "admin-login-mobile-story",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "CENTRAL MANAGEMENT" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Administrator sign in" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Sign in with an authorized Supabase account." })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "admin-login-form-desktop-heading",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									id: "admin-login-title",
									children: "Administrator sign in"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Use an authorized Supabase Authentication account." })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Admin email" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "email",
								value: email,
								onChange: (event) => setEmail(event.target.value),
								placeholder: "admin@arthaprakriya.com",
								autoComplete: "email"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Password" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "admin-login-password",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: showPassword ? "text" : "password",
									value: password,
									onChange: (event) => setPassword(event.target.value),
									placeholder: "••••••••",
									autoComplete: "current-password"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-label": showPassword ? "Hide password" : "Show password",
									onClick: () => setShowPassword((visible) => !visible),
									children: showPassword ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { size: 18 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { size: 18 })
								})]
							})] }),
							error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "admin-login-error",
								role: "alert",
								children: error
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "admin-login-session",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "checkbox",
									checked: keepSignedIn,
									onChange: (event) => setKeepSignedIn(event.target.checked)
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Keep admin session active on this browser" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: "admin-login-submit",
								type: "submit",
								disabled: submitting,
								children: submitting ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
									className: "admin-login-spinner",
									size: 18
								}), " Signing in…"] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["Sign in to Admin Dashboard ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 18 })] })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "admin-login-demo",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, { size: 17 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Use an authorized Supabase Authentication account." })]
							})
						]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
				className: "admin-login-footer",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "© 2026 Arthaprakriya Advisors LLP" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}), " Role-based access · Supabase Auth ready"] })]
			})
		]
	});
}
//#endregion
export { AdminLogin as component };
