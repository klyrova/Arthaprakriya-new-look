import { createFileRoute, useNavigate } from "@tanstack/react-router";
import {
  Bell,
  Building2,
  ClipboardCheck,
  CloudCog,
  GraduationCap,
  LayoutDashboard,
  LibraryBig,
  Menu,
  PanelRightOpen,
  RefreshCw,
  Route as RouteIcon,
  Search,
  SlidersHorizontal,
  UsersRound,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { colleges } from "@/lib/colleges";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/admin/")({
  component: AdminDashboard,
});

function AdminDashboard() {
  const navigate = useNavigate();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [noticeCount, setNoticeCount] = useState(1);
  const [syncState, setSyncState] = useState("Local preview");
  const [authChecking, setAuthChecking] = useState(true);
  const [activeSection, setActiveSection] = useState("Overview");
  const [collegeSearch, setCollegeSearch] = useState("");
  const [courseSearch, setCourseSearch] = useState("");
  const [courseCategory, setCourseCategory] = useState("All categories");
  const [collegeForm, setCollegeForm] = useState({
    name: "",
    city: "",
    discipline: "Engineering & Technology",
    fee: "",
    accreditation: "",
  });
  const [courseForm, setCourseForm] = useState({
    title: "",
    category: "Engineering & Technology",
    duration: "",
    fee: "",
  });
  const [categoryName, setCategoryName] = useState("");
  const [categories, setCategories] = useState([
    "Engineering & Technology",
    "Medical & Health Sciences",
    "Arts & Humanities",
    "Management & Commerce",
  ]);
  const [cities, setCities] = useState([
    "Bengaluru, Karnataka",
    "Chennai, Tamil Nadu",
    "Vijayawada, Andhra Pradesh",
  ]);
  const [collegeRows, setCollegeRows] = useState(
    colleges.slice(0, 4).map((college) => ({
      id: college.id,
      name: college.name,
      city: college.location,
      discipline: college.discipline,
      fee: college.fee,
      accreditation: college.accreditation,
    })),
  );
  const [courseRows, setCourseRows] = useState([
    { title: "B.E. Computer Science & AI", category: "Engineering & Technology", college: "Atria Institute of Technology", fee: "₹2.4L / yr", duration: "4 Years" },
    { title: "B.Sc. Nursing & Allied Health", category: "Medical & Health Sciences", college: "Kaveri Institute of Health Sciences", fee: "₹1.9L / yr", duration: "4 Years" },
    { title: "B.A. Economics & Public Policy", category: "Arts & Humanities", college: "Nalanda College of Liberal Arts", fee: "₹1.1L / yr", duration: "3 Years" },
    { title: "BBA Business Analytics", category: "Management & Commerce", college: "Andhra Loyola Institute", fee: "₹1.7L / yr", duration: "3 Years" },
  ]);
  const [weights, setWeights] = useState({ study: 45, location: 30, budget: 25 });
  const [recommendations, setRecommendations] = useState(4);
  const [steps, setSteps] = useState([
    { title: "Which study area interests you most?", options: ["Engineering & Technology", "Medical & Health Sciences", "Arts & Humanities"] },
    { title: "Preferred South India region?", options: ["Bengaluru, Karnataka", "Chennai, Tamil Nadu", "Andhra Pradesh"] },
    { title: "Target annual tuition budget?", options: ["Under ₹1.5L / yr", "₹1.5L - ₹2.5L / yr", "Above ₹2.5L / yr"] },
  ]);
  const [questionPrompt, setQuestionPrompt] = useState("");
  const [questionOptions, setQuestionOptions] = useState("");
  const [enquiryFilter, setEnquiryFilter] = useState("All");
  const [enquiries, setEnquiries] = useState([
    { name: "Aarav Nair", interest: "Engineering & Technology", city: "Bengaluru", counsellor: "Dr. Vidya S.", status: "New" },
    { name: "Priya Reddy", interest: "Medical & Health Sciences", city: "Chennai", counsellor: "Kumar R.", status: "Scheduled" },
    { name: "Meera Krishnan", interest: "Arts & Humanities", city: "Bengaluru", counsellor: "Dr. Vidya S.", status: "In Progress" },
  ]);
  const [peopleTab, setPeopleTab] = useState<"Counsellors" | "Students">("Counsellors");
  const [counsellors, setCounsellors] = useState([
    { name: "Dr. Vidya S.", specialty: "Engineering & AI Admissions", region: "Bengaluru, Karnataka", experience: "9 yrs exp", image: "" },
    { name: "Kumar R.", specialty: "Medical & Allied Health", region: "Chennai, Tamil Nadu", experience: "12 yrs exp", image: "" },
    { name: "Hema Iyer", specialty: "Liberal Arts & Scholarships", region: "Andhra Pradesh", experience: "7 yrs exp", image: "" },
  ]);
  const [students, setStudents] = useState([
    { name: "Aarav Nair", email: "aarav.nair@student.in", city: "Bengaluru, Karnataka" },
    { name: "Priya Reddy", email: "priya.reddy@student.in", city: "Vijayawada, Andhra Pradesh" },
    { name: "Karthik Subramanian", email: "karthik.s@student.in", city: "Chennai, Tamil Nadu" },
  ]);
  const [counsellorForm, setCounsellorForm] = useState({ name: "", specialty: "", region: "" });
  const [studentForm, setStudentForm] = useState({ name: "", email: "", city: "" });
  const [content, setContent] = useState({
    announcement: "Admissions Open 2027-28",
    ticker: "Explore Top Colleges | Personalised Admission Guidance | Engineering | Medical | Management",
    eyebrow: "Thoughtful admission guidance",
    headline: "Find the college that shapes your future.",
    subheadline: "Verified fee structures, NAAC-accredited South India campuses, and 1-on-1 counsellor guidance.",
    email: "hello@arthaprakriya.com",
    phone: "+9180 4123 9800",
    cta: "Find My Matches",
  });
  const [projectUrl, setProjectUrl] = useState("");
  const [anonKey, setAnonKey] = useState("");
  const [connectionState, setConnectionState] = useState("");
  const schemaSql = `create table if not exists states (id uuid primary key default gen_random_uuid(), name text, region text);
create table if not exists cities (id uuid primary key default gen_random_uuid(), name text, state text);
create table if not exists colleges (id uuid primary key default gen_random_uuid(), name text, city text, discipline text);
create table if not exists courses (id uuid primary key default gen_random_uuid(), title text, category text, college text);
create table if not exists matching_rules (id int primary key, study_weight int, location_weight int, budget_weight int);
create table if not exists site_content (id int primary key, key text, value text);
create table if not exists student_profiles (id uuid primary key default gen_random_uuid(), name text, email text, city text);
create table if not exists counsellors (id uuid primary key default gen_random_uuid(), name text, specialty text, region text);
create table if not exists enquiries (id uuid primary key default gen_random_uuid(), name text, interest text, city text, status text);`;

  useEffect(() => {
    let active = true;
    const checkAccess = async () => {
      try {
        const { data } = await supabase.auth.getSession();
        if (!data.session) {
          await navigate({ to: "/admin/login", replace: true });
          return;
        }
        const { data: profile, error } = await supabase
          .from("admin_profiles")
          .select("role")
          .eq("id", data.session.user.id)
          .maybeSingle();
        if (error || !profile || !["admin", "editor"].includes(profile.role)) {
          await supabase.auth.signOut();
          await navigate({ to: "/admin/login", replace: true });
          return;
        }
        if (active) setAuthChecking(false);
      } catch {
        await navigate({ to: "/admin/login", replace: true });
      }
    };

    void checkAccess();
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
    } catch {
      // Local sign-out still completes while Supabase environment is pending.
    }
    await navigate({ to: "/admin/login", replace: true });
  };

  const addCollege = () => {
    if (!collegeForm.name.trim() || !collegeForm.city.trim()) return;
    setCollegeRows((rows) => [
      ...rows,
      {
        id: `${Date.now()}`,
        name: collegeForm.name.trim(),
        city: collegeForm.city.trim(),
        discipline: collegeForm.discipline,
        fee: collegeForm.fee || "Fee pending",
        accreditation: collegeForm.accreditation || "Accreditation pending",
      },
    ]);
    setCollegeForm({ name: "", city: "", discipline: "Engineering & Technology", fee: "", accreditation: "" });
  };

  const addCourse = () => {
    if (!courseForm.title.trim()) return;
    setCourseRows((rows) => [
      ...rows,
      {
        title: courseForm.title.trim(),
        category: courseForm.category,
        college: "Partner college",
        fee: courseForm.fee || "Fee pending",
        duration: courseForm.duration || "Duration pending",
      },
    ]);
    setCourseForm({ title: "", category: "Engineering & Technology", duration: "", fee: "" });
  };

  const navSections = [
    {
      label: "PRIORITY MODULES",
      items: [
        { label: "Colleges & Cities", icon: Building2 },
        { label: "Courses & Categories", icon: GraduationCap },
        { label: "Find Matches & Rules", icon: SlidersHorizontal },
        { label: "Website Content", icon: LibraryBig },
      ],
    },
    {
      label: "OPERATIONS & DATA",
      items: [
        { label: "Student Enquiries", icon: ClipboardCheck, count: 3 },
        { label: "Students & Counsellors", icon: UsersRound },
        { label: "Supabase Backend", icon: CloudCog },
      ],
    },
  ];

  if (authChecking) {
    return (
      <main className="admin-auth-check" role="status">
        <span />
        <p>Checking admin session…</p>
      </main>
    );
  }

  return (
    <div className="admin-dashboard">
      <aside className={`admin-dashboard-sidebar ${mobileNavOpen ? "open" : ""}`}>
        <div className="admin-dashboard-brand">
          <span className="admin-dashboard-brand-mark">C<span>c</span></span>
          <span>
            <strong>Arthaprakriya</strong>
            <small>ADMIN CMS</small>
          </span>
          <button
            type="button"
            className="admin-dashboard-sidebar-close"
            aria-label="Close navigation"
            onClick={() => setMobileNavOpen(false)}
          >
            <X size={18} />
          </button>
        </div>

        <nav className="admin-dashboard-nav" aria-label="Admin modules">
          <button
            type="button"
            className={`admin-dashboard-nav-primary ${activeSection === "Overview" ? "active" : ""}`}
            onClick={() => {
              setActiveSection("Overview");
              setMobileNavOpen(false);
            }}
          >
            <LayoutDashboard size={16} /> Overview
          </button>
          {navSections.map((section) => (
            <div className="admin-dashboard-nav-section" key={section.label}>
              <p>{section.label}</p>
              {section.items.map((item) => (
                <button
                  type="button"
                  className={activeSection === item.label ? "active" : ""}
                  key={item.label}
                  onClick={() => {
                    setActiveSection(
                      item.label === "Colleges & Cities"
                        ? "Colleges"
                        : item.label === "Courses & Categories"
                          ? "Courses"
                          : item.label,
                    );
                    setMobileNavOpen(false);
                  }}
                >
                  <item.icon size={15} />
                  <span>{item.label}</span>
                  {item.count ? <b>{item.count}</b> : null}
                </button>
              ))}
            </div>
          ))}
        </nav>

        <div className="admin-dashboard-sidebar-actions">
          <a href="/" target="_blank" rel="noreferrer">View public website</a>
          <button type="button" onClick={signOut}>Sign out</button>
        </div>
      </aside>

      {mobileNavOpen && (
        <button
          type="button"
          className="admin-dashboard-nav-backdrop"
          aria-label="Close navigation"
          onClick={() => setMobileNavOpen(false)}
        />
      )}

      <main className="admin-dashboard-main">
        <header className="admin-dashboard-mobile-header">
          <button type="button" aria-label="Open navigation" onClick={() => setMobileNavOpen(true)}>
            <Menu size={21} />
          </button>
          <div>
            <strong>Admin CMS</strong>
            <small>ARTHAPRAKRIYA</small>
          </div>
          <div className="admin-dashboard-mobile-actions">
            <button type="button" aria-label="Notifications" onClick={() => setNoticeCount(0)}>
              <Bell size={18} />
              {noticeCount > 0 ? <b>{noticeCount}</b> : null}
            </button>
            <a href="/" aria-label="Open public website"><PanelRightOpen size={18} /></a>
          </div>
        </header>

        <div className="admin-dashboard-desktop-heading">
          <div>
            <h1>{activeSection === "Overview" ? "Dashboard overview" : activeSection}</h1>
            <p>Local CMS preview — Supabase synchronization is pending. Data shown in this portal is mock/local until connected.</p>
          </div>
          <div className="admin-dashboard-heading-actions">
            <button type="button" className="admin-dashboard-sync" onClick={sync}>
              <CloudCog size={15} /> {syncState}
            </button>
            <button
              type="button"
              className="admin-dashboard-notification"
              aria-label="Notifications"
              onClick={() => setNoticeCount(0)}
            >
              <Bell size={17} /> {noticeCount > 0 ? <b>{noticeCount}</b> : null}
            </button>
            <button type="button" className="admin-dashboard-reset" onClick={() => setActiveSection("Overview")}>
              <RefreshCw size={14} /> Reset defaults
            </button>
          </div>
        </div>

        <section className="admin-dashboard-mobile-pills" aria-label="Dashboard sections">
          {["Overview", "Colleges", "Courses", "Matcher", "People", "CMS", "Backend"].map((item) => (
            <button
              type="button"
              key={item}
              className={
                activeSection === item ||
                (activeSection === "Find Matches & Rules" && item === "Matcher") ||
                (activeSection === "Students & Counsellors" && item === "People") ||
                (activeSection === "Website Content" && item === "CMS") ||
                (activeSection === "Supabase Backend" && item === "Backend") ||
                (activeSection === "Overview" && item === "Overview")
                  ? "active"
                  : ""
              }
              onClick={() => setActiveSection(
                item === "Matcher"
                  ? "Find Matches & Rules"
                  : item === "People"
                    ? "Students & Counsellors"
                    : item === "CMS"
                      ? "Website Content"
                      : item === "Backend"
                        ? "Supabase Backend"
                        : item,
              )}
            >
              {item}
            </button>
          ))}
        </section>

        {activeSection === "Overview" && (
          <>
            <section className="admin-dashboard-stats" aria-label="Dashboard statistics">
              <article><span>Colleges</span><strong>{collegeRows.length}</strong><small>Across 3 cities</small></article>
              <article><span>Courses</span><strong>{courseRows.length}</strong><small>{categories.length} study categories</small></article>
              <article><span>Student enquiries</span><strong>3</strong><small>Counselling requests</small></article>
              <article><span>Counsellors &amp; Students</span><strong>3</strong><small>4 registered students</small></article>
            </section>

            <section className="admin-dashboard-modules">
              <h2>Priority management modules</h2>
              <div>
                {[
                  { title: "Colleges & Cities", copy: "Controls college discovery & regions", icon: Building2 },
                  { title: "Courses & Categories", copy: "Controls academic offerings & fees", icon: GraduationCap },
                  { title: "Find Matches & Rules", copy: "Controls quiz steps & scoring weights", icon: RouteIcon },
                  { title: "Website Content", copy: "Controls hero, ticker & footer copy", icon: Search },
                ].map((module) => (
                  <button type="button" key={module.title} onClick={() => setActiveSection(
                    module.title === "Colleges & Cities" ? "Colleges" : module.title === "Courses & Categories" ? "Courses" : module.title
                  )}>
                    <module.icon size={18} />
                    <strong>{module.title}</strong>
                    <span>{module.copy}</span>
                  </button>
                ))}
              </div>
            </section>
          </>
        )}

        {activeSection === "Colleges" && (
          <section className="admin-module-page">
            <div className="admin-module-heading">
              <p>DIRECTORY MANAGEMENT</p>
              <h1>Colleges &amp; Cities</h1>
              <span>Add or edit partner institutions and South India cities synced to the public directory.</span>
            </div>
            <div className="admin-module-summary">
              <article><span>Partner Colleges</span><strong>{collegeRows.length}</strong></article>
              <article><span>Active Cities</span><strong>{cities.length}</strong></article>
            </div>
            <div className="admin-college-layout">
              <form className="admin-module-card admin-college-form" onSubmit={(event) => { event.preventDefault(); addCollege(); }}>
                <h2>Add New College</h2>
                <label>College Name<input value={collegeForm.name} onChange={(e) => setCollegeForm({ ...collegeForm, name: e.target.value })} placeholder="e.g. Atria Institute of Technology" /></label>
                <label>City; State<input value={collegeForm.city} onChange={(e) => setCollegeForm({ ...collegeForm, city: e.target.value })} placeholder="e.g. Bengaluru, Karnataka" /></label>
                <label>Primary Study Area<select value={collegeForm.discipline} onChange={(e) => setCollegeForm({ ...collegeForm, discipline: e.target.value })}>{categories.map((category) => <option key={category}>{category}</option>)}</select></label>
                <div className="admin-form-grid">
                  <label>Annual Fee Range<input value={collegeForm.fee} onChange={(e) => setCollegeForm({ ...collegeForm, fee: e.target.value })} placeholder="₹1.8L – ₹2.4L / yr" /></label>
                  <label>Accreditation<input value={collegeForm.accreditation} onChange={(e) => setCollegeForm({ ...collegeForm, accreditation: e.target.value })} placeholder="NAAC A+" /></label>
                </div>
                <button type="submit">Save College</button>
              </form>
              <div className="admin-module-card admin-colleges-list">
                <div className="admin-module-list-heading">
                  <h2>Listed Colleges</h2><span>{collegeRows.length} shown</span>
                </div>
                <input className="admin-module-search" value={collegeSearch} onChange={(e) => setCollegeSearch(e.target.value)} placeholder="Filter by college name or city..." />
                {collegeRows.filter((college) => `${college.name} ${college.city}`.toLowerCase().includes(collegeSearch.toLowerCase())).map((college) => (
                  <article className="admin-college-row" key={college.id}>
                    <div><h3>{college.name}</h3><p>{college.city}</p><strong>{college.discipline}</strong></div>
                    <div className="admin-college-row-meta"><span>{college.accreditation}</span><strong>{college.fee}</strong></div>
                    <div className="admin-row-actions"><button type="button">Edit</button><button type="button" onClick={() => setCollegeRows((rows) => rows.filter((row) => row.id !== college.id))}>Delete</button></div>
                  </article>
                ))}
              </div>
            </div>
            <div className="admin-module-card admin-cities-card">
              <h2>Cities &amp; States</h2>
              <div className="admin-city-add"><input placeholder="City (eg. Mysuru)" /><input placeholder="State (eg. Karnataka)" /><button type="button" onClick={() => setCities((rows) => [...rows, "Mysuru, Karnataka"])}>Add City</button></div>
              <div className="admin-city-chips">{cities.map((city) => <button type="button" key={city} onClick={() => setCities((rows) => rows.filter((row) => row !== city))}>{city} ×</button>)}</div>
            </div>
          </section>
        )}

        {activeSection === "Courses" && (
          <section className="admin-module-page">
            <div className="admin-module-heading">
              <p>ACADEMIC CATALOG</p>
              <h1>Courses &amp; Categories</h1>
              <span>Manage undergraduate and postgraduate programs and study categories.</span>
            </div>
            <div className="admin-course-layout">
              <form className="admin-module-card admin-course-form" onSubmit={(event) => { event.preventDefault(); addCourse(); }}>
                <h2>Add New Course</h2>
                <label>Course Title<input value={courseForm.title} onChange={(e) => setCourseForm({ ...courseForm, title: e.target.value })} placeholder="eg. B.E. Computer Science & AI" /></label>
                <label>Category<select value={courseForm.category} onChange={(e) => setCourseForm({ ...courseForm, category: e.target.value })}>{categories.map((category) => <option key={category}>{category}</option>)}</select></label>
                <div className="admin-form-grid"><label>Duration<input value={courseForm.duration} onChange={(e) => setCourseForm({ ...courseForm, duration: e.target.value })} placeholder="4 Years" /></label><label>Avg. Fee<input value={courseForm.fee} onChange={(e) => setCourseForm({ ...courseForm, fee: e.target.value })} placeholder="₹2.1L / yr" /></label></div>
                <button type="submit">Save Course</button>
              </form>
              <div className="admin-module-card admin-courses-list">
                <div className="admin-module-list-heading"><h2>Active Courses</h2><span>{courseRows.length} courses</span></div>
                <div className="admin-course-tools"><input value={courseSearch} onChange={(e) => setCourseSearch(e.target.value)} placeholder="Search courses..." /><select value={courseCategory} onChange={(e) => setCourseCategory(e.target.value)}><option>All categories</option>{categories.map((category) => <option key={category}>{category}</option>)}</select></div>
                {courseRows.filter((course) => `${course.title} ${course.category}`.toLowerCase().includes(courseSearch.toLowerCase()) && (courseCategory === "All categories" || course.category === courseCategory)).map((course) => (
                  <article className="admin-course-row" key={course.title}>
                    <div><h3>{course.title}</h3><p>{course.category}</p></div><strong>{course.fee}</strong><span>{course.duration}</span><div className="admin-row-actions"><button type="button">Edit</button><button type="button" onClick={() => setCourseRows((rows) => rows.filter((row) => row.title !== course.title))}>Delete</button></div>
                  </article>
                ))}
              </div>
            </div>
            <div className="admin-module-card admin-category-card">
              <h2>Course Categories</h2>
              <div className="admin-category-add"><input value={categoryName} onChange={(e) => setCategoryName(e.target.value)} placeholder="New category name" /><button type="button" onClick={() => { if (categoryName.trim()) setCategories((rows) => [...rows, categoryName.trim()]); setCategoryName(""); }}>Add</button></div>
              <div className="admin-category-chips">{categories.map((category) => <button type="button" key={category} onClick={() => setCategories((rows) => rows.filter((row) => row !== category))}>{category} ×</button>)}</div>
            </div>
          </section>
        )}

        {activeSection === "Find Matches & Rules" && (
          <section className="admin-module-page admin-matcher-page">
            <div className="admin-module-heading">
              <p>RECOMMENDATION ENGINE</p>
              <h1>Find Matches &amp; Rules</h1>
              <span>Control compatibility scoring weights and edit questionnaire steps shown to students.</span>
            </div>
            <div className="admin-matcher-layout">
              <div className="admin-matcher-left">
                <form className="admin-module-card admin-matcher-add" onSubmit={(event) => {
                  event.preventDefault();
                  if (!questionPrompt.trim()) return;
                  setSteps((rows) => [...rows, { title: questionPrompt.trim(), options: questionOptions.split(",").map((option) => option.trim()).filter(Boolean) }]);
                  setQuestionPrompt("");
                  setQuestionOptions("");
                }}>
                  <h2>Add Questionnaire Step</h2>
                  <label>Question Prompt<input value={questionPrompt} onChange={(event) => setQuestionPrompt(event.target.value)} placeholder="eg. Do you need hostel accommodation?" /></label>
                  <label>Options (comma-separated)<input value={questionOptions} onChange={(event) => setQuestionOptions(event.target.value)} placeholder="On-campus hostel, Day scholar, Flexible" /></label>
                  <button type="submit">Add Step</button>
                </form>
                <div className="admin-module-card admin-matcher-steps">
                  <h2>Active Questionnaire Steps</h2>
                  {steps.map((step, index) => (
                    <article key={`${step.title}-${index}`}>
                      <div className="admin-matcher-step-top"><span>STEP {index + 1}</span><button type="button" onClick={() => setSteps((rows) => rows.filter((_, rowIndex) => rowIndex !== index))}>Remove</button></div>
                      <h3>{step.title}</h3>
                      <div>{step.options.map((option) => <span key={option}>{option}</span>)}</div>
                    </article>
                  ))}
                </div>
              </div>
              <div className="admin-module-card admin-matcher-weights">
                <div className="admin-matcher-weights-heading"><h2>Scoring Weights</h2><b>{weights.study + weights.location + weights.budget}%</b></div>
                <div className="admin-matcher-weight-grid">
                  <label>Study (%)<input type="number" value={weights.study} onChange={(event) => setWeights({ ...weights, study: Number(event.target.value) })} /></label>
                  <label>Location (%)<input type="number" value={weights.location} onChange={(event) => setWeights({ ...weights, location: Number(event.target.value) })} /></label>
                  <label>Budget (%)<input type="number" value={weights.budget} onChange={(event) => setWeights({ ...weights, budget: Number(event.target.value) })} /></label>
                </div>
                <label className="admin-matcher-recommendations">Initial recommendations shown<input type="number" value={recommendations} onChange={(event) => setRecommendations(Number(event.target.value))} /></label>
                <button type="button" onClick={() => setSyncState("Matching rules saved")}>Save Matching Rules</button>
              </div>
            </div>
          </section>
        )}

        {activeSection === "Student Enquiries" && (
          <section className="admin-module-page admin-enquiries-page">
            <div className="admin-enquiries-heading">
              <div><p>COUNSELLING INBOX</p><h1>Student Enquiries</h1><span>Review incoming student leads, assign regional advisers, and update consultation status.</span></div>
              <select value={enquiryFilter} onChange={(event) => setEnquiryFilter(event.target.value)}><option>All statuses</option><option>New</option><option>Scheduled</option><option>In Progress</option><option>Completed</option></select>
            </div>
            <div className="admin-enquiries-card">
              <div className="admin-enquiries-table">
                <div className="admin-enquiries-row admin-enquiries-header"><strong>Student</strong><strong>Interest &amp; City</strong><strong>Counsellor</strong><strong>Status</strong><strong>Remove</strong></div>
                {enquiries.filter((enquiry) => enquiryFilter === "All statuses" || enquiry.status === enquiryFilter).map((enquiry) => (
                  <div className="admin-enquiries-row" key={enquiry.name}>
                    <strong>{enquiry.name}</strong>
                    <span>{enquiry.interest} · {enquiry.city}</span>
                    <span>{enquiry.counsellor}</span>
                    <select value={enquiry.status} onChange={(event) => setEnquiries((rows) => rows.map((row) => row.name === enquiry.name ? { ...row, status: event.target.value } : row))}><option>New</option><option>Scheduled</option><option>In Progress</option><option>Completed</option></select>
                    <button type="button" onClick={() => setEnquiries((rows) => rows.filter((row) => row.name !== enquiry.name))}>Delete</button>
                  </div>
                ))}
              </div>
            </div>
            <form className="admin-module-card admin-enquiry-log" onSubmit={(event) => event.preventDefault()}>
              <h2>Log Walk-in / Phone Enquiry</h2>
              <input placeholder="Student full name" />
              <div><input placeholder="City (eg. Bengaluru)" /><input placeholder="Study interest" /></div>
              <button type="submit">Add Enquiry</button>
            </form>
          </section>
        )}

        {activeSection === "Students & Counsellors" && (
          <section className="admin-module-page admin-people-page">
            <div className="admin-module-heading">
              <p>PEOPLE DIRECTORY</p>
              <h1>Students &amp; Counsellors</h1>
              <span>Manage regional admission advisers and registered student profiles.</span>
            </div>

            <div className="admin-people-desktop">
              <div className="admin-module-card admin-counsellors-card">
                <h2>Counsellor profiles</h2>
                <form className="admin-people-counsellor-form" onSubmit={(event) => {
                  event.preventDefault();
                  if (!counsellorForm.name.trim()) return;
                  setCounsellors((rows) => [...rows, { ...counsellorForm, name: counsellorForm.name.trim(), experience: "New advisor", image: "" }]);
                  setCounsellorForm({ name: "", specialty: "", region: "" });
                }}>
                  <input value={counsellorForm.name} onChange={(event) => setCounsellorForm({ ...counsellorForm, name: event.target.value })} placeholder="Counsellor name" />
                  <input value={counsellorForm.region} onChange={(event) => setCounsellorForm({ ...counsellorForm, region: event.target.value })} placeholder="Region" />
                  <input value={counsellorForm.specialty} onChange={(event) => setCounsellorForm({ ...counsellorForm, specialty: event.target.value })} placeholder="Specialty" />
                  <button type="submit">Add counsellor</button>
                </form>
                <div className="admin-counsellor-list">
                  {counsellors.map((counsellor) => (
                    <article key={counsellor.name}>
                      <div><h3>{counsellor.name}</h3><p>{counsellor.region} · {counsellor.specialty}</p></div>
                      <button type="button" onClick={() => setCounsellors((rows) => rows.filter((row) => row.name !== counsellor.name))}>Remove</button>
                    </article>
                  ))}
                </div>
              </div>

              <div className="admin-module-card admin-students-card">
                <h2>Student profiles</h2>
                <form className="admin-people-student-form" onSubmit={(event) => {
                    event.preventDefault();
                  if (!studentForm.name.trim()) return;
                  setStudents((rows) => [...rows, { ...studentForm, name: studentForm.name.trim() }]);
                  setStudentForm({ name: "", email: "", city: "" });
                }}>
                  <input value={studentForm.name} onChange={(event) => setStudentForm({ ...studentForm, name: event.target.value })} placeholder="Student name" />
                  <input value={studentForm.email} onChange={(event) => setStudentForm({ ...studentForm, email: event.target.value })} placeholder="Email" />
                  <input value={studentForm.city} onChange={(event) => setStudentForm({ ...studentForm, city: event.target.value })} placeholder="City & State" />
                  <button type="submit">Add student</button>
                </form>
                <div className="admin-student-list">
                  {students.map((student) => (
                    <article key={student.email}>
                      <div><h3>{student.name}</h3><p>{student.email} · {student.city}</p></div>
                      <button type="button" onClick={() => setStudents((rows) => rows.filter((row) => row.email !== student.email))}>Remove</button>
                    </article>
                  ))}
                </div>
              </div>
            </div>

            <div className="admin-people-mobile">
              <div className="admin-people-mobile-tabs">
                {(["Counsellors", "Students"] as const).map((tab) => (
                  <button type="button" key={tab} className={peopleTab === tab ? "active" : ""} onClick={() => setPeopleTab(tab)}>{tab}</button>
                ))}
              </div>
              {peopleTab === "Counsellors" ? (
                <>
                  <div className="admin-people-mobile-cards">
                    {counsellors.map((counsellor, index) => (
                      <article key={counsellor.name}>
                        <div className="admin-person-avatar">{counsellor.name.slice(0, 1)}</div>
                        <div><h3>{counsellor.name}</h3><p>{counsellor.specialty}</p><span>{counsellor.experience || `${index + 8} yrs exp`}</span></div>
                        <button type="button" onClick={() => setCounsellors((rows) => rows.filter((row) => row.name !== counsellor.name))}>Remove</button>
                      </article>
                    ))}
                  </div>
                  <form className="admin-module-card admin-mobile-add-person" onSubmit={(event) => {
                    event.preventDefault();
                    if (!counsellorForm.name.trim()) return;
                    setCounsellors((rows) => [...rows, { ...counsellorForm, name: counsellorForm.name.trim(), experience: "New advisor", image: "" }]);
                    setCounsellorForm({ name: "", specialty: "", region: "" });
                  }}>
                    <h2>Add Counsellor</h2>
                    <input value={counsellorForm.name} onChange={(event) => setCounsellorForm({ ...counsellorForm, name: event.target.value })} placeholder="Full name" />
                    <input value={counsellorForm.specialty} onChange={(event) => setCounsellorForm({ ...counsellorForm, specialty: event.target.value })} placeholder="Specialty (eg. Engineering Admissions)" />
                    <button type="submit">Add Counsellor</button>
                  </form>
                </>
              ) : (
                <div className="admin-people-mobile-cards admin-students-mobile">
                  {students.map((student) => (
                    <article key={student.email}>
                      <div><h3>{student.name}</h3><p>{student.email}</p><span>{student.city}</span></div>
                      <button type="button" onClick={() => setStudents((rows) => rows.filter((row) => row.email !== student.email))}>Remove</button>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {activeSection === "Website Content" && (
          <section className="admin-module-page admin-content-page">
            <div className="admin-module-heading">
              <p>PUBLIC SITE EDITOR</p>
              <h1>Website Content</h1>
              <span>Update live announcements, hero copy, ticker items, and contact details across the public site.</span>
            </div>
            <div className="admin-module-card admin-content-form">
              <div className="admin-content-grid">
                <label>Announcement ticker badge<input value={content.announcement} onChange={(event) => setContent({ ...content, announcement: event.target.value })} /></label>
                <label>Support email<input value={content.email} onChange={(event) => setContent({ ...content, email: event.target.value })} /></label>
                <label>Marquee ticker items<textarea value={content.ticker} onChange={(event) => setContent({ ...content, ticker: event.target.value })} /></label>
                <label>Hero eyebrow<input value={content.eyebrow} onChange={(event) => setContent({ ...content, eyebrow: event.target.value })} /></label>
                <label>Hero headline<input value={content.headline} onChange={(event) => setContent({ ...content, headline: event.target.value })} /></label>
                <label>Hero subheadline<textarea value={content.subheadline} onChange={(event) => setContent({ ...content, subheadline: event.target.value })} /></label>
                <label>Helpline phone<input value={content.phone} onChange={(event) => setContent({ ...content, phone: event.target.value })} /></label>
                <label>Primary CTA label<input value={content.cta} onChange={(event) => setContent({ ...content, cta: event.target.value })} /></label>
              </div>
              <div className="admin-content-actions"><button type="button" onClick={() => setSyncState("Website content published")}>Publish content</button><button type="button" onClick={() => setContent({ announcement: "Admissions Open 2027-28", ticker: "Explore Top Colleges | Personalised Admission Guidance | Engineering | Medical | Management", eyebrow: "Thoughtful admission guidance", headline: "Find the college that shapes your future.", subheadline: "Verified fee structures, NAAC-accredited South India campuses, and 1-on-1 counsellor guidance.", email: "hello@arthaprakriya.com", phone: "+9180 4123 9800", cta: "Find My Matches" })}>Reset</button></div>
            </div>
            <div className="admin-module-card admin-live-preview">
              <p>LIVE HERO PREVIEW</p>
              <small>{content.announcement}</small>
              <h2>{content.headline}</h2>
              <span>{content.subheadline}</span>
              <button type="button">{content.cta}</button>
            </div>
          </section>
        )}

        {activeSection === "Supabase Backend" && (
          <section className="admin-module-page admin-backend-page">
            <div className="admin-module-heading">
              <p>DATABASE &amp; AUTH</p>
              <h1>Supabase Backend</h1>
              <span>Connect your Supabase project for live PostgreSQL persistence and student authentication.</span>
            </div>
            <div className="admin-backend-layout">
              <div className="admin-module-card admin-backend-credentials">
                <h2>Project Credentials</h2>
                <label>Supabase Project URL<input value={projectUrl} onChange={(event) => setProjectUrl(event.target.value)} placeholder="https://your-project.supabase.co" /></label>
                <label>Anon Public Key<input value={anonKey} onChange={(event) => setAnonKey(event.target.value)} placeholder="eyJhbGciOiJIUzI1NiIs..." /></label>
                <button type="button" onClick={() => setConnectionState(projectUrl && anonKey ? "Local fallback: credentials saved for this session" : "Enter project URL and anon key")}>Save &amp; Verify Connection</button>
                {connectionState && <small className="admin-backend-state">{connectionState}</small>}
              </div>
              <div className="admin-module-card admin-backend-schema">
                <div><h2>SQL Schema</h2><button type="button" onClick={() => navigator.clipboard?.writeText(schemaSql)}>Copy SQL</button></div>
                <pre>{schemaSql}</pre>
              </div>
            </div>
            <div className="admin-module-card admin-backend-sync">
              <h2>Data Synchronization</h2>
              <p>Push local CMS updates to Supabase tables or pull the latest records.</p>
              <div><button type="button">Push to Cloud</button><button type="button">Pull Latest</button></div>
            </div>
            <div className="admin-managed-tables">
              {["colleges", "courses", "enquiries", "counsellors", "states", "cities"].map((table) => (
                <article key={table}><strong>{table}</strong><span>RLS: Admin Ready</span></article>
              ))}
            </div>
          </section>
        )}

        {activeSection === "Overview" && (
          <section className="admin-dashboard-mobile-stats">
            <h1>Admin overview</h1>
            <div>
              <article><span>Colleges</span><strong>{collegeRows.length}</strong></article>
              <article><span>Courses</span><strong>{courseRows.length}</strong></article>
              <article><span>Enquiries</span><strong>2</strong></article>
              <article><span>Cities</span><strong>{cities.length}</strong></article>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
