import { useState, useEffect, useRef } from "react";
import { Link, useSearchParams, useNavigate } from "react-router-dom";
import { ContactUsSection } from "@/components/common/ContactUsSection";
import {
  ArrowLeft,
  ArrowRight,
  Search,
  BookOpen,
  Filter,
  Compass,
  Sparkles,
  Printer,
  ExternalLink,
  Play,
  Pause,
  Headphones,
  Volume2,
  VolumeX,
  Calendar,
  X,
  MessageSquare,
  Lock,
  GraduationCap,
  Building2,
  Clock,
  IndianRupee,
  Zap,
  Phone,
  Gamepad2,
  Home,
  Route,
  ChevronDown,
  Trophy,
  CheckCircle2,
} from "lucide-react";
import { DEFAULT_CAREER_OPTIONS } from "@/lib/roadmap-data";
import { BookOnlineCounsellingModal } from "@/components/common/BookOnlineCounsellingModal";
import { CareerRoadmapModal } from "@/components/common/CareerRoadmapModal";
import { CAREER_ROADMAP_DATA } from "@/lib/career-roadmaps-data";
import { CAREER_GAMES } from "@/lib/career-game-data";
import {
  TELUGU_CAREER_MAP,
  TELUGU_CAREER_FILES,
  TELUGU_UI,
  TELUGU_CATEGORIES,
  CATEGORY_EN_TO_TE,
  CAREER_AUDIO_MAP,
} from "@/lib/career-translations-te";

import type { CareerRoadmap } from "@/components/common/CareerRoadmapModal";
import { StudentAuthGateModal } from "@/components/common/StudentAuthGateModal";
import { CareerSimulationModal } from "@/components/common/CareerSimulationModal";
import { AiCareerMentor } from "@/components/common/AiCareerMentor";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import {
  supabase,
  getStudentExplorerProfile,
  signOutStudent,
  StudentExplorerProfile,
  SchoolRecord,
  getVerifiedSchoolSession,
  verifySchoolId,
  setVerifiedSchoolSession,
} from "@/lib/supabase";
import type { User } from "@supabase/supabase-js";

interface CareerItem {
  id: string;
  label: string;
  icon: string;
  file: string;
  category: string;
  streamBadge: string;
  description: string;
}

const CATEGORY_MAP: Record<string, { category: string; streamBadge: string; description: string }> = {
  swe: {
    category: "Science (MPC / Engineering)",
    streamBadge: "MPC / B.Tech",
    description: "Software development, web/mobile apps, AI engineering, IIT/NIT entrance exams, tech stack specializations & salaries.",
  },
  engineer: {
    category: "Science (MPC / Engineering)",
    streamBadge: "MPC / Engineering",
    description: "Core engineering disciplines (Mechanical, Civil, Electrical), entrance gateways, lab skills, and public/private opportunities.",
  },
  architect: {
    category: "Science (MPC / Engineering)",
    streamBadge: "MPC / B.Arch",
    description: "Structural design, NATA & JEE Paper 2 requirements, portfolio preparation, and architecture firm progression.",
  },
  scientist: {
    category: "Science (MPC / Engineering)",
    streamBadge: "MPC / BiPC / Research",
    description: "Pure sciences, IISc/IISER/NISER pathways, CSIR/UGC-NET, laboratory fellowships, and global R&D institutions.",
  },
  doctor: {
    category: "Medical & Healthcare (BiPC)",
    streamBadge: "BiPC / MBBS",
    description: "NEET UG preparation, 5.5-year MBBS curriculum, residency, clinical PG specializations, and healthcare leadership.",
  },
  nurse: {
    category: "Medical & Healthcare (BiPC)",
    streamBadge: "BiPC / B.Sc Nursing",
    description: "Patient care diagnostics, hospital departments, government AIIMS exams, and international healthcare demand.",
  },
  pharmacist: {
    category: "Medical & Healthcare (BiPC)",
    streamBadge: "BiPC / MPC / B.Pharm",
    description: "Drug formulation, clinical pharmacology, pharmaceutical industry, quality control, and regulatory affairs.",
  },
  physiotherapy: {
    category: "Medical & Healthcare (BiPC)",
    streamBadge: "BiPC / BPT",
    description: "Musculoskeletal rehabilitation, sports team therapy, hospital clinics, and private physiotherapy practice.",
  },
  agri: {
    category: "Medical & Healthcare (BiPC)",
    streamBadge: "BiPC / B.Sc Agriculture",
    description: "Agronomy, farm tech, government agricultural officer exams, seed research, and rural banking specializations.",
  },
  ca: {
    category: "Commerce & Finance",
    streamBadge: "CEC / MEC / CA",
    description: "ICAI Foundation, Intermediate, Articleship, Auditing, Corporate Taxation, Financial Controller positions.",
  },
  bank: {
    category: "Commerce & Finance",
    streamBadge: "Any Degree / IBPS",
    description: "SBI & IBPS PO examination pattern, retail banking operations, credit management, and promotion ladders.",
  },
  mba: {
    category: "Commerce & Finance",
    streamBadge: "Any Degree / CAT",
    description: "CAT/XAT/GMAT, top IIMs, management consulting, product management, and corporate leadership roles.",
  },
  entrepreneur: {
    category: "Commerce & Finance",
    streamBadge: "Any Degree / Business",
    description: "Venture incubation, business model validation, seed funding, team scaling, and sustainable business management.",
  },
  ias: {
    category: "Civil Services & Defence",
    streamBadge: "Any Degree / UPSC CSE",
    description: "UPSC Civil Services examination, district administration, policy governance, and IAS officer career trajectory.",
  },
  ips: {
    category: "Civil Services & Defence",
    streamBadge: "Any Degree / UPSC CSE",
    description: "Law and order enforcement, police leadership, intelligence agencies (IB/RAW), and state/central police forces.",
  },
  police: {
    category: "Civil Services & Defence",
    streamBadge: "Intermediate / Degree / SI",
    description: "State Police SI & Constable recruitments, physical efficiency benchmarks, investigation methods, and department duty.",
  },
  army: {
    category: "Civil Services & Defence",
    streamBadge: "NDA / CDS / Army",
    description: "National Defence Academy, Combined Defence Services, officer commissioning, soldier recruitment rallies, and gallantry paths.",
  },
  "navy-airforce": {
    category: "Civil Services & Defence",
    streamBadge: "MPC / NDA / AFCAT",
    description: "Naval academy, Indian Air Force flying branch, AFCAT/INET selection, fighter pilot training, and technical logistics.",
  },
  lawyer: {
    category: "Civil Services & Defence",
    streamBadge: "CLAT / Any Degree / LLB",
    description: "CLAT examination, NLUs, corporate law firms, litigation practice in High Courts & Supreme Court, judiciary services.",
  },
  "govt-jobs": {
    category: "Civil Services & Defence",
    streamBadge: "Any Degree / SSC / RRB",
    description: "SSC CGL, Railway RRB, state PSC Group 1 & 2 examinations, job security, and public sector administrative positions.",
  },
  designer: {
    category: "Arts, Design & Media",
    streamBadge: "Any Stream / NID / UCEED",
    description: "Visual identity, UI/UX design, design thinking, NID/NIFT entrance, digital product agency careers.",
  },
  "interior-designer": {
    category: "Arts, Design & Media",
    streamBadge: "Any Stream / Interior Design",
    description: "Spatial aesthetics, architectural drafting, residential & commercial fitouts, material sourcing, and 3D rendering.",
  },
  fashion: {
    category: "Arts, Design & Media",
    streamBadge: "Any Stream / NIFT",
    description: "NIFT entrance, garment construction, fashion merchandising, export houses, and bespoke designer labels.",
  },
  journalist: {
    category: "Arts, Design & Media",
    streamBadge: "Any Stream / Mass Comm",
    description: "Investigative reporting, multimedia broadcasting, digital newsrooms, media ethics, and news editing.",
  },
  teacher: {
    category: "Arts, Design & Media",
    streamBadge: "B.Ed / TET / UGC-NET",
    description: "School teaching, D.Ed/B.Ed certification, State DSC/TET, university professorship, and coaching leadership.",
  },
  pilot: {
    category: "Aviation & Hospitality",
    streamBadge: "MPC / CPL Aviation",
    description: "Commercial Pilot License (CPL), DGCA theory exams, flying hours training, airline cadet programs, and captaincy.",
  },
  "air-hostess": {
    category: "Aviation & Hospitality",
    streamBadge: "Intermediate / Aviation",
    description: "Cabin safety protocols, in-flight passenger hospitality, domestic & international airline recruitment interviews.",
  },
  "hotel-management": {
    category: "Aviation & Hospitality",
    streamBadge: "NCHMCT JEE / Any Stream",
    description: "5-star luxury hotel operations, culinary arts, front office management, and global cruise hospitality.",
  },
  sports: {
    category: "Aviation & Hospitality",
    streamBadge: "Physical Education / Sports",
    description: "National tournaments, SAI coaching centers, sports quota public jobs, fitness training, and athletic management.",
  },
  chef: {
    category: "Aviation & Hospitality",
    streamBadge: "Any Stream / Culinary Arts",
    description: "Professional kitchen operations, culinary arts degrees, bakery & pastry specialization, food production, and executive chef progression.",
  },
  psychologist: {
    category: "Arts, Design & Media",
    streamBadge: "Any Stream / B.A / B.Sc Psychology",
    description: "Cognitive science, counselling, school & clinical psychology, research methodology, RCI regulations, and mental wellbeing pathways.",
  },
  "environmental-consultant": {
    category: "Science (MPC / Engineering)",
    streamBadge: "MPC / BiPC / Environmental Science",
    description: "Environmental Impact Assessment (EIA), pollution control, sustainability audits, biodiversity surveys, and environmental compliance roles.",
  },
  archaeologist: {
    category: "Arts, Design & Media",
    streamBadge: "Humanities / B.A Archaeology",
    description: "Historical excavation, material culture analysis, Archaeological Survey of India (ASI) positions, museum curation, and heritage preservation.",
  },
  nutritionist: {
    category: "Medical & Healthcare (BiPC)",
    streamBadge: "BiPC / B.Sc Nutrition & Dietetics",
    description: "Clinical nutrition, hospital dietetics, sports nutrition, community public health programs, and certified dietitian credentials.",
  },
  veterinarian: {
    category: "Medical & Healthcare (BiPC)",
    streamBadge: "BiPC / B.V.Sc & AH",
    description: "Animal healthcare, surgery, veterinary clinics, livestock & poultry farms, wildlife conservation, and government veterinary officer posts.",
  },
  beautician: {
    category: "Arts, Design & Media",
    streamBadge: "Any Stream / Cosmetology",
    description: "Skincare treatments, professional hair styling, bridal & event makeup artistry, salon management, and aesthetic studio ownership.",
  },
  "ai-scientist": {
    category: "Science (MPC / Engineering)",
    streamBadge: "MPC / B.Tech / M.S / Ph.D AI",
    description: "Foundational AI research, neural architecture design, Large Language Models (LLMs), machine learning algorithms, and deep learning R&D laboratories.",
  },
  "data-scientist": {
    category: "Science (MPC / Engineering)",
    streamBadge: "MPC / B.Tech CSE / Data Science",
    description: "Machine learning pipelines, predictive modeling, statistical computing, big data analytics, and decision intelligence across tech, healthcare, and finance.",
  },
  "robotics-engineer": {
    category: "Science (MPC / Engineering)",
    streamBadge: "MPC / B.Tech Robotics / Mechatronics",
    description: "Industrial robot design, autonomous navigation, embedded microcontrollers, computer vision, kinematics, and automation engineering for manufacturing and space.",
  },
  "forensic-scientist": {
    category: "Science (MPC / Engineering)",
    streamBadge: "Science (BiPC / MPC) / B.Sc Forensic Science",
    description: "Crime scene evidence analysis, DNA profiling, forensic toxicology, ballistic analysis, cyber forensics, and central/state forensic science laboratories (CFSL).",
  },
  horticulturist: {
    category: "Medical & Healthcare (BiPC)",
    streamBadge: "BiPC / B.Sc Horticulture",
    description: "Cultivation of high-yield fruits, vegetables, flowers, and medicinal plants, greenhouse technology, landscape architecture, and agri-business enterprises.",
  },
  stenographer: {
    category: "Commerce & Finance",
    streamBadge: "Any Stream + Shorthand Certification",
    description: "High-speed verbatim transcription, court reporting, parliamentary reporting, SSC Stenographer Grade C & D, and secretarial executive roles in government.",
  },
  astrophysicist: {
    category: "Science (MPC / Engineering)",
    streamBadge: "MPC / B.Sc / B.Tech / Ph.D",
    description: "Observational astronomy, theoretical astrophysics, planetary exploration, ISRO/NASA research programs, and deep space data analysis.",
  },
  "cyber-security": {
    category: "Science (MPC / Engineering)",
    streamBadge: "MPC / B.Tech CSE / IT",
    description: "Penetration testing, network security, ethical hacking, digital forensics, threat response, and critical infrastructure defense.",
  },
  "drone-pilot": {
    category: "Aviation & Hospitality",
    streamBadge: "Any Stream / DGCA Certified",
    description: "DGCA Remote Pilot Certification, commercial UAV operations, agricultural spraying, geographic surveying, aerial cinematography, and drone maintenance.",
  },
  epigraphist: {
    category: "Arts, Design & Media",
    streamBadge: "Humanities / B.A History",
    description: "Deciphering ancient stone and copper plate inscriptions, classical linguistics, Archaeological Survey of India (ASI) epigraphy branch, and historical chronology.",
  },
  "fitness-coach": {
    category: "Aviation & Hospitality",
    streamBadge: "Any Stream / B.P.Ed / Certified",
    description: "Exercise physiology, strength conditioning, functional training, gym management, celebrity personal training, and international fitness certifications.",
  },
  "food-safety-officer": {
    category: "Civil Services & Defence",
    streamBadge: "BiPC / B.Sc Food Tech / Chemistry",
    description: "FSSAI compliance enforcement, food adulteration inspection, laboratory testing, state civil supplies regulation, and public health standards.",
  },
  geneticist: {
    category: "Medical & Healthcare (BiPC)",
    streamBadge: "BiPC / B.Sc Genetics / Biotech",
    description: "DNA sequencing, gene editing (CRISPR), hereditary disease research, clinical genetics, agricultural biotechnology, and molecular biology.",
  },
  "income-tax-officer": {
    category: "Civil Services & Defence",
    streamBadge: "Any Degree / SSC CGL",
    description: "Central Board of Direct Taxes (CBDT), direct tax assessment, corporate investigation, anti-evasion raids, and central civil service career security.",
  },
  "railway-jobs": {
    category: "Civil Services & Defence",
    streamBadge: "10th / ITI / Diploma / Any Degree",
    description: "Assistant Loco Pilot (ALP), Station Master, Track Maintainer, Section Engineer, RRB examinations, and lifetime railway welfare benefits.",
  },
  "speech-pathologist": {
    category: "Medical & Healthcare (BiPC)",
    streamBadge: "BiPC / BASLP",
    description: "Speech impediment therapy, hearing rehabilitation, pediatric communication disorders, clinical audiology, and private clinic setup.",
  },
  "yoga-doctor": {
    category: "Medical & Healthcare (BiPC)",
    streamBadge: "BiPC / BNYS (5.5 Years)",
    description: "5.5-year medical degree in naturopathy, yogic therapeutics, lifestyle disease reversal, AYUSH government medical officer roles, and wellness centers.",
  },
  "business-analyst": {
    category: "Commerce & Finance",
    streamBadge: "Any Degree / B.Tech / BBA",
    description: "Business problem solving, data storytelling, requirements gathering, Agile sprints, SQL, and enterprise digital transformation.",
  },
  "financial-analyst": {
    category: "Commerce & Finance",
    streamBadge: "Commerce / CFA / MBA Finance",
    description: "Financial modeling, company valuation, stock market equity research, investment banking, and capital budgeting.",
  },
  "ms-masters": {
    category: "Science (MPC / Engineering)",
    streamBadge: "B.Tech / Degree / GRE / TOEFL",
    description: "Higher education abroad, GRE/IELTS/TOEFL preparation, statement of purpose (SOP), global university admissions, and international STEM careers.",
  },
  "not-decided": {
    category: "Self-Discovery & Exploration",
    streamBadge: "All Streams",
    description: "Comprehensive guide for undecided students: how to map natural strengths, evaluate career fit, and pick the right stream.",
  },
  other: {
    category: "Self-Discovery & Exploration",
    streamBadge: "All Streams",
    description: "Holistic self-evaluation guide for alternative, emerging, and cross-disciplinary careers.",
  },
};

