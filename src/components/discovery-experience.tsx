import * as Dialog from "@radix-ui/react-dialog";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Heart,
  Images,
  MapPin,
  Maximize2,
  Menu,
  Phone,
  Play,
  Scale,
  Search,
  SlidersHorizontal,
  Sparkles,
  UsersRound,
  X,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

import questionVideo1 from "@/assets/question-8061019-720.mp4";
import questionVideo2 from "@/assets/question-13003287-720.mp4";
import questionVideo3 from "@/assets/question-13978244-720.mp4";
import questionPoster from "@/assets/question-george-pak-7972324.webp";
import graduationHeroImage from "@/assets/pexels-pixabay-267885.webp";
import counsellorNayla from "@/assets/counsellor-nayla.webp";
import counsellorAli from "@/assets/counsellor-ali.webp";
import counsellorGabriel from "@/assets/counsellor-gabriel.webp";
import { useAdvisorForm } from "@/components/advisor-form";
import { BrandLockup, ButterflyLogo } from "@/components/brand-lockup";
import {
  colleges,
  getPersonalizedMatches,
  questions,
  courseOptionsByStream,
  type CollegeProfile,
} from "@/lib/colleges";

type Screen = "home" | "quiz" | "loading" | "results" | "directory" | "details";
type ReturnScreen = "results" | "directory";
type Answers = Record<number, string | string[]>;

const SAVED_STORAGE_KEY = "arthaprakriya_saved_colleges";

const locations = ["All locations", "Bengaluru", "Hyderabad", "Andhra Pradesh"];
const disciplines = [
  "All disciplines",
  "Engineering & Technology",
  "Medical & Health Sciences",
  "Business & Management",
];

const loadMessages = [
  "Understanding your goals",
  "Shortlisting relevant courses",
  "Finding colleges that fit",
];

const marqueeItems = [
  "Admissions guidance open for 2027",
  "Find colleges matched to your stream, city & annual budget",
  "Compare tuition, courses & campus galleries side by side",
  "Shortlist & save favourite colleges for quick review",
  "Speak 1-on-1 with an Arthaprakriya education advisor",
];

