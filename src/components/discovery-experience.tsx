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
  Scale,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

import campusVideoPosterAsset from "@/assets/campus-students-walking-poster.webp.asset.json";
import campusVideoAsset from "@/assets/campus-students-walking.mp4.asset.json";
import campusAsset from "@/assets/college-campus.webp.asset.json";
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

const locations = ["All locations", "Bengaluru", "Pune", "Mumbai", "Chennai", "Delhi NCR"];
const disciplines = [
  "All disciplines",
  "Engineering & Technology",
  "Business & Management",
  "Medicine & Healthcare",
  "Design & Creative Arts",
  "Law & Public Policy",
  "Arts & Humanities",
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

// The quiz's right-hand panel plays a campus video first, then local photos that drift and cross-fade.
function AsideReel({ images, playing }: { images: string[]; playing: boolean }) {
  const [index, setIndex] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const total = images.length + 1;
  const onVideo = index === 0;

  useEffect(() => {
    const video = videoRef.current;
    if (!playing) {
      video?.pause();
      return;
    }
    if (onVideo) {
      video?.play().catch(() => undefined);
      const fallback = window.setTimeout(() => setIndex(1), 12000);
      return () => window.clearTimeout(fallback);
    }
    const timeout = window.setTimeout(() => {
      const nextIndex = (index + 1) % total;
      if (nextIndex === 0 && video) video.currentTime = 0;
      setIndex(nextIndex);
    }, 6000);
    return () => window.clearTimeout(timeout);
  }, [playing, onVideo, index, total]);

  return (
    <div className={`aside-reel ${playing ? "" : "paused"}`}>
      <video
        ref={videoRef}
        className={onVideo ? "active" : ""}
        src={campusVideoAsset.url}
        poster={campusVideoPosterAsset.url}
        muted
        playsInline
        preload="auto"
        aria-label="Students walking through a university campus"
        onEnded={() => setIndex(1)}
      />
      {images.map((src, i) => (
        <img
          key={`${src}-${i}`}
          src={src}
          alt=""
          loading="lazy"
          referrerPolicy="no-referrer"
          className={`${i + 1 === index ? "active" : ""} ${i % 2 === 0 ? "drift-a" : "drift-b"}`}
        />
      ))}
    </div>
  );
}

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
  const [loadingLine, setLoadingLine] = useState(0);
  const [reelPlaying, setReelPlaying] = useState(false);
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

  useEffect(() => {
    setReelPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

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
              onClick={() => startQuiz(false)}
            >
              Find matches
            </button>
            <button
              type="button"
              className={`nav-link ${activeNav === "colleges" ? "active" : ""}`}
              onClick={() => openDirectory(false)}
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
                onClick={() => startQuiz(false)}
              >
                <span>Help me find my college</span>
                <ArrowRight size={16} />
              </button>
              <button
                type="button"
                className={activeNav === "colleges" ? "active" : ""}
                onClick={() => openDirectory(false)}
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
      </header>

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
                    <dt>Est. annual tuition</dt>
                    <dd>{college.fee}</dd>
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
                    onClick={() => openDirectory(false)}
                  >
                    <span>Explore colleges</span>
                    <ArrowUpRight size={18} />
                  </button>
                </div>
              </div>

              {/* Right Photo & Floating Card */}
              <div className="relative">
                <div className="animate-hero-photo rounded-[24px] overflow-hidden border border-[#dfe2d9] shadow-sm aspect-[4/3] relative bg-[#c9e4de]">
                  <img
                    src={campusAsset.url}
                    alt="Students walking through a contemporary university campus"
                    width={1280}
                    height={800}
                    fetchPriority="high"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  {/* Floating quote card */}
                  <div className="animate-floating-quote absolute -bottom-6 left-6 z-10 bg-white rounded-2xl p-5 shadow-xl border border-[#dfe2d9] max-w-[300px]">
                    <p className="font-serif italic text-lg text-[#1f4a3a] leading-snug">
                      More than a college. A place to become.
                    </p>
                  </div>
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
          <div className="max-w-[1200px] mx-auto px-5 md:px-12 my-16">
            <div className="bg-[#1f4a3a] text-white rounded-[24px] p-8 md:p-12 relative overflow-hidden shadow-sm">
              <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-8 lg:gap-12 items-center">
                <div>
                  <p className="text-[#d9b989] text-xs font-semibold tracking-[0.18em] uppercase mb-3">
                    Personal support, across states
                  </p>
                  <h3 className="text-3xl md:text-4xl font-serif mb-4">
                    Caring counsellors for every step
                  </h3>
                  <p className="text-white/80 text-sm md:text-base leading-relaxed max-w-lg">
                    Get clear, personal guidance from counsellors who understand local admissions
                    and institutions.
                  </p>
                  <div className="mt-6 inline-flex items-end gap-3 border-t border-white/20 pt-5">
                    <strong className="text-4xl font-serif leading-none">500+</strong>
                    <span className="text-sm text-white/75 pb-1">happy students guided</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    ["KA", "Karnataka", "Counsellor"],
                    ["MH", "Maharashtra", "Counsellor"],
                    ["TN", "Tamil Nadu", "Counsellor"],
                  ].map(([initials, state, role]) => (
                    <article
                      key={state}
                      className="rounded-2xl bg-white/[0.08] border border-white/15 p-4 min-h-[170px] flex flex-col"
                    >
                      <div className="w-14 h-14 rounded-full bg-[#f0d6ad] text-[#1f4a3a] grid place-items-center text-lg font-bold border-2 border-white/70">
                        {initials}
                      </div>
                      <div className="mt-auto pt-5">
                        <p className="font-semibold text-base">{role}</p>
                        <p className="text-sm text-white/70">{state}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <footer className="border-t border-[#dfe2d9] bg-[#f6f6f1] py-8 px-5 md:px-12 max-w-[1200px] mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-[#4b5a51]">
            <span>Arthaprakriya Advisors LLP</span>
            <span>Personal guidance for better educational choices</span>
          </footer>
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
              <div className="course-select-wrap">
                <label htmlFor="course-select">{step === 1 ? "Course" : "Selection"}</label>
                <select
                  id="course-select"
                  className="course-select"
                  value={typeof active === "string" ? active : ""}
                  onChange={(event) => {
                    if (event.target.value) selectOption(event.target.value);
                  }}
                >
                  <option value="" disabled>
                    {step === 1 ? "Select a course" : "Select one option"}
                  </option>
                  {currentOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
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

        <aside className="quiz-aside" key={step}>
          <AsideReel images={q.images} playing={reelPlaying} />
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
        <div className="loading-brand">
          <span className="brand-mark" aria-hidden="true">
            <ButterflyLogo size={18} />
          </span>
          <span>Arthaprakriya</span>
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
                <Sparkles size={17} />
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
                      <div>
                        <small>Est. annual tuition</small>
                        <strong>{college.fee}</strong>
                      </div>
                      <button
                        type="button"
                        className="arrow-link"
                        onClick={() => openDetails(college.id, "results")}
                        aria-label={`View ${college.name}`}
                      >
                        <ArrowUpRight size={18} />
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
            <label className="filter-select">
              <select
                aria-label="Filter by location"
                value={locationFilter}
                onChange={(event) => setLocationFilter(event.target.value)}
              >
                {locations.map((location) => (
                  <option key={location}>{location}</option>
                ))}
              </select>
              <ChevronDown size={15} />
            </label>
            <label className="filter-select">
              <select
                aria-label="Filter by discipline"
                value={disciplineFilter}
                onChange={(event) => setDisciplineFilter(event.target.value)}
              >
                {disciplines.map((discipline) => (
                  <option key={discipline}>{discipline}</option>
                ))}
              </select>
              <ChevronDown size={15} />
            </label>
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
              visibleColleges.map((college) => {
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
                    <div className="directory-fee">
                      <span>Est. annual tuition</span>
                      <strong>{college.fee}</strong>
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
              <span>Estimated annual tuition</span>
              <strong>{college.fee}</strong>
              <small>Illustrative sample fee</small>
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
