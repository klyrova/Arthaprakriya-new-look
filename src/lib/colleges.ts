import campusAsset from "@/assets/college-campus.webp.asset.json";
import campusBusinessImg from "@/assets/images/campus_business_pune_1797438692207.webp";
import campusDesignImg from "@/assets/images/campus_design_mumbai_1797438694022.webp";
import campusLawImg from "@/assets/images/campus_law_delhi_1797438694200.webp";
import campusMedicalImg from "@/assets/images/campus_medical_chennai_1797438694998.webp";
import campusTechImg from "@/assets/images/campus_tech_bengaluru_1797438692432.webp";
import galleryCampusBuildingImg from "@/assets/images/gallery_campus_building_1797509439949.webp";
import galleryCollegeLibraryImg from "@/assets/images/gallery_college_library_1797509439675.webp";
import galleryComputerLabImg from "@/assets/images/gallery_computer_lab_1797509439022.webp";
import galleryCulturalEventImg from "@/assets/images/gallery_cultural_event_1797509439247.webp";
import questionSaad73 from "@/assets/question-35487173.jpg";
import questionSaad74 from "@/assets/question-35487173.jpg";
import questionGeorge from "@/assets/question-35487173.jpg";
import questionNowrin from "@/assets/question-35487173.jpg";

export type QuizQuestion = {
  title: string;
  description: string;
  aside: string;
  options: string[];
  images: string[];
  multi?: boolean;
};

export type GalleryPhoto = {
  src: string;
  label: string;
  caption: string;
};

export type CollegeProfile = {
  id: string;
  name: string;
  city: string;
  location: string;
  discipline: string;
  course: string;
  fee: string;
  annualFeeLakhs: number;
  duration: string;
  accreditation: string;
  highlights: string[];
  overview: string;
  defaultTag: string;
  baseScore: number;
  image: string;
  website: string;
  gallery: GalleryPhoto[];
};

export type MatchedCollege = CollegeProfile & {
  match: string;
  matchScore: number;
  tag: string;
};

export const supportedRegionOptions = [
  "Andhra Pradesh",
  "Bengaluru, Karnataka",
  "Chennai, Tamil Nadu",
];

export const courseOptionsByStream: Record<string, string[]> = {
  "Engineering & Technology": [
    "B.E. / B.Tech – Computer Science & Engineering",
    "B.E. / B.Tech – AI, Data Science & Machine Learning",
    "B.E. / B.Tech – Electronics & Communication",
    "B.E. / B.Tech – Mechanical Engineering",
    "B.E. / B.Tech – Civil Engineering",
    "B.E. / B.Tech – Electrical & Electronics",
    "B.Arch (Architecture)",
    "M.Tech / M.E.",
    "Diploma in Engineering",
    "Other",
  ],
  "Medical & Health Sciences": [
    "MBBS",
    "BDS (Dental)",
    "BAMS / BHMS (Ayurveda / Homeopathy)",
    "B.Sc Nursing",
    "B.Pharm / Pharm.D",
    "BPT (Physiotherapy)",
    "B.Sc Allied Health (Radiology, Lab Technology, etc.)",
    "MD / MS / MDS (Postgraduate)",
    "Other",
  ],
  "Business & Management": [
    "BBA",
    "BBA (Digital Marketing / Business Analytics)",
    "B.Com (General / Honours)",
    "BMS / Integrated BBA-MBA",
    "MBA / PGDM",
    "Hotel Management / Hospitality",
    "Executive MBA",
    "Other",
  ],
};

export const questions: QuizQuestion[] = [
  {
    title: "What would you like to study? (Stream)",
    description: "Choose the stream that aligns with your career aspirations.",
    aside: "Discover your stream. Build your future.",
    options: ["Engineering & Technology", "Medical & Health Sciences", "Business & Management"],
    images: [questionSaad73, questionGeorge],
  },
  {
    title: "Which course are you interested in?",
    description: "Select your specific course of interest.",
    aside: "Specialized courses for targeted careers.",
    options: [], // Dynamically populated based on Q1
    images: [questionSaad74, questionNowrin],
  },
  {
    title: "Where would you prefer to study? (Location)",
    description: "Choose your preferred region or study destination.",
    aside: "The right opportunity, in the right location.",
    options: supportedRegionOptions,
    images: [questionGeorge, questionNowrin],
  },
  {
    title: "What is your current academic qualification?",
    description: "Help us understand your education background.",
    aside: "Every academic journey has a starting point.",
    options: [
      "10th Pass (SSLC / Class 10)",
      "12th / PUC – Science (PCM)",
      "12th / PUC – Science (PCB)",
      "12th / PUC – Science (PCMB)",
      "12th / PUC – Commerce",
      "12th / PUC – Arts / Humanities",
      "Diploma",
      "Bachelor's Degree (pursuing / completed)",
      "Master's Degree",
      "Other",
    ],
    images: [questionSaad73, questionSaad74],
  },
  {
    title: "What matters most when choosing your college? (Select up to 3)",
    description: "Select up to 3 factors that matter most to you.",
    aside: "Choose what matters most for your future.",
    options: [
      "Academic reputation & rankings (NIRF, NAAC, NBA accreditation)",
      "Placement record & average salary package",
      "Affordable fees / scholarships available",
      "Campus infrastructure & labs",
      "Faculty quality & research opportunities",
      "Internship & industry exposure",
      "Hospital attachment & clinical training (Medical)",
      "Hostel & campus facilities",
      "Location & safety",
      "Admission chances based on my score / rank",
      "International exposure & exchange programs",
      "Startup & entrepreneurship support",
    ],
    images: [questionGeorge, questionNowrin],
    multi: true,
  },
];

