import { r as __toESM } from "../_runtime.mjs";
import { supabase } from "./client-DhqTHwr2.mjs";
import { t as colleges } from "./colleges-B4i2ok7b.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { b as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { E as LayoutDashboard, H as Bell, M as CloudCog, N as ClipboardCheck, T as LibraryBig, g as PanelRightOpen, k as GraduationCap, m as RefreshCw, n as UsersRound, p as Route, s as SlidersHorizontal, t as X, u as Search, v as Menu, z as Building2 } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin-DI4WdkUj.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function AdminDashboard() {
	const navigate = useNavigate();
	const [mobileNavOpen, setMobileNavOpen] = (0, import_react.useState)(false);
	const [noticeCount, setNoticeCount] = (0, import_react.useState)(1);
	const [syncState, setSyncState] = (0, import_react.useState)("Local preview");
	const [authChecking, setAuthChecking] = (0, import_react.useState)(true);
	const [activeSection, setActiveSection] = (0, import_react.useState)("Overview");
	const [collegeSearch, setCollegeSearch] = (0, import_react.useState)("");
	const [courseSearch, setCourseSearch] = (0, import_react.useState)("");
	const [courseCategory, setCourseCategory] = (0, import_react.useState)("All categories");
	const [collegeForm, setCollegeForm] = (0, import_react.useState)({
		name: "",
		city: "",
		discipline: "Engineering & Technology",
		fee: "",
		accreditation: ""
	});
	const [courseForm, setCourseForm] = (0, import_react.useState)({
		title: "",
		category: "Engineering & Technology",
		duration: "",
		fee: ""
	});
	const [categoryName, setCategoryName] = (0, import_react.useState)("");
	const [categories, setCategories] = (0, import_react.useState)([
		"Engineering & Technology",
		"Medical & Health Sciences",
		"Arts & Humanities",
		"Management & Commerce"
	]);
	const [cities, setCities] = (0, import_react.useState)([
		"Bengaluru, Karnataka",
		"Chennai, Tamil Nadu",
		"Vijayawada, Andhra Pradesh"
	]);
	const [collegeRows, setCollegeRows] = (0, import_react.useState)(colleges.slice(0, 4).map((college) => ({
		id: college.id,
		name: college.name,
		city: college.location,
		discipline: college.discipline,
		fee: college.fee,
		accreditation: college.accreditation
	})));
	const [courseRows, setCourseRows] = (0, import_react.useState)([
		{
			title: "B.E. Computer Science & AI",
			category: "Engineering & Technology",
			college: "Atria Institute of Technology",
			fee: "₹2.4L / yr",
			duration: "4 Years"
		},
		{
			title: "B.Sc. Nursing & Allied Health",
			category: "Medical & Health Sciences",
			college: "Kaveri Institute of Health Sciences",
			fee: "₹1.9L / yr",
			duration: "4 Years"
		},
		{
			title: "B.A. Economics & Public Policy",
			category: "Arts & Humanities",
			college: "Nalanda College of Liberal Arts",
			fee: "₹1.1L / yr",
			duration: "3 Years"
		},
		{
			title: "BBA Business Analytics",
			category: "Management & Commerce",
			college: "Andhra Loyola Institute",
			fee: "₹1.7L / yr",
			duration: "3 Years"
		}
	]);
	const [weights, setWeights] = (0, import_react.useState)({
		study: 45,
		location: 30,
		budget: 25
	});
	const [recommendations, setRecommendations] = (0, import_react.useState)(4);
	const [steps, setSteps] = (0, import_react.useState)([
		{
			title: "Which study area interests you most?",
			options: [
				"Engineering & Technology",
				"Medical & Health Sciences",
				"Arts & Humanities"
			]
		},
		{
			title: "Preferred South India region?",
			options: [
				"Bengaluru, Karnataka",
				"Chennai, Tamil Nadu",
				"Andhra Pradesh"
			]
		},
		{
			title: "Target annual tuition budget?",
			options: [
				"Under ₹1.5L / yr",
				"₹1.5L - ₹2.5L / yr",
				"Above ₹2.5L / yr"
			]
		}
	]);
	const [questionPrompt, setQuestionPrompt] = (0, import_react.useState)("");
	const [questionOptions, setQuestionOptions] = (0, import_react.useState)("");
	const [enquiryFilter, setEnquiryFilter] = (0, import_react.useState)("All");
	const [enquiries, setEnquiries] = (0, import_react.useState)([
		{
			name: "Aarav Nair",
			interest: "Engineering & Technology",
			city: "Bengaluru",
			counsellor: "Dr. Vidya S.",
			status: "New"
		},
		{
			name: "Priya Reddy",
			interest: "Medical & Health Sciences",
			city: "Chennai",
			counsellor: "Kumar R.",
			status: "Scheduled"
		},
		{
			name: "Meera Krishnan",
			interest: "Arts & Humanities",
			city: "Bengaluru",
			counsellor: "Dr. Vidya S.",
			status: "In Progress"
		}
	]);
	const [peopleTab, setPeopleTab] = (0, import_react.useState)("Counsellors");
	const [counsellors, setCounsellors] = (0, import_react.useState)([
		{
			name: "Dr. Vidya S.",
			specialty: "Engineering & AI Admissions",
			region: "Bengaluru, Karnataka",
			experience: "9 yrs exp",
			image: ""
		},
		{
			name: "Kumar R.",
			specialty: "Medical & Allied Health",
			region: "Chennai, Tamil Nadu",
			experience: "12 yrs exp",
			image: ""
		},
		{
			name: "Hema Iyer",
			specialty: "Liberal Arts & Scholarships",
			region: "Andhra Pradesh",
			experience: "7 yrs exp",
			image: ""
		}
	]);
	const [students, setStudents] = (0, import_react.useState)([
		{
			name: "Aarav Nair",
			email: "aarav.nair@student.in",
			city: "Bengaluru, Karnataka"
		},
		{
			name: "Priya Reddy",
			email: "priya.reddy@student.in",
			city: "Vijayawada, Andhra Pradesh"
		},
		{
			name: "Karthik Subramanian",
			email: "karthik.s@student.in",
			city: "Chennai, Tamil Nadu"
		}
	]);
	const [counsellorForm, setCounsellorForm] = (0, import_react.useState)({
		name: "",
		specialty: "",
		region: ""
	});
	const [studentForm, setStudentForm] = (0, import_react.useState)({
		name: "",
		email: "",
		city: ""
	});
	const [content, setContent] = (0, import_react.useState)({
		announcement: "Admissions Open 2027-28",
		ticker: "Explore Top Colleges | Personalised Admission Guidance | Engineering | Medical | Management",
		eyebrow: "Thoughtful admission guidance",
		headline: "Find the college that shapes your future.",
		subheadline: "Verified fee structures, NAAC-accredited South India campuses, and 1-on-1 counsellor guidance.",
		email: "hello@arthaprakriya.com",
		phone: "+9180 4123 9800",
		cta: "Find My Matches"
	});
	const [projectUrl, setProjectUrl] = (0, import_react.useState)("");
	const [anonKey, setAnonKey] = (0, import_react.useState)("");
	const [connectionState, setConnectionState] = (0, import_react.useState)("");
	const schemaSql = `create table if not exists states (id uuid primary key default gen_random_uuid(), name text, region text);
create table if not exists cities (id uuid primary key default gen_random_uuid(), name text, state text);
create table if not exists colleges (id uuid primary key default gen_random_uuid(), name text, city text, discipline text);
create table if not exists courses (id uuid primary key default gen_random_uuid(), title text, category text, college text);
create table if not exists matching_rules (id int primary key, study_weight int, location_weight int, budget_weight int);
create table if not exists site_content (id int primary key, key text, value text);
create table if not exists student_profiles (id uuid primary key default gen_random_uuid(), name text, email text, city text);
create table if not exists counsellors (id uuid primary key default gen_random_uuid(), name text, specialty text, region text);
create table if not exists enquiries (id uuid primary key default gen_random_uuid(), name text, interest text, city text, status text);`;
	(0, import_react.useEffect)(() => {
		let active = true;
		const checkAccess = async () => {
			try {
				const { data } = await supabase.auth.getSession();
				if (!data.session) {
					await navigate({
						to: "/admin/login",
						replace: true
					});
					return;
				}
				const { data: profile, error } = await supabase.from("admin_profiles").select("role").eq("id", data.session.user.id).maybeSingle();
				if (error || !profile || !["admin", "editor"].includes(profile.role)) {
					await supabase.auth.signOut();
					await navigate({
						to: "/admin/login",
						replace: true
					});
					return;
				}
				if (active) setAuthChecking(false);
			} catch {
				await navigate({
					to: "/admin/login",
					replace: true
				});
			}
		};
		checkAccess();
		return () => {
			active = false;
		};
	}, [navigate]);
	const sync = () => {
		setSyncState("Syncing…");
		window.setTimeout(() => setSyncState("Local preview"), 700);
	};
	const signOut = async () => {
		try {
			await supabase.auth.signOut();
		} catch {}
		await navigate({
			to: "/admin/login",
			replace: true
		});
	};
	const addCollege = () => {
		if (!collegeForm.name.trim() || !collegeForm.city.trim()) return;
		setCollegeRows((rows) => [...rows, {
			id: `${Date.now()}`,
			name: collegeForm.name.trim(),
			city: collegeForm.city.trim(),
			discipline: collegeForm.discipline,
			fee: collegeForm.fee || "Fee pending",
			accreditation: collegeForm.accreditation || "Accreditation pending"
		}]);
		setCollegeForm({
			name: "",
			city: "",
			discipline: "Engineering & Technology",
			fee: "",
			accreditation: ""
		});
	};
	const addCourse = () => {
		if (!courseForm.title.trim()) return;
		setCourseRows((rows) => [...rows, {
			title: courseForm.title.trim(),
			category: courseForm.category,
			college: "Partner college",
			fee: courseForm.fee || "Fee pending",
			duration: courseForm.duration || "Duration pending"
		}]);
		setCourseForm({
			title: "",
			category: "Engineering & Technology",
			duration: "",
			fee: ""
		});
	};
	const navSections = [{
		label: "PRIORITY MODULES",
		items: [
			{
				label: "Colleges & Cities",
				icon: Building2
			},
			{
				label: "Courses & Categories",
				icon: GraduationCap
			},
			{
				label: "Find Matches & Rules",
				icon: SlidersHorizontal
			},
			{
				label: "Website Content",
				icon: LibraryBig
			}
		]
	}, {
		label: "OPERATIONS & DATA",
		items: [
			{
				label: "Student Enquiries",
				icon: ClipboardCheck,
				count: 3
			},
			{
				label: "Students & Counsellors",
				icon: UsersRound
			},
			{
				label: "Supabase Backend",
				icon: CloudCog
			}
		]
	}];
	if (authChecking) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "admin-auth-check",
		role: "status",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Checking admin session…" })]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "admin-dashboard",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: `admin-dashboard-sidebar ${mobileNavOpen ? "open" : ""}`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "admin-dashboard-brand",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "admin-dashboard-brand-mark",
								children: ["C", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "c" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Arthaprakriya" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "ADMIN CMS" })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "admin-dashboard-sidebar-close",
								"aria-label": "Close navigation",
								onClick: () => setMobileNavOpen(false),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 18 })
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
						className: "admin-dashboard-nav",
						"aria-label": "Admin modules",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: `admin-dashboard-nav-primary ${activeSection === "Overview" ? "active" : ""}`,
							onClick: () => {
								setActiveSection("Overview");
								setMobileNavOpen(false);
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutDashboard, { size: 16 }), " Overview"]
						}), navSections.map((section) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "admin-dashboard-nav-section",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: section.label }), section.items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: activeSection === item.label ? "active" : "",
								onClick: () => {
									setActiveSection(item.label === "Colleges & Cities" ? "Colleges" : item.label === "Courses & Categories" ? "Courses" : item.label);
									setMobileNavOpen(false);
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, { size: 15 }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.label }),
									item.count ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: item.count }) : null
								]
							}, item.label))]
						}, section.label))]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "admin-dashboard-sidebar-actions",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "/",
							target: "_blank",
							rel: "noreferrer",
							children: "View public website"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: signOut,
							children: "Sign out"
						})]
					})
				]
			}),
			mobileNavOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "admin-dashboard-nav-backdrop",
				"aria-label": "Close navigation",
				onClick: () => setMobileNavOpen(false)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "admin-dashboard-main",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
						className: "admin-dashboard-mobile-header",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": "Open navigation",
								onClick: () => setMobileNavOpen(true),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { size: 21 })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Admin CMS" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "ARTHAPRAKRIYA" })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "admin-dashboard-mobile-actions",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									"aria-label": "Notifications",
									onClick: () => setNoticeCount(0),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { size: 18 }), noticeCount > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: noticeCount }) : null]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "/",
									"aria-label": "Open public website",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelRightOpen, { size: 18 })
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "admin-dashboard-desktop-heading",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: activeSection === "Overview" ? "Dashboard overview" : activeSection }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Local CMS preview — Supabase synchronization is pending. Data shown in this portal is mock/local until connected." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "admin-dashboard-heading-actions",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: "admin-dashboard-sync",
									onClick: sync,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudCog, { size: 15 }),
										" ",
										syncState
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: "admin-dashboard-notification",
									"aria-label": "Notifications",
									onClick: () => setNoticeCount(0),
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { size: 17 }),
										" ",
										noticeCount > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: noticeCount }) : null
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: "admin-dashboard-reset",
									onClick: () => setActiveSection("Overview"),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { size: 14 }), " Reset defaults"]
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "admin-dashboard-mobile-pills",
						"aria-label": "Dashboard sections",
						children: [
							"Overview",
							"Colleges",
							"Courses",
							"Matcher",
							"People",
							"CMS",
							"Backend"
						].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: activeSection === item || activeSection === "Find Matches & Rules" && item === "Matcher" || activeSection === "Students & Counsellors" && item === "People" || activeSection === "Website Content" && item === "CMS" || activeSection === "Supabase Backend" && item === "Backend" || activeSection === "Overview" && item === "Overview" ? "active" : "",
							onClick: () => setActiveSection(item === "Matcher" ? "Find Matches & Rules" : item === "People" ? "Students & Counsellors" : item === "CMS" ? "Website Content" : item === "Backend" ? "Supabase Backend" : item),
							children: item
						}, item))
					}),
					activeSection === "Overview" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "admin-dashboard-stats",
						"aria-label": "Dashboard statistics",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Colleges" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: collegeRows.length }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Across 3 cities" })
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Courses" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: courseRows.length }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [categories.length, " study categories"] })
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Student enquiries" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "3" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Counselling requests" })
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Counsellors & Students" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "3" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "4 registered students" })
							] })
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "admin-dashboard-modules",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Priority management modules" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: [
							{
								title: "Colleges & Cities",
								copy: "Controls college discovery & regions",
								icon: Building2
							},
							{
								title: "Courses & Categories",
								copy: "Controls academic offerings & fees",
								icon: GraduationCap
							},
							{
								title: "Find Matches & Rules",
								copy: "Controls quiz steps & scoring weights",
								icon: Route
							},
							{
								title: "Website Content",
								copy: "Controls hero, ticker & footer copy",
								icon: Search
							}
						].map((module) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setActiveSection(module.title === "Colleges & Cities" ? "Colleges" : module.title === "Courses & Categories" ? "Courses" : module.title),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(module.icon, { size: 18 }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: module.title }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: module.copy })
							]
						}, module.title)) })]
					})] }),
					activeSection === "Colleges" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "admin-module-page",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "admin-module-heading",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "DIRECTORY MANAGEMENT" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "Colleges & Cities" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Add or edit partner institutions and South India cities synced to the public directory." })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "admin-module-summary",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Partner Colleges" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: collegeRows.length })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Active Cities" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: cities.length })] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "admin-college-layout",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
									className: "admin-module-card admin-college-form",
									onSubmit: (event) => {
										event.preventDefault();
										addCollege();
									},
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Add New College" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["College Name", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											value: collegeForm.name,
											onChange: (e) => setCollegeForm({
												...collegeForm,
												name: e.target.value
											}),
											placeholder: "e.g. Atria Institute of Technology"
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["City; State", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											value: collegeForm.city,
											onChange: (e) => setCollegeForm({
												...collegeForm,
												city: e.target.value
											}),
											placeholder: "e.g. Bengaluru, Karnataka"
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Primary Study Area", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
											value: collegeForm.discipline,
											onChange: (e) => setCollegeForm({
												...collegeForm,
												discipline: e.target.value
											}),
											children: categories.map((category) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: category }, category))
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "admin-form-grid",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Annual Fee Range", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												value: collegeForm.fee,
												onChange: (e) => setCollegeForm({
													...collegeForm,
													fee: e.target.value
												}),
												placeholder: "₹1.8L – ₹2.4L / yr"
											})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Accreditation", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												value: collegeForm.accreditation,
												onChange: (e) => setCollegeForm({
													...collegeForm,
													accreditation: e.target.value
												}),
												placeholder: "NAAC A+"
											})] })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "submit",
											children: "Save College"
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "admin-module-card admin-colleges-list",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "admin-module-list-heading",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Listed Colleges" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [collegeRows.length, " shown"] })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											className: "admin-module-search",
											value: collegeSearch,
											onChange: (e) => setCollegeSearch(e.target.value),
											placeholder: "Filter by college name or city..."
										}),
										collegeRows.filter((college) => `${college.name} ${college.city}`.toLowerCase().includes(collegeSearch.toLowerCase())).map((college) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
											className: "admin-college-row",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: college.name }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: college.city }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: college.discipline })
												] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "admin-college-row-meta",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: college.accreditation }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: college.fee })]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "admin-row-actions",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														children: "Edit"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => setCollegeRows((rows) => rows.filter((row) => row.id !== college.id)),
														children: "Delete"
													})]
												})
											]
										}, college.id))
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "admin-module-card admin-cities-card",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Cities & States" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "admin-city-add",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { placeholder: "City (eg. Mysuru)" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { placeholder: "State (eg. Karnataka)" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setCities((rows) => [...rows, "Mysuru, Karnataka"]),
												children: "Add City"
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "admin-city-chips",
										children: cities.map((city) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => setCities((rows) => rows.filter((row) => row !== city)),
											children: [city, " ×"]
										}, city))
									})
								]
							})
						]
					}),
					activeSection === "Courses" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "admin-module-page",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "admin-module-heading",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "ACADEMIC CATALOG" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "Courses & Categories" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Manage undergraduate and postgraduate programs and study categories." })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "admin-course-layout",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
									className: "admin-module-card admin-course-form",
									onSubmit: (event) => {
										event.preventDefault();
										addCourse();
									},
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Add New Course" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Course Title", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											value: courseForm.title,
											onChange: (e) => setCourseForm({
												...courseForm,
												title: e.target.value
											}),
											placeholder: "eg. B.E. Computer Science & AI"
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Category", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
											value: courseForm.category,
											onChange: (e) => setCourseForm({
												...courseForm,
												category: e.target.value
											}),
											children: categories.map((category) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: category }, category))
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "admin-form-grid",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Duration", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												value: courseForm.duration,
												onChange: (e) => setCourseForm({
													...courseForm,
													duration: e.target.value
												}),
												placeholder: "4 Years"
											})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Avg. Fee", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												value: courseForm.fee,
												onChange: (e) => setCourseForm({
													...courseForm,
													fee: e.target.value
												}),
												placeholder: "₹2.1L / yr"
											})] })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "submit",
											children: "Save Course"
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "admin-module-card admin-courses-list",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "admin-module-list-heading",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Active Courses" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [courseRows.length, " courses"] })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "admin-course-tools",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												value: courseSearch,
												onChange: (e) => setCourseSearch(e.target.value),
												placeholder: "Search courses..."
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
												value: courseCategory,
												onChange: (e) => setCourseCategory(e.target.value),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "All categories" }), categories.map((category) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: category }, category))]
											})]
										}),
										courseRows.filter((course) => `${course.title} ${course.category}`.toLowerCase().includes(courseSearch.toLowerCase()) && (courseCategory === "All categories" || course.category === courseCategory)).map((course) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
											className: "admin-course-row",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: course.title }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: course.category })] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: course.fee }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: course.duration }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "admin-row-actions",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														children: "Edit"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => setCourseRows((rows) => rows.filter((row) => row.title !== course.title)),
														children: "Delete"
													})]
												})
											]
										}, course.title))
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "admin-module-card admin-category-card",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Course Categories" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "admin-category-add",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											value: categoryName,
											onChange: (e) => setCategoryName(e.target.value),
											placeholder: "New category name"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => {
												if (categoryName.trim()) setCategories((rows) => [...rows, categoryName.trim()]);
												setCategoryName("");
											},
											children: "Add"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "admin-category-chips",
										children: categories.map((category) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => setCategories((rows) => rows.filter((row) => row !== category)),
											children: [category, " ×"]
										}, category))
									})
								]
							})
						]
					}),
					activeSection === "Find Matches & Rules" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "admin-module-page admin-matcher-page",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "admin-module-heading",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "RECOMMENDATION ENGINE" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "Find Matches & Rules" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Control compatibility scoring weights and edit questionnaire steps shown to students." })
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "admin-matcher-layout",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "admin-matcher-left",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
									className: "admin-module-card admin-matcher-add",
									onSubmit: (event) => {
										event.preventDefault();
										if (!questionPrompt.trim()) return;
										setSteps((rows) => [...rows, {
											title: questionPrompt.trim(),
											options: questionOptions.split(",").map((option) => option.trim()).filter(Boolean)
										}]);
										setQuestionPrompt("");
										setQuestionOptions("");
									},
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Add Questionnaire Step" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Question Prompt", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											value: questionPrompt,
											onChange: (event) => setQuestionPrompt(event.target.value),
											placeholder: "eg. Do you need hostel accommodation?"
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Options (comma-separated)", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											value: questionOptions,
											onChange: (event) => setQuestionOptions(event.target.value),
											placeholder: "On-campus hostel, Day scholar, Flexible"
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "submit",
											children: "Add Step"
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "admin-module-card admin-matcher-steps",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Active Questionnaire Steps" }), steps.map((step, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "admin-matcher-step-top",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["STEP ", index + 1] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setSteps((rows) => rows.filter((_, rowIndex) => rowIndex !== index)),
												children: "Remove"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: step.title }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: step.options.map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: option }, option)) })
									] }, `${step.title}-${index}`))]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "admin-module-card admin-matcher-weights",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "admin-matcher-weights-heading",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Scoring Weights" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("b", { children: [weights.study + weights.location + weights.budget, "%"] })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "admin-matcher-weight-grid",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Study (%)", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "number",
												value: weights.study,
												onChange: (event) => setWeights({
													...weights,
													study: Number(event.target.value)
												})
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Location (%)", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "number",
												value: weights.location,
												onChange: (event) => setWeights({
													...weights,
													location: Number(event.target.value)
												})
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Budget (%)", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "number",
												value: weights.budget,
												onChange: (event) => setWeights({
													...weights,
													budget: Number(event.target.value)
												})
											})] })
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "admin-matcher-recommendations",
										children: ["Initial recommendations shown", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "number",
											value: recommendations,
											onChange: (event) => setRecommendations(Number(event.target.value))
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setSyncState("Matching rules saved"),
										children: "Save Matching Rules"
									})
								]
							})]
						})]
					}),
					activeSection === "Student Enquiries" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "admin-module-page admin-enquiries-page",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "admin-enquiries-heading",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "COUNSELLING INBOX" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "Student Enquiries" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Review incoming student leads, assign regional advisers, and update consultation status." })
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: enquiryFilter,
									onChange: (event) => setEnquiryFilter(event.target.value),
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "All statuses" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "New" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Scheduled" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "In Progress" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Completed" })
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "admin-enquiries-card",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "admin-enquiries-table",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "admin-enquiries-row admin-enquiries-header",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Student" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Interest & City" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Counsellor" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Status" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Remove" })
										]
									}), enquiries.filter((enquiry) => enquiryFilter === "All statuses" || enquiry.status === enquiryFilter).map((enquiry) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "admin-enquiries-row",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: enquiry.name }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
												enquiry.interest,
												" · ",
												enquiry.city
											] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: enquiry.counsellor }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
												value: enquiry.status,
												onChange: (event) => setEnquiries((rows) => rows.map((row) => row.name === enquiry.name ? {
													...row,
													status: event.target.value
												} : row)),
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "New" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Scheduled" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "In Progress" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Completed" })
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setEnquiries((rows) => rows.filter((row) => row.name !== enquiry.name)),
												children: "Delete"
											})
										]
									}, enquiry.name))]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								className: "admin-module-card admin-enquiry-log",
								onSubmit: (event) => event.preventDefault(),
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Log Walk-in / Phone Enquiry" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { placeholder: "Student full name" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { placeholder: "City (eg. Bengaluru)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { placeholder: "Study interest" })] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "submit",
										children: "Add Enquiry"
									})
								]
							})
						]
					}),
					activeSection === "Students & Counsellors" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "admin-module-page admin-people-page",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "admin-module-heading",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "PEOPLE DIRECTORY" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "Students & Counsellors" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Manage regional admission advisers and registered student profiles." })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "admin-people-desktop",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "admin-module-card admin-counsellors-card",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Counsellor profiles" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
											className: "admin-people-counsellor-form",
											onSubmit: (event) => {
												event.preventDefault();
												if (!counsellorForm.name.trim()) return;
												setCounsellors((rows) => [...rows, {
													...counsellorForm,
													name: counsellorForm.name.trim(),
													experience: "New advisor",
													image: ""
												}]);
												setCounsellorForm({
													name: "",
													specialty: "",
													region: ""
												});
											},
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													value: counsellorForm.name,
													onChange: (event) => setCounsellorForm({
														...counsellorForm,
														name: event.target.value
													}),
													placeholder: "Counsellor name"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													value: counsellorForm.region,
													onChange: (event) => setCounsellorForm({
														...counsellorForm,
														region: event.target.value
													}),
													placeholder: "Region"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													value: counsellorForm.specialty,
													onChange: (event) => setCounsellorForm({
														...counsellorForm,
														specialty: event.target.value
													}),
													placeholder: "Specialty"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "submit",
													children: "Add counsellor"
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "admin-counsellor-list",
											children: counsellors.map((counsellor) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: counsellor.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
												counsellor.region,
												" · ",
												counsellor.specialty
											] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setCounsellors((rows) => rows.filter((row) => row.name !== counsellor.name)),
												children: "Remove"
											})] }, counsellor.name))
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "admin-module-card admin-students-card",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Student profiles" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
											className: "admin-people-student-form",
											onSubmit: (event) => {
												event.preventDefault();
												if (!studentForm.name.trim()) return;
												setStudents((rows) => [...rows, {
													...studentForm,
													name: studentForm.name.trim()
												}]);
												setStudentForm({
													name: "",
													email: "",
													city: ""
												});
											},
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													value: studentForm.name,
													onChange: (event) => setStudentForm({
														...studentForm,
														name: event.target.value
													}),
													placeholder: "Student name"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													value: studentForm.email,
													onChange: (event) => setStudentForm({
														...studentForm,
														email: event.target.value
													}),
													placeholder: "Email"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													value: studentForm.city,
													onChange: (event) => setStudentForm({
														...studentForm,
														city: event.target.value
													}),
													placeholder: "City & State"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "submit",
													children: "Add student"
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "admin-student-list",
											children: students.map((student) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: student.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
												student.email,
												" · ",
												student.city
											] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setStudents((rows) => rows.filter((row) => row.email !== student.email)),
												children: "Remove"
											})] }, student.email))
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "admin-people-mobile",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "admin-people-mobile-tabs",
									children: ["Counsellors", "Students"].map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: peopleTab === tab ? "active" : "",
										onClick: () => setPeopleTab(tab),
										children: tab
									}, tab))
								}), peopleTab === "Counsellors" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "admin-people-mobile-cards",
									children: counsellors.map((counsellor, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "admin-person-avatar",
											children: counsellor.name.slice(0, 1)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: counsellor.name }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: counsellor.specialty }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: counsellor.experience || `${index + 8} yrs exp` })
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setCounsellors((rows) => rows.filter((row) => row.name !== counsellor.name)),
											children: "Remove"
										})
									] }, counsellor.name))
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
									className: "admin-module-card admin-mobile-add-person",
									onSubmit: (event) => {
										event.preventDefault();
										if (!counsellorForm.name.trim()) return;
										setCounsellors((rows) => [...rows, {
											...counsellorForm,
											name: counsellorForm.name.trim(),
											experience: "New advisor",
											image: ""
										}]);
										setCounsellorForm({
											name: "",
											specialty: "",
											region: ""
										});
									},
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Add Counsellor" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											value: counsellorForm.name,
											onChange: (event) => setCounsellorForm({
												...counsellorForm,
												name: event.target.value
											}),
											placeholder: "Full name"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											value: counsellorForm.specialty,
											onChange: (event) => setCounsellorForm({
												...counsellorForm,
												specialty: event.target.value
											}),
											placeholder: "Specialty (eg. Engineering Admissions)"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "submit",
											children: "Add Counsellor"
										})
									]
								})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "admin-people-mobile-cards admin-students-mobile",
									children: students.map((student) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: student.name }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: student.email }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: student.city })
									] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setStudents((rows) => rows.filter((row) => row.email !== student.email)),
										children: "Remove"
									})] }, student.email))
								})]
							})
						]
					}),
					activeSection === "Website Content" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "admin-module-page admin-content-page",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "admin-module-heading",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "PUBLIC SITE EDITOR" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "Website Content" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Update live announcements, hero copy, ticker items, and contact details across the public site." })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "admin-module-card admin-content-form",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "admin-content-grid",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Announcement ticker badge", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											value: content.announcement,
											onChange: (event) => setContent({
												...content,
												announcement: event.target.value
											})
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Support email", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											value: content.email,
											onChange: (event) => setContent({
												...content,
												email: event.target.value
											})
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Marquee ticker items", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
											value: content.ticker,
											onChange: (event) => setContent({
												...content,
												ticker: event.target.value
											})
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Hero eyebrow", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											value: content.eyebrow,
											onChange: (event) => setContent({
												...content,
												eyebrow: event.target.value
											})
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Hero headline", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											value: content.headline,
											onChange: (event) => setContent({
												...content,
												headline: event.target.value
											})
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Hero subheadline", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
											value: content.subheadline,
											onChange: (event) => setContent({
												...content,
												subheadline: event.target.value
											})
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Helpline phone", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											value: content.phone,
											onChange: (event) => setContent({
												...content,
												phone: event.target.value
											})
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Primary CTA label", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											value: content.cta,
											onChange: (event) => setContent({
												...content,
												cta: event.target.value
											})
										})] })
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "admin-content-actions",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setSyncState("Website content published"),
										children: "Publish content"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setContent({
											announcement: "Admissions Open 2027-28",
											ticker: "Explore Top Colleges | Personalised Admission Guidance | Engineering | Medical | Management",
											eyebrow: "Thoughtful admission guidance",
											headline: "Find the college that shapes your future.",
											subheadline: "Verified fee structures, NAAC-accredited South India campuses, and 1-on-1 counsellor guidance.",
											email: "hello@arthaprakriya.com",
											phone: "+9180 4123 9800",
											cta: "Find My Matches"
										}),
										children: "Reset"
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "admin-module-card admin-live-preview",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "LIVE HERO PREVIEW" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: content.announcement }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: content.headline }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: content.subheadline }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										children: content.cta
									})
								]
							})
						]
					}),
					activeSection === "Supabase Backend" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "admin-module-page admin-backend-page",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "admin-module-heading",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "DATABASE & AUTH" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "Supabase Backend" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Connect your Supabase project for live PostgreSQL persistence and student authentication." })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "admin-backend-layout",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "admin-module-card admin-backend-credentials",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Project Credentials" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Supabase Project URL", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											value: projectUrl,
											onChange: (event) => setProjectUrl(event.target.value),
											placeholder: "https://your-project.supabase.co"
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Anon Public Key", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											value: anonKey,
											onChange: (event) => setAnonKey(event.target.value),
											placeholder: "eyJhbGciOiJIUzI1NiIs..."
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setConnectionState(projectUrl && anonKey ? "Local fallback: credentials saved for this session" : "Enter project URL and anon key"),
											children: "Save & Verify Connection"
										}),
										connectionState && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", {
											className: "admin-backend-state",
											children: connectionState
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "admin-module-card admin-backend-schema",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "SQL Schema" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => navigator.clipboard?.writeText(schemaSql),
										children: "Copy SQL"
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", { children: schemaSql })]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "admin-module-card admin-backend-sync",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Data Synchronization" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Push local CMS updates to Supabase tables or pull the latest records." }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										children: "Push to Cloud"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										children: "Pull Latest"
									})] })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "admin-managed-tables",
								children: [
									"colleges",
									"courses",
									"enquiries",
									"counsellors",
									"states",
									"cities"
								].map((table) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: table }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "RLS: Admin Ready" })] }, table))
							})
						]
					}),
					activeSection === "Overview" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "admin-dashboard-mobile-stats",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "Admin overview" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Colleges" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: collegeRows.length })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Courses" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: courseRows.length })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Enquiries" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "2" })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Cities" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: cities.length })] })
						] })]
					})
				]
			})
		]
	});
}
//#endregion
export { AdminDashboard as component };