function FilterDropdown({
  ariaLabel,
  value,
  options,
  onChange,
}: {
  ariaLabel: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  const detailsRef = useRef<HTMLDetailsElement>(null);

  return (
    <details ref={detailsRef} className="filter-dropdown">
      <summary aria-label={ariaLabel}>
        <span>{value}</span>
        <ChevronDown size={15} aria-hidden="true" />
      </summary>
      <div className="filter-dropdown-menu" role="listbox" aria-label={ariaLabel}>
        {options.map((option) => (
          <button
            type="button"
            key={option}
            role="option"
            aria-selected={value === option}
            className={value === option ? "selected" : ""}
            onClick={() => {
              onChange(option);
              if (detailsRef.current) detailsRef.current.open = false;
            }}
          >
            {option}
            {value === option ? <Check size={15} aria-hidden="true" /> : null}
          </button>
        ))}
      </div>
    </details>
  );
}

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

// The quiz's right-hand panel continuously cycles through three videos.
function AsideReel() {
  const [index, setIndex] = useState(0);
  const [started, setStarted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const secondVideoRef = useRef<HTMLVideoElement>(null);
  const thirdVideoRef = useRef<HTMLVideoElement>(null);
  const total = 3;

  useEffect(() => {
    const videos = [videoRef.current, secondVideoRef.current, thirdVideoRef.current];
    if (!started) {
      videos.forEach((video) => video?.pause());
      return;
    }
    videos.forEach((video, videoIndex) => {
      if (videoIndex === index) video?.play().catch(() => undefined);
      else video?.pause();
    });
  }, [started, index]);

  const advance = () => setIndex((value) => (value + 1) % total);

  return (
    <div className={`aside-reel ${started ? "" : "paused"}`}>
      <video
        ref={videoRef}
        className={index === 0 ? "active" : ""}
        src={started ? questionVideo1 : undefined}
        poster={questionPoster}
        muted
        playsInline
        preload="none"
        onEnded={advance}
      />
      <video
        ref={secondVideoRef}
        className={index === 1 ? "active" : ""}
        src={started ? questionVideo2 : undefined}
        poster={questionPoster}
        muted
        playsInline
        preload="none"
        onEnded={advance}
      />
      <video
        ref={thirdVideoRef}
        className={index === 2 ? "active" : ""}
        src={started ? questionVideo3 : undefined}
        poster={questionPoster}
        muted
        playsInline
        preload="none"
        onEnded={advance}
      />
      {!started && (
        <button type="button" className="aside-video-play" onClick={() => setStarted(true)} aria-label="Play campus videos">
          <Play size={18} fill="currentColor" />
          <span>Play video</span>
        </button>
      )}
    </div>
  );
}

const counsellors = [
  { initials: "KA", name: "Vidya", phone: "9032926925", state: "Karnataka", image: counsellorNayla },
  { initials: "AP", name: "Kumar", phone: "9837678909", state: "Andhra Pradesh", image: counsellorAli },
  { initials: "TN", name: "Hema Sri", phone: "6938307976", state: "Tamil Nadu", image: counsellorGabriel },
];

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
      <div
        ref={railRef}
        className="counsellor-rail"
        onScroll={() => updateActiveCard()}
      >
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
                <p className="counsellor-name">{counsellor.name}</p>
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
          <button type="button" onClick={() => move(-1)} disabled={activeIndex === 0} aria-label="Previous counsellor">
            <ChevronLeft size={20} />
          </button>
          <button type="button" onClick={() => move(1)} disabled={activeIndex === counsellors.length - 1} aria-label="Next counsellor">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </div>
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
  const [screen, setScreen] = useState<Screen>("home");
  const [returnScreen, setReturnScreen] = useState<ReturnScreen>("directory");
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [preferredSubject, setPreferredSubject] = useState("");
  const [selectedCollegeId, setSelectedCollegeId] = useState<string>(colleges[0]?.id ?? "");
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [comparedIds, setComparedIds] = useState<string[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);
  const [websiteModalCollege, setWebsiteModalCollege] = useState<CollegeProfile | null>(null);
  const [galleryIndex, setGalleryIndex] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [enquired, setEnquired] = useState(false);
  const [search, setSearch] = useState("");
  const [locationFilter, setLocationFilter] = useState("All locations");
  const [disciplineFilter, setDisciplineFilter] = useState("All disciplines");
  const [savedOnly, setSavedOnly] = useState(false);
  const [directoryLimit, setDirectoryLimit] = useState(9);
  const [loadingLine, setLoadingLine] = useState(0);
  const [homeGuidance, setHomeGuidance] = useState<"matches" | "colleges" | null>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const touchStartXRef = useRef<number | null>(null);
  const openAdvisorForm = useAdvisorForm();

  const [locationCity, setLocationCity] = useState("");
  const [openToRelocating, setOpenToRelocating] = useState("");
  const [entranceExam, setEntranceExam] = useState("");
  const [scoreRankRange, setScoreRankRange] = useState("");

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
    const interval = window.setInterval(
      () => setLoadingLine((line) => (line + 1) % loadMessages.length),
      850,
    );
    const timeout = window.setTimeout(() => setScreen("results"), 2700);
    return () => {
      window.clearInterval(interval);
      window.clearTimeout(timeout);
    };
  }, [screen]);

  useEffect(() => {
    if (screen !== "details") setGalleryIndex(null);
  }, [screen]);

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
    const elements = document.querySelectorAll(".scroll-reveal");
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [screen]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [screen, step]);

  const answerSummary = () => {
    const summary: Record<string, string> = {};
    questions.forEach((question, index) => {
      const answer = answers[index];
      if (answer && answer.length) {
        summary[question.title] = Array.isArray(answer) ? answer.join(", ") : answer;
      }
    });
    if (locationCity.trim()) summary["Preferred City / State"] = locationCity.trim();
    if (openToRelocating) summary["Open to relocating"] = openToRelocating;
    if (entranceExam.trim()) summary["Entrance Exam Taken"] = entranceExam.trim();
    if (scoreRankRange.trim()) summary["Score / Rank Range"] = scoreRankRange.trim();
    return summary;
  };

  const talkToAdvisor = (college?: string) => {
    setMobileMenuOpen(false);
    openAdvisorForm({
      quizAnswers: answerSummary(),
      ...(college ? { college, onSubmitted: () => setEnquired(true) } : {}),
    });
  };

  const startQuiz = (fromBeginning = false) => {
    setMobileMenuOpen(false);
    if (fromBeginning) {
      setStep(0);
    } else {
      const firstUnanswered = questions.findIndex((_, index) => {
        const value = answers[index];
        return !value || (Array.isArray(value) && value.length === 0);
      });
      setStep(firstUnanswered === -1 ? 0 : firstUnanswered);
    }
    setScreen("quiz");
  };

  const openDirectory = (onlySaved = false) => {
    setMobileMenuOpen(false);
    setSavedOnly(onlySaved);
    setScreen("directory");
  };

  const requestHomeAction = (action: "matches" | "colleges") => {
    if (screen === "home") {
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
      setScreen("loading");
    }
  };

  const toggleSaved = (id: string) =>
    setSavedIds((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );

  const toggleCompare = (id: string) =>
    setComparedIds((current) => {
      if (current.includes(id)) return current.filter((item) => item !== id);
      if (current.length >= 3) return [...current.slice(1), id];
      return [...current, id];
    });

  const openDetails = (id: string, source: ReturnScreen) => {
    setMobileMenuOpen(false);
    setSelectedCollegeId(id);
    setReturnScreen(source);
    setEnquired(false);
    setGalleryIndex(null);
    setScreen("details");
  };

  const goHome = () => {
    setMobileMenuOpen(false);
    setScreen("home");
  };

  const resetDirectoryFilters = () => {
    setSearch("");
    setLocationFilter("All locations");
    setDisciplineFilter("All disciplines");
    setSavedOnly(false);
    setDirectoryLimit(9);
  };

  const matchedColleges = useMemo(
    () => getPersonalizedMatches(answers, preferredSubject),
    [answers, preferredSubject],
  );

  const visibleColleges = useMemo(
    () =>
      colleges.filter((college) => {
        const query =
          `${college.name} ${college.location} ${college.course} ${college.discipline} ${college.highlights.join(" ")}`.toLowerCase();
        const matchesSearch = query.includes(search.trim().toLowerCase());
        const matchesLocation =
          locationFilter === "All locations" || college.city === locationFilter;
        const matchesDiscipline =
          disciplineFilter === "All disciplines" || college.discipline === disciplineFilter;
        const matchesSaved = !savedOnly || savedIds.includes(college.id);
        return matchesSearch && matchesLocation && matchesDiscipline && matchesSaved;
      }),
    [search, locationFilter, disciplineFilter, savedOnly, savedIds],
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
      : screen === "results"
        ? "discover"
        : screen === "directory" && savedOnly
          ? "saved"
          : "colleges";

  const renderStickyHeader = () => (
    <>
      <header className="site-header">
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
              className={`nav-link ${activeNav === "discover" ? "active" : ""}`}
              onClick={() => requestHomeAction("matches")}
            >
              Find matches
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
                className={activeNav === "discover" ? "active" : ""}
                onClick={() => requestHomeAction("matches")}
              >
                <span>Help me find my college</span>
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
            </nav>
          </div>
        </div>
      <div className="announcement-marquee" role="region" aria-label="Admissions announcements">
        <div className="announcement-track">
          <div className="announcement-group">
            {marqueeItems.map((item) => (
              <span key={item} className="announcement-item">
                {item}
              </span>
            ))}
          </div>
          <div className="announcement-group" aria-hidden="true">
            {marqueeItems.map((item) => (
              <span key={`dup-${item}`} className="announcement-item">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
      </header>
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
                      talkToAdvisor(college.name);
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

  if (screen === "home") {
    return (
      <>
        <div className="page-shell bg-[#f6f6f1] min-h-screen flex flex-col">
          {renderStickyHeader()}
          <main className="flex-1">
          {/* Hero Section */}
          <section className="relative max-w-[1200px] mx-auto px-5 md:px-12 py-12 md:py-20 overflow-hidden">
            {/* Background line art of arched college corridors with soft copper sun */}
            <div
              className="animate-drift-bg absolute right-0 top-6 pointer-events-none opacity-20 overflow-hidden select-none"
              aria-hidden="true"
            >
              <svg width="460" height="460" viewBox="0 0 400 400" fill="none">
                <circle cx="320" cy="100" r="80" fill="#b9814a" opacity="0.4" />
                <path
                  d="M100 400 V220 A80 80 0 0 1 260 220 V400"
                  stroke="#1f4a3a"
                  strokeWidth="2"
                />
                <path
                  d="M160 400 V260 A40 40 0 0 1 200 260 V400"
                  stroke="#1f4a3a"
                  strokeWidth="1.5"
                />
                <path
                  d="M40 400 V160 A140 140 0 0 1 320 160 V400"
                  stroke="#1f4a3a"
                  strokeWidth="1.5"
                />
              </svg>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center relative z-10">
              {/* Left Copy */}
              <div>
                <p className="animate-hero-eyebrow text-[#b9814a] font-semibold tracking-widest text-xs uppercase mb-3">
                  THOUGHTFUL ADMISSION GUIDANCE
                </p>
                <h1 className="animate-hero-headline text-4xl sm:text-5xl lg:text-[68px] font-sans font-bold tracking-tight text-[#14261e] leading-[1.08]">
                  Find the college that{" "}
                  <span className="font-serif italic font-normal text-[#1f4a3a] relative inline-block">
                    shapes
                    <span className="animate-copper-underline absolute left-0 -bottom-1 w-full h-[2px] bg-[#b9814a] block" />
                  </span>{" "}
                  your future.
                </h1>
                <p className="animate-hero-paragraph text-[#4b5a51] text-base md:text-lg mt-5 mb-8 max-w-lg leading-relaxed">
                  Tell us what you want to study and your budget. We shortlist colleges that fit,
                  then guide you to admission.
                </p>
                <div className="animate-hero-buttons flex flex-col sm:flex-row gap-4">
                  <button
                    type="button"
                    className="hover-btn-lift home-primary-action"
                    onClick={() => startQuiz(false)}
                  >
                    <span>Help me find my college</span>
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
              <div className="home-hero-visual relative pb-10">
                <div className="animate-hero-photo home-hero-image rounded-[24px] overflow-hidden border border-[#dfe2d9] shadow-sm aspect-[4/3] relative bg-[#c9e4de]">
                  <img
                    src={graduationHeroImage}
                    alt="Graduates celebrating and throwing their graduation caps"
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
                  <p>More than a college.<br />A place to become.</p>
                </div>
              </div>
            </div>
          </section>

          {/* How it works Section */}
          <section
            className="border-y border-[#dfe2d9] bg-white py-16 px-5 md:px-12"
            aria-labelledby="how-it-works-title"
          >
            <div className="max-w-[1200px] mx-auto">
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
                  <article
                    key={number}
                    className="bg-[#f6f6f1] border border-[#dfe2d9] rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1.5 flex flex-col justify-between"
                  >
                    <div>
                      <span className="font-mono text-[#b9814a] font-semibold text-sm block mb-3">
                        {number}
                      </span>
                      <h3 className="text-lg font-semibold text-[#14261e] mb-2">{title}</h3>
                      <p className="text-[#4b5a51] text-sm leading-relaxed">{detail}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Counsellor support showcase */}
          <div className="counsellor-support-wrap">
            <div className="counsellor-support-panel">
              <div className="counsellor-support-copy">
                <p className="counsellor-support-kicker">
                  <span /> Personal support, across states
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
                <button type="button" className="counsellor-support-cta" onClick={() => talkToAdvisor()}>
                  Meet our counsellors <ArrowRight size={18} />
                </button>
              </div>

              <CounsellorCarousel />
            </div>
          </div>

          {/* Footer */}
          <footer className="border-t border-[#dfe2d9] bg-[#f6f6f1] py-8 px-5 md:px-12 max-w-[1200px] mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-[#4b5a51]">
            <span>Arthaprakriya Advisors LLP</span>
            <span>Personal guidance for better educational choices</span>
          </footer>
          </main>
        </div>
        <Dialog.Root open={homeGuidance !== null} onOpenChange={(open) => !open && setHomeGuidance(null)}>
          <Dialog.Portal>
            <Dialog.Overlay className="home-guidance-overlay" />
            <Dialog.Content className="home-guidance-modal" aria-describedby="home-guidance-description">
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
                  <button type="button" className="home-guidance-secondary">Maybe later</button>
                </Dialog.Close>
                <button type="button" className="home-guidance-primary" onClick={continueHomeAction}>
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

    return (
      <main className="quiz-shell">
        <section className="quiz-main">
          <header className="quiz-top">
            <BrandLockup compact onClick={goHome} />
            <div className="quiz-progress">
              <span>
                Step {step + 1} of {questions.length}
              </span>
              <div className="progress-track" aria-hidden="true">
                {questions.map((_, i) => (
                  <i key={i} className={i <= step ? "filled" : ""} />
                ))}
              </div>
            </div>
            <button type="button" className="exit-button" onClick={goHome}>
              <span>Save &amp; exit</span>
              <X size={17} />
            </button>
          </header>

          <div className="question-wrap">
            <p className="question-kicker">
              Question 0{step + 1} of 0{questions.length}
            </p>
            <h1 key={step}>{q.title}</h1>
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
              <details className="multi-select-dropdown">
                <summary>
                  <span>
                    {Array.isArray(active) && active.length > 0
                      ? active.join(", ")
                      : "Select up to 3 options"}
                  </span>
                  <ChevronDown size={18} aria-hidden="true" />
                </summary>
                <div className="multi-select-options">
                  {currentOptions.map((option) => {
                    const selected = isSelected(option);
                    return (
                      <button
                        type="button"
                        key={option}
                        className={selected ? "selected" : ""}
                        aria-pressed={selected}
                        onClick={() => selectOption(option)}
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
            ) : (
              <div
                className="option-grid"
                role={q.multi ? "group" : "radiogroup"}
                aria-label={q.title}
              >
                {currentOptions.map((option, index) => (
                  <button
                    type="button"
                    key={option}
                    className={`choice ${isSelected(option) ? "selected" : ""}`}
                    aria-pressed={isSelected(option)}
                    onClick={() => selectOption(option)}
                  >
                    <span className="choice-number">0{index + 1}</span>
                    <span className="choice-label">{option}</span>
                    <span className={`choice-check ${q.multi ? "multi" : ""}`} aria-hidden="true">
                      {isSelected(option) ? <Check size={14} /> : null}
                    </span>
                  </button>
                ))}
              </div>
            )}
            <div className="mobile-quiz-options">
              {q.multi ? (
                <details className="mobile-quiz-dropdown mobile-multi-dropdown">
                  <summary>
                    <span>
                      {Array.isArray(active) && active.length > 0
                        ? active.join(", ")
                        : "Select up to 3 options"}
                    </span>
                    <ChevronDown size={18} aria-hidden="true" />
                  </summary>
                  <div className="mobile-quiz-menu" role="group" aria-label={q.title}>
                    {currentOptions.map((option) => {
                      const selected = isSelected(option);
                      return (
                        <button
                          type="button"
                          key={option}
                          className={selected ? "selected" : ""}
                          aria-pressed={selected}
                          onClick={() => selectOption(option)}
                        >
                          <span>{option}</span>
                          <span className="mobile-quiz-check" aria-hidden="true">
                            {selected ? <Check size={15} /> : null}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </details>
              ) : (
                <details className="mobile-quiz-dropdown">
                  <summary>
                    <span className={typeof active === "string" && active ? "" : "placeholder"}>
                      {typeof active === "string" && active
                        ? active
                        : "Select an option"}
                    </span>
                    <ChevronDown size={18} aria-hidden="true" />
                  </summary>
                  <div className="mobile-quiz-menu" role="listbox" aria-label={q.title}>
                    {currentOptions.map((option) => (
                      <button
                        type="button"
                        role="option"
                        aria-selected={active === option}
                        key={option}
                        className={active === option ? "selected" : ""}
                        onClick={(event) => {
                          selectOption(option);
                          event.currentTarget.closest("details")?.removeAttribute("open");
                        }}
                      >
                        <span>{option}</span>
                        {active === option ? <Check size={16} aria-hidden="true" /> : null}
                      </button>
                    ))}
                  </div>
                </details>
              )}
            </div>
            {step === 2 && (
              <div className="qualification-extra" style={{ marginTop: "1rem" }}>
                <label htmlFor="location-city">
                  Preferred City or State <span>Optional</span>
                </label>
                <input
                  id="location-city"
                  value={locationCity}
                  onChange={(event) => setLocationCity(event.target.value)}
                  placeholder="e.g. Bengaluru, Pune, Mumbai, Delhi NCR"
                  maxLength={100}
                />
                <div
                  style={{
                    marginTop: "0.75rem",
                    display: "flex",
                    gap: "1rem",
                    alignItems: "center",
                  }}
                >
                  <span style={{ fontSize: "13px", fontWeight: 500, color: "var(--muted-ink)" }}>
                    Open to relocating?
                  </span>
                  <button
                    type="button"
                    className={`button-secondary ${openToRelocating === "Yes" ? "selected" : ""}`}
                    style={{
                      padding: "0.25rem 0.75rem",
                      fontSize: "13px",
                      background: openToRelocating === "Yes" ? "var(--green)" : undefined,
                      color: openToRelocating === "Yes" ? "var(--white)" : undefined,
                    }}
                    onClick={() => setOpenToRelocating("Yes")}
                  >
                    Yes
                  </button>
                  <button
                    type="button"
                    className={`button-secondary ${openToRelocating === "No" ? "selected" : ""}`}
                    style={{
                      padding: "0.25rem 0.75rem",
                      fontSize: "13px",
                      background: openToRelocating === "No" ? "var(--green)" : undefined,
                      color: openToRelocating === "No" ? "var(--white)" : undefined,
                    }}
                    onClick={() => setOpenToRelocating("No")}
                  >
                    No
                  </button>
                </div>
              </div>
            )}
            {step === 3 && (
              <div className="qualification-extra" style={{ marginTop: "1rem" }}>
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
                <label htmlFor="score-rank" style={{ marginTop: "0.75rem" }}>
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
            <div className="quiz-controls">
              <button
                type="button"
                className="back-button"
                onClick={() => (step === 0 ? goHome() : setStep(step - 1))}
              >
                <ArrowLeft size={16} /> Back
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
                {step === questions.length - 1 ? "See my matches" : "Continue"}{" "}
                <ArrowRight size={16} />
              </button>
            </div>
          </div>

          <div className="quiz-bottom">
            <span>Your preferences remain private</span>
            <button type="button" onClick={() => talkToAdvisor()}>
              Need help? Talk to an advisor
            </button>
          </div>
        </section>

        <aside className="quiz-aside">
          <AsideReel />
          <div className="aside-shade" />
          <div className="aside-copy">
            <h2>{q.aside}</h2>
            <p>A calmer, clearer way to shortlist institutions where you can thrive.</p>
          </div>
        </aside>
      </main>
    );
  }

  if (screen === "loading") {
    return (
      <main className="loading-screen">
        <img
          className="loading-background-video"
          src={questionPoster}
          alt=""
          width={800}
          height={533}
        />
        <div className="loading-video-overlay" aria-hidden="true" />
        <div className="loading-brand">
          <span className="loading-brand-mark" aria-hidden="true">
            <ButterflyLogo size={24} />
          </span>
          <span className="loading-brand-copy">
            <strong>Arthaprakriya</strong>
            <small>Advisors LLP</small>
          </span>
        </div>
        <div className="loading-center">
          <div className="orbit" aria-hidden="true">
            <span />
            <span />
            <span />
            <GraduationCap size={27} />
          </div>
          <p className="eyebrow">Building your shortlist</p>
          <h1>
            Finding your
            <br />
            <em>college matches.</em>
          </h1>
          <p>Comparing your goals, budget, and preferred locations.</p>
          <div className="loading-progress" aria-hidden="true">
            <i />
          </div>
          <div className="loading-message" role="status" aria-live="polite">
            {loadMessages[loadingLine]}
          </div>
        </div>
      </main>
    );
  }

  if (screen === "results") {
    const preferenceCount = Object.keys(answers).length + (preferredSubject.trim() ? 1 : 0);

    return (
      <div className={`page-shell ${comparedColleges.length ? "has-compare-tray" : ""}`}>
        {renderStickyHeader()}
        <main className="results-shell">
          <div className="results-heading">
            <div>
              <p className="eyebrow">
                <CheckCircle2 size={14} /> Personalized shortlist ready
              </p>
              <h1>
                Your college matches
                <br />
                <em>are ready.</em>
              </h1>
              <p>
                Ranked from your responses across programme fit, campus setting, and annual tuition
                range.
              </p>
            </div>
            <div className="match-summary">
              <div className="match-summary-icon" aria-hidden="true">
                  <SlidersHorizontal size={17} />
              </div>
              <div>
                <strong>{preferenceCount} preferences applied</strong>
                <small>Sample profiles for discovery guidance</small>
              </div>
              <button
                type="button"
                className="button-secondary refine-btn"
                onClick={() => startQuiz(true)}
              >
                Refine <ArrowRight size={14} />
              </button>
            </div>
          </div>

          <div className="section-meta-bar">
            <span>Recommended institutions</span>
            <span>{matchedColleges.length} matches</span>
          </div>

          <section className="college-grid">
            {matchedColleges.map((college) => {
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
                    <span className="match-badge">{college.match} match</span>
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
                    <p className="college-tag">{college.tag}</p>
                    <h2>{college.name}</h2>
                    <div className="college-meta">
                      <span>
                        <MapPin size={14} />
                        {college.location}
                      </span>
                      <span>
                        <BookOpen size={14} />
                        {college.course}
                      </span>
                    </div>
                    <div className="college-bottom">
                      <button
                        type="button"
                        className="college-show-more"
                        onClick={() => openDetails(college.id, "results")}
                        aria-label={`Show more about ${college.name}`}
                      >
                        <span>Show more</span>
                        <ArrowUpRight size={16} />
                      </button>
                    </div>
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

          <div className="results-foot">
            <span>Illustrative sample profiles · Fees are approximate</span>
            <button type="button" className="button-primary" onClick={() => openDirectory(false)}>
              Browse all colleges <ArrowRight size={15} />
            </button>
          </div>
        </main>

        {renderCompareTray()}
        {compareModal}
      </div>
    );
  }

  if (screen === "directory") {
    return (
      <div className={`page-shell ${comparedColleges.length ? "has-compare-tray" : ""}`}>
        {renderStickyHeader()}
        <main className="directory-shell">
          <section className="directory-heading">
            <p className="eyebrow">Explore at your own pace</p>
            <h1>
              Find a place to
              <br />
              <em>call your own.</em>
            </h1>
            <p>
              Search and filter institutions by city, study area, or your saved shortlist to compare
              programmes and tuition.
            </p>
          </section>

          <div className="directory-tools">
            <label className="search-field">
              <Search size={17} />
              <input
                ref={searchInputRef}
                aria-label="Search colleges or courses"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search colleges, courses, or cities"
              />
              <kbd>⌘K</kbd>
            </label>
            <FilterDropdown
              ariaLabel="Filter by location"
              value={locationFilter}
              options={locations}
              onChange={setLocationFilter}
            />
            <FilterDropdown
              ariaLabel="Filter by discipline"
              value={disciplineFilter}
              options={disciplines}
              onChange={setDisciplineFilter}
            />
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

          <section className="directory-list">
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
                return (
                  <article className="directory-row" key={college.id}>
                    <img
                      src={college.image}
                      alt={`${college.name} campus`}
                      loading="lazy"
                      width={500}
                      height={333}
                      referrerPolicy="no-referrer"
                    />
                    <div className="directory-name">
                      <span className="directory-meta-line">
                        {college.location} · {college.discipline}
                      </span>
                      <h2>{college.name}</h2>
                      <small>{college.course}</small>
                    </div>
                    <div className="directory-row-actions">
                      <button
                        type="button"
                        className={`row-icon-btn ${isCompared ? "active" : ""}`}
                        aria-label={
                          isCompared
                            ? `Remove ${college.name} from compare`
                            : `Add ${college.name} to compare`
                        }
                        aria-pressed={isCompared}
                        onClick={() => toggleCompare(college.id)}
                      >
                        <Scale size={16} />
                      </button>
                      <button
                        type="button"
                        className={`row-icon-btn ${isSaved ? "saved" : ""}`}
                        aria-label={isSaved ? `Unsave ${college.name}` : `Save ${college.name}`}
                        aria-pressed={isSaved}
                        onClick={() => toggleSaved(college.id)}
                      >
                        <Heart size={16} fill={isSaved ? "currentColor" : "none"} />
                      </button>
                      <button
                        type="button"
                        className="arrow-link"
                        onClick={() => openDetails(college.id, "directory")}
                        aria-label={`Explore ${college.name}`}
                      >
                        <ArrowUpRight size={19} />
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

          <button type="button" className="directory-quiz" onClick={() => startQuiz(false)}>
            <span className="directory-quiz-copy">
              <Sparkles size={17} />
              <span>Prefer personalized recommendations based on your goals?</span>
            </span>
            <span className="directory-quiz-cta">
              Start your discovery <ArrowRight size={14} />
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
          <button type="button" className="back-button" onClick={() => setScreen(returnScreen)}>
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
              onClick={() => talkToAdvisor(college.name)}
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
                      talkToAdvisor(targetName);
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
