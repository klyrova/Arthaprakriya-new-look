import * as Dialog from "@radix-ui/react-dialog";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Bookmark,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Heart,
  Images,
  Mail,
  LogOut,
  MapPin,
  Maximize2,
  Menu,
  Phone,
  Play,
  Scale,
  Search,
  Send,
  SlidersHorizontal,
  Sparkles,
  Star,
  Trophy,
  UsersRound,
  UserRound,
  X,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

import marqueeApollo from "@/assets/marquee-apollo.jpg";
import marqueeNh from "@/assets/marquee-nh.png";
import marqueeBms from "@/assets/marquee-bms.png";
import marqueeMotherTeresa from "@/assets/marquee-mother-teresa.png";
import marqueeVvism from "@/assets/marquee-vvism.png";
import marqueeSiddhartha from "@/assets/marquee-siddhartha.jpg";
import marqueeVemu from "@/assets/marquee-vemu.jpg";
import marqueeSvce from "@/assets/marquee-svce.png";
import marqueeMits from "@/assets/marquee-mits.jfif";
import loadingBackground from "@/assets/images/pexels-clmcdk-fejcn-2057437867-29646491.jpg";
import loadingButterflyLogo from "@/assets/images/arthaprakriya-butterfly-logo-transparent.png";
import { AdvisorCounsellingPage, useAdvisorForm } from "@/components/advisor-form";
import { useAuth } from "@/components/auth-hooks";
import { LoginPage } from "@/components/auth/login-page";
import { ProfilePage } from "@/components/auth/profile-page";
import { SavedCoursesPage } from "@/components/auth/saved-courses-page";
import { SignupPage } from "@/components/auth/signup-page";
import { BrandLockup, ButterflyLogo } from "@/components/brand-lockup";
import { CitySelector, type SupportedCity } from "@/components/city-selector";
import { SuccessToast } from "@/components/success-toast";
import { CONTACT_EMAIL } from "@/lib/contact";
import { counsellors } from "@/lib/counsellors";
import type { ProfileChanges, SignupCredentials } from "@/lib/auth-service";
import {
  getPersonalizedMatches,
  questions,
  courseOptionsByStream,
  supportedRegionOptions,
  type CollegeProfile,
} from "@/lib/colleges";
import { fetchPublicCategories, fetchPublicCities, fetchPublicColleges, fetchPublicCourses } from "@/lib/public-cms";
import { getProtectedScreenDecision, type ProtectedScreen } from "@/lib/protected-screen";

type Screen =
  | "home"
  | "courses"
  | "quiz"
  | "loading"
  | "results"
  | "directory"
  | "details"
  | "profile"
  | "saved-courses"
  | "counselling";
type PendingScreen = "home" | ProtectedScreen;
type ReturnScreen = "results" | "directory";
type Answers = Record<number, string | string[]>;
type CourseDirectoryItem = {
  name: string;
  disciplines: string[];
};

type ScreenHistoryState = {
  screen: Screen;
  step: number;
  savedOnly: boolean;
  returnScreen: ReturnScreen;
  selectedCollegeId: string;
};

const SCREEN_HISTORY_KEY = "__arthaprakriyaScreen";
const screens: readonly Screen[] = [
  "home",
  "courses",
  "quiz",
  "loading",
  "results",
  "directory",
  "details",
  "profile",
  "saved-courses",
  "counselling",
];

function isScreen(value: unknown): value is Screen {
  return screens.some((screen) => screen === value);
}

function readScreenHistoryState(state: unknown): ScreenHistoryState | null {
  if (!state || typeof state !== "object") return null;
  const value = (state as Record<string, unknown>)[SCREEN_HISTORY_KEY];
  if (!value || typeof value !== "object") return null;
  const navigation = value as Record<string, unknown>;
  const screen = navigation.screen;
  const step = navigation.step;
  const savedOnly = navigation.savedOnly;
  const returnScreen = navigation.returnScreen;
  const selectedCollegeId = navigation.selectedCollegeId;
  if (
    !isScreen(screen) ||
    typeof step !== "number" ||
    typeof savedOnly !== "boolean" ||
    (returnScreen !== "results" && returnScreen !== "directory") ||
    typeof selectedCollegeId !== "string"
  ) {
    return null;
  }
  return { screen, step, savedOnly, returnScreen, selectedCollegeId };
}

function mergeScreenHistoryState(state: unknown, navigation: ScreenHistoryState) {
  const existing = state && typeof state === "object" ? (state as Record<string, unknown>) : {};
  return { ...existing, [SCREEN_HISTORY_KEY]: navigation };
}

const SAVED_STORAGE_KEY = "arthaprakriya_saved_colleges";

const loadMessages = [
  "Understanding your goals",
  "Shortlisting relevant courses",
  "Finding colleges that fit",
];
const loadingDurationMs = 5000;

const marqueeItems = [
  "Share your goals",
  "Review your matches",
  "Compare clearly",
  "Get personal support",
];
const quizStepLabels = ["Study area", "Course", "Location", "Education", "College priorities"];
const quizOptionDescriptions: Record<string, string> = {
  "Engineering & Technology": "BTech, BE, Computer Science, AI",
  "Medical & Health Sciences": "MBBS, Allied Health, Pharmacy",
  "Business & Management": "BBA, MBA, BCom, Finance",
};