const sampleCampusGallery: GalleryPhoto[] = [
  {
    src: galleryCampusBuildingImg,
    label: "Campus building",
    caption: "Main academic courtyard and sunlit walkways",
  },
  {
    src: galleryComputerLabImg,
    label: "Computer lab",
    caption: "Daylit workstations and hands-on learning spaces",
  },
  {
    src: galleryCollegeLibraryImg,
    label: "College library",
    caption: "Quiet reading halls, study tables, and reference stacks",
  },
  {
    src: galleryCulturalEventImg,
    label: "Cultural event",
    caption: "Student performances and campus festival gatherings",
  },
];

const allCollegeProfiles: CollegeProfile[] = [
  {
    id: "atria-bengaluru",
    name: "Atria Institute of Technology",
    city: "Bengaluru",
    location: "Bengaluru, Karnataka",
    discipline: "Engineering & Technology",
    course: "B.E. Computer Science & Engineering",
    fee: "₹2.4L / year",
    annualFeeLakhs: 2.4,
    duration: "4 years · Full-time",
    accreditation: "NAAC Accredited · Autonomous",
    highlights: ["Career opportunities", "Location & commute", "Affordable fees"],
    overview:
      "A technology-focused campus in North Bengaluru offering project-led undergraduate engineering tracks with industry lab partnerships.",
    defaultTag: "Strong course fit",
    baseScore: 76,
    image: campusTechImg,
    website: "https://www.atria.edu",
    gallery: sampleCampusGallery,
  },
  {
    id: "pinnacle-pune",
    name: "Pinnacle School of Business",
    city: "Pune",
    location: "Pune, Maharashtra",
    discipline: "Business & Management",
    course: "BBA — Business Analytics & Finance",
    fee: "₹3.8L / year",
    annualFeeLakhs: 3.8,
    duration: "3 years · Full-time",
    accreditation: "UGC Recognised · Case-Method Curriculum",
    highlights: ["Career opportunities", "Academic reputation", "Campus life"],
    overview:
      "An undergraduate management school in Pune combining quantitative analytics, corporate internships, and residential campus mentorship.",
    defaultTag: "Career focused",
    baseScore: 75,
    image: campusBusinessImg,
    website: "",
    gallery: sampleCampusGallery,
  },
  {
    id: "meridian-mumbai",
    name: "Meridian University of Design & Tech",
    city: "Mumbai",
    location: "Mumbai, Maharashtra",
    discipline: "Design & Creative Arts",
    course: "B.Des — Communication & Product Design",
    fee: "₹4.6L / year",
    annualFeeLakhs: 4.6,
    duration: "4 years · Studio-based",
    accreditation: "Studio Accredited · Portfolio Intake",
    highlights: ["Campus life", "Career opportunities", "Scholarships & aid"],
    overview:
      "A contemporary studio university in Mumbai blending interaction design, prototyping workshops, and critique-led mentorship.",
    defaultTag: "Studio mentorship",
    baseScore: 74,
    image: campusDesignImg,
    website: "",
    gallery: sampleCampusGallery,
  },
  {
    id: "kaveri-chennai",
    name: "Kaveri Institute of Health Sciences",
    city: "Chennai",
    location: "Chennai, Tamil Nadu",
    discipline: "Medical & Health Sciences",
    course: "B.Sc. Allied Health & Clinical Research",
    fee: "₹3.2L / year",
    annualFeeLakhs: 3.2,
    duration: "4 years · Clinical Rotations",
    accreditation: "Teaching Hospital Affiliated",
    highlights: ["Academic reputation", "Career opportunities", "Scholarships & aid"],
    overview:
      "A clinical sciences campus in Chennai paired with a multi-specialty teaching hospital for early hands-on patient care training.",
    defaultTag: "Clinical training",
    baseScore: 74,
    image: campusMedicalImg,
    website: "",
    gallery: sampleCampusGallery,
  },
  {
    id: "indraprastha-delhi",
    name: "Indraprastha School of Law & Policy",
    city: "Delhi NCR",
    location: "Delhi NCR",
    discipline: "Law & Public Policy",
    course: "B.A. LL.B. (Hons.) Integrated",
    fee: "₹2.9L / year",
    annualFeeLakhs: 2.9,
    duration: "5 years · Integrated",
    accreditation: "BCI Approved · Moot Court Society",
    highlights: ["Academic reputation", "Affordable fees", "Career opportunities"],
    overview:
      "An integrated law and public policy institution in Delhi NCR known for constitutional moot courts, legal aid clinics, and judicial prep.",
    defaultTag: "Academic depth",
    baseScore: 75,
    image: campusLawImg,
    website: "",
    gallery: sampleCampusGallery,
  },
  {
    id: "nalanda-bengaluru",
    name: "Nalanda College of Liberal Arts",
    city: "Bengaluru",
    location: "Bengaluru, Karnataka",
    discipline: "Arts & Humanities",
    course: "B.A. (Hons.) Economics & Psychology",
    fee: "₹1.8L / year",
    annualFeeLakhs: 1.8,
    duration: "3 years · Honours",
    accreditation: "NAAC A+ · Research Seminars",
    highlights: ["Affordable fees", "Campus life", "Scholarships & aid"],
    overview:
      "An interdisciplinary humanities and social sciences college offering small seminar cohorts, research fellowships, and merit scholarships.",
    defaultTag: "Within budget",
    baseScore: 73,
    image: campusAsset.url,
    website: "",
    gallery: sampleCampusGallery,
  },
];