const STREAM_CATEGORIES = [
  "All",
  "Science (MPC / Engineering)",
  "Medical & Healthcare (BiPC)",
  "Commerce & Finance",
  "Civil Services & Defence",
  "Arts, Design & Media",
  "Aviation & Hospitality",
] as const;

function MascotBackgroundAnimation({ onFinished }: { onFinished?: () => void }) {
  const [mounted, setMounted] = useState(true);
  const onFinishedRef = useRef(onFinished);
  onFinishedRef.current = onFinished;

  useEffect(() => {
    const timer = setTimeout(() => {
      setMounted(false);
      onFinishedRef.current?.();
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  if (!mounted) return null;

  return (
    <div
      className="fixed inset-0 z-40 pointer-events-none select-none flex items-center justify-center"
      style={{
        animation: "mascotPopupAndFade 2000ms cubic-bezier(0.16, 1, 0.3, 1) forwards",
      }}
    >
      <style>{`
        @keyframes mascotPopupAndFade {
          0% {
            opacity: 0;
            transform: scale(0.65) translateY(16px);
          }
          15% {
            opacity: 1;
            transform: scale(1.05) translateY(0);
          }
          25% {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
          75% {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
          95% {
            opacity: 0;
            transform: scale(0.9) translateY(-10px);
          }
          100% {
            opacity: 0;
            transform: scale(0.85) translateY(-16px);
            visibility: hidden;
          }
        }
      `}</style>
      <div className="w-56 h-56 sm:w-72 sm:h-72 md:w-80 md:h-80 flex items-center justify-center">
        <DotLottieReact
          src="/mascot.lottie"
          loop={false}
          autoplay
          className="w-full h-full object-contain drop-shadow-2xl"
        />
      </div>
    </div>
  );
}

export default function CareerReportsPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState("");
  const [language, setLanguage] = useState<"en" | "te">(() => {
    return (localStorage.getItem("wabi_career_portal_lang") as "en" | "te") || "en";
  });

  const handleLanguageChange = (lang: "en" | "te") => {
    setLanguage(lang);
    localStorage.setItem("wabi_career_portal_lang", lang);
  };

  const isTe = language === "te";

  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [showBookingPopup, setShowBookingPopup] = useState(false);
  const [popupVariationIndex, setPopupVariationIndex] = useState(0);
  const [roadmapCareer, setRoadmapCareer] = useState<CareerRoadmap | null>(null);
  const [isSimulationOpen, setIsSimulationOpen] = useState(false);
  const [popupCancelCount, setPopupCancelCount] = useState(0);
  const popupTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Student Auth Gate State (School Access, Google Sign-In & Profile Onboarding)
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [studentProfile, setStudentProfile] = useState<StudentExplorerProfile | null>(null);
  const [isAuthChecking, setIsAuthChecking] = useState(true);
  const [isSchoolModalOpen, setIsSchoolModalOpen] = useState(false);
  const [verifiedSchool, setVerifiedSchool] = useState<SchoolRecord | null>(() => {
    return getVerifiedSchoolSession();
  });

  // Check URL parameter for school_id (e.g. ?school=DPS101 or ?school_id=DPS101)
  useEffect(() => {
    const schoolParam = searchParams.get("school") || searchParams.get("school_id");
    if (schoolParam) {
      verifySchoolId(schoolParam).then((res) => {
        if (res.success && res.school) {
          setVerifiedSchool(res.school);
        }
      });
    }
  }, [searchParams]);

  // Check auth session & profile on mount and on auth state change
  useEffect(() => {
    let mounted = true;

    // 1. Check existing session
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!mounted) return;
      if (session?.user) {
        setCurrentUser(session.user);
        getStudentExplorerProfile({
          email: session.user.email,
          auth_user_id: session.user.id,
        }).then((prof) => {
          if (!mounted) return;
          if (prof) setStudentProfile(prof);
          setIsAuthChecking(false);
        });
      } else {
        // Check if cached student profile exists locally
        getStudentExplorerProfile().then((prof) => {
          if (!mounted) return;
          if (prof) setStudentProfile(prof);
          setIsAuthChecking(false);
        });
      }
    });

    // 2. Listen to auth state changes (e.g. after Google redirect)
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (!mounted) return;
      if (session?.user) {
        setCurrentUser(session.user);
        const prof = await getStudentExplorerProfile({
          email: session.user.email,
          auth_user_id: session.user.id,
        });
        if (mounted) {
          if (prof) setStudentProfile(prof);
          setIsAuthChecking(false);
        }
      } else {
        setCurrentUser(null);
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const isAccessGranted = Boolean(verifiedSchool && currentUser && studentProfile);

  const scheduleNextPopup = (delayMs: number) => {
    if (popupTimerRef.current) {
      clearTimeout(popupTimerRef.current);
    }
    popupTimerRef.current = setTimeout(() => {
      setPopupVariationIndex((prev) => prev + 1);
      setShowBookingPopup(true);
    }, delayMs);
  };

  // Initial popup appears after 20 seconds
  useEffect(() => {
    scheduleNextPopup(20000); // 20 seconds
    return () => {
      if (popupTimerRef.current) clearTimeout(popupTimerRef.current);
    };
  }, []);

  const handleDismissBookingPopup = () => {
    setShowBookingPopup(false);
    setPopupCancelCount((prev) => {
      const nextCount = prev + 1;
      // 1st cancel -> show after 1 minute (60,000 ms)
      // 2nd cancel onwards -> show after 2 minutes (120,000 ms)
      const nextDelay = nextCount === 1 ? 60000 : 120000;
      scheduleNextPopup(nextDelay);
      return nextCount;
    });
  };

  const handleOpenBookingModal = () => {
    setShowBookingPopup(false);
    setIsBookingModalOpen(true);
    scheduleNextPopup(120000);
  };

  const getBookingPopupContent = (careerName?: string, isTelugu?: boolean, index: number = 0) => {
    if (careerName) {
      const careerVariations = isTelugu
        ? [
            {
              tag: "AI & భవిష్యత్ అవకాశాలు",
              title: `${careerName} పై AI ప్రభావం ఎలా ఉంటుందో తెలుసుకోవాలనుకుంటున్నారా?`,
              desc: `రాబోయే కాలంలో AI కారణంగా ఈ రంగంలో ఏ మార్పులు వస్తాయో మా నిపుణులతో నేరుగా చర్చించండి.`,
              btn: "AI & భవిష్యత్తుపై మాట్లాడండి",
            },
            {
              tag: "ఎంట్రన్స్ & కాలేజీ రోడ్‌మ్యాప్",
              title: `${careerName} వైపు సరైన విద్యా మార్గం ఏది?`,
              desc: `10వ తరగతి తర్వాత ఏ గ్రూప్ ఎంచుకోవాలి, ఏ ప్రవేశ పరీక్షలు రాయాలో పూర్తి క్లారిటీ పొందండి.`,
              btn: "రోడ్‌మ్యాప్ ప్లాన్ చేసుకోండి",
            },
            {
              tag: "కెరీర్ ఫిట్ & ఆప్టిట్యూడ్",
              title: `${careerName} మీ అబ్బాయి/అమ్మాయికి సరిపోయే కెరీరా?`,
              desc: `వారి సహజ ప్రతిభ, పని విధానం మరియు భవిష్యత్ జీతాల అవకాశాలు ఈ వృత్తికి సరిపోతాయో లేదో తెలుసుకోండి.`,
              btn: "కెరీర్ ఫిట్ తెలుసుకోండి",
            },
            {
              tag: "బ్యాకప్ ప్లాన్స్ & సెక్యూరిటీ",
              title: `${careerName} తో పాటు సురక్షితమైన ప్లాన్-B కావాలా?`,
              desc: `ఒకే సబ్జెక్టులతో చేరగలిగే ఇతర అత్యుత్తమ ప్రత్యామ్నాయ కెరీర్లను సీనియర్ కౌన్సెలర్లతో తెలుసుకోండి.`,
              btn: "బ్యాకప్ ప్లాన్స్ తెలుసుకోండి",
            },
            {
              tag: "తల్లిదండ్రుల కోసం గైడెన్స్",
              title: `మీ పిల్లల భవిష్యత్తు కోసం ${careerName} కెరీర్ గురించి ఆలోచిస్తున్నారా?`,
              desc: `ఈ రంగంలో ఉద్యోగ భద్రత, కాలేజీ ఫీజులు మరియు దీర్ఘకాలిక ఎదుగుదలపై సీనియర్ కౌన్సెలర్లతో మాట్లాడండి.`,
              btn: "1-on-1 కౌన్సెలింగ్ బుక్ చేయండి",
            },
          ]
        : [
            {
              tag: "AI & Future World",
              title: `Want to know how AI impacts ${careerName}?`,
              desc: `Learn what skills and specializations are needed to stay ahead and future-proof in ${careerName}.`,
              btn: "Discuss AI & Future Impact",
            },
            {
              tag: "Entrance & College Pathway",
              title: `Unsure about the right pathway for ${careerName}?`,
              desc: `Get clarity on 11th-12th stream choice, required entrance exams, and premier college admissions.`,
              btn: "Map My Exact Pathway",
            },
            {
              tag: "Career Fit & Aptitude",
              title: `Is ${careerName} truly the best long-term fit?`,
              desc: `Validate natural aptitude, work lifestyle, and real income growth before committing years of study.`,
              btn: "Verify Career Fit",
            },
            {
              tag: "Smart Backup Options",
              title: `Need high-growth backup plans alongside ${careerName}?`,
              desc: `Discover safe, rewarding alternative careers sharing similar subjects to secure your child's future.`,
              btn: "Explore Backup Options",
            },
            {
              tag: "Parent Consultation & ROI",
              title: `Considering ${careerName} for your child's future?`,
              desc: `Get objective clarity on college costs, career stability, and roadmap planning with a senior counsellor.`,
              btn: "Book 1-on-1 Consultation",
            },
          ];
      return careerVariations[index % careerVariations.length];
    }

    // Generalized variations for lobby / all careers view
    const generalVariations = isTelugu
      ? [
          {
            tag: "10వ తరగతి తర్వాత గైడెన్స్",
            title: "MPC, BiPC లేదా కామర్స్ — ఏది ఎంచుకోవాలో తెలియడం లేదా?",
            desc: "మీ పిల్లల సహజ ప్రతిభ మరియు ఆసక్తుల ఆధారంగా 11వ తరగతిలో సరైన గ్రూప్‌ను ఎంచుకోండి.",
            btn: "స్ట్రీమ్ క్లారిటీ పొందండి",
          },
          {
            tag: "AI & భవిష్యత్ ఉద్యోగాలు",
            title: "AI యుగంలో ఏ కెరీర్‌లకు ఎక్కువ డిమాండ్ ఉండబోతోంది?",
            desc: "భవిష్యత్తులో స్థిరమైన, అత్యధిక వృద్ధిని ఇచ్చే కెరీర్ మార్గాలను మా నిపుణులతో తెలుసుకోండి.",
            btn: "భవిష్యత్ కెరీర్లు తెలుసుకోండి",
          },
          {
            tag: "50+ కెరీర్ల క్లారిటీ",
            title: "50కి పైగా కెరీర్లలో ఏది సరైనదో తేల్చుకోలేకపోతున్నారా?",
            desc: "కేవలం 20 నిమిషాల 1-on-1 కౌన్సెలింగ్‌తో మీ పిల్లలకి సరిపోయే టాప్ 3 కెరీర్లను గుర్తించండి.",
            btn: "కౌన్సెలర్‌తో మాట్లాడండి",
          },
          {
            tag: "వ్యక్తిగత 5-ఏళ్ల ప్రణాళిక",
            title: "మీ పిల్లల కోసం ప్రత్యేక 5-ఏళ్ల కెరీర్ రోడ్‌మ్యాప్ కావాలా?",
            desc: "టాప్ కాలేజీలు, ప్రవేశ పరీక్షలు మరియు బ్యాకప్ ఆప్షన్లతో కూడిన వ్యక్తిగత విద్యా ప్రణాళిక రూపొందించుకోండి.",
            btn: "రోడ్‌మ్యాప్ రూపొందించండి",
          },
          {
            tag: "తల్లిదండ్రుల కోసం మార్గదర్శనం",
            title: "10వ తరగతి తర్వాత మీ పిల్లల భవిష్యత్తు గురించి ఆలోచిస్తున్నారా?",
            desc: "వారి ప్రతిభకు సరిపోయే సరైన గ్రూప్, టాప్ కాలేజీలు మరియు కెరీర్ అవకాశాలపై నిపుణుల సలహాలు పొందండి.",
            btn: "కౌన్సెలింగ్ సెషన్ బుక్ చేయండి",
          },
        ]
      : [
          {
            tag: "10th Class Stream Choice",
            title: "Confused between MPC, BiPC, or Commerce for your child?",
            desc: "Choose the right 11th-12th stream based on natural aptitude and long-term career viability.",
            btn: "Get Stream Clarity",
          },
          {
            tag: "AI & Future of Work",
            title: "Wondering which careers are future-proof against AI?",
            desc: "Discover high-demand career paths that leverage technology rather than risk displacement.",
            btn: "Explore Future-Proof Careers",
          },
          {
            tag: "Cut Through Confusion",
            title: "Overwhelmed exploring 50+ career options?",
            desc: "Filter out the noise and identify the top 3 high-potential career matches in a focused 20-minute session.",
            btn: "Talk to a Career Expert",
          },
          {
            tag: "Personalized 5-Year Blueprint",
            title: "Want a custom 5-year academic & career blueprint?",
            desc: "Map out top entrance exams, premier colleges, and realistic backup plans with experienced mentors.",
            btn: "Build Custom Roadmap",
          },
          {
            tag: "Guidance for Parents",
            title: "Planning your child's academic future after 10th?",
            desc: "Get an unbiased assessment of their strengths, suitable streams, and premier college pathways.",
            btn: "Book Parent Consultation",
          },
        ];
    return generalVariations[index % generalVariations.length];
  };

  // Build full career items list (supports English and Telugu)
  const allCareers: CareerItem[] = DEFAULT_CAREER_OPTIONS.map((opt) => {
    const metaEn = CATEGORY_MAP[opt.id] || {
      category: "General Exploration",
      streamBadge: "All Streams",
      description: "Comprehensive Four-Circles career blueprint report covering career path, education, salary and backup plans.",
    };
    const metaTe = TELUGU_CAREER_MAP[opt.id];

    return {
      id: opt.id,
      label: isTe && metaTe ? metaTe.label : opt.label,
      icon: opt.icon,
      file: opt.file,
      category: isTe && metaTe ? metaTe.category : metaEn.category,
      streamBadge: isTe && metaTe ? metaTe.streamBadge : metaEn.streamBadge,
      description: isTe && metaTe ? metaTe.description : metaEn.description,
    };
  });

  // If a career is selected, show that report. If null, show all cards!
  const [selectedCareer, setSelectedCareer] = useState<CareerItem | null>(() => {
    const param = searchParams.get("career");
    if (param) {
      const match = allCareers.find(
        (c) =>
          c.id.toLowerCase() === param.toLowerCase() ||
          c.label.toLowerCase().replace(/[^a-z0-9]/g, "-") === param.toLowerCase()
      );
      return match || null;
    }
    return null;
  });

  const [isPlaying, setIsPlaying] = useState(false);
  const [audioDuration, setAudioDuration] = useState(0);
  const [audioCurrentTime, setAudioCurrentTime] = useState(0);
  const [isAudioLoading, setIsAudioLoading] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Sync with URL param
  useEffect(() => {
    const param = searchParams.get("career");
    if (param) {
      const match = allCareers.find(
        (c) =>
          c.id.toLowerCase() === param.toLowerCase() ||
          c.label.toLowerCase().replace(/[^a-z0-9]/g, "-") === param.toLowerCase()
      );
      if (match && (!selectedCareer || selectedCareer.id !== match.id)) {
        setSelectedCareer(match);
      }
    } else {
      setSelectedCareer(null);
    }
  }, [searchParams]);

  // Reset audio whenever selected career changes
  useEffect(() => {
    setIsPlaying(false);
    setAudioCurrentTime(0);
    setAudioDuration(0);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  }, [selectedCareer?.id]);

  const handleOpenCareer = (career: CareerItem) => {
    setSelectedCareer(career);
    setSearchParams({ career: career.id });
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  const handleBackToCards = () => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    setIsPlaying(false);
    setSelectedCareer(null);
    setSearchParams({});
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  // Mascot Background Animation (shows for 2s on career page background, then disappears)
  const [shouldShowMascot, setShouldShowMascot] = useState(false);

  useEffect(() => {
    if (selectedCareer) {
      // Clean up previous test keys so they never block
      try {
        localStorage.removeItem("wabi_career_mascot_shown");
        localStorage.removeItem("wabi_mascot_shown_once");
        localStorage.removeItem("wabi_mascot_celebration_done");
      } catch {}

      setShouldShowMascot(true);
      window.scrollTo({ top: 0, behavior: "instant" });
    } else {
      setShouldShowMascot(false);
    }
  }, [selectedCareer?.id]);

  const togglePlayAudio = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      setIsAudioLoading(true);
      audioRef.current.play()
        .then(() => {
          setIsPlaying(true);
          setIsAudioLoading(false);
        })
        .catch((err) => {
          console.error("Playback failed:", err);
          setIsAudioLoading(false);
        });
    }
  };

  const formatTime = (secs: number) => {
    if (isNaN(secs) || secs === 0) return "0:00";
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  // Filtered list for the cards view
  const filteredCareers = allCareers.filter((item) => {
    const matchesSearch =
      item.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.streamBadge.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" || item.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  // Loading state while verifying Google session & student profile
  if (isAuthChecking) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-[#F8FAFC] font-sans">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-3 border-slate-300 border-t-[#0F2B4A] rounded-full animate-spin" />
          <span className="text-xs font-bold text-slate-500">Checking access...</span>
        </div>
      </main>
    );
  }

  // ══════════════════════════════════════════════════════════════════════════
  // VIEW 2: CLEAN REPORT READING VIEW (WITH BACK BUTTON & AUDIO PLAYER)
  // ══════════════════════════════════════════════════════════════════════════
  if (selectedCareer) {
    const audioUrl = CAREER_AUDIO_MAP[selectedCareer.id];

    return (
      <main className={`min-h-screen flex flex-col bg-white text-slate-900 font-sans ${!isAccessGranted ? "filter blur-sm pointer-events-none select-none max-h-screen overflow-hidden" : ""}`}>
        {/* Background Mascot Animation (Plays for 2 seconds on respective career page, non-blocking, no dialog) */}
        {shouldShowMascot && (
          <MascotBackgroundAnimation
            key={selectedCareer.id}
            onFinished={() => setShouldShowMascot(false)}
          />
        )}

        {/* Hidden HTML5 Audio Element */}
        {audioUrl && (
          <audio
            ref={audioRef}
            src={audioUrl}
            preload="metadata"
            onLoadedMetadata={(e) => setAudioDuration(e.currentTarget.duration)}
            onTimeUpdate={(e) => setAudioCurrentTime(e.currentTarget.currentTime)}
            onEnded={() => {
              setIsPlaying(false);
              setAudioCurrentTime(0);
            }}
            onError={() => {
              setIsPlaying(false);
              setIsAudioLoading(false);
            }}
          />
        )}

        {/* Clean Sticky Header with Back button, Career Title & Top Audio Player */}
        <header
          className="sticky top-0 z-50 px-3 sm:px-6 py-2.5 bg-white/90 border-b border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-2.5 sm:gap-4 shadow-xs"
          style={{ backdropFilter: "blur(12px)" }}
        >
          {/* Row 1 on mobile: Back Button + Career Info + Desktop Profile */}
          <div className="flex items-center justify-between gap-3 min-w-0">
            {/* Back Button */}
            <button
              type="button"
              onClick={handleBackToCards}
              className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-extrabold bg-[#0F2B4A] text-white hover:bg-[#163B63] transition-all cursor-pointer shadow-xs hover:scale-102 active:scale-98 shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">{language === "te" ? "అన్ని కెరీర్‌లకు తిరిగి వెళ్లండి" : "Back to All Careers"}</span>
              <span className="sm:hidden">Back</span>
            </button>

            {/* Career Title Info */}
            <div className="flex items-center gap-2 min-w-0 flex-1 ml-1 sm:ml-0">
              <span className="text-xl sm:text-2xl shrink-0">{selectedCareer.icon}</span>
              <div className="min-w-0 text-left">
                <h1 className="text-sm sm:text-base font-extrabold text-slate-900 truncate">
                  {selectedCareer.label}
                </h1>
                <span className="text-[10px] sm:text-xs font-bold text-slate-500 block truncate">
                  {selectedCareer.streamBadge} &bull; {selectedCareer.category}
                </span>
              </div>
            </div>
          </div>

          {/* Row 2 on mobile / Right side on desktop: Language Switcher + Roadmap Button + Audio Button */}
          <div className="flex items-center justify-between md:justify-end gap-1.5 sm:gap-2 shrink-0 pt-0.5 md:pt-0 w-full md:w-auto">
            {/* Language Switcher */}
            <div className="flex items-center gap-0.5 sm:gap-1 bg-slate-100 p-0.5 rounded-xl border border-slate-200 shrink-0">
              <button
                type="button"
                onClick={() => handleLanguageChange("en")}
                className={`px-2 sm:px-2.5 py-1 rounded-lg text-[11px] sm:text-xs font-black transition-all cursor-pointer ${
                  language === "en" ? "bg-white text-[#0F2B4A] shadow-2xs" : "text-slate-500 hover:text-slate-900"
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => handleLanguageChange("te")}
                className={`px-2 sm:px-2.5 py-1 rounded-lg text-[11px] sm:text-xs font-black transition-all cursor-pointer ${
                  language === "te" ? "bg-[#0D9488] text-white shadow-2xs" : "text-slate-500 hover:text-slate-900"
                }`}
              >
                తెలుగు
              </button>
            </div>

            {/* Roadmap Icon Button + Simulation Button + Audio Button grouped together on same line */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              {/* Simulation Game Button (Doctor, Nurse, Lawyer, Bank PO, Architect, Agri, Teacher, SWE, CA) */}
              {["doctor", "nurse", "lawyer", "bank", "bank_po", "architect", "agri", "teacher", "swe", "software_engineer", "ca", "chartered_accountant"].includes(selectedCareer.id) && (
                <button
                  type="button"
                  onClick={() => setIsSimulationOpen(true)}
                  className="inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg sm:rounded-xl font-black text-[11px] sm:text-xs bg-gradient-to-r from-[#0D4F80] via-[#0D9488] to-[#0F766E] hover:opacity-95 text-white shadow-xs transition-all cursor-pointer hover:scale-105 active:scale-95 shrink-0"
                  title={`Play A Day in the Life ${selectedCareer.label} Simulation`}
                >
                  <Gamepad2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#5EEAD4]" />
                  <span className="hidden sm:inline">
                    {language === "te" ? "సిమ్యులేషన్ ఆడండి 🎮" : "Play Simulation 🎮"}
                  </span>
                  <span className="sm:hidden">
                    {language === "te" ? "సిమ్యులేషన్" : "Simulation"}
                  </span>
                </button>
              )}

              {CAREER_ROADMAP_DATA[selectedCareer.id] && (
                <button
                  type="button"
                  onClick={() => setRoadmapCareer(CAREER_ROADMAP_DATA[selectedCareer.id])}
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#EEF5FA] hover:bg-[#DCEBFA] border border-[#D6E6F5] flex items-center justify-center transition-all cursor-pointer shadow-2xs hover:scale-105 active:scale-95 shrink-0"
                  title={`View ${selectedCareer.label} Career Pathway Roadmap`}
                  aria-label={`View ${selectedCareer.label} Career Pathway Roadmap`}
                >
                  <Route className="w-4 h-4 text-[#0D4F80]" />
                </button>
              )}

              {audioUrl ? (
                <div className="flex items-center gap-1.5 sm:gap-2 bg-[#EEF5FA] border border-[#D6E6F5] rounded-xl sm:rounded-2xl p-0.5 sm:p-1 shadow-2xs shrink-0">
                  <button
                    type="button"
                    onClick={togglePlayAudio}
                    disabled={isAudioLoading}
                    className={`w-8 h-8 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl flex items-center justify-center transition-all shadow-xs cursor-pointer ${
                      isPlaying
                        ? "bg-[#0D9488] text-white animate-pulse"
                        : "bg-[#0F2B4A] hover:bg-[#163B63] text-white hover:scale-105 active:scale-95"
                    }`}
                    title={isPlaying ? "Pause Audio" : "Listen to Career Explanation Audio"}
                    aria-label={isPlaying ? "Pause Audio" : "Listen to Career Explanation Audio"}
                  >
                    {isPlaying ? (
                      <Pause className="w-3.5 h-3.5 fill-current" />
                    ) : (
                      <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                    )}
                  </button>

                  {/* Duration / Progress counter */}
                  <div className="hidden sm:flex items-center gap-1.5 text-[11px] font-bold text-[#0F2B4A] px-1.5">
                    <Headphones className="w-3.5 h-3.5 text-[#0D4F80]" />
                    <span>
                      {formatTime(audioCurrentTime)} / {formatTime(audioDuration)}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 border border-slate-200 text-slate-400 text-xs font-bold">
                  <Headphones className="w-3.5 h-3.5" />
                  <span>Audio coming soon</span>
                </div>
              )}
            </div>
          </div>

            {/* Student Profile / Sign Out */}
            {currentUser && studentProfile && (
              <div className="hidden md:flex items-center gap-2 px-2.5 py-1 rounded-xl bg-slate-100 border border-slate-200 text-xs font-bold text-slate-800">
                {currentUser.user_metadata?.avatar_url ? (
                  <img
                    src={currentUser.user_metadata.avatar_url}
                    alt="Avatar"
                    className="w-5 h-5 rounded-full object-cover"
                  />
                ) : null}
                <span className="max-w-[110px] truncate">{studentProfile.student_name}</span>
                <button
                  type="button"
                  onClick={async () => {
                    await signOutStudent();
                    setCurrentUser(null);
                    setStudentProfile(null);
                    setVerifiedSchoolSession(null);
                    setVerifiedSchool(null);
                    navigate("/");
                  }}
                  className="text-slate-400 hover:text-red-600 text-[10px] ml-0.5 underline cursor-pointer"
                  title="Sign Out"
                >
                  Sign out
                </button>
              </div>
            )}
        </header>

        {/* Full-Page Clean Report Iframe */}
        <div className="flex-1 w-full bg-slate-50 min-h-[calc(100vh-65px)] relative">
          {/* Watermark overlay OVER the iframe */}
          {verifiedSchool?.logo_url && (
            <div
              className="pointer-events-none fixed inset-0 z-30 flex items-center justify-center select-none overflow-hidden"
              aria-hidden="true"
            >
              <img
                src={verifiedSchool.logo_url}
                alt="School Watermark"
                className="w-[320px] sm:w-[480px] max-h-[480px] object-contain opacity-[0.06] filter grayscale mix-blend-multiply transition-opacity duration-300"
              />
            </div>
          )}
          <iframe
            src={
              language === "te"
                ? TELUGU_CAREER_FILES[selectedCareer.id]
                  ? `/career-format-te/${encodeURIComponent(TELUGU_CAREER_FILES[selectedCareer.id])}`
                  : `/career-format/${selectedCareer.file}`
                : `/career-format/${selectedCareer.file}`
            }
            title={`${selectedCareer.label} Report`}
            className="w-full h-full min-h-[calc(100vh-65px)] border-0"
          />
        </div>

        {/* ── Advanced Career Pack · Locked ── */}
        <section className="w-full border-t border-slate-200 bg-[#F1F5F9]">
          <div className="max-w-4xl mx-auto px-4 sm:px-8 py-10 sm:py-14">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-8">
              <div className="space-y-2.5">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-200 text-[#0D4F80] text-[10px] font-black uppercase tracking-widest w-fit">
                  <Lock className="w-3 h-3 text-[#0D9488]" />
                  Advanced Career Pack · Locked
                </div>
                <h2 className="font-display text-xl sm:text-2xl font-semibold text-slate-900 leading-tight">
                  Want deeper insights on {selectedCareer.label}?
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed max-w-lg">
                  Financial aid, entrance exam tips, top colleges, and daily life details — unlock everything with a 1-on-1 career guidance session.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsBookingModalOpen(true)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold bg-[#0F2B4A] text-white hover:bg-[#163B63] transition-all cursor-pointer shadow-sm shrink-0 self-start"
              >
                <Calendar className="w-4 h-4 text-[#5EEAD4]" />
                Book a Guidance Session
              </button>
            </div>

            {/* Locked Feature Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              {[
                {
                  icon: IndianRupee,
                  title: "Financial Aid & Scholarships",
                  subtitle: "Govt schemes, private trusts & waivers",
                  preview: "National Scholarship Portal schemes, state fee reimbursements, AICTE PragatiSaksham grants, corporate sponsorships with deadline calendars and application templates.",
                },
                {
                  icon: Zap,
                  title: "Tips to Crack Entrance Exams",
                  subtitle: "High-yield topics & rank strategy",
                  preview: "Chapter weightage analysis, speed-building mock tests, negative marking elimination tactics, timetable planning, and recommended standard reference books.",
                },
                {
                  icon: Building2,
                  title: "Top Colleges & Institutes",
                  subtitle: "Cut-offs, rankings, ROI & placements",
                  preview: "Top government and accredited private institutes across Andhra Pradesh and India, realistic category cutoffs, hostel facilities, actual ROI and campus hiring records.",
                },
                {
                  icon: Clock,
                  title: `Daily Life of a ${selectedCareer.label}`,
                  subtitle: "Real routine, hours & work culture",
                  preview: "Realistic hour-by-hour day in the life, field or office duties, pressure points, career growth ladder, work-life balance realities and practitioner interview insights.",
                },
              ].map((card) => {
                const hasSimulationCard =
                  card.title.includes("Daily Life") &&
                  ["doctor", "nurse", "lawyer", "bank", "bank_po", "architect", "agri", "teacher", "swe", "software_engineer", "ca", "chartered_accountant"].includes(selectedCareer.id);

                if (hasSimulationCard) {
                  const cId = selectedCareer.id;
                  const isNurseCareer = cId === "nurse";
                  const isLawyerCareer = cId === "lawyer";
                  const isBankCareer = cId === "bank" || cId === "bank_po";
                  const isArchitectCareer = cId === "architect";
                  const isAgriCareer = cId === "agri" || cId === "agricultural_officer";
                  const isTeacherCareer = cId === "teacher";
                  const isSweCareer = cId === "swe" || cId === "software_engineer";
                  const isCaCareer = cId === "ca" || cId === "chartered_accountant";

                  const cardEmoji = isNurseCareer
                    ? "👩‍⚕️"
                    : isLawyerCareer
                    ? "⚖️"
                    : isBankCareer
                    ? "🏦"
                    : isArchitectCareer
                    ? "📐"
                    : isAgriCareer
                    ? "🌾"
                    : isTeacherCareer
                    ? "👩‍🏫"
                    : isSweCareer
                    ? "💻"
                    : isCaCareer
                    ? "📊"
                    : "👨‍⚕️";
                  const cardSubtitle = language === "te"
                    ? "వాస్తవ వృత్తిపరమైన సందర్భాలు & రోజువారీ దినచర్య"
                    : "Real Professional Situations & Daily Routine Walkthrough";

                  let cardDesc = "";
                  if (isNurseCareer) {
                    cardDesc = language === "te"
                      ? "మార్నింగ్ హ్యాండ్‌ఓవర్, వైటల్స్ చెకింగ్, వార్డ్ రౌండ్స్, మందులు ఇవ్వడం మరియు ఐసీయూ అత్యవసర పరిస్థితులు — స్వయంగా నర్సు రోజువారీ దినచర్యను అనుభవించండి!"
                      : "Morning ICU handover, vitals checking, doctor ward rounds, medicine administration, and emergency response — experience a real nurse's daily routine!";
                  } else if (isLawyerCareer) {
                    cardDesc = language === "te"
                      ? "ఉదయపు కేస్ ప్రిపరేషన్, ఆస్తి వివాద క్లయింట్ కౌన్సెలింగ్, కోర్టు హాల్లో వాదనలు మరియు కార్పొరేట్ అగ్రిమెంట్లు — స్వయంగా న్యాయవాది దినచర్యను అనుభవించండి!"
                      : "Morning case prep, land dispute client counseling, legal research, courtroom arguments, and corporate contracts — experience an advocate's real day!";
                  } else if (isBankCareer) {
                    cardDesc = language === "te"
                      ? "బ్రాంచ్ ఓపెనింగ్, వృద్ధులకు పెన్షన్ సహాయం, సేవింగ్స్ ఖాతాలు, ముద్ర లోన్స్, కిసాన్ క్రెడిట్ కార్డులు మరియు రాత్రి లెక్కల సరిచూత — స్వయంగా బ్యాంక్ పీవో దినచర్యను అనుభవించండి!"
                      : "Branch opening, pension withdrawal help, new accounts, SME loans, farmer crop credit, and evening ledger balancing — experience a Bank PO's real day!";
                  } else if (isArchitectCareer) {
                    cardDesc = language === "te"
                      ? "స్టూడియో డ్రాఫ్టింగ్, స్థల పరిశీలన, ఫ్లోర్ ప్లాన్ స్కెచ్‌లు, 3D మోడలింగ్, క్లయింట్ ప్రెజెంటేషన్ మరియు సైట్ తనిఖీ — స్వయంగా ఆర్కిటెక్ట్ రోజువారీ దినచర్యను అనుభవించండి!"
                      : "Studio drafting, site sun/wind study, hand sketches, 3D digital modeling, family presentation, and foundation site inspections — experience an architect's real day!";
                  } else if (isAgriCareer) {
                    cardDesc = language === "te"
                      ? "ఆఫీస్ సంప్రదింపులు, వరి పొలం తనిఖీ, భూసార పరీక్ష, ఎరువుల సలహా, ప్రభుత్వ రాయితీలు మరియు రైతులకు శిక్షణ — స్వయంగా వ్యవసాయ అధికారి (AO) దినచర్యను అనుభవించండి!"
                      : "Morning farmer consultations, paddy field visits, soil test analysis, fertilizer advisory, government subsidies, and village farmer training — experience an Agricultural Officer's real day!";
                  } else if (isTeacherCareer) {
                    cardDesc = language === "te"
                      ? "పాఠ్య ప్రణాళిక, ఉదయపు ప్రార్థన, పాఠాల బోధన, విద్యార్థులకు మార్గదర్శనం, పరీక్షల నిర్వహణ మరియు తల్లిదండ్రులతో సమావేశం — స్వయంగా టీచర్ దినచర్యను అనుభవించండి!"
                      : "Morning lesson prep, school assembly, classroom teaching, student guidance, exam invigilation, and parent-teacher consultations — experience a teacher's real day!";
                  } else if (isSweCareer) {
                    cardDesc = language === "te"
                      ? "మార్నింగ్ స్టాండ్-అప్, కొత్త ఫీచర్ ఆర్కిటెక్చర్, డీప్ ఫోకస్ కోడింగ్, బగ్ డిబగ్గింగ్, కోడ్ రివ్యూలు మరియు ప్రొడక్షన్ హాట్‌ఫిక్స్ — స్వయంగా సాఫ్ట్‌వేర్ ఇంజనీర్ దినచర్యను అనుభవించండి!"
                      : "Morning stand-up, feature architecture, deep focus coding, live bug debugging, pull request reviews, and production hotfixes — experience a Software Engineer's real day!";
                  } else if (isCaCareer) {
                    cardDesc = language === "te"
                      ? "మార్నింగ్ ప్లానింగ్, వ్యాపారుల అకౌంట్స్, చట్టబద్ధమైన టాక్స్ ప్లానింగ్, కార్పొరేట్ ఆడిట్, స్టార్టప్ కన్సల్టేషన్ మరియు నైతిక ఆర్థిక మార్గదర్శనం — స్వయంగా చార్టర్డ్ అకౌంటెంట్ (CA) దినచర్యను అనుభవించండి!"
                      : "Morning planning, business bookkeeping, legal tax planning, corporate audit scrutiny, startup incorporation, and ethical financial integrity — experience a Chartered Accountant's real day!";
                  } else {
                    cardDesc = language === "te"
                      ? "ఓపీ కన్సల్టేషన్, వార్డ్ రౌండ్స్, ఆపరేషన్ థియేటర్ మరియు ఎమర్జెన్సీ కాల్స్ — స్వయంగా డాక్టర్ రోజువారీ దినచర్యను అనుభవించండి!"
                      : "Morning triage, OPD consultations, ward rounds, operating theatre, and night emergencies — experience a doctor's real daily life!";
                  }

                  return (
                    <div
                      key={card.title}
                      onClick={() => setIsSimulationOpen(true)}
                      className="relative bg-gradient-to-br from-[#EEF5FA] via-white to-teal-50/60 border-2 border-[#0D9488]/50 rounded-2xl p-5 space-y-3 overflow-hidden cursor-pointer shadow-xs hover:shadow-md hover:scale-[1.01] transition-all group"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-center shrink-0 text-xl group-hover:scale-110 transition-transform">
                            {cardEmoji}
                          </div>
                          <div>
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <h4 className="text-sm font-extrabold text-slate-900 leading-tight">
                                {card.title}
                              </h4>
                              <span className="px-2 py-0.5 rounded-full bg-[#0D9488] text-white text-[9px] font-black uppercase tracking-wider">
                                {language === "te" ? "సిమ్యులేషన్" : "SIMULATION"}
                              </span>
                            </div>
                            <p className="text-[11px] font-medium text-[#0D4F80] mt-0.5">
                              {cardSubtitle}
                            </p>
                          </div>
                        </div>
                        <Gamepad2 className="w-5 h-5 text-[#0D9488] shrink-0 mt-1" />
                      </div>

                      <p className="text-xs text-slate-600 leading-relaxed font-medium">
                        {cardDesc}
                      </p>

                      <div className="flex items-center gap-1.5 text-xs font-black text-[#0D9488] pt-1 group-hover:translate-x-0.5 transition-transform">
                        <span>▶ {language === "te" ? "సిమ్యులేషన్ ప్రారంభించండి" : "Start Simulation Walkthrough"}</span>
                      </div>
                    </div>
                  );
                }

                return (
                  <div
                    key={card.title}
                    className="relative bg-white/85 border border-slate-200 rounded-2xl p-5 space-y-3 overflow-hidden"
                  >
                    {/* Card Header */}
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-[#EEF5FA] border border-[#D6E6F5] flex items-center justify-center shrink-0">
                          <card.icon className="w-4.5 h-4.5 text-[#0D4F80]" />
                        </div>
                        <div>
                          <h4 className="text-sm font-extrabold text-slate-900 leading-tight">{card.title}</h4>
                          <p className="text-[11px] font-medium text-slate-500 mt-0.5">{card.subtitle}</p>
                        </div>
                      </div>
                      <Lock className="w-4 h-4 text-slate-300 shrink-0 mt-1" />
                    </div>

                    {/* Blurred Preview Text */}
                    <p className="text-xs text-slate-400 leading-relaxed select-none" style={{ filter: "blur(4px)", WebkitUserSelect: "none" }}>
                      {card.preview}
                    </p>

                    {/* Unlock Label */}
                    <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-500">
                      <Lock className="w-3 h-3 text-[#0D9488]" />
                      Unlocked in 1-on-1 Guidance Session
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom CTA Bar */}
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-200/80 pt-6">
              <p className="text-xs text-slate-600 font-medium flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4 text-[#0D4F80]" />
                Connect with certified counsellors for stream selection, college shortlisting, and entrance roadmap planning.
              </p>
              <button
                type="button"
                onClick={() => setIsBookingModalOpen(true)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold bg-white border border-slate-300 text-slate-900 hover:bg-slate-50 hover:border-[#0D4F80] transition-all cursor-pointer shadow-xs shrink-0"
              >
                <Phone className="w-3.5 h-3.5 text-[#0D9488]" />
                Book Session Now
              </button>
            </div>
          </div>
        </section>

        {/* Book Online Counselling Modal */}
        <BookOnlineCounsellingModal
          isOpen={isBookingModalOpen}
          onClose={() => setIsBookingModalOpen(false)}
          defaultCareer={selectedCareer.label}
        />

        {/* Bottom-Right Floating 1-Minute Booking Callout */}
        {showBookingPopup && (() => {
          const popupContent = getBookingPopupContent(selectedCareer.label, isTe, popupVariationIndex);
          return (
            <aside
              aria-label="Book Online Counselling Notification"
              className="fixed bottom-20 right-5 z-50 max-w-xs sm:max-w-sm bg-white border-[1.5px] border-[#CBD5E1] rounded-2xl p-4 shadow-[0_14px_30px_-8px_rgba(15,43,74,0.18)] animate-in slide-in-from-bottom-5 duration-300 flex items-start gap-3 text-slate-900"
            >
              <div className="w-10 h-10 rounded-xl bg-[#0F2B4A] text-[#5EEAD4] flex items-center justify-center shrink-0 shadow-xs">
                <Calendar className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-1">
                  <span className="font-mono-label text-[10px] font-semibold uppercase tracking-wider text-[#0D4F80]">
                    {popupContent.tag}
                  </span>
                  <button
                    type="button"
                    onClick={handleDismissBookingPopup}
                    className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                    aria-label="Dismiss popup"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
                <h4 className="text-sm font-semibold tracking-tight leading-snug text-[#0F172A] mt-0.5">
                  {popupContent.title}
                </h4>
                <p className="text-xs text-slate-600 font-normal mt-1 leading-snug">
                  {popupContent.desc}
                </p>
                <button
                  type="button"
                  onClick={handleOpenBookingModal}
                  className="mt-2.5 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#0F2B4A] text-white hover:bg-[#163B63] transition-all cursor-pointer shadow-xs"
                >
                  <Calendar className="w-3.5 h-3.5 text-[#5EEAD4]" />
                  <span>{popupContent.btn}</span>
                </button>
              </div>
            </aside>
          );
        })()}

  
      {/* ── Career Pathway Roadmap Modal ── */}
      <CareerRoadmapModal
        roadmap={roadmapCareer}
        onClose={() => setRoadmapCareer(null)}
        onOpenBooking={handleOpenBookingModal}
      />
      {/* ── Career Simulation Quest Modal (Doctor & Nurse) ── */}
      <CareerSimulationModal
        isOpen={isSimulationOpen}
        onClose={() => setIsSimulationOpen(false)}
        onOpenBooking={handleOpenBookingModal}
        initialLang={language === "te" ? "te" : "en"}
        careerId={selectedCareer?.id || "doctor"}
      />
      {/* Student Auth & Mandatory Onboarding Gate Modal */}
        <StudentAuthGateModal
          isOpen={isSchoolModalOpen || (!isAuthChecking && !isAccessGranted)}
          user={currentUser}
          verifiedSchool={verifiedSchool}
          onSchoolVerified={(school) => {
            setVerifiedSchool(school);
            setIsSchoolModalOpen(false);
          }}
          onProfileSaved={(prof) => setStudentProfile(prof)}
          onClose={() => setIsSchoolModalOpen(false)}
        />

        {/* AI Career Mentor Floating Toggle Popup (Bottom Right) */}
        <AiCareerMentor onOpenBooking={handleOpenBookingModal} careerContext={selectedCareer.label} schoolLogoUrl={verifiedSchool?.logo_url} />
      </main>
    );
  }

  // ══════════════════════════════════════════════════════════════════════════
  // VIEW 1: FULL PAGE OF ALL CAREER CARDS
  // ══════════════════════════════════════════════════════════════════════════
  return (
    <main
      className={`min-h-screen font-sans text-slate-900 flex flex-col bg-[#F8FAFC] ${
        !isAccessGranted ? "filter blur-sm pointer-events-none select-none max-h-screen overflow-hidden" : ""
      }`}
    >
      {/* Navbar */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-2.5 sm:px-8 h-14 sm:h-16 flex items-center justify-between gap-1.5 sm:gap-3">
          {/* Left: Home Button */}
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-bold bg-white border border-slate-200 text-slate-700 hover:text-[#0F2B4A] hover:bg-slate-50 hover:border-slate-300 transition-all cursor-pointer shadow-2xs hover:scale-102 active:scale-98 shrink-0"
          >
            <Home className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-600" />
            <span>Home</span>
          </Link>

          <nav className="flex items-center gap-1 sm:gap-2 shrink-0">
            {/* Language Switcher (English / తెలుగు) */}
            <div className="flex items-center bg-slate-100 p-0.5 rounded-xl border border-slate-200 shrink-0 shadow-2xs">
              <button
                type="button"
                onClick={() => handleLanguageChange("en")}
                className={`px-2 sm:px-2.5 py-1 rounded-lg text-[10px] sm:text-xs font-black transition-all cursor-pointer ${
                  language === "en" ? "bg-white text-[#0F2B4A] shadow-2xs" : "text-slate-500 hover:text-slate-900"
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => handleLanguageChange("te")}
                className={`px-2 sm:px-2.5 py-1 rounded-lg text-[10px] sm:text-xs font-black transition-all cursor-pointer ${
                  language === "te" ? "bg-[#0D9488] text-white shadow-2xs" : "text-slate-500 hover:text-slate-900"
                }`}
              >
                తెలుగు
              </button>
            </div>

            {/* Student Profile / Sign Out (Desktop only) */}
            {currentUser && studentProfile && (
              <div className="hidden lg:flex items-center gap-2 px-2.5 py-1 rounded-xl bg-slate-100 border border-slate-200 text-xs font-bold text-slate-800">
                {currentUser.user_metadata?.avatar_url ? (
                  <img
                    src={currentUser.user_metadata.avatar_url}
                    alt="Avatar"
                    className="w-5 h-5 rounded-full object-cover"
                  />
                ) : null}
                <span className="max-w-[110px] truncate">{studentProfile.student_name}</span>
                <button
                  type="button"
                  onClick={async () => {
                    await signOutStudent();
                    setCurrentUser(null);
                    setStudentProfile(null);
                    setVerifiedSchoolSession(null);
                    setVerifiedSchool(null);
                    navigate("/");
                  }}
                  className="text-slate-400 hover:text-red-600 text-[10px] ml-0.5 underline cursor-pointer"
                  title="Sign Out"
                >
                  Sign out
                </button>
              </div>
            )}

            {/* Book Online Counselling Button */}
            <button
              type="button"
              onClick={() => setIsBookingModalOpen(true)}
              className="inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-full font-bold text-[11px] sm:text-sm transition-all shadow-sm hover:shadow-md cursor-pointer hover:-translate-y-0.5 active:translate-y-0 bg-[#0F2B4A] hover:bg-[#163B63] text-white shrink-0"
            >
              <Calendar className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#5EEAD4] shrink-0" />
              <span className="hidden sm:inline">Book Online Counselling</span>
              <span className="sm:hidden">Book</span>
            </button>
          </nav>
        </div>
      </header>

      {/* Hero Header */}
      <section className="border-b border-slate-200/80 bg-[#F1F5F9]">
        <div className="max-w-7xl w-full mx-auto py-6 sm:py-10 px-3.5 sm:px-6 flex flex-col md:flex-row md:items-center justify-between gap-5 sm:gap-6">
          {/* Left-aligned Content */}
          <div className="space-y-2.5 sm:space-y-3 max-w-2xl text-left">
            <div className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-wider bg-[#0F2B4A] text-white w-fit">
              <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#5EEAD4]" />
              <span>Free Public Access &bull; {allCareers.length} Careers</span>
            </div>

            <h1 className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold text-[#0F172A] tracking-tight leading-tight">
              Explore All Career Options &amp; Reports
            </h1>

            <p className="text-xs sm:text-sm md:text-base text-slate-600 font-medium leading-relaxed">
              Click any career card below to open and read its complete, full-length blueprint report. We listed few here but there are 300+ broad recognizable career options in india. 
            </p>
          </div>

          {/* Top Right: Real School Logo + Snail Dance Animation (Centered & Balanced on Mobile) */}
          <div className="shrink-0 flex items-center gap-4 sm:gap-6 justify-center md:justify-end w-full md:w-auto pt-1 md:pt-0">
            {verifiedSchool?.logo_url && (
              <div className="flex items-center justify-center shrink-0">
                {/* Circular gradient border ring — image sits directly against it */}
                <div
                  className="p-[3px] rounded-full shrink-0"
                  style={{
                    background: "linear-gradient(135deg, #5EEAD4 0%, #E0F2FE 35%, #0D4F80 65%, #0D9488 100%)",
                    boxShadow: "0 0 0 1px rgba(13,79,128,0.2), 0 4px 20px rgba(15,43,74,0.18), 0 1px 4px rgba(0,0,0,0.08)",
                  }}
                >
                  <img
                    src={verifiedSchool.logo_url}
                    alt={verifiedSchool.school_name || verifiedSchool.school_id}
                    className="h-14 w-14 sm:h-20 sm:w-20 md:h-28 md:w-28 rounded-full object-cover hover:scale-105 transition-transform duration-300 block"
                  />
                </div>
              </div>
            )}

            <div className="w-20 h-20 sm:w-28 sm:h-28 md:w-36 md:h-36 flex items-center justify-center shrink-0">
              <DotLottieReact
                src="/snail-dance.lottie"
                loop
                autoplay
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Cards Section */}
      <section className="flex-1 max-w-7xl w-full mx-auto py-6 sm:py-10 px-4 sm:px-6 space-y-6">
        {/* Interactive Career Quest Game Showcase Banner */}
        <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-7 shadow-2xs text-slate-900 flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden">
          <div className="space-y-2 max-w-xl z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#EEF5FA] text-[#0F2B4A] border border-[#D6E6F5]">
              <Gamepad2 className="w-3.5 h-3.5 text-[#0D4F80]" />
              <span>Career Roadmap Quiz &bull; For Classes 8th–10th</span>
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-slate-900">
              Play the Career Roadmap Quiz!
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
              Step into a student's shoes: pick your intermediate stream, course duration, school subjects, and skills to build.
            </p>
          </div>

          <div className="flex items-center shrink-0 z-10">
            <Link
              to="/career-game"
              className="px-5 sm:px-6 py-3 rounded-2xl font-black text-xs sm:text-sm bg-[#0F2B4A] hover:bg-[#163B63] text-white shadow-sm hover:shadow-md transition-all flex items-center gap-2 cursor-pointer"
            >
              <Gamepad2 className="w-4 h-4 text-[#5EEAD4]" />
              <span>Play Career Roadmap Quiz</span>
              <ArrowRight className="w-4 h-4 text-[#5EEAD4]" />
            </Link>
          </div>
        </div>

        {/* Search & Filter Bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white p-3.5 sm:p-4 rounded-2xl border border-slate-200 shadow-2xs">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder={isTe ? "ఏదైనా కెరీర్ వెతకండి (ఉదా: డాక్టర్, పోలీస్, సాఫ్ట్‌వేర్ ఇంజనీర్, టీచర్)..." : "Search careers (e.g. Doctor, Software Engineer, Pilot, IAS, Police)..."}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0F2B4A] font-medium transition-all"
            />
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Filter className="w-4 h-4 text-[#0D4F80]" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs sm:text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F2B4A] cursor-pointer"
            >
              {STREAM_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat === "All" ? "All Streams & Categories" : cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Stream Category Tabs */}
        <div className="hidden sm:flex items-center gap-1.5 overflow-x-auto pb-1">
          {STREAM_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-full text-xs font-extrabold whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === cat
                  ? "bg-[#0F2B4A] text-white shadow-xs"
                  : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-[#0F2B4A]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Results Counter */}
        <div className="flex items-center justify-between text-xs text-slate-500 font-medium px-1">
          <span>
            Showing <strong className="text-slate-900">{filteredCareers.length}</strong> of {allCareers.length} career options
          </span>
          {(searchTerm || selectedCategory !== "All") && (
            <button
              onClick={() => { setSearchTerm(""); setSelectedCategory("All"); }}
              className="text-[#0D4F80] font-bold hover:underline"
            >
              Reset filters
            </button>
          )}
        </div>

        {/* Full Grid of Career Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredCareers.map((item) => {
            const hasTools = Boolean(
              CAREER_AUDIO_MAP[item.id] || CAREER_GAMES[item.id] || CAREER_ROADMAP_DATA[item.id]
            );
            return (
              <div
                key={item.id}
                onClick={() => handleOpenCareer(item)}
                className="group relative rounded-2xl border-[1.5px] border-[#CBD5E1] bg-white overflow-hidden flex flex-col justify-between shadow-[0_2px_10px_-2px_rgba(15,43,74,0.08)] hover:shadow-[0_12px_26px_-8px_rgba(15,43,74,0.16)] hover:-translate-y-1 hover:border-[#0D4F80] transition-all duration-200 cursor-pointer"
              >
                {/* Top accent bar */}
                <div className="h-[2px] w-full bg-gradient-to-r from-[#0F2B4A] via-[#0D4F80] to-[#0D9488] opacity-65 group-hover:opacity-100 transition-opacity" />

                <div className="p-3.5 sm:p-4 flex-1 flex flex-col">
                  {/* Top Row: Icon + Single Clean Qualification Badge */}
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <div className="w-9 h-9 rounded-xl bg-[#EEF5FA] border border-[#D6E6F5] flex items-center justify-center text-xl shrink-0 group-hover:scale-105 group-hover:bg-[#DCEAF5] transition-all">
                      {item.icon}
                    </div>
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[9.5px] font-semibold uppercase tracking-wider bg-[#F1F5F9] text-[#0D4F80] border border-slate-200/80 text-right leading-tight max-w-[180px] truncate">
                      {item.streamBadge}
                    </span>
                  </div>

                  {/* Category Eyebrow + Title */}
                  <div>
                    <div className="font-mono-label text-[9.5px] font-medium uppercase tracking-wider text-[#0D9488] mb-0.5 truncate">
                      {item.category}
                    </div>
                    <h3 className="text-[15.5px] font-semibold tracking-tight text-[#0F172A] group-hover:text-[#0D4F80] transition-colors leading-snug">
                      {item.label}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="mt-1.5 text-[11.5px] text-slate-600 font-normal line-clamp-2 leading-snug flex-1">
                    {item.description}
                  </p>

                  {/* Interactive Quick-Action Chips Row */}
                  {hasTools && (
                    <div className="mt-2.5 pt-2 border-t border-slate-200/80 flex flex-wrap items-center gap-1.5">
                      {CAREER_AUDIO_MAP[item.id] && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[9.5px] font-bold uppercase tracking-wide bg-[#EEF5FA] text-[#0D4F80] border border-[#D6E6F5]">
                          <Headphones className="w-2.5 h-2.5 text-[#0D4F80]" />
                          <span>Audio</span>
                        </span>
                      )}
                      {CAREER_GAMES[item.id] && (
                        <Link
                          to={`/career-game?track=${item.id}`}
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[9.5px] font-bold uppercase tracking-wide bg-indigo-50 text-indigo-700 border border-indigo-200/80 hover:bg-indigo-600 hover:text-white hover:border-indigo-600 transition-colors"
                          title={`Play ${item.label} Career Roadmap Quiz`}
                        >
                          <Gamepad2 className="w-2.5 h-2.5" />
                          <span>Play Quiz</span>
                        </Link>
                      )}
                      {CAREER_ROADMAP_DATA[item.id] && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setRoadmapCareer(CAREER_ROADMAP_DATA[item.id]);
                          }}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[9.5px] font-bold uppercase tracking-wide bg-teal-50 text-[#0D9488] border border-teal-200/80 hover:bg-[#0D9488] hover:text-white hover:border-[#0D9488] transition-colors cursor-pointer"
                          title={`View ${item.label} Career Pathway`}
                        >
                          <Route className="w-2.5 h-2.5" />
                          <span>Roadmap</span>
                        </button>
                      )}
                    </div>
                  )}
                </div>

                {/* Click to Read Footer */}
                <div className="px-3.5 sm:px-4 py-2 bg-[#F1F5F9]/80 group-hover:bg-[#EEF5FA] border-t border-slate-200/90 group-hover:border-[#B8D4EA] flex items-center justify-between transition-colors">
                  <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[#0F2B4A] group-hover:text-[#0D4F80]">
                    <BookOpen className="w-3.5 h-3.5 text-[#0D9488]" />
                    <span>{isTe ? "పూర్తి రిపోర్ట్ చదవండి" : "Read Full Report"}</span>
                  </span>
                  <span className="w-5 h-5 rounded-full bg-white border border-slate-200 text-slate-500 group-hover:bg-[#0F2B4A] group-hover:border-[#0F2B4A] group-hover:text-[#5EEAD4] flex items-center justify-center transition-all shadow-2xs">
                    <ArrowRight className="w-2.5 h-2.5 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-6 px-4 text-xs text-slate-500 bg-white mt-auto">
        <div className="max-w-5xl mx-auto space-y-5">
          <ContactUsSection variant="light" />
          <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p>© {new Date().getFullYear()} Wabi Career Guidance Portal. Free public career reports.</p>
            <div className="flex items-center gap-4 font-bold text-slate-700">
              <Link to="/" className="hover:underline">Home</Link>
              <Link to="/faq" className="hover:underline">FAQ</Link>
              <Link to="/counsellor" className="hover:underline">Counsellor Login</Link>
            </div>
          </div>
        </div>
      </footer>
      {/* Book Online Counselling Modal */}
      <BookOnlineCounsellingModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
      />

      {/* Bottom-Right Floating 1-Minute Booking Callout */}
      {showBookingPopup && (() => {
        const popupContent = getBookingPopupContent(undefined, isTe, popupVariationIndex);
        return (
          <aside
            aria-label="Book Online Counselling Notification"
            className="fixed bottom-20 right-5 z-50 max-w-xs sm:max-w-sm bg-white border-[1.5px] border-[#CBD5E1] rounded-2xl p-4 shadow-[0_14px_30px_-8px_rgba(15,43,74,0.18)] animate-in slide-in-from-bottom-5 duration-300 flex items-start gap-3 text-slate-900"
          >
            <div className="w-10 h-10 rounded-xl bg-[#0F2B4A] text-[#5EEAD4] flex items-center justify-center shrink-0 shadow-xs">
              <Calendar className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-1">
                <span className="font-mono-label text-[10px] font-semibold uppercase tracking-wider text-[#0D4F80]">
                  {popupContent.tag}
                </span>
                <button
                  type="button"
                  onClick={handleDismissBookingPopup}
                  className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                  aria-label="Dismiss popup"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
              <h4 className="text-sm font-semibold tracking-tight leading-snug text-[#0F172A] mt-0.5">
                {popupContent.title}
              </h4>
              <p className="text-xs text-slate-600 font-normal mt-1 leading-snug">
                {popupContent.desc}
              </p>
              <button
                type="button"
                onClick={handleOpenBookingModal}
                className="mt-2.5 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#0F2B4A] text-white hover:bg-[#163B63] transition-all cursor-pointer shadow-xs"
              >
                <Calendar className="w-3.5 h-3.5 text-[#5EEAD4]" />
                <span>{popupContent.btn}</span>
              </button>
            </div>
          </aside>
        );
      })()}

      
      {/* ── Career Pathway Roadmap Modal ── */}
      <CareerRoadmapModal
        roadmap={roadmapCareer}
        onClose={() => setRoadmapCareer(null)}
        onOpenBooking={handleOpenBookingModal}
      />
      {/* ── Career Simulation Quest Modal (Doctor & Nurse) ── */}
      <CareerSimulationModal
        isOpen={isSimulationOpen}
        onClose={() => setIsSimulationOpen(false)}
        onOpenBooking={handleOpenBookingModal}
        initialLang={language === "te" ? "te" : "en"}
        careerId={selectedCareer?.id || "doctor"}
      />
      {/* Student Auth & Mandatory Onboarding Gate Modal */}
      <StudentAuthGateModal
          isOpen={isSchoolModalOpen || (!isAuthChecking && !isAccessGranted)}
          user={currentUser}
          verifiedSchool={verifiedSchool}
          onSchoolVerified={(school) => {
            setVerifiedSchool(school);
            setIsSchoolModalOpen(false);
          }}
          onProfileSaved={(prof) => setStudentProfile(prof)}
          onClose={() => setIsSchoolModalOpen(false)}
        />

      {/* AI Career Mentor Floating Toggle Popup (Bottom Right) */}
      <AiCareerMentor onOpenBooking={handleOpenBookingModal} careerContext="Explore All Careers" schoolLogoUrl={verifiedSchool?.logo_url} />
    </main>
  );
}