function QuizDropdown({
  label,
  value,
  placeholder,
  options,
  onChange,
}: {
  label: string;
  value: string;
  placeholder: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  const detailsRef = useRef<HTMLDetailsElement>(null);

  return (
    <div className="quiz-dropdown-wrap">
      <label>{label}</label>
      <details ref={detailsRef} className="quiz-dropdown">
        <summary>
          <span className={value ? "" : "placeholder"}>{value || placeholder}</span>
          <ChevronDown size={18} aria-hidden="true" />
        </summary>
        <button
          type="button"
          className="quiz-dropdown-backdrop"
          aria-label={`Close ${label} options`}
          onClick={() => {
            if (detailsRef.current) detailsRef.current.open = false;
          }}
        />
        <div className="quiz-dropdown-menu" role="listbox" aria-label={label}>
          {options.map((option) => (
            <button
              type="button"
              role="option"
              aria-selected={value === option}
              key={option}
              className={value === option ? "selected" : ""}
              onClick={() => {
                onChange(option);
                if (detailsRef.current) detailsRef.current.open = false;
              }}
            >
              <span>{option}</span>
              {value === option ? <Check size={16} aria-hidden="true" /> : null}
            </button>
          ))}
        </div>
      </details>
    </div>
  );
}

function MultiSelectDropdown({
  active,
  options,
  onChange,
}: {
  active: string | string[] | undefined;
  options: string[];
  onChange: (value: string) => void;
}) {
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const values = Array.isArray(active) ? active : [];
  const summary =
    values.length > 0
      ? `${values.length} selected: ${values.join(", ")}`
      : "Select up to 3 options";

  return (
    <details ref={detailsRef} className="multi-select-dropdown">
      <summary>
        <span>{summary}</span>
        <ChevronDown size={18} aria-hidden="true" />
      </summary>
      <button
        type="button"
        className="quiz-dropdown-backdrop"
        aria-label="Close options"
        onClick={() => {
          if (detailsRef.current) detailsRef.current.open = false;
        }}
      />
      <div className="multi-select-options">
        {options.map((option) => {
          const selected = values.includes(option);
          return (
            <button
              type="button"
              key={option}
              className={selected ? "selected" : ""}
              aria-pressed={selected}
              onClick={() => {
                if (!selected && values.length >= 3) return;
                onChange(option);
                if (!selected && values.length + 1 === 3) {
                  window.requestAnimationFrame(() => {
                    if (detailsRef.current) detailsRef.current.open = false;
                  });
                }
              }}
            >
              <span>{option}</span>
              <span className="multi-select-check" aria-hidden="true">
                {selected ? <Check size={15} /> : null}
              </span>
            </button>
          );
        })}
      </div>
    </details>
  );
}

function CounsellorCarousel() {
  const railRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToCard = (index: number) => {
    const rail = railRef.current;
    const card = rail?.children.item(index) as HTMLElement | null;
    if (!rail || !card) return;
    rail.scrollTo({ left: card.offsetLeft, behavior: "smooth" });
  };

  const move = (direction: number) => {
    const next = Math.max(0, Math.min(counsellors.length - 1, activeIndex + direction));
    setActiveIndex(next);
    scrollToCard(next);
  };

  const updateActiveCard = () => {
    const rail = railRef.current;
    if (!rail) return;
    const cards = Array.from(rail.children) as HTMLElement[];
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

  return (
    <div className="counsellor-carousel">
      <div ref={railRef} className="counsellor-rail" onScroll={() => updateActiveCard()}>
        {counsellors.map((counsellor) => (
          <article key={counsellor.name} className="counsellor-card">
            <div className="counsellor-portrait">
              <span className="counsellor-state-badge">{counsellor.initials}</span>
              <img
                src={counsellor.image}
                alt={`${counsellor.name}, ${counsellor.state} counsellor`}
                width={400}
                height={400}
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="counsellor-card-details">
              <div>
                <p className="counsellor-name">
                  {counsellor.name}
                  <span className="counsellor-state-inline">{counsellor.initials}</span>
                </p>
                <p className="counsellor-state">
                  <MapPin size={13} aria-hidden="true" />
                  {counsellor.state}
                </p>
              </div>
              <a
                href={`tel:+91${counsellor.phone}`}
                className="counsellor-call"
                aria-label={`Call ${counsellor.name} in ${counsellor.state}`}
              >
                <Phone size={17} aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </div>
      <div className="counsellor-carousel-controls">
        <div className="counsellor-dots" aria-hidden="true">
          {counsellors.map((counsellor, index) => (
            <i key={counsellor.name} className={index === activeIndex ? "active" : ""} />
          ))}
        </div>
        <div className="counsellor-arrows">
          <button
            type="button"
            onClick={() => move(-1)}
            disabled={activeIndex === 0}
            aria-label="Previous counsellor"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            type="button"
            onClick={() => move(1)}
            disabled={activeIndex === counsellors.length - 1}
            aria-label="Next counsellor"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}

function CollegeLogoMarquee({ inHeader = false }: { inHeader?: boolean }) {
  const logos = [
    ["Apollo University", marqueeApollo],
    ["New Horizons", marqueeNh],
    ["BMS College of Engineering", marqueeBms],
    ["Mother Teresa College", marqueeMotherTeresa],
    ["VVISM", marqueeVvism],
    ["Siddhartha Institutions", marqueeSiddhartha],
    ["Vemu Institute of Technology", marqueeVemu],
    ["SVCE", marqueeSvce],
    ["Madanapalle Institute of Technology", marqueeMits],
  ];

  return (
    <section
      className={`college-logo-marquee${inHeader ? " college-logo-marquee-in-header" : ""}`}
      aria-label="Featured colleges"
    >
      <div className="college-logo-marquee-track">
        {[0, 1].map((copyIndex) => (
          <div
            className="college-logo-marquee-group"
            key={copyIndex}
            aria-hidden={copyIndex === 1 ? "true" : undefined}
          >
            {logos.map(([name, logo]) => (
              <div className="college-logo-wordmark" key={`${copyIndex}-${name}`}>
                <img src={logo} alt={name} />
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

function FeaturedCollegesSection({
  onCollegeSelect,
  savedIds,
  onToggleSave,
  colleges,
}: {
  onCollegeSelect: (collegeId: string) => void;
  savedIds: string[];
  onToggleSave: (collegeId: string) => void;
  colleges: CollegeProfile[];
}) {
  const [disciplineFilter, setDisciplineFilter] = useState<string | null>(null);
  const featuredDisciplines = [...new Set(colleges.map((college) => college.discipline))];
  const featuredColleges = colleges
    .filter((college) => disciplineFilter === null || college.discipline === disciplineFilter)
    .slice(0, 10);

  return (
    <section
      className="top-colleges-panel home-featured-colleges"
      aria-labelledby="featured-colleges-title"
    >
      <div className="top-colleges-panel-heading">
        <Trophy size={21} aria-hidden="true" />
        <div>
          <p className="eyebrow">Explore by study area</p>
          <h2 id="featured-colleges-title">Featured colleges</h2>
        </div>
      </div>
      <div
        className="top-colleges-disciplines"
        role="group"
        aria-label="Filter featured colleges by study area"
      >
        <button
          type="button"
          className={disciplineFilter === null ? "active" : ""}
          aria-pressed={disciplineFilter === null}
          onClick={() => setDisciplineFilter(null)}
        >
          <span className="filter-label-desktop">All study areas</span>
          <span className="filter-label-mobile">All</span>
        </button>
        {featuredDisciplines.map((discipline) => (
          <button
            type="button"
            key={discipline}
            className={disciplineFilter === discipline ? "active" : ""}
            aria-pressed={disciplineFilter === discipline}
            onClick={() =>
              setDisciplineFilter((current) => (current === discipline ? null : discipline))
            }
          >
            <span className="filter-label-desktop">{discipline}</span>
            <span className="filter-label-mobile">
              {discipline.startsWith("Engineering")
                ? "Engineering"
                : discipline.startsWith("Medical")
                  ? "Medical"
                  : discipline.startsWith("Arts")
                    ? "Arts"
                    : discipline}
            </span>
          </button>
        ))}
      </div>
      <div className="top-colleges-table-wrap">
        <table className="top-colleges-table">
          <colgroup>
            <col className="top-colleges-col-name" />
            <col className="top-colleges-col-ranking" />
            <col className="top-colleges-col-location" />
            <col className="top-colleges-col-study-area" />
            <col className="top-colleges-col-shortlist" />
          </colgroup>
          <thead>
            <tr>
              <th scope="col">College</th>
              <th scope="col">Ranking</th>
              <th scope="col">Location</th>
              <th scope="col">Study area</th>
              <th scope="col">Shortlist</th>
            </tr>
          </thead>
          <tbody>
            {featuredColleges.map((college) => (
              <tr key={college.id}>
                <td data-label="College">
                  <div className="top-college-identity">
                    <img src={college.image} alt="" loading="lazy" />
                    <button
                      type="button"
                      className="top-college-name"
                      onClick={() => onCollegeSelect(college.id)}
                    >
                      {college.name}
                    </button>
                  </div>
                </td>
                <td data-label="Ranking">
                  <span className="top-college-ranking" aria-label="Ranking not yet provided">
                    —
                  </span>
                </td>
                <td data-label="Location">{college.location}</td>
                <td data-label="Study area">
                  <span className="top-college-discipline">{college.discipline}</span>
                </td>
                <td data-label="Shortlist">
                  <button
                    type="button"
                    className={`top-college-save${savedIds.includes(college.id) ? " is-saved" : ""}`}
                    aria-label={`${savedIds.includes(college.id) ? "Remove" : "Save"} ${college.name}`}
                    aria-pressed={savedIds.includes(college.id)}
                    onClick={() => onToggleSave(college.id)}
                  >
                    <Bookmark size={14} aria-hidden="true" />
                    <span>{savedIds.includes(college.id) ? "Saved" : "Save"}</span>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="top-colleges-disclaimer">
        Showing available college profiles. Rankings will be added by the admin.
      </p>
    </section>
  );
}

/*
function AtriaProfile({
  college,
  match,
  onBack,
  onCounsellor,
}: {
  college: CollegeProfile;
  match: string;
  onBack: () => void;
  onCounsellor: () => void;
}) {
  const nameRef = useRef<HTMLInputElement>(null);
  const topicRef = useRef<HTMLSelectElement>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState("Total 4-year cost");
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [submittedTopic, setSubmittedTopic] = useState("");

  const chooseTopic = (nextTopic: string) => {
    setTopic(nextTopic);
    document.getElementById("atria-consultation")?.scrollIntoView({ behavior: "smooth", block: "center" });
    window.setTimeout(() => nameRef.current?.focus({ preventScroll: true }), 450);
  };

  return (
    <main className="atria-profile-shell">
      <div className="atria-profile-container">
        <button type="button" className="atria-back" onClick={onBack}>
          <ArrowLeft size={17} /> Back to matches
        </button>

        <div className="atria-profile-hero-grid">
          <section className="atria-profile-hero">
            <img src={college.image} alt={`Campus at ${college.name}`} referrerPolicy="no-referrer" />
            <div className="atria-profile-hero-shade" />
            <div className="atria-profile-hero-copy">
              <p><MapPin size={14} /> {college.location}</p>
              <h1>{college.name}</h1>
              <h2>{college.course}</h2>
              <div className="atria-profile-chips">
                <span className="atria-admissions-chip">Admissions open 2027</span>
                <span>NAAC accredited</span>
                <span>Autonomous</span>
                <span>4 years</span>
              </div>
            </div>
          </section>

          <aside className="atria-consult-card" id="atria-consultation">
            {submittedTopic ? (
              <div className="atria-thanks" role="status" aria-live="polite">
                <CheckCircle2 size={34} />
                <h2>Thank you</h2>
                <p>Thanks, we have your request. We will call you about {submittedTopic}.</p>
              </div>
            ) : (
              <>
                <div className="atria-fit">
                  <div className="atria-fit-ring"><strong>{match}</strong></div>
                  <div>
                    <strong>Strong match for you</strong>
                    <p>Based on your stream, city and budget</p>
                  </div>
                </div>
                <form
                  onSubmit={(event) => {
                    event.preventDefault();
                    const nextErrors: { name?: string; phone?: string } = {};
                    if (!name.trim()) nextErrors.name = "Please enter your name.";
                    if (phone.replace(/\D/g, "").length < 10) nextErrors.phone = "Enter at least 10 digits.";
                    setErrors(nextErrors);
                    if (Object.keys(nextErrors).length === 0) setSubmittedTopic(topic);
                  }}
                >
                  <div className="atria-field">
                    <label htmlFor="atria-name">Name</label>
                    <input
                      ref={nameRef}
                      id="atria-name"
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      autoComplete="name"
                    />
                    {errors.name && <small className="atria-field-error">{errors.name}</small>}
                  </div>
                  <div className="atria-field">
                    <label htmlFor="atria-phone">Phone / WhatsApp</label>
                    <input
                      id="atria-phone"
                      value={phone}
                      onChange={(event) => setPhone(event.target.value)}
                      inputMode="tel"
                      autoComplete="tel"
                    />
                    {errors.phone && <small className="atria-field-error">{errors.phone}</small>}
                  </div>
                  <div className="atria-field">
                    <label htmlFor="atria-topic">What do you want to know first?</label>
                    <select
                      ref={topicRef}
                      id="atria-topic"
                      value={topic}
                      onChange={(event) => setTopic(event.target.value)}
                    >
                      <option>Total 4-year cost</option>
                      <option>Placement packages</option>
                      <option>Your admission chances</option>
                      <option>Courses and campus</option>
                    </select>
                  </div>
                  <button type="submit" className="atria-primary-action">Get my free fit report</button>
                  <p className="atria-microcopy">15-minute call · No fee · Reply within 24 hours</p>
                </form>
              </>
            )}
          </aside>
        </div>

        <div className="atria-facts">
          <div><span>Course</span><strong>B.E. CSE</strong></div>
          <div><span>Location</span><strong>North Bengaluru</strong></div>
          <div><span>Accreditation</span><strong>NAAC · Autonomous</strong></div>
          <div><span>Admission status</span><strong>2027 · Open</strong></div>
        </div>

        <section className="atria-section">
          <div className="atria-section-heading">
            <p>Why this college fits you</p>
            <h2>Three reasons it stands out</h2>
          </div>
          <div className="atria-three-grid">
            <article><span>01</span><h3>Project-led learning</h3><p>Undergraduate tracks built around labs and industry partnerships, not only lectures.</p></article>
            <article><span>02</span><h3>Career-ready location</h3><p>A technology-focused campus close to Bengaluru employers and internship opportunities.</p></article>
            <article><span>03</span><h3>Budget friendly</h3><p>Sits in an accessible range for private engineering in the city. Exact numbers come with your report.</p></article>
          </div>
        </section>

        <section className="atria-section">
          <div className="atria-section-heading">
            <p>Life around campus</p>
            <h2>Space to study, build and belong</h2>
          </div>
          <div className="atria-gallery">
            {college.gallery.slice(0, 4).map((photo, index) => (
              <figure key={photo.label}>
                <img src={photo.src} alt={`${photo.label} at ${college.name}`} loading="lazy" />
                <figcaption>{["Campus courtyard", "Computer lab", "Library", "Cultural event"][index] ?? photo.label}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="atria-section">
          <div className="atria-section-heading">
            <p>What families ask next</p>
            <h2>Get the numbers that matter</h2>
          </div>
          <div className="atria-three-grid atria-lock-grid">
            {[
              ["Total 4-year cost", "Tuition, hostel and additional costs, in one clear number."],
              ["Placement packages", "Typical and top offers for CSE students."],
              ["Your admission chances", "Where your profile stands against current requirements."],
            ].map(([title, copy]) => (
              <article key={title}>
                <div className="atria-lock-title"><h3>{title}</h3><span>🔒</span></div>
                <div className="atria-lock-number">XX details</div>
                <p>{copy}</p>
                <button type="button" onClick={() => chooseTopic(title)}>Unlock in your report</button>
              </article>
            ))}
          </div>
          <div className="atria-unlock-bar">
            <div><strong>One free call unlocks all three</strong><span>Clear guidance in your language, matched to your budget.</span></div>
            <button type="button" onClick={() => { chooseTopic("Courses and campus"); onCounsellor(); }}>Speak with a counsellor</button>
          </div>
        </section>

        <section className="atria-section atria-faq">
          <div className="atria-section-heading"><p>Quick answers</p><h2>Before you call</h2></div>
          {[
            ["Is the counselling really free?", "Yes. The first call and your fit report cost nothing."],
            ["Will I be pushed to join this college?", "No. We compare several options and explain what suits you best."],
            ["How soon will someone call?", "Usually within 24 hours, at a time you choose."],
          ].map(([question, answer]) => (
            <details key={question}><summary>{question}<ChevronDown size={18} /></summary><p>{answer}</p></details>
          ))}
        </section>

        <p className="atria-disclaimer">Figures are confirmed by your advisor during counselling.</p>
      </div>
    </main>
  );
}
*/

export function DiscoveryExperience() {
  const {
    user,
    signUp,
    signIn,
    updateProfile,
    isEmailAvailable,
    isPhoneAvailable,
    signOut,
  } = useAuth();
  const [screen, setScreen] = useState<Screen>("home");
  const [pendingScreen, setPendingScreen] = useState<PendingScreen>("home");
  const [authDialogMode, setAuthDialogMode] = useState<"login" | "signup" | null>(null);
  const [returnScreen, setReturnScreen] = useState<ReturnScreen>("directory");
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [preferredSubject, setPreferredSubject] = useState("");
  const [colleges, setColleges] = useState<CollegeProfile[]>([]);
  const [directoryCities, setDirectoryCities] = useState<{ id: string; name: string }[]>([]);
  const [directoryCategories, setDirectoryCategories] = useState<{ id: string; name: string }[]>([]);
  const [publicCmsError, setPublicCmsError] = useState("");
  const [selectedCollegeId, setSelectedCollegeId] = useState<string>("");
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [comparedIds, setComparedIds] = useState<string[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);
  const [websiteModalCollege, setWebsiteModalCollege] = useState<CollegeProfile | null>(null);
  const [galleryIndex, setGalleryIndex] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [enquired, setEnquired] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedStudyCity, setSelectedStudyCity] = useState<SupportedCity | null>(null);
  const [savedCourseNames, setSavedCourseNames] = useState<string[]>([]);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [courseDrawerOpen, setCourseDrawerOpen] = useState(false);
  const [courseDrawerView, setCourseDrawerView] = useState<"courses" | "categories">("courses");
  const [courseDrawerSearch, setCourseDrawerSearch] = useState("");
  const [selectedDirectoryCourse, setSelectedDirectoryCourse] = useState<string | null>(null);
  const [selectedCourseCity, setSelectedCourseCity] = useState<string | null>(null);
  const [selectedCourseProgram, setSelectedCourseProgram] = useState<string | null>(null);
  const [courseCitiesOpen, setCourseCitiesOpen] = useState(true);
  const [courseStreamsOpen, setCourseStreamsOpen] = useState(false);
  const [savedOnly, setSavedOnly] = useState(false);
  const [directoryDiscipline, setDirectoryDiscipline] = useState<string>("All study areas");
  const [directoryLimit, setDirectoryLimit] = useState(9);
  const [courseDirectoryItems, setCourseDirectoryItems] = useState<CourseDirectoryItem[]>([]);
  const [publicCourses, setPublicCourses] = useState<any[]>([]);
  const [publicCourseCategories, setPublicCourseCategories] = useState<{ id: string; name: string }[]>([]);
  const [selectedPublicCourseCategory, setSelectedPublicCourseCategory] = useState("");
  const [selectedPublicCourse, setSelectedPublicCourse] = useState("");
  const [loadingLine, setLoadingLine] = useState(0);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [resultsLimit, setResultsLimit] = useState(4);
  const [homeGuidance, setHomeGuidance] = useState<"matches" | "colleges" | null>(null);
  const [studentLoginSuccess, setStudentLoginSuccess] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);
  const stickyHeaderRef = useRef<HTMLElement>(null);
  const touchStartXRef = useRef<number | null>(null);

  useEffect(() => {
    let active = true;
    fetchPublicColleges()
      .then((rows) => {
        if (!active) return;
        setColleges(rows);
        setSelectedCollegeId((current) => current || rows[0]?.id || "");
      })
      .catch((error) => {
        if (!active) return;
        setPublicCmsError(error instanceof Error ? error.message : "Could not load colleges.");
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;
    fetchPublicCities()
      .then((rows) => {
        if (active) setDirectoryCities(rows.map((city) => ({ id: city.id, name: city.name })));
      })
      .catch(() => {
        if (active) setDirectoryCities([]);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;
    fetchPublicCategories()
      .then((rows) => {
        if (active) setDirectoryCategories(rows);
      })
      .catch(() => {
        if (active) setDirectoryCategories([]);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;
    fetchPublicCourses()
      .then((result) => {
        if (!active) return;
        setPublicCourses(result.courses);
        setPublicCourseCategories(result.categories);
        if (!selectedPublicCourseCategory && result.categories[0]) {
          setSelectedPublicCourseCategory(result.categories[0].name);
        }
        const firstCourse = result.courses.find(
          (course) => course.category_name === (result.categories[0]?.name ?? ""),
        ) ?? result.courses[0];
        if (firstCourse) setSelectedPublicCourse(firstCourse.id);
        setCourseDirectoryItems(
          result.courses.map((course) => ({
            name: course.title,
            disciplines: course.category_name ? [course.category_name] : [],
          })),
        );
      })
      .catch(() => {
        if (active) {
          setCourseDirectoryItems([]);
          setPublicCourses([]);
          setPublicCourseCategories([]);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  const profileMenuRef = useRef<HTMLDivElement>(null);
  const openAdvisorForm = useAdvisorForm();

  const [locationCity, setLocationCity] = useState("");
  const [openToRelocating, setOpenToRelocating] = useState("");
  const [entranceExam, setEntranceExam] = useState("");
  const [scoreRankRange, setScoreRankRange] = useState("");

  useEffect(() => {
    const handlePopState = (event: PopStateEvent) => {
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

  useEffect(() => {
    if (screen === "loading") return;
    const navigation: ScreenHistoryState = {
      screen,
      step: screen === "quiz" ? step : 0,
      savedOnly: screen === "directory" && savedOnly,
      returnScreen: screen === "details" ? returnScreen : "directory",
      selectedCollegeId: screen === "details" ? selectedCollegeId : "",
    };
    const current = readScreenHistoryState(window.history.state);
    if (
      current &&
      current.screen === navigation.screen &&
      current.step === navigation.step &&
      current.savedOnly === navigation.savedOnly &&
      current.returnScreen === navigation.returnScreen &&
      current.selectedCollegeId === navigation.selectedCollegeId
    ) {
      return;
    }

    const nextState = mergeScreenHistoryState(window.history.state, navigation);
    if (!current) {
      window.history.replaceState(nextState, "", window.location.href);
    } else {
      window.history.pushState(nextState, "", window.location.href);
    }
  }, [screen, step, savedOnly, returnScreen, selectedCollegeId]);

  // Hydrate saved shortlist from localStorage after mount.
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(SAVED_STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        const valid = parsed.filter(
          (id): id is string => typeof id === "string" && colleges.some((c) => c.id === id),
        );
        setSavedIds(valid);
      }
    } catch {
      // Ignore storage errors in private browsing.
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage errors.
    }
  }, [savedIds]);

  // Wire Cmd/Ctrl+K shortcut to focus directory search.
  useEffect(() => {
    if (screen !== "directory") return;
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [screen]);

  useEffect(() => {
    if (screen !== "loading") return;
    setLoadingProgress(0);
    const startedAt = Date.now();
    const interval = window.setInterval(
      () => setLoadingLine((line) => (line + 1) % loadMessages.length),
      850,
    );
    const progressInterval = window.setInterval(() => {
      setLoadingProgress(
        Math.min(100, Math.floor(((Date.now() - startedAt) / loadingDurationMs) * 100)),
      );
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

  useEffect(() => {
    if (screen !== "details") setGalleryIndex(null);
  }, [screen]);

  useEffect(() => {
    if (!profileMenuOpen) return;
    const closeOnOutsideClick = (event: PointerEvent) => {
      if (event.target instanceof Node && !profileMenuRef.current?.contains(event.target)) {
        setProfileMenuOpen(false);
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setProfileMenuOpen(false);
    };
    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [profileMenuOpen]);

  // IntersectionObserver fallback for scroll reveal animations
  useEffect(() => {
    if (screen !== "home") return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 },
    );
    const elements = document.querySelectorAll(".scroll-reveal, .home-premium-reveal");
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [screen]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [screen, step]);

  useEffect(() => {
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

  useEffect(() => {
    if (user || (screen !== "profile" && screen !== "saved-courses")) return;
    setPendingScreen(screen);
    setAuthDialogMode("login");
    setScreen("home");
  }, [screen, user]);

  const answerSummary = () => {
    const summary: Record<string, string> = {};
    questions.forEach((question, index) => {
      const answer = answers[index];
      if (answer && answer.length) {
        summary[question.title] = Array.isArray(answer) ? answer.join(", ") : answer;
      }
    });
    if (locationCity.trim()) summary["Preferred Study Region"] = locationCity.trim();
    if (openToRelocating) summary["Open to relocating"] = openToRelocating;
    if (entranceExam.trim()) summary["Entrance Exam Taken"] = entranceExam.trim();
    if (scoreRankRange.trim()) summary["Score / Rank Range"] = scoreRankRange.trim();
    return summary;
  };

  const talkToAdvisor = (college?: string, city?: string) => {
    setMobileMenuOpen(false);
    openAdvisorForm({
      quizAnswers: answerSummary(),
      ...(college ? { college, city, onSubmitted: () => setEnquired(true) } : {}),
    });
  };

  const openCounsellingPage = () => {
    setMobileMenuOpen(false);
    setProfileMenuOpen(false);
    openAdvisorForm({ quizAnswers: answerSummary(), presentation: "page" });
    setScreen("counselling");
  };

  const requestLogin = (destination: ProtectedScreen, authPage: "login" | "signup" = "login") => {
    setPendingScreen(destination);
    setHomeGuidance(null);
    setMobileMenuOpen(false);
    setProfileMenuOpen(false);
    setAuthDialogMode(authPage);
  };

  const requireAuthentication = (destination: ProtectedScreen) => {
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

  const handleLogin = async (identifier: string, password: string) => {
    await signIn(identifier, password);
    setStudentLoginSuccess("Welcome back. You’re signed in.");
    completeAuthentication();
  };

  const logout = () => {
    try {
      signOut();
    } finally {
      setProfileMenuOpen(false);
      setHomeGuidance(null);
      setSavedOnly(false);
      const current = readScreenHistoryState(window.history.state);
      if (current) {
        window.history.replaceState(
          mergeScreenHistoryState(window.history.state, {
            screen: "home",
            step: 0,
            savedOnly: false,
            returnScreen: "directory",
            selectedCollegeId: "",
          }),
          "",
          window.location.href,
        );
      }
      setScreen("home");
    }
  };

  const startQuiz = (fromBeginning = false) => {
    if (fromBeginning) {
      setStep(0);
    } else {
      const firstUnanswered = questions.findIndex((_, index) => {
        const value = answers[index];
        return !value || (Array.isArray(value) && value.length === 0);
      });
      setStep(firstUnanswered === -1 ? 0 : firstUnanswered);
    }
    if (!requireAuthentication("quiz")) return;
    setMobileMenuOpen(false);
    setScreen("quiz");
  };

  const openDirectory = (onlySaved = false, preserveFilters = false) => {
    setMobileMenuOpen(false);
    if (!onlySaved && !preserveFilters) {
      resetDirectoryFilters();
    }
    setSavedOnly(onlySaved);
    if (!requireAuthentication("directory")) return;
    setScreen("directory");
  };

  const requestHomeAction = (action: "matches" | "colleges") => {
    if (!user) {
      requestLogin(action === "matches" ? "quiz" : "directory");
      return;
    }
    if (screen === "home" || (!user && (screen === "profile" || screen === "saved-courses"))) {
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
    if (action === "colleges") openDirectory(false, true);
  };

  const selectOption = (option: string) => {
    const current = answers[step];
    if (questions[step]?.multi) {
      const values = Array.isArray(current) ? current : [];
      if (values.includes(option)) {
        setAnswers({
          ...answers,
          [step]: values.filter((item) => item !== option),
        });
      } else {
        if (values.length >= 3) return; // Max 3 selections
        setAnswers({
          ...answers,
          [step]: [...values, option],
        });
      }
    } else {
      setAnswers({ ...answers, [step]: option });
    }
  };

  const next = () => {
    if (step < questions.length - 1) setStep(step + 1);
    else {
      setLoadingLine(0);
      setResultsLimit(4);
      setScreen("loading");
    }
  };

  const toggleSaved = (id: string) =>
    setSavedIds((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );

  const toggleSavedCourse = (course: string) =>
    setSavedCourseNames((current) =>
      current.includes(course) ? current.filter((item) => item !== course) : [...current, course],
    );

  const toggleCompare = (id: string) =>
    setComparedIds((current) => {
      if (current.includes(id)) return current.filter((item) => item !== id);
      if (current.length >= 3) return [...current.slice(1), id];
      return [...current, id];
    });

  const openDetails = (id: string, source: ReturnScreen) => {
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

  const goBackWithinApp = (fallback: () => void) => {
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

  const selectStudyCity = (city: SupportedCity) => {
    resetDirectoryFilters();
    setSelectedStudyCity(city);
    requestHomeAction("colleges");
  };

  const browseSavedCourses = () => {
    setScreen("directory");
    setCourseDrawerView("courses");
    setCourseDrawerOpen(true);
  };

  const matchedColleges = useMemo(
    () => getPersonalizedMatches(answers, preferredSubject),
    [answers, preferredSubject],
  );

  const visibleColleges = useMemo(
    () => {
      if (
        !search.trim() &&
        !selectedStudyCity &&
        !selectedDirectoryCourse &&
        !selectedCourseCity &&
        !selectedCourseProgram &&
        !savedOnly &&
        directoryDiscipline === "All study areas"
      ) {
        return colleges;
      }
      return colleges.filter((college) => {
        const query =
          `${college.name} ${college.location} ${college.course} ${college.discipline} ${college.highlights.join(" ")}`.toLowerCase();
        const matchesSearch = query.includes(search.trim().toLowerCase());
        const selectedCourse = courseDirectoryItems.find(
          (course) => course.name === selectedDirectoryCourse,
        );
        const matchesCourse =
          !selectedCourse || selectedCourse.disciplines.includes(college.discipline);
        const selectedCityName =
          selectedStudyCity === "Andhra Pradesh"
            ? "Andhra Pradesh"
            : selectedStudyCity?.replace(/\s*\([^)]*\)\s*$/, "").trim() ?? "";
        const matchesStudyCity =
          !selectedStudyCity ||
          college.city.toLowerCase() === selectedCityName.toLowerCase() ||
          college.location.toLowerCase().includes(selectedCityName.toLowerCase()) ||
          (selectedStudyCity === "Andhra Pradesh" &&
            college.location.toLowerCase().includes("andhra pradesh"));
        const matchesCity = !selectedCourseCity || college.city === selectedCourseCity;
        const matchesProgram = !selectedCourseProgram || college.course === selectedCourseProgram;
        const matchesSaved = !savedOnly || savedIds.includes(college.id);
        const matchesDiscipline =
          directoryDiscipline === "All study areas" ||
          college.discipline === directoryDiscipline ||
          (directoryDiscipline === "Arts & Humanities" &&
            college.discipline.includes("Arts"));
        return (
          matchesSearch &&
          matchesCourse &&
          matchesStudyCity &&
          matchesCity &&
          matchesProgram &&
          matchesSaved &&
          matchesDiscipline
        );
      });
    },
    [
      search,
      selectedStudyCity,
      selectedDirectoryCourse,
      selectedCourseCity,
      selectedCourseProgram,
      savedOnly,
      savedIds,
      directoryDiscipline,
    ],
  );

  const savedColleges = useMemo(
    () => colleges.filter((college) => savedIds.includes(college.id)),
    [savedIds],
  );

  const comparedColleges = useMemo(
    () =>
      comparedIds
        .map((id) => {
          const matched = matchedColleges.find((item) => item.id === id);
          if (matched) return matched;
          const profile = colleges.find((item) => item.id === id);
          if (!profile) return undefined;
          return {
            ...profile,
            matchScore: profile.baseScore,
            match: `${profile.baseScore}%`,
            tag: profile.defaultTag,
          };
        })
        .filter((item): item is NonNullable<typeof item> => Boolean(item)),
    [comparedIds, matchedColleges],
  );

  const activeNav =
    screen === "home"
      ? "home"
      : screen === "courses"
        ? "courses"
        : screen === "results" || screen === "quiz"
          ? "discover"
        : screen === "directory" && savedOnly
          ? "saved"
          : "colleges";

  const renderProfileMenu = () => (
    <div className="header-profile-menu" ref={profileMenuRef}>
      <button
        type="button"
        className="header-profile-trigger"
        aria-label={
          user
            ? `Open profile menu for ${user.fullName || user.username}`
            : "Open login and signup menu"
        }
        aria-haspopup="menu"
        aria-expanded={profileMenuOpen}
        onClick={() => setProfileMenuOpen((open) => !open)}
      >
        <span className="header-profile-avatar" aria-hidden="true">
          <UserRound size={18} />
        </span>
      </button>
      {profileMenuOpen && (
        <div className="header-profile-dropdown" role="menu" aria-label="Account options">
          {user ? (
            <>
              <div className="header-profile-dropdown-heading">
                <strong>{user.fullName || user.username}</strong>
                <span>{user.email}</span>
              </div>
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setProfileMenuOpen(false);
                  setScreen("profile");
                }}
              >
                <UserRound size={16} aria-hidden="true" />
                My Profile
              </button>
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setProfileMenuOpen(false);
                  openDirectory(true);
                }}
              >
                <Heart size={16} aria-hidden="true" />
                My Saved Colleges
              </button>
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setProfileMenuOpen(false);
                  setScreen("saved-courses");
                }}
              >
                <BookOpen size={16} aria-hidden="true" />
                My Saved Courses
              </button>
              <button
                type="button"
                role="menuitem"
                className="header-profile-logout"
                onClick={logout}
              >
                <LogOut size={16} aria-hidden="true" />
                Logout
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setProfileMenuOpen(false);
                  setPendingScreen("home");
                  setAuthDialogMode("login");
                }}
              >
                <UserRound size={16} aria-hidden="true" />
                Login
              </button>
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setProfileMenuOpen(false);
                  setPendingScreen("home");
                  setAuthDialogMode("signup");
                }}
              >
                <ArrowRight size={16} aria-hidden="true" />
                Sign Up
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );

  const renderStickyHeader = () => (
    <>
      <header ref={stickyHeaderRef} className="site-header">
        <div className="site-header-inner">
          <BrandLockup onClick={goHome} />

          <nav className="desktop-nav" aria-label="Primary navigation">
            <button
              type="button"
              className={`nav-link ${activeNav === "home" ? "active" : ""}`}
              onClick={goHome}
            >
              Home
            </button>
            <button
              type="button"
              className={`nav-link ${activeNav === "courses" ? "active" : ""}`}
              onClick={() => {
                setMobileMenuOpen(false);
                setScreen("courses");
              }}
            >
              Courses
            </button>
            <button
              type="button"
              className={`nav-link ${activeNav === "colleges" ? "active" : ""}`}
              onClick={() => requestHomeAction("colleges")}
            >
              Colleges
            </button>
            <button
              type="button"
              className={`nav-link ${activeNav === "saved" ? "active" : ""}`}
              onClick={() => openDirectory(true)}
            >
              Saved{savedIds.length > 0 ? ` (${savedIds.length})` : ""}
            </button>
          </nav>

          <div className="header-actions">
            <button type="button" className="mobile-saved-link" onClick={() => openDirectory(true)}>
              Saved <span>{savedIds.length}</span>
            </button>
            <button
              type="button"
              className="button-primary header-cta"
              onClick={openCounsellingPage}
            >
              <span className="header-cta-icon" aria-hidden="true">
                <Phone size={16} />
              </span>
              Free counselling
              <span className="header-cta-dot" aria-hidden="true" />
            </button>
            {renderProfileMenu()}
            <button
              type="button"
              className="mobile-menu"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((open) => !open)}
            >
              {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>

        <div
          className={`mobile-nav-drawer ${mobileMenuOpen ? "open" : ""}`}
          aria-hidden={!mobileMenuOpen}
        >
          <div className="mobile-nav-drawer-inner">
            <nav className="mobile-nav-panel" aria-label="Mobile navigation">
              <button
                type="button"
                className={activeNav === "home" ? "active" : ""}
                onClick={goHome}
              >
                <span>Home</span>
                <ArrowRight size={16} />
              </button>
              <button
                type="button"
                className={activeNav === "courses" ? "active" : ""}
                onClick={() => {
                  setMobileMenuOpen(false);
                  setScreen("courses");
                }}
              >
                <span>Courses</span>
                <ArrowRight size={16} />
              </button>
              <button
                type="button"
                className={activeNav === "colleges" ? "active" : ""}
                onClick={() => requestHomeAction("colleges")}
              >
                <span>Explore colleges</span>
                <ArrowUpRight size={16} />
              </button>
              <button
                type="button"
                className={activeNav === "saved" ? "active" : ""}
                onClick={() => openDirectory(true)}
              >
                <span>Saved shortlist{savedIds.length > 0 ? ` (${savedIds.length})` : ""}</span>
                <Heart size={16} />
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (user) {
                    setScreen("profile");
                  } else {
                    setPendingScreen("home");
                    setAuthDialogMode("login");
                  }
                }}
              >
                <span>{user ? "My profile" : "Log in or sign up"}</span>
                <UserRound size={16} />
              </button>
            </nav>
          </div>
        </div>
        <div className="admissions-marquee" role="region" aria-label="Admissions announcements">
          <div className="admissions-marquee-badge">
            <strong>Admissions Open 2027–28</strong>
            <span>NEW</span>
          </div>
          <div className="admissions-marquee-window">
            <div className="admissions-marquee-track">
              {[0, 1].map((copyIndex) => (
                <div
                  className="admissions-marquee-group"
                  key={copyIndex}
                  aria-hidden={copyIndex === 1 ? "true" : undefined}
                >
                  <span>Explore Top Colleges</span>
                  <i aria-hidden="true">✦</i>
                  <span>Personalised Admission Guidance</span>
                  <i aria-hidden="true">✦</i>
                  <span>Engineering | Medical | Management</span>
                  <i aria-hidden="true">✦</i>
                  <span>Book Your Free Counselling</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </header>
      {authDialogMode && (
        <Dialog.Root
          open
          onOpenChange={(open) => {
            if (!open) closeAuthDialog();
          }}
        >
          <Dialog.Portal>
            <Dialog.Overlay className="auth-dialog-overlay" />
            <Dialog.Content className="auth-dialog-content" data-mode={authDialogMode}>
              <Dialog.Title className="sr-only">
                {authDialogMode === "signup" ? "Create a student account" : "Student sign in"}
              </Dialog.Title>
              <Dialog.Description className="sr-only">
                Sign in or create an account to access your saved colleges and student profile.
              </Dialog.Description>
              <Dialog.Close asChild>
                <button
                  type="button"
                  className="auth-dialog-close"
                  aria-label="Close account dialog"
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </Dialog.Close>
              {authDialogMode === "signup" ? (
                <SignupPage
                  onSignUp={async (credentials: SignupCredentials) => {
                    await signUp(credentials);
                  }}
                  onAuthenticated={completeAuthentication}
                  onLogin={() => setAuthDialogMode("login")}
                  onHome={closeAuthDialog}
                  isEmailAvailable={isEmailAvailable}
                  isPhoneAvailable={isPhoneAvailable}
                />
              ) : (
                <LoginPage
                  onLogin={handleLogin}
                  onSignUp={() => setAuthDialogMode("signup")}
                  onHome={closeAuthDialog}
                />
              )}
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      )}
    </>
  );

  const renderCompareTray = () => {
    if (comparedColleges.length === 0) return null;
    return (
      <div className="compare-tray" role="region" aria-label="Selected colleges for comparison">
        <div className="compare-tray-info">
          <Scale size={16} />
          <span>
            <strong>{comparedColleges.length}</strong>{" "}
            {comparedColleges.length === 1 ? "college" : "colleges"} selected
          </span>
        </div>
        <div className="compare-tray-actions">
          <button type="button" className="compare-clear" onClick={() => setComparedIds([])}>
            Clear
          </button>
          <button
            type="button"
            className="button-primary compare-launch"
            onClick={() => setCompareOpen(true)}
          >
            Compare ({comparedColleges.length}) <ArrowRight size={14} />
          </button>
        </div>
      </div>
    );
  };

  const compareModal = (
    <Dialog.Root open={compareOpen} onOpenChange={setCompareOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="adv-overlay" />
        <Dialog.Content className="adv-dialog compare-dialog">
          <Dialog.Close className="adv-close" aria-label="Close comparison">
            <X size={18} />
          </Dialog.Close>
          <span className="adv-kicker">Side-by-side comparison</span>
          <Dialog.Title className="adv-title">
            Compare your <em>shortlist.</em>
          </Dialog.Title>
          <Dialog.Description className="adv-desc">
            Review courses, fees, locations, and key highlights together. Profiles are illustrative
            for guidance.
          </Dialog.Description>
          <div className="compare-grid">
            {comparedColleges.map((college) => (
              <article key={college.id} className="compare-col">
                <div className="compare-col-head">
                  <span className="compare-match">{college.match} match</span>
                  <button
                    type="button"
                    className="compare-remove"
                    aria-label={`Remove ${college.name} from comparison`}
                    onClick={() => toggleCompare(college.id)}
                  >
                    <X size={14} />
                  </button>
                </div>
                <h3>{college.name}</h3>
                <dl className="compare-specs">
                  <div>
                    <dt>Discipline</dt>
                    <dd>{college.discipline}</dd>
                  </div>
                  <div>
                    <dt>Programme</dt>
                    <dd>{college.course}</dd>
                  </div>
                  <div>
                    <dt>Location</dt>
                    <dd>{college.location}</dd>
                  </div>
                  <div>
                    <dt>Duration</dt>
                    <dd>{college.duration}</dd>
                  </div>
                  <div>
                    <dt>Key highlight</dt>
                    <dd>{college.tag}</dd>
                  </div>
                </dl>
                <div className="compare-col-actions">
                  <button
                    type="button"
                    className="button-secondary"
                    onClick={() => {
                      setCompareOpen(false);
                      openDetails(college.id, screen === "results" ? "results" : "directory");
                    }}
                  >
                    View profile <ArrowUpRight size={14} />
                  </button>
                  <button
                    type="button"
                    className="button-primary"
                    onClick={() => {
                      setCompareOpen(false);
                      talkToAdvisor(college.name, college.city);
                    }}
                  >
                    Ask advisor <ArrowRight size={14} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );

  if (screen === "profile" && user) {
    return (
      <ProfilePage
        user={user}
        onSave={async (changes: ProfileChanges) => {
          await updateProfile(changes);
        }}
        onViewSavedColleges={() => openDirectory(true)}
        onViewSavedCourses={() => setScreen("saved-courses")}
        onLogout={logout}
        onHome={() => goBackWithinApp(goHome)}
      />
    );
  }

  if (screen === "saved-courses" && user) {
    return (
      <SavedCoursesPage
        courses={savedCourseNames}
        onRemove={toggleSavedCourse}
        onBrowse={browseSavedCourses}
        onProfile={() => goBackWithinApp(() => setScreen("profile"))}
      />
    );
  }

  if (screen === "counselling") {
    return (
      <div className="page-shell counselling-shell">
        {renderStickyHeader()}
        <AdvisorCounsellingPage onDone={goHome} />
        <footer className="site-footer counselling-footer">
          <div className="site-footer-main">
            <section className="site-footer-contact" aria-labelledby="counselling-footer-title">
              <p className="site-footer-kicker">We are here to help</p>
              <h2 id="counselling-footer-title">A clearer path starts here.</h2>
              <p className="site-footer-note">
                Talk with our team for personal guidance on courses, colleges, and admissions.
              </p>
              <a className="site-footer-email" href={`mailto:${CONTACT_EMAIL}`}>
                {CONTACT_EMAIL}
              </a>
            </section>
            <nav className="site-footer-links" aria-label="Footer navigation">
              <h3>Keep exploring</h3>
              <button type="button" onClick={goHome}>
                <ChevronRight size={16} aria-hidden="true" /> Home
              </button>
              <button type="button" onClick={() => setScreen("courses")}>
                <ChevronRight size={16} aria-hidden="true" /> Explore courses
              </button>
              <button type="button" onClick={() => requestHomeAction("colleges")}>
                <ChevronRight size={16} aria-hidden="true" /> Explore colleges
              </button>
            </nav>
          </div>
          <div className="site-footer-bottom">
            <span>
              © {new Date().getFullYear()} Arthaprakriya Advisors LLP. All rights reserved.
            </span>
            <span>Personal guidance for better educational choices</span>
          </div>
        </footer>
      </div>
    );
  }

  if (screen === "home") {
    return (
      <>
        {studentLoginSuccess && (
          <SuccessToast message={studentLoginSuccess} onClose={() => setStudentLoginSuccess("")} />
        )}
        <div className="page-shell bg-[#f6f6f1] min-h-screen flex flex-col">
          {renderStickyHeader()}
          <main className="flex-1">
            {/* Hero Section */}
            <section className="home-hero-section">
              <div className="home-hero-grid">
                {/* Left Copy */}
                <div className="home-hero-copy">
                  <p className="animate-hero-eyebrow home-hero-eyebrow">
                    THOUGHTFUL ADMISSION GUIDANCE
                  </p>
                  <h1 className="animate-hero-headline home-hero-title">
                    Find the college that{" "}
                    <span className="font-serif italic font-normal text-[#1f4a3a] relative inline-block">
                      shapes
                      <span className="animate-copper-underline absolute left-0 -bottom-1 w-full h-[2px] bg-[#b9814a] block" />
                    </span>{" "}
                    your future.
                  </h1>
                  <p className="animate-hero-paragraph home-hero-lede">
                    Tell us what you want to study and your budget. We shortlist colleges that fit,
                    then guide you to admission.
                  </p>
                  <div className="animate-hero-buttons home-hero-actions">
                    <button
                      type="button"
                      className="hover-btn-lift home-primary-action"
                      onClick={() => setScreen("courses")}
                    >
                      <span>Explore courses</span>
                      <ArrowRight size={18} />
                    </button>
                    <button
                      type="button"
                      className="hover-btn-lift home-secondary-action"
                      onClick={() => requestHomeAction("colleges")}
                    >
                      <span>Explore colleges</span>
                      <ArrowUpRight size={18} />
                    </button>
                  </div>
                </div>

                {/* Right Photo & Floating Card */}
                <div className="home-hero-visual">
                  <div className="animate-hero-photo home-hero-image rounded-[24px] overflow-hidden border border-[#dfe2d9] shadow-sm aspect-[4/3] relative bg-[#c9e4de]">
                    <img
                      src="/__l5e/assets-v1/80a0d074-98f9-4997-b931-71404375b664/campus-students-walking-poster.webp"
                      alt="Students walking together through a leafy college campus"
                      width={1280}
                      height={800}
                      decoding="async"
                      fetchPriority="high"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="animate-floating-quote home-hero-quote">
                    <span>Beyond admissions</span>
                    <p>
                      More than a college.
                      <br />A place to become.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <CitySelector onSelect={selectStudyCity} />
            <FeaturedCollegesSection
              colleges={colleges}
              onCollegeSelect={(collegeId) => openDetails(collegeId, "directory")}
              savedIds={savedIds}
              onToggleSave={toggleSaved}
            />

            {/* How it works Section */}
            <section
              className="home-how-section border-y border-[#dfe2d9] bg-white py-16 px-5 md:px-12"
              aria-labelledby="how-it-works-title"
            >
              <div className="home-premium-reveal max-w-[1200px] mx-auto">
                <p className="text-[#b9814a] font-semibold tracking-widest text-xs uppercase mb-2">
                  A SIMPLE WAY FORWARD
                </p>
                <h2
                  id="how-it-works-title"
                  className="text-3xl md:text-4xl font-serif text-[#14261e] mb-10"
                >
                  How it works
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {(
                    [
                      [
                        "01",
                        "Share your goals",
                        "Answer six quick questions about study area and budget.",
                      ],
                      [
                        "02",
                        "Review your matches",
                        "See shortlisted colleges ranked around your preferences.",
                      ],
                      [
                        "03",
                        "Compare clearly",
                        "Inspect tuition, programmes and campus highlights side by side.",
                      ],
                      [
                        "04",
                        "Get personal support",
                        "Connect directly with an Arthaprakriya counsellor.",
                      ],
                    ] as const
                  ).map(([number, title, detail]) => (
                    <article key={number} className="home-premium-reveal home-work-step">
                      <span className="home-work-step-number">{number}</span>
                      <div className="home-work-step-copy">
                        <h3>{title}</h3>
                        <p>{detail}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            <CollegeLogoMarquee />

            {/* Counsellor support showcase */}
            <div className="counsellor-support-wrap">
              <div className="counsellor-support-panel">
                <div className="counsellor-support-copy">
                  <p className="counsellor-support-kicker">
                    <span /> Personal support across our regions
                  </p>
                  <h3>
                    Caring counsellors for <em>every step</em>
                  </h3>
                  <p className="counsellor-support-lede">
                    Get clear, personal guidance from counsellors who understand local admissions
                    and institutions.
                  </p>
                  <div className="counsellor-happy-count">
                    <UsersRound size={30} aria-hidden="true" />
                    <strong>500+</strong>
                    <span>happy students guided</span>
                  </div>
                  <button
                    type="button"
                    className="counsellor-support-cta"
                    onClick={openCounsellingPage}
                  >
                    Meet our counsellors <ArrowRight size={18} />
                  </button>
                </div>

                <CounsellorCarousel />
              </div>
            </div>

            <footer className="site-footer">
              <div className="site-footer-main">
                <section className="site-footer-contact" aria-labelledby="footer-contact-title">
                  <p className="site-footer-kicker">We are here to help</p>
                  <h2 id="footer-contact-title">How to reach us</h2>
                  <p className="site-footer-contact-label">
                    <Mail size={17} aria-hidden="true" />
                    <strong>Email us</strong>
                  </p>
                  <a className="site-footer-email" href={`mailto:${CONTACT_EMAIL}`}>
                    {CONTACT_EMAIL}
                  </a>
                  <p className="site-footer-note">
                    Talk with our team for personal guidance on courses, colleges, and admissions.
                  </p>
                </section>

                <nav className="site-footer-links" aria-label="Footer navigation">
                  <h3>Important links</h3>
                  <button type="button" onClick={goHome}>
                    <ChevronRight size={16} aria-hidden="true" /> Home
                  </button>
                  <button type="button" onClick={() => setScreen("courses")}>
                    <ChevronRight size={16} aria-hidden="true" /> Explore courses
                  </button>
                  <button type="button" onClick={() => openDirectory(false)}>
                    <ChevronRight size={16} aria-hidden="true" /> Explore colleges
                  </button>
                  <button type="button" onClick={openCounsellingPage}>
                    <ChevronRight size={16} aria-hidden="true" /> Free counselling
                  </button>
                </nav>

                <div
                  className="site-footer-map"
                  role="img"
                  aria-label="Arthaprakriya supports students across Andhra Pradesh, Bengaluru, and Chennai"
                >
                  <div className="site-footer-map-grid" aria-hidden="true" />
                  <div className="site-footer-map-card">
                    <span className="site-footer-map-pin">
                      <MapPin size={18} />
                    </span>
                    <span>
                      <strong>Personal guidance across our supported regions</strong>
                      <small>Andhra Pradesh · Bengaluru · Chennai</small>
                    </span>
                  </div>
                  <div className="site-footer-map-route" aria-hidden="true" />
                  <div className="site-footer-map-caption">
                    <span>ARTHAPRAKRIYA ADVISORS</span>
                    <strong>Guidance that moves you forward.</strong>
                  </div>
                </div>
              </div>
              <div className="site-footer-bottom">
                <span>
                  © {new Date().getFullYear()} Arthaprakriya Advisors LLP. All rights reserved.
                </span>
                <span>Personal guidance for better educational choices</span>
              </div>
            </footer>
          </main>
        </div>
        <Dialog.Root
          open={homeGuidance !== null}
          onOpenChange={(open) => !open && setHomeGuidance(null)}
        >
          <Dialog.Portal>
            <Dialog.Overlay className="home-guidance-overlay" />
            <Dialog.Content
              className="home-guidance-modal"
              aria-describedby="home-guidance-description"
            >
              <Dialog.Close asChild>
                <button type="button" className="home-guidance-close" aria-label="Close">
                  <X size={18} />
                </button>
              </Dialog.Close>
              <div className="home-guidance-icon" aria-hidden="true">
                {homeGuidance === "matches" ? <Search size={22} /> : <GraduationCap size={22} />}
              </div>
              <p className="home-guidance-kicker">
                {homeGuidance === "matches" ? "Personal college matching" : "College directory"}
              </p>
              <Dialog.Title>
                {homeGuidance === "matches"
                  ? "Hey, I’m here to find your best-fit college."
                  : "Ready to explore your options?"}
              </Dialog.Title>
              <Dialog.Description id="home-guidance-description">
                {homeGuidance === "matches"
                  ? "Answer a few quick questions about your goals, course, location and budget. We’ll turn them into a thoughtful shortlist."
                  : "Browse colleges by location and study area, compare programmes and tuition, and save the ones worth exploring."}
              </Dialog.Description>
              <div className="home-guidance-actions">
                <Dialog.Close asChild>
                  <button type="button" className="home-guidance-secondary">
                    Maybe later
                  </button>
                </Dialog.Close>
                <button
                  type="button"
                  className="home-guidance-primary"
                  onClick={continueHomeAction}
                >
                  {homeGuidance === "matches" ? "Start finding matches" : "Explore colleges"}
                  <ArrowRight size={16} />
                </button>
              </div>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </>
    );
  }

  if (screen === "courses") {
    const visibleCourses = publicCourses.filter(
      (course) => !selectedPublicCourseCategory || course.category_name === selectedPublicCourseCategory,
    );
    const activeCourse =
      visibleCourses.find((course) => course.id === selectedPublicCourse) ?? visibleCourses[0];

    return (
      <div className="page-shell public-courses-shell min-h-screen">
        {renderStickyHeader()}
        <main className="public-courses-page">
          <div className="public-courses-heading">
            <p className="public-courses-breadcrumb">Courses &gt; {activeCourse?.category_name || "All streams"} &gt; {activeCourse?.title || "Courses"}</p>
            <h1>Explore courses by stream</h1>
            <p>Pick a stream, select a course, and see published colleges that offer it.</p>
          </div>

          <section className="public-courses-controls">
            <div>
              <strong>1. Pick a stream</strong>
              <div className="public-course-streams">
                {publicCourseCategories.map((category) => (
                  <button
                    type="button"
                    key={category.id}
                    className={selectedPublicCourseCategory === category.name ? "active" : ""}
                    onClick={() => {
                      setSelectedPublicCourseCategory(category.name);
                      const next = publicCourses.find((course) => course.category_name === category.name);
                      setSelectedPublicCourse(next?.id ?? "");
                    }}
                  >
                    {category.name}
                  </button>
                ))}
              </div>
            </div>
            <div className="public-courses-columns">
              <section>
                <strong>2. Pick a course</strong>
                <div className="public-course-list">
                  {visibleCourses.map((course) => (
                    <button
                      type="button"
                      key={course.id}
                      className={activeCourse?.id === course.id ? "active" : ""}
                      onClick={() => setSelectedPublicCourse(course.id)}
                    >
                      <b>{course.title}</b>
                      <span>{course.duration || "Duration pending"} · {course.colleges?.length ?? 0} published colleges</span>
                      <ArrowRight size={18} />
                    </button>
                  ))}
                  {visibleCourses.length === 0 && <p className="public-courses-empty">No published courses in this stream.</p>}
                </div>
              </section>
              <section>
                <strong>3. Colleges offering {activeCourse?.title || "this course"}</strong>
                <div className="public-course-colleges">
                  {(activeCourse?.colleges ?? []).map((college: any) => (
                    <article key={college.id}>
                      <div>
                        <h2>{college.name}</h2>
                        <p>{college.location || "Location pending"} · {college.accreditation || "Accreditation pending"}</p>
                      </div>
                      <div className="public-course-college-fee">
                        <span>Annual fee</span>
                        <b>{college.fee || "Fee pending"}</b>
                      </div>
                      <button type="button" onClick={() => {
                        const match = colleges.find((item) => item.id === college.id);
                        if (match) {
                          setSelectedCollegeId(match.id);
                          setScreen("details");
                        }
                      }}>View college</button>
                    </article>
                  ))}
                  {(!activeCourse || (activeCourse.colleges ?? []).length === 0) && (
                    <p className="public-courses-empty">No published colleges are linked to this course yet.</p>
                  )}
                </div>
              </section>
            </div>
          </section>
        </main>
      </div>
    );
  }

  if (screen === "quiz") {
    const q = questions[step];
    if (!q) return null;
    const selectedStream = typeof answers[0] === "string" ? answers[0] : "Engineering & Technology";
    const currentOptions =
      step === 1
        ? (courseOptionsByStream[selectedStream] ??
          courseOptionsByStream["Engineering & Technology"])
        : q.options;
    const active = answers[step];
    const isSelected = (option: string) =>
      Array.isArray(active) ? active.includes(option) : active === option;
    const canContinue =
      step === 2
        ? Boolean(active || locationCity.trim() || openToRelocating)
        : Boolean(active && (!Array.isArray(active) || active.length > 0));
    const previewMatches = matchedColleges.slice(0, 3);
    const previewAdvisor = counsellors[0];

    return (
      <div className="page-shell quiz-shell quiz-page-shell">
        {renderStickyHeader()}
        <main className="quiz-experience">
          <section className="quiz-intro">
            <p className="quiz-intro-kicker">{questions.length}-STEP COLLEGE MATCHER</p>
            <h1>
              <span className="quiz-title-desktop">
                Find colleges tailored
                <br /> to your <em>goals &amp; budget.</em>
              </span>
              <span className="quiz-title-mobile">Find your best-fit colleges</span>
            </h1>
            <p>
              Answer {questions.length} quick questions below. We rank South India colleges around
              your preferences and connect you with a regional advisor.
            </p>
          </section>

          <div className="quiz-workspace">
            <section className="quiz-card" aria-labelledby="quiz-current-question">
              <div className="quiz-card-progress">
                <span>
                  Step {step + 1} of {questions.length}
                </span>
                <div className="progress-track" aria-hidden="true">
                  {questions.map((_, i) => (
                    <i key={i} className={i <= step ? "filled" : ""} />
                  ))}
                </div>
                <span className="quiz-stage-label">{quizStepLabels[step] ?? "Preferences"}</span>
              </div>

              <div className="quiz-question">
                <h2 id="quiz-current-question" key={step}>
                  {q.title}
                </h2>
                <p className="question-desc">
                  {q.description}
                  {q.multi ? " (Select up to 3.)" : ""}
                </p>
                {step === 1 || (currentOptions.length > 3 && !q.multi) ? (
                  <QuizDropdown
                    label={step === 1 ? "Course" : "Selection"}
                    value={typeof active === "string" ? active : ""}
                    placeholder={step === 1 ? "Select a course" : "Select one option"}
                    options={currentOptions}
                    onChange={selectOption}
                  />
                ) : q.multi && currentOptions.length > 3 ? (
                  <MultiSelectDropdown
                    active={active}
                    options={currentOptions}
                    onChange={selectOption}
                  />
                ) : (
                  <div
                    className="option-grid quiz-choice-grid"
                    role={q.multi ? "group" : "radiogroup"}
                    aria-label={q.title}
                  >
                    {currentOptions.map((option) => {
                      const ChoiceIcon = option.includes("Medical")
                        ? Heart
                        : option.includes("Business")
                          ? BookOpen
                          : GraduationCap;
                      return (
                        <button
                          type="button"
                          key={option}
                          className={`choice ${isSelected(option) ? "selected" : ""}`}
                          aria-pressed={isSelected(option)}
                          onClick={() => selectOption(option)}
                        >
                          <span className="choice-icon" aria-hidden="true">
                            <ChoiceIcon size={17} />
                          </span>
                          <span className="choice-copy">
                            <span className="choice-label">{option}</span>
                            {quizOptionDescriptions[option] && (
                              <small>{quizOptionDescriptions[option]}</small>
                            )}
                          </span>
                          <span
                            className={`choice-check ${q.multi ? "multi" : ""}`}
                            aria-hidden="true"
                          >
                            {isSelected(option) ? <Check size={14} /> : null}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
                {step === 2 && (
                  <div className="qualification-extra">
                    <label htmlFor="location-city">
                      Preferred Study Region <span>Optional</span>
                    </label>
                    <select
                      id="location-city"
                      value={locationCity}
                      onChange={(event) => setLocationCity(event.target.value)}
                      aria-label="Preferred study region"
                    >
                      <option value="">Select a supported region</option>
                      {supportedRegionOptions.map((region) => (
                        <option key={region} value={region}>
                          {region}
                        </option>
                      ))}
                    </select>
                    <div className="relocation-options">
                      <span>Open to relocating?</span>
                      <button
                        type="button"
                        className={`button-secondary ${openToRelocating === "Yes" ? "selected" : ""}`}
                        onClick={() => setOpenToRelocating("Yes")}
                      >
                        Yes
                      </button>
                      <button
                        type="button"
                        className={`button-secondary ${openToRelocating === "No" ? "selected" : ""}`}
                        onClick={() => setOpenToRelocating("No")}
                      >
                        No
                      </button>
                    </div>
                  </div>
                )}
                {step === 3 && (
                  <div className="qualification-extra">
                    <label htmlFor="entrance-exam">
                      Entrance Exam Taken <span>Optional</span>
                    </label>
                    <input
                      id="entrance-exam"
                      value={entranceExam}
                      onChange={(event) => setEntranceExam(event.target.value)}
                      placeholder="e.g. KCET, JEE Main, NEET, CAT, MAT"
                      maxLength={80}
                    />
                    <label htmlFor="score-rank" className="score-rank-label">
                      Score or Rank Range <span>Optional</span>
                    </label>
                    <input
                      id="score-rank"
                      value={scoreRankRange}
                      onChange={(event) => setScoreRankRange(event.target.value)}
                      placeholder="e.g. 95th Percentile / Top 5000 Rank"
                      maxLength={80}
                    />
                  </div>
                )}
              </div>

              <div className="quiz-controls">
                <button
                  type="button"
                  className="back-button quiz-previous"
                  onClick={() => goBackWithinApp(() => (step === 0 ? goHome() : setStep(step - 1)))}
                >
                  <ArrowLeft size={16} />
                  <span className="quiz-previous-desktop">Previous</span>
                  <span className="quiz-previous-mobile">Back</span>
                </button>
                <span className="answer-hint">
                  {q.multi ? "Select all that apply" : "Choose one option to continue"}
                </span>
                <button
                  type="button"
                  className="button-primary next-button"
                  disabled={!canContinue}
                  onClick={next}
                >
                  <span className="quiz-next-desktop">
                    {step === questions.length - 1 ? "See my matches" : "Next question"}
                  </span>
                  <span className="quiz-next-mobile">
                    {step === questions.length - 1 ? "See matches" : "Next"}
                  </span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </section>

            <aside className="quiz-match-preview" aria-label="Live match preview">
              <div className="quiz-preview-kicker">
                <span>LIVE MATCH PREVIEW</span>
                <small>{previewMatches.length} fits</small>
              </div>
              <div className="quiz-preview-heading">
                <h2>Your shortlisted matches</h2>
                <span>TOP MATCHES FOR YOU</span>
              </div>
              <div className="quiz-preview-list">
                {previewMatches.map((college) => (
                  <article className="quiz-preview-college" key={college.id}>
                    <div>
                      <strong>{college.name}</strong>
                      <span>
                        {college.city} · {college.discipline}
                      </span>
                    </div>
                    <b>{college.match}</b>
                  </article>
                ))}
              </div>
              <div className="quiz-preview-advisor">
                <img src={previewAdvisor.image} alt="" />
                <div>
                  <strong>
                    {previewAdvisor.name} · {previewAdvisor.state} Advisor
                  </strong>
                  <span>Ready to review your shortlist</span>
                </div>
                <a
                  href={`tel:+91${previewAdvisor.phone}`}
                  aria-label={`Call ${previewAdvisor.name}`}
                >
                  <Phone size={16} aria-hidden="true" />
                </a>
              </div>
            </aside>
          </div>
        </main>

        <footer className="site-footer quiz-site-footer">
          <div className="site-footer-main">
            <section className="site-footer-contact" aria-labelledby="quiz-footer-title">
              <p className="site-footer-kicker">We are here to help</p>
              <h2 id="quiz-footer-title">How to reach us</h2>
              <p className="site-footer-contact-label">
                <Mail size={17} aria-hidden="true" />
                <strong>Email us</strong>
              </p>
              <a className="site-footer-email" href={`mailto:${CONTACT_EMAIL}`}>
                {CONTACT_EMAIL}
              </a>
              <p className="site-footer-note">
                Talk with our team for personal guidance on courses, colleges, and admissions.
              </p>
            </section>
            <nav className="site-footer-links" aria-label="Footer navigation">
              <h3>Important links</h3>
              <button type="button" onClick={goHome}>
                <ChevronRight size={16} aria-hidden="true" /> Home
              </button>
              <button type="button" onClick={() => setScreen("courses")}>
                <ChevronRight size={16} aria-hidden="true" /> Explore courses
              </button>
              <button type="button" onClick={() => openDirectory(false)}>
                <ChevronRight size={16} aria-hidden="true" /> Explore colleges
              </button>
              <button type="button" onClick={openCounsellingPage}>
                <ChevronRight size={16} aria-hidden="true" /> Free counselling
              </button>
            </nav>
            <div
              className="site-footer-map"
              role="img"
              aria-label="Arthaprakriya supports students across Andhra Pradesh, Bengaluru, and Chennai"
            >
              <div className="site-footer-map-grid" aria-hidden="true" />
              <div className="site-footer-map-card">
                <span className="site-footer-map-pin">
                  <MapPin size={18} />
                </span>
                <span>
                  <strong>Personal guidance across our supported regions</strong>
                  <small>Andhra Pradesh · Bengaluru · Chennai</small>
                </span>
              </div>
              <div className="site-footer-map-route" aria-hidden="true" />
              <div className="site-footer-map-caption">
                <span>ARTHAPRAKRIYA ADVISORS</span>
                <strong>Guidance that moves you forward.</strong>
              </div>
            </div>
          </div>
          <div className="site-footer-bottom">
            <span>
              © {new Date().getFullYear()} Arthaprakriya Advisors LLP. All rights reserved.
            </span>
            <span>Personal guidance for better educational choices</span>
          </div>
        </footer>
      </div>
    );
  }

  if (screen === "loading") {
    return (
      <main className="loading-screen">
        <img
          className="loading-background-image"
          src={loadingBackground}
          alt=""
          aria-hidden="true"
        />
        <div className="loading-brand">
          <span className="loading-brand-mark" aria-hidden="true">
            <img className="loading-brand-logo" src={loadingButterflyLogo} alt="" />
          </span>
          <span className="loading-brand-copy">
            <strong>Arthaprakriya</strong>
            <small>Advisors LLP</small>
          </span>
        </div>
        <p className="loading-badge">
          <GraduationCap size={14} aria-hidden="true" />
          Building your shortlist
        </p>
        <div className="loading-center">
          <h1>
            Finding your
            <br />
            <em>college</em> matches.
          </h1>
          <p>Comparing your goals, budget, and preferred locations.</p>
          <div className="orbit" aria-hidden="true">
            <span className="orbit-spinner" />
            <div className="orbit-content">
              <strong>{loadingProgress}%</strong>
              <small>{loadMessages[loadingLine]}</small>
            </div>
          </div>
        </div>
        <div className="loading-benefits" aria-label="What we help you find">
          <div>
            <GraduationCap size={18} aria-hidden="true" />
            <span>Top Colleges</span>
          </div>
          <div>
            <Send size={17} aria-hidden="true" />
            <span>Expert Guidance</span>
          </div>
          <div>
            <Star size={17} aria-hidden="true" />
            <span>Better Future</span>
          </div>
        </div>
      </main>
    );
  }

  if (screen === "results") {
    const preferenceCount = Object.keys(answers).length + (preferredSubject.trim() ? 1 : 0);
    const visibleMatches = matchedColleges.slice(0, resultsLimit);
    const hasMoreMatches = visibleMatches.length < matchedColleges.length;
    const preferenceChips: { key: string; label: string; value: string }[] = [];
    const addPreferenceChip = (key: string, label: string, value: string | undefined) => {
      if (value?.trim()) preferenceChips.push({ key, label, value });
    };

    if (typeof answers[0] === "string") addPreferenceChip("study", "Study", answers[0]);
    if (typeof answers[1] === "string") addPreferenceChip("course", "Course", answers[1]);
    if (typeof answers[2] === "string") addPreferenceChip("region", "Region", answers[2]);
    else addPreferenceChip("region", "Region", locationCity.trim());
    if (typeof answers[3] === "string") addPreferenceChip("education", "Education", answers[3]);
    if (Array.isArray(answers[4])) {
      answers[4].forEach((priority, index) =>
        addPreferenceChip(`priority-${index}`, "Priority", priority),
      );
    }
    if (openToRelocating) addPreferenceChip("relocation", "Relocation", openToRelocating);
    if (entranceExam.trim()) addPreferenceChip("exam", "Exam", entranceExam.trim());
    if (scoreRankRange.trim()) addPreferenceChip("score", "Score / rank", scoreRankRange.trim());
    if (preferredSubject.trim()) addPreferenceChip("interest", "Interest", preferredSubject.trim());

    const browseDirectoryFromResults = () => {
      resetDirectoryFilters();
      openDirectory(false);
    };

    return (
      <div className={`page-shell ${comparedColleges.length ? "has-compare-tray" : ""}`}>
        {renderStickyHeader()}
        <main className="results-shell">
          <section className="results-heading">
            <div className="results-heading-copy">
              <p className="eyebrow">PERSONALISED RESULTS</p>
              <h1>
                Your top <em>college matches</em>
              </h1>
              <p>
                Ranked dynamically from your quiz preferences across study area, location, and
                campus priorities.
              </p>
            </div>
            <div className="results-heading-actions">
              <button
                type="button"
                className="button-secondary results-edit-button"
                onClick={() => startQuiz(true)}
              >
                <SlidersHorizontal size={15} aria-hidden="true" />
                Edit answers
              </button>
              <button
                type="button"
                className="button-primary results-advisor-button"
                onClick={() => talkToAdvisor()}
              >
                <Phone size={15} aria-hidden="true" />
                Review with advisor
              </button>
            </div>
          </section>

          <section className="match-summary" aria-label="Preferences used for your matches">
            <div className="match-summary-heading">
              <div className="match-summary-lead">
                <span className="match-summary-icon" aria-hidden="true">
                  <SlidersHorizontal size={16} />
                </span>
                <span>
                  <strong>
                    Matched against your {preferenceCount}{" "}
                    {preferenceCount === 1 ? "answer" : "answers"}
                  </strong>
                  <small>Sample college profiles · Fees are approximate</small>
                </span>
              </div>
              <span className="match-summary-count">
                Showing top {visibleMatches.length} of {matchedColleges.length} matches
              </span>
            </div>
            <div className="match-preference-tags">
              {preferenceChips.map(({ key, label, value }) => (
                <span className="match-preference-chip" key={key}>
                  <strong>{label}:</strong> {value}
                </span>
              ))}
            </div>
          </section>

          <section className="college-grid" aria-label="Recommended colleges">
            {visibleMatches.map((college) => {
              const isSaved = savedIds.includes(college.id);
              const isCompared = comparedIds.includes(college.id);
              return (
                <article className="college-card" key={college.id}>
                  <div className="college-image">
                    <img
                      src={college.image}
                      alt={`${college.name} campus`}
                      loading="lazy"
                      decoding="async"
                      width={700}
                      height={467}
                      referrerPolicy="no-referrer"
                    />
                    <span className="match-badge">{college.match} Match</span>
                    <button
                      type="button"
                      className={`save-button ${isSaved ? "saved" : ""}`}
                      aria-label={
                        isSaved ? `Remove ${college.name} from saved` : `Save ${college.name}`
                      }
                      aria-pressed={isSaved}
                      onClick={() => toggleSaved(college.id)}
                    >
                      <Heart size={17} fill={isSaved ? "currentColor" : "none"} />
                    </button>
                  </div>
                  <div className="college-content">
                    <h2>{college.name}</h2>
                    <p className="college-location">
                      <MapPin size={14} aria-hidden="true" />
                      {college.location}
                    </p>
                    <div className="match-course-tags">
                      <span>{college.course}</span>
                      <span>{college.discipline}</span>
                    </div>
                    <dl className="match-facts">
                      <div>
                        <dt>Annual fee</dt>
                        <dd>{college.fee}</dd>
                      </div>
                      <div>
                        <dt>Accreditation</dt>
                        <dd>{college.accreditation}</dd>
                      </div>
                    </dl>
                    <button
                      type="button"
                      className="college-show-more"
                      onClick={() => openDetails(college.id, "results")}
                      aria-label={`View details for ${college.name}`}
                    >
                      <span>View College Details</span>
                      <ArrowRight size={17} aria-hidden="true" />
                    </button>
                    <div className="card-footer-action">
                      <button
                        type="button"
                        className={`compare-button ${isCompared ? "active" : ""}`}
                        aria-pressed={isCompared}
                        onClick={() => toggleCompare(college.id)}
                      >
                        {isCompared ? <Check size={14} /> : <span className="empty-check" />}
                        <span>{isCompared ? "Selected to compare" : "Add to compare"}</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </section>

          <section
            className="results-recommendations"
            aria-labelledby="results-recommendations-title"
          >
            <div>
              <p className="results-recommendations-kicker">MORE RECOMMENDATIONS</p>
              <h2 id="results-recommendations-title">Want to see more matches?</h2>
              <p>Explore more options or browse the full college directory.</p>
            </div>
            <div className="results-recommendation-actions">
              {hasMoreMatches && (
                <button
                  type="button"
                  className="results-more-button"
                  onClick={() =>
                    setResultsLimit((limit) => Math.min(limit + 4, matchedColleges.length))
                  }
                >
                  <ChevronDown size={16} aria-hidden="true" />
                  Explore More Colleges
                </button>
              )}
              <button
                type="button"
                className="results-directory-button"
                onClick={browseDirectoryFromResults}
              >
                Browse full directory
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          </section>
        </main>

        <footer className="site-footer results-site-footer">
          <div className="site-footer-main">
            <section className="site-footer-contact" aria-labelledby="results-footer-title">
              <p className="site-footer-kicker">We are here to help</p>
              <h2 id="results-footer-title">How to reach us</h2>
              <a className="site-footer-email" href={`mailto:${CONTACT_EMAIL}`}>
                {CONTACT_EMAIL}
              </a>
            </section>
            <nav className="site-footer-links" aria-label="Footer navigation">
              <h3>Important links</h3>
              <button type="button" onClick={goHome}>
                <ChevronRight size={16} aria-hidden="true" /> Home
              </button>
              <button type="button" onClick={() => startQuiz(true)}>
                <ChevronRight size={16} aria-hidden="true" /> Find your matches
              </button>
              <button type="button" onClick={browseDirectoryFromResults}>
                <ChevronRight size={16} aria-hidden="true" /> Explore colleges
              </button>
              <button type="button" onClick={() => openDirectory(true)}>
                <ChevronRight size={16} aria-hidden="true" /> Saved shortlist
              </button>
            </nav>
            <div
              className="site-footer-map"
              role="img"
              aria-label="Arthaprakriya supports students across Andhra Pradesh, Bengaluru, and Chennai"
            >
              <div className="site-footer-map-grid" aria-hidden="true" />
              <div className="site-footer-map-card">
                <span className="site-footer-map-pin">
                  <MapPin size={18} />
                </span>
                <span>
                  <strong>Personal guidance across our supported regions</strong>
                  <small>Andhra Pradesh · Bengaluru · Chennai</small>
                </span>
              </div>
              <div className="site-footer-map-route" aria-hidden="true" />
              <div className="site-footer-map-caption">
                <span>ARTHAPRAKRIYA ADVISORS</span>
                <strong>Guidance that moves you forward.</strong>
              </div>
            </div>
          </div>
          <div className="site-footer-bottom">
            <span>
              © {new Date().getFullYear()} Arthaprakriya Advisors LLP. All rights reserved.
            </span>
            <span>Personal guidance for better educational choices</span>
          </div>
        </footer>

        {renderCompareTray()}
        {compareModal}
      </div>
    );
  }

  if (screen === "directory") {
    const activeCourse = courseDirectoryItems.find(
      (course) => course.name === selectedDirectoryCourse,
    );
    const courseProfileResults = activeCourse
      ? colleges.filter((college) => activeCourse.disciplines.includes(college.discipline))
      : [];
    const courseCities = [...new Set(courseProfileResults.map((college) => college.city))];
    const coursePrograms = [...new Set(courseProfileResults.map((college) => college.course))];
    const filteredCourseOptions = courseDirectoryItems.filter((course) =>
      course.name.toLowerCase().includes(courseDrawerSearch.trim().toLowerCase()),
    );

    if (savedOnly) {
      return (
        <div className="page-shell saved-shortlist-page">
          {renderStickyHeader()}
          <main className="saved-shortlist-shell">
            <section className="saved-shortlist-heading">
              <div>
                <p className="eyebrow">Your shortlist</p>
                <h1>Saved colleges</h1>
                <p>
                  Compare tuition, study areas, and highlights side by side, then share them with
                  your counsellor.
                </p>
              </div>
              <button
                type="button"
                className="button-secondary saved-shortlist-add"
                onClick={() => {
                  resetDirectoryFilters();
                  setScreen("directory");
                }}
              >
                <ArrowRight size={16} aria-hidden="true" />
                Add more colleges
              </button>
            </section>

            {savedColleges.length > 0 ? (
              <>
                <div className="saved-shortlist-table-wrap">
                  <table className="saved-shortlist-table">
                    <thead>
                      <tr>
                        <th scope="col">College</th>
                        <th scope="col">Location</th>
                        <th scope="col">Study area</th>
                        <th scope="col">Est. annual tuition</th>
                        <th scope="col">Remove</th>
                      </tr>
                    </thead>
                    <tbody>
                      {savedColleges.map((college) => (
                        <tr key={college.id}>
                          <td>
                            <button
                              type="button"
                              className="saved-shortlist-college"
                              onClick={() => openDetails(college.id, "directory")}
                            >
                              {college.name}
                            </button>
                          </td>
                          <td>{college.location}</td>
                          <td>
                            <span className="saved-shortlist-discipline">{college.discipline}</span>
                          </td>
                          <td>{college.fee}</td>
                          <td>
                            <button
                              type="button"
                              className="saved-shortlist-remove"
                              aria-label={`Remove ${college.name}`}
                              onClick={() => toggleSaved(college.id)}
                            >
                              <X size={14} aria-hidden="true" />
                              Remove
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="saved-shortlist-cards">
                  {savedColleges.map((college) => (
                    <article className="saved-shortlist-card" key={college.id}>
                      <div className="saved-shortlist-card-heading">
                        <div>
                          <button
                            type="button"
                            className="saved-shortlist-college"
                            onClick={() => openDetails(college.id, "directory")}
                          >
                            {college.name}
                          </button>
                          <p>{college.location}</p>
                        </div>
                        <button
                          type="button"
                          className="saved-shortlist-remove-icon"
                          aria-label={`Remove ${college.name}`}
                          onClick={() => toggleSaved(college.id)}
                        >
                          <X size={18} aria-hidden="true" />
                        </button>
                      </div>
                      <div className="saved-shortlist-card-meta">
                        <span className="saved-shortlist-discipline">{college.discipline}</span>
                        <strong>{college.fee}</strong>
                      </div>
                    </article>
                  ))}
                </div>
              </>
            ) : (
              <div className="saved-shortlist-empty">
                <span aria-hidden="true">
                  <Heart size={22} />
                </span>
                <h2>Your shortlist is ready to grow</h2>
                <p>
                  Save a college to compare its location, study area, and estimated tuition here.
                </p>
                <button
                  type="button"
                  className="button-primary"
                  onClick={() => {
                    resetDirectoryFilters();
                    setScreen("directory");
                  }}
                >
                  Explore colleges <ArrowRight size={15} aria-hidden="true" />
                </button>
              </div>
            )}

            {savedColleges.length > 0 && (
              <section
                className="saved-shortlist-next"
                aria-labelledby="saved-shortlist-next-title"
              >
                <div>
                  <p className="saved-shortlist-kicker">Next step</p>
                  <h2 id="saved-shortlist-next-title">
                    Ready to review your shortlist with an advisor?
                  </h2>
                  <p>
                    Get clear guidance on course fit, fees, and the next steps for your preferred
                    colleges.
                  </p>
                </div>
                <div className="saved-shortlist-actions">
                  <button
                    type="button"
                    className="saved-shortlist-chat"
                    onClick={() => talkToAdvisor()}
                  >
                    Talk with an advisor <ArrowRight size={15} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="saved-shortlist-call"
                    onClick={() => openDirectory(false)}
                  >
                    Explore more colleges <ArrowRight size={15} aria-hidden="true" />
                  </button>
                </div>
              </section>
            )}
          </main>

          <footer className="site-footer saved-shortlist-footer">
            <div className="site-footer-main">
              <section className="site-footer-contact" aria-labelledby="saved-footer-contact-title">
                <p className="site-footer-kicker">We are here to help</p>
                <h2 id="saved-footer-contact-title">How to reach us</h2>
                <a className="site-footer-email" href={`mailto:${CONTACT_EMAIL}`}>
                  {CONTACT_EMAIL}
                </a>
                <p className="site-footer-note">
                  Talk with our team for personal guidance on courses, colleges, and admissions.
                </p>
              </section>
              <nav className="site-footer-links" aria-label="Footer navigation">
                <h3>Important links</h3>
                <button type="button" onClick={goHome}>
                  Home
                </button>
                <button type="button" onClick={() => setScreen("courses")}>
                  Explore courses
                </button>
                <button
                  type="button"
                  onClick={() => {
                    resetDirectoryFilters();
                    setScreen("directory");
                  }}
                >
                  Explore colleges
                </button>
                <button type="button" onClick={openCounsellingPage}>
                  Free counselling
                </button>
              </nav>
              <div
                className="site-footer-map"
                role="img"
                aria-label="Arthaprakriya supports students across Andhra Pradesh, Bengaluru, and Chennai"
              >
                <div className="site-footer-map-grid" aria-hidden="true" />
                <div className="site-footer-map-card">
                  <span className="site-footer-map-pin">
                    <MapPin size={18} />
                  </span>
                  <span>
                    <strong>Personal guidance across our supported regions</strong>
                    <small>Andhra Pradesh · Bengaluru · Chennai</small>
                  </span>
                </div>
                <div className="site-footer-map-route" aria-hidden="true" />
                <div className="site-footer-map-caption">
                  <span>ARTHAPRAKRIYA ADVISORS</span>
                  <strong>Guidance that moves you forward.</strong>
                </div>
              </div>
            </div>
            <div className="site-footer-bottom">
              <span>
                © {new Date().getFullYear()} Arthaprakriya Advisors LLP. All rights reserved.
              </span>
              <span>Personal guidance for better educational choices</span>
            </div>
          </footer>
        </div>
      );
    }

    return (
      <div className={`page-shell ${comparedColleges.length ? "has-compare-tray" : ""}`}>
        {renderStickyHeader()}
        <main className="directory-shell">
          <Dialog.Root open={courseDrawerOpen} onOpenChange={setCourseDrawerOpen}>
            <Dialog.Portal>
              <Dialog.Overlay className="course-drawer-overlay" />
              <Dialog.Content className="course-drawer">
                {courseDrawerView === "courses" ? (
                  <>
                    <div className="course-drawer-header">
                      <div>
                        <Dialog.Title className="course-drawer-title">All Courses</Dialog.Title>
                        <Dialog.Description className="course-drawer-description">
                          Choose a course to browse matching college profiles.
                        </Dialog.Description>
                      </div>
                      <Dialog.Close asChild>
                        <button
                          type="button"
                          className="course-drawer-close"
                          aria-label="Close courses"
                        >
                          <X size={21} />
                        </button>
                      </Dialog.Close>
                    </div>
                    <label className="course-drawer-search">
                      <Search size={17} aria-hidden="true" />
                      <input
                        type="search"
                        value={courseDrawerSearch}
                        onChange={(event) => setCourseDrawerSearch(event.target.value)}
                        placeholder="Search All Courses"
                        aria-label="Search all courses"
                      />
                    </label>
                    <nav className="course-drawer-list" aria-label="All courses">
                      {filteredCourseOptions.length > 0 ? (
                        filteredCourseOptions.map((course) => (
                          <div className="course-drawer-course-row" key={course.name}>
                            <button
                              type="button"
                              className="course-drawer-course-select"
                              onClick={() => {
                                setSelectedDirectoryCourse(course.name);
                                setSelectedCourseCity(null);
                                setSelectedCourseProgram(null);
                                setSearch("");
                                setDirectoryLimit(9);
                                setCourseDrawerView("categories");
                                setCourseCitiesOpen(true);
                                setCourseStreamsOpen(false);
                              }}
                            >
                              <span>{course.name}</span>
                              <ChevronRight size={19} aria-hidden="true" />
                            </button>
                            <button
                              type="button"
                              className={`course-drawer-course-save${savedCourseNames.includes(course.name) ? " saved" : ""}`}
                              aria-label={`${savedCourseNames.includes(course.name) ? "Remove" : "Save"} ${course.name} ${savedCourseNames.includes(course.name) ? "from" : "to"} saved courses`}
                              aria-pressed={savedCourseNames.includes(course.name)}
                              onClick={() => toggleSavedCourse(course.name)}
                            >
                              <Heart
                                size={17}
                                fill={
                                  savedCourseNames.includes(course.name) ? "currentColor" : "none"
                                }
                                aria-hidden="true"
                              />
                            </button>
                          </div>
                        ))
                      ) : (
                        <p className="course-drawer-empty">No courses match your search.</p>
                      )}
                    </nav>
                  </>
                ) : (
                  <>
                    <div className="course-drawer-header course-drawer-category-header">
                      <button
                        type="button"
                        className="course-drawer-back"
                        aria-label="Back to all courses"
                        onClick={() => setCourseDrawerView("courses")}
                      >
                        <ArrowLeft size={22} />
                      </button>
                      <Dialog.Title className="course-drawer-title">All Categories</Dialog.Title>
                      <Dialog.Close asChild>
                        <button
                          type="button"
                          className="course-drawer-close"
                          aria-label="Close categories"
                        >
                          <X size={21} />
                        </button>
                      </Dialog.Close>
                    </div>
                    <p className="course-drawer-selected-course">{selectedDirectoryCourse}</p>
                    <div className="course-drawer-categories">
                      <section>
                        <button
                          type="button"
                          className="course-category-toggle"
                          aria-expanded={courseCitiesOpen}
                          onClick={() => setCourseCitiesOpen((open) => !open)}
                        >
                          <span>Top Cities &amp; States</span>
                          <ChevronDown
                            size={18}
                            className={courseCitiesOpen ? "expanded" : ""}
                            aria-hidden="true"
                          />
                        </button>
                        {courseCitiesOpen &&
                          courseCities.map((city) => (
                            <button
                              type="button"
                              className="course-category-item"
                              key={city}
                              onClick={() => {
                                setSelectedCourseCity(city);
                                setSelectedCourseProgram(null);
                                setCourseDrawerOpen(false);
                              }}
                            >
                              <span>
                                Top {selectedDirectoryCourse} Colleges In {city}
                              </span>
                              <ChevronRight size={18} aria-hidden="true" />
                            </button>
                          ))}
                        {courseCitiesOpen && courseCities.length === 0 && (
                          <p className="course-drawer-empty">
                            No matching cities in the current college profiles.
                          </p>
                        )}
                      </section>
                      <section>
                        <button
                          type="button"
                          className="course-category-toggle"
                          aria-expanded={courseStreamsOpen}
                          onClick={() => setCourseStreamsOpen((open) => !open)}
                        >
                          <span>Browse By {selectedDirectoryCourse} Streams</span>
                          <ChevronDown
                            size={18}
                            className={courseStreamsOpen ? "expanded" : ""}
                            aria-hidden="true"
                          />
                        </button>
                        {courseStreamsOpen &&
                          coursePrograms.map((program) => (
                            <button
                              type="button"
                              className="course-category-item"
                              key={program}
                              onClick={() => {
                                setSelectedCourseProgram(program);
                                setSelectedCourseCity(null);
                                setCourseDrawerOpen(false);
                              }}
                            >
                              <span>{program}</span>
                              <ChevronRight size={18} aria-hidden="true" />
                            </button>
                          ))}
                      </section>
                      <button
                        type="button"
                        className="course-category-toggle"
                        onClick={() => {
                          setCourseDrawerOpen(false);
                          startQuiz();
                        }}
                      >
                        <span>College Predictor</span>
                        <ArrowUpRight size={18} aria-hidden="true" />
                      </button>
                    </div>
                    <div className="course-drawer-footer">
                      <button
                        type="button"
                        className="button-primary"
                        onClick={() => {
                          setSelectedCourseCity(null);
                          setSelectedCourseProgram(null);
                          setCourseDrawerOpen(false);
                        }}
                      >
                        Show {selectedDirectoryCourse} colleges
                        <ArrowRight size={16} aria-hidden="true" />
                      </button>
                    </div>
                  </>
                )}
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>

          <section className="directory-heading">
            <p className="eyebrow">Verified profiles</p>
            <h1>Explore colleges</h1>
          </section>
          {publicCmsError && (
            <div className="directory-empty" role="alert">
              <p>College profiles could not be loaded: {publicCmsError}</p>
            </div>
          )}

          <div className="directory-tools">
            <label className="search-field">
              <Search size={17} />
              <input
                ref={searchInputRef}
                aria-label="Search colleges or courses"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search college or city..."
              />
              <kbd>⌘K</kbd>
            </label>
            <button
              type="button"
              className="course-picker-trigger"
              aria-label={selectedDirectoryCourse ? `All courses. Current filter: ${selectedDirectoryCourse}` : "All courses"}
              onClick={() => {
                setCourseDrawerView(selectedDirectoryCourse ? "categories" : "courses");
                setCourseDrawerOpen(true);
              }}
            >
              <GraduationCap size={18} aria-hidden="true" />
              <span>All Courses</span>
              <ChevronDown size={16} aria-hidden="true" />
            </button>
            {selectedDirectoryCourse && (
              <span className="course-active-filter">
                {selectedDirectoryCourse}
                {selectedCourseCity ? ` · ${selectedCourseCity}` : ""}
                <button type="button" aria-label="Clear course filter" onClick={() => {
                  setSelectedDirectoryCourse(null);
                  setSelectedCourseCity(null);
                  setSelectedCourseProgram(null);
                }}>
                  <X size={13} aria-hidden="true" />
                </button>
              </span>
            )}
            {selectedStudyCity && (
              <span className="course-active-filter">
                {selectedStudyCity}
                <button type="button" aria-label={`Clear ${selectedStudyCity} filter`} onClick={() => setSelectedStudyCity(null)}>
                  <X size={13} aria-hidden="true" />
                </button>
              </span>
            )}
            <button
              type="button"
              className={`filter-saved-toggle ${savedOnly ? "active" : ""}`}
              aria-pressed={savedOnly}
              onClick={() => setSavedOnly((value) => !value)}
            >
              <Heart size={14} fill={savedOnly ? "currentColor" : "none"} />
              <span>Saved{savedIds.length > 0 ? ` (${savedIds.length})` : ""}</span>
            </button>
            <span className="directory-count">
              {visibleColleges.length} {visibleColleges.length === 1 ? "college" : "colleges"}
            </span>
          </div>

          <div className="directory-filter-bar">
            <div className="directory-discipline-pills" aria-label="Filter colleges by study area">
              {[
                "All study areas",
                ...directoryCategories.map((category) => category.name),
              ].map((discipline) => (
                <button
                  type="button"
                  key={discipline}
                  className={directoryDiscipline === discipline ? "active" : ""}
                  aria-pressed={directoryDiscipline === discipline}
                  onClick={() => setDirectoryDiscipline(discipline)}
                >
                  {discipline}
                </button>
              ))}
            </div>
            <label className="directory-region-filter">
              <span className="sr-only">Region</span>
              <select
                value={selectedStudyCity ?? ""}
                onChange={(event) => setSelectedStudyCity((event.target.value || null) as SupportedCity | null)}
              >
                <option value="">All regions</option>
                {directoryCities.map((city) => (
                  <option value={city.name} key={city.id}>{city.name}</option>
                ))}
              </select>
              <ChevronDown size={15} aria-hidden="true" />
            </label>
          </div>

          <section className="directory-list directory-college-grid">
            {visibleColleges.length === 0 ? (
              <div className="directory-empty">
                <p>No colleges match your current search or filters.</p>
                <button type="button" className="button-secondary" onClick={resetDirectoryFilters}>
                  Reset filters
                </button>
              </div>
            ) : (
              visibleColleges.slice(0, directoryLimit).map((college) => {
                const isSaved = savedIds.includes(college.id);
                const isCompared = comparedIds.includes(college.id);
                const collegeMonogram = college.name
                  .split(/\s+/)
                  .slice(0, 2)
                  .map((word) => word[0])
                  .join("")
                  .toUpperCase();
                return (
                  <article className="directory-college-card" key={college.id}>
                    <div className="directory-card-visual">
                      <img
                        src={college.image}
                        alt={`${college.name} campus`}
                        loading="lazy"
                        width={700}
                        height={467}
                        referrerPolicy="no-referrer"
                      />
                      <div className="directory-card-overlay">
                        <span className="directory-card-monogram" aria-hidden="true">
                          {collegeMonogram}
                        </span>
                        <div>
                          <h2>{college.name}</h2>
                          <p>
                            {college.location} · {college.accreditation}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        className={`save-button ${isSaved ? "saved" : ""}`}
                        aria-label={
                          isSaved ? `Remove ${college.name} from saved` : `Save ${college.name}`
                        }
                        aria-pressed={isSaved}
                        onClick={() => toggleSaved(college.id)}
                      >
                        <Heart size={17} fill={isSaved ? "currentColor" : "none"} />
                      </button>
                    </div>
                    <div className="directory-card-content">
                      <h2>
                        <button
                          type="button"
                          className="directory-card-title"
                          onClick={() => openDetails(college.id, "directory")}
                        >
                          {college.name}
                        </button>
                      </h2>
                      <p className="directory-card-location">{college.location}</p>
                      <p className="directory-card-discipline">{college.discipline}</p>
                      <h3>{college.course}</h3>
                      <div className="directory-card-facts">
                        <div>
                          <span>Tuition</span>
                          <strong>{college.fee}</strong>
                        </div>
                        <div>
                          <span>Ranking</span>
                          <strong className="directory-card-rank">Pending admin data</strong>
                        </div>
                      </div>
                      <button
                        type="button"
                        className={`directory-card-save ${isSaved ? "saved" : ""}`}
                        aria-pressed={isSaved}
                        onClick={() => toggleSaved(college.id)}
                      >
                        <Heart size={15} fill={isSaved ? "currentColor" : "none"} />
                        {isSaved ? "Saved" : "Save"}
                      </button>
                      <button
                        type="button"
                        className="directory-card-action"
                        onClick={() => openDetails(college.id, "directory")}
                      >
                        <span>View all courses and fees</span>
                        <ChevronRight size={18} aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        className="directory-card-action"
                        onClick={() => setWebsiteModalCollege(college)}
                      >
                        <span>Request verified brochure</span>
                        <ChevronRight size={18} aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        className={`directory-card-action ${isCompared ? "compared" : ""}`}
                        aria-pressed={isCompared}
                        onClick={() => toggleCompare(college.id)}
                      >
                        <span>{isCompared ? "Added to compare" : "Compare"}</span>
                        <ChevronRight size={18} aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                );
              })
            )}
          </section>

          {visibleColleges.length > directoryLimit && (
            <button
              type="button"
              className="directory-load-more"
              onClick={() => setDirectoryLimit((limit) => limit + 9)}
            >
              Load more colleges
            </button>
          )}

          <button type="button" className="directory-quiz" onClick={() => setScreen("courses")}>
            <span className="directory-quiz-copy">
              <Sparkles size={17} />
              <span>Browse published courses and the colleges that offer them.</span>
            </span>
            <span className="directory-quiz-cta">
              Explore courses <ArrowRight size={14} />
            </span>
          </button>

          <p className="sample-note">
            College profiles and fees shown are illustrative samples for discovery guidance.
          </p>
        </main>

        {renderCompareTray()}
        {compareModal}
      </div>
    );
  }

  const matchedDetail = matchedColleges.find((item) => item.id === selectedCollegeId);
  const college: CollegeProfile | undefined =
    matchedDetail ?? colleges.find((item) => item.id === selectedCollegeId) ?? colleges[0];
  if (!college) return null;
  const isSaved = savedIds.includes(college.id);
  const displayMatch = matchedDetail?.match ?? `${college.baseScore}%`;

  return (
    <div className="page-shell">
      {renderStickyHeader()}
      <main className="detail-shell">
        <div className="detail-breadcrumb">
          <button
            type="button"
            className="back-button"
            onClick={() => goBackWithinApp(() => setScreen(returnScreen))}
          >
            <ArrowLeft size={16} />
            <span>{returnScreen === "results" ? "Back to matches" : "Back to colleges"}</span>
          </button>
          <span className="detail-breadcrumb-course">{college.discipline}</span>
        </div>

        <section className="detail-hero">
          <img src={college.image} alt={`Campus at ${college.name}`} referrerPolicy="no-referrer" />
          <div className="detail-overlay" />
          <div className="admissions-status" role="status" aria-label="Admissions open for 2027">
            <span className="admissions-status-dot" aria-hidden="true" />
            <span className="admissions-status-copy">
              <small>Admissions</small>
              <strong>Open · 2027</strong>
            </span>
          </div>
          <div className="detail-hero-copy">
            <div className="detail-location">
              <MapPin size={14} /> {college.location}
            </div>
            <h1>{college.name}</h1>
            <p>{college.course}</p>
            <div className="detail-hero-actions">
              {college.website ? (
                <a
                  className="button-primary"
                  href={college.website}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit college website <ArrowUpRight size={15} />
                </a>
              ) : (
                <button
                  type="button"
                  className="button-primary"
                  onClick={() => setWebsiteModalCollege(college)}
                >
                  Visit college website <ArrowUpRight size={15} />
                </button>
              )}
              <button
                type="button"
                className={`detail-save ${isSaved ? "saved" : ""}`}
                onClick={() => toggleSaved(college.id)}
              >
                <Heart size={16} fill={isSaved ? "currentColor" : "none"} />
                <span>{isSaved ? "Saved to shortlist" : "Save college"}</span>
              </button>
            </div>
          </div>
        </section>

        <section className="detail-gallery" aria-labelledby="campus-gallery-heading">
          <div className="detail-gallery-head">
            <div>
              <p className="eyebrow">Campus gallery</p>
              <h2 id="campus-gallery-heading">Life around campus</h2>
            </div>
            <button type="button" className="gallery-quick-btn" onClick={() => setGalleryIndex(0)}>
              <Images size={15} />
              <span>Quick view ({college.gallery.length})</span>
            </button>
          </div>
          <div className="detail-gallery-grid">
            {college.gallery.map((photo, index) => (
              <button
                type="button"
                key={photo.label}
                className="gallery-thumb-card"
                onClick={() => setGalleryIndex(index)}
                aria-label={`Open ${photo.label} photo for ${college.name}`}
              >
                <div className="gallery-thumb-media">
                  <img
                    src={photo.src}
                    alt={`${photo.label} at ${college.name}`}
                    loading="lazy"
                    width={800}
                    height={600}
                    referrerPolicy="no-referrer"
                  />
                  <span className="gallery-thumb-zoom" aria-hidden="true">
                    <Maximize2 size={14} />
                  </span>
                </div>
                <div className="gallery-thumb-meta">
                  <strong>{photo.label}</strong>
                  <small>{photo.caption}</small>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="detail-body">
          <div className="detail-intro">
            <p className="eyebrow">A closer look</p>
            <h2>
              Find your next
              <br />
              <em>possibility.</em>
            </h2>
            <p className="detail-overview">{college.overview}</p>
            <button
              type="button"
              className="button-primary"
              onClick={() => talkToAdvisor(college.name, college.city)}
            >
              {enquired ? "We’ll be in touch" : "Speak with a counsellor"} <ArrowRight size={15} />
            </button>
          </div>
          <div className="detail-facts">
            <div>
              <span>Programme</span>
              <strong>{college.course}</strong>
              <small>{college.duration}</small>
            </div>
            <div>
              <span>Location &amp; accreditation</span>
              <strong>{college.location}</strong>
              <small>{college.accreditation}</small>
            </div>
            <div>
              <span>Fit &amp; highlights</span>
              <strong>{displayMatch} alignment</strong>
              <small>{college.highlights.join(" · ")}</small>
            </div>
          </div>
          <aside className="detail-advisor-card" aria-label="Regional college advisor">
            <p>{college.city} advisor</p>
            <div className="detail-advisor-person">
              <img src={counsellors[0].image} alt="" />
              <div>
                <strong>{counsellors[0].name}</strong>
                <span>{counsellors[0].state} · Regional advisor</span>
              </div>
            </div>
            <p className="detail-advisor-copy">
              Get expert 2027 admission guidance for supported regions and colleges.
            </p>
            <a
              className="detail-advisor-whatsapp"
              href={`https://wa.me/91${counsellors[0].phone}`}
              target="_blank"
              rel="noreferrer"
            >
              <Phone size={15} />
              Ask {counsellors[0].name} on WhatsApp
            </a>
            <button type="button" onClick={() => talkToAdvisor(college.name, college.city)}>
              Request a free call
            </button>
          </aside>
        </section>

        <p className="detail-disclaimer">
          Illustrative sample profile for guidance only. No official rankings or placement
          statistics are represented.
        </p>
      </main>

      <Dialog.Root
        open={galleryIndex !== null}
        onOpenChange={(open) => {
          if (!open) setGalleryIndex(null);
        }}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="adv-overlay" />
          <Dialog.Content
            className="adv-dialog gallery-dialog"
            onKeyDown={(event) => {
              if (galleryIndex === null) return;
              if (event.key === "ArrowRight") {
                event.preventDefault();
                setGalleryIndex((galleryIndex + 1) % college.gallery.length);
              } else if (event.key === "ArrowLeft") {
                event.preventDefault();
                setGalleryIndex(
                  (galleryIndex - 1 + college.gallery.length) % college.gallery.length,
                );
              }
            }}
          >
            <div className="adv-sheet-handle" aria-hidden="true" />
            <Dialog.Close className="adv-close" aria-label="Close campus gallery">
              <X size={18} />
            </Dialog.Close>
            {galleryIndex !== null && college.gallery[galleryIndex] && (
              <>
                <span className="adv-kicker">
                  Campus gallery · {galleryIndex + 1} of {college.gallery.length}
                </span>
                <Dialog.Title className="adv-title gallery-dialog-title">
                  {college.gallery[galleryIndex].label}
                </Dialog.Title>
                <Dialog.Description className="adv-desc">
                  {college.name} — {college.gallery[galleryIndex].caption}
                </Dialog.Description>
                <div
                  className="gallery-stage"
                  onTouchStart={(event) => {
                    touchStartXRef.current = event.touches[0]?.clientX ?? null;
                  }}
                  onTouchEnd={(event) => {
                    if (touchStartXRef.current === null || galleryIndex === null) return;
                    const deltaX =
                      (event.changedTouches[0]?.clientX ?? touchStartXRef.current) -
                      touchStartXRef.current;
                    touchStartXRef.current = null;
                    if (Math.abs(deltaX) < 36) return;
                    if (deltaX < 0) {
                      setGalleryIndex((galleryIndex + 1) % college.gallery.length);
                    } else {
                      setGalleryIndex(
                        (galleryIndex - 1 + college.gallery.length) % college.gallery.length,
                      );
                    }
                  }}
                >
                  <img
                    key={college.gallery[galleryIndex].src}
                    src={college.gallery[galleryIndex].src}
                    alt={`${college.gallery[galleryIndex].label} at ${college.name}`}
                    referrerPolicy="no-referrer"
                  />
                  <button
                    type="button"
                    className="gallery-nav-btn prev"
                    aria-label="Previous photo"
                    onClick={() =>
                      setGalleryIndex(
                        (galleryIndex - 1 + college.gallery.length) % college.gallery.length,
                      )
                    }
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    type="button"
                    className="gallery-nav-btn next"
                    aria-label="Next photo"
                    onClick={() => setGalleryIndex((galleryIndex + 1) % college.gallery.length)}
                  >
                    <ChevronRight size={20} />
                  </button>
                </div>
                <div className="gallery-strip" role="tablist" aria-label="Choose campus photo">
                  {college.gallery.map((photo, index) => (
                    <button
                      type="button"
                      key={photo.label}
                      role="tab"
                      aria-selected={index === galleryIndex}
                      className={`gallery-strip-btn ${index === galleryIndex ? "active" : ""}`}
                      onClick={() => setGalleryIndex(index)}
                    >
                      <img src={photo.src} alt={photo.label} referrerPolicy="no-referrer" />
                      <span>{photo.label}</span>
                    </button>
                  ))}
                </div>
              </>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>

      <Dialog.Root
        open={Boolean(websiteModalCollege)}
        onOpenChange={(open) => {
          if (!open) setWebsiteModalCollege(null);
        }}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="adv-overlay" />
          <Dialog.Content className="adv-dialog website-dialog">
            <div className="adv-sheet-handle" aria-hidden="true" />
            <Dialog.Close className="adv-close" aria-label="Close portal details">
              <X size={18} />
            </Dialog.Close>
            {websiteModalCollege && (
              <>
                <span className="adv-kicker">Official college portal</span>
                <Dialog.Title className="adv-title">{websiteModalCollege.name}</Dialog.Title>
                <Dialog.Description className="adv-desc">
                  This listing is an illustrative sample profile for discovery guidance. Search the
                  web for official admissions updates or ask an advisor to share verified college
                  links and brochures.
                </Dialog.Description>
                <div className="website-dialog-meta">
                  <div>
                    <span>Programme</span>
                    <strong>{websiteModalCollege.course}</strong>
                  </div>
                  <div>
                    <span>Location</span>
                    <strong>{websiteModalCollege.location}</strong>
                  </div>
                </div>
                <div className="website-dialog-actions">
                  <a
                    className="button-primary"
                    href={`https://www.google.com/search?q=${encodeURIComponent(
                      `${websiteModalCollege.name} ${websiteModalCollege.city} official website`,
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setWebsiteModalCollege(null)}
                  >
                    Search official website <ArrowUpRight size={15} />
                  </a>
                  <button
                    type="button"
                    className="button-secondary"
                    onClick={() => {
                      const targetName = websiteModalCollege.name;
                      setWebsiteModalCollege(null);
                      talkToAdvisor(targetName, websiteModalCollege.city);
                    }}
                  >
                    Request verified brochure <ArrowRight size={15} />
                  </button>
                </div>
              </>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