export const colleges = allCollegeProfiles.filter((college) => {
  const location = `${college.city}, ${college.location}`.toLowerCase();
  return (
    location.includes("andhra pradesh") ||
    (location.includes("bengaluru") && location.includes("karnataka")) ||
    (location.includes("chennai") && location.includes("tamil nadu"))
  );
});

function matchesBudget(annualFeeLakhs: number, budgetChoice: string | undefined): boolean {
  if (!budgetChoice || budgetChoice === "I’m still exploring") return true;
  if (budgetChoice === "Under ₹2 lakh") return annualFeeLakhs <= 2.1;
  if (budgetChoice === "₹2–5 lakh") return annualFeeLakhs >= 1.8 && annualFeeLakhs <= 5.2;
  if (budgetChoice === "₹5–10 lakh") return annualFeeLakhs <= 10;
  return true;
}

export function getPersonalizedMatches(
  answers: Record<number, string | string[]>,
  preferredSubject: string,
): MatchedCollege[] {
  const stream = typeof answers[0] === "string" ? answers[0] : undefined;
  const course = typeof answers[1] === "string" ? answers[1] : undefined;
  const locationPref = typeof answers[2] === "string" ? answers[2] : undefined;
  const priorities = Array.isArray(answers[4]) ? answers[4] : [];
  const subjectNeedle = preferredSubject.trim().toLowerCase();

  const scored = colleges.map((college) => {
    let score = college.baseScore;
    let reason = college.defaultTag;

    if (stream && college.discipline === stream) {
      score += 15;
      reason = "Strong stream fit";
    }

    if (
      course &&
      college.course.toLowerCase().includes(course.toLowerCase().split("–")[0]?.trim() ?? "")
    ) {
      score += 8;
      reason = "Matches chosen course";
    }

    if (
      locationPref &&
      (college.city.toLowerCase().includes(locationPref.toLowerCase()) ||
        college.location.toLowerCase().includes(locationPref.toLowerCase()))
    ) {
      score += 10;
      reason = `Located in ${locationPref}`;
    }

    const matchedPriorities = priorities.filter((priority) =>
      college.highlights.some((h) =>
        priority.toLowerCase().includes(h.toLowerCase().split(" ")[0] ?? ""),
      ),
    );
    score += Math.min(matchedPriorities.length * 2, 6);
    if (matchedPriorities.length > 0 && reason === college.defaultTag) {
      reason = matchedPriorities[0] ?? college.defaultTag;
    }

    if (
      subjectNeedle &&
      `${college.course} ${college.discipline} ${college.overview}`
        .toLowerCase()
        .includes(subjectNeedle)
    ) {
      score += 3;
      reason = "Matches your subject";
    }

    const capped = Math.min(97, Math.max(72, score));
    return {
      ...college,
      matchScore: capped,
      match: `${capped}%`,
      tag: reason,
    };
  });

  return scored.sort((a, b) => b.matchScore - a.matchScore).slice(0, 4);
}
