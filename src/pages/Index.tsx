import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowLeft,
  BookOpen,
  Calendar,
  ChevronRight,
  ChevronLeft,
  Menu,
  X,
  Lock,
  Briefcase,
  GitFork,
} from "lucide-react";
import wabiLogo from "@/lib/wabi_resolutions_logo.jpeg";
import { BookOnlineCounsellingModal } from "@/components/common/BookOnlineCounsellingModal";
import { CaseStudyModal } from "@/components/common/CaseStudyModal";
import { ContactUsSection } from "@/components/common/ContactUsSection";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import questionAnimation from "@/lib/question.lottie";
import raviTeja from "@/lib/ravi_teja.jpg";
import srinivasN from "@/lib/srinivas_n.jpg";
import sivaSai from "@/lib/p_sivasai.jpeg";
import subhashReddy from "@/lib/v_subash_reddy.jpeg";
import sravyaVempati from "@/lib/sri_sravya_vempati.jpeg";
import ravikanthVarma from "@/lib/ravikanth_varma.jpeg";
import satyaNagala from "@/lib/satya_nagala_pic.png";

const counsellors = [
  {
    name: "Sri. K. Ravikanth Varma",
    photo: ravikanthVarma,
    qualification: "M.Sc. Psychology • MBA • LL.B.",
    role: "Career & Mental Health Counsellor",
    specializations: ["Psychology & Legal Career Guidance", "Emotional Well-Being"],
    bio: "Sri. K. Ravikanth Varma combines multidisciplinary expertise across Psychology, Business Administration, and Law to guide students through emotional well-being and career decisions. Through personalized counselling sessions, career guidance programmes, and student-centred initiatives, he helps individuals identify their strengths and make confident decisions.",
  },
  {
    name: "Sri Sravya Vempati",
    photo: sravyaVempati,
    qualification: "Master's in Psychology • Stress Management",
    role: "Counseling Psychologist",
    specializations: ["Mental Well-Being & Counseling", "Stress Management"],
    bio: "Sri Sravya Vempati is a qualified Counseling Psychologist holding a Master's degree in Psychology along with specialized certifications in Stress Management and Counseling. Her focus lies in promoting mental well-being, supporting emotional growth, and inspiring constructive self-reflection.",
  },
  {
    name: "Siva Sai P",
    photo: sivaSai,
    qualification: "B.Tech Mechanical • M.Sc. Psychology",
    role: "District Career Counsellor",
    specializations: ["Aptitude Mapping", "Career Planning"],
    bio: "Siva Sai P is a District Career and Mental Health Counsellor with an interdisciplinary background combining a B.Tech in Mechanical Engineering and an M.Sc. in Psychology. He blends analytical thinking with an understanding of human behaviour to help students create practical, actionable career plans.",
  },
  {
    name: "Satya Nagala",
    photo: satyaNagala,
    qualification: "M.Sc. Psychology • PG Dip. Child & Adolescent Guidance",
    role: "Behavioral Therapist & Mental Health Counsellor",
    specializations: ["Child & Adolescent Counselling", "Behavioral Therapy"],
    bio: "Satya Nagala specializes in child and adolescent guidance and behavioral therapy, supporting students and families through academic stress, habit building, and emotional confidence.",
  },
  {
    name: "Dr. V. Subhash Reddy",
    photo: subhashReddy,
    qualification: "B.H.M.S. • M.Sc. Psychology",
    role: "District Career Counsellor",
    specializations: ["Mental Health Awareness", "Student Development"],
    bio: "Dedicated to student career development, mental health awareness, psychological counselling, and community well-being. Associated with Sri Srinivasa Homoeo Clinic and Executive Committee Member, APAI – East Godavari.",
  },
  {
    name: "KJD Raviteja",
    photo: raviTeja,
    qualification: "M.Sc. Psychology • Diploma in Counselling",
    role: "Career Mentor",
    specializations: ["Psychology Guidance", "Academic Goal Setting"],
    bio: "Dedicated career mentor specializing in psychological guidance, student counselling, and helping learners navigate academic milestones with confidence.",
  },
  {
    name: "N Srinivas",
    photo: srinivasN,
    qualification: "M.Sc. Psychology • Diploma in Counselling",
    role: "Career Mentor",
    specializations: ["Student Mentorship", "Career Pathway Planning"],
    bio: "Experienced guidance counsellor focused on student self-discovery, emotional well-being, and structured career decision-making.",
  },
];

const nationalStudiesStats = [
  {
    stat: "1 in 10",
    text: "students actually receive career counselling before choosing streams or degrees.",
    pct: 10,
  },
  {
    stat: "11%",
    text: "feel clear and confident about their career direction at Class 10 or 12.",
    pct: 11,
  },
  {
    stat: "13.2%",
    text: "received guidance matched to their genuine interests.",
    pct: 13.2,
  },
];

const sessionRoadmapSteps = [
  {
    step: "01",
    title: "Registration & Booking",
    description: "Fill basic details, select your preferred slot, and receive instant confirmation.",
  },
  {
    step: "02",
    title: "Profiling & Assessment",
    description: "Complete academic, interest, and aptitude questionnaires before the session.",
  },
  {
    step: "03",
    title: "Pre-Session Review",
    description: "Counsellor analyzes profile data and test insights to prepare discussion goals.",
  },
  {
    step: "04",
    title: "1-on-1 Counselling",
    description: "Live empathetic session exploring student aspirations, strengths, and confusion.",
  },
  {
    step: "05",
    title: "Evaluation & Decision",
    description: "Counsellor evaluates readiness to determine the best strategic next step:",
    isBranching: true,
    branchA: "Clarity → Personalized report",
    branchB: "Explore → Follow-up session",
  },
  {
    step: "06",
    title: "Guidance Report",
    description: "AI-assisted, counsellor-verified comprehensive career guidance report.",
  },
  {
    step: "07",
    title: "Action Plan",
    description: "Receive vetted career pathways, colleges, exams, and a 3–6 month plan.",
  },
  {
    step: "08",
    title: "Ongoing Mentorship",
    description: "Track progress, review action milestones, and book follow-up check-ins.",
  },
];

const Index = () => {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [isCaseStudyOpen, setIsCaseStudyOpen] = useState(false);
  const [selectedCounsellor, setSelectedCounsellor] = useState<(typeof counsellors)[number] | null>(null);
  const [counsellorIndex, setCounsellorIndex] = useState(counsellors.length);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [activeRoadmapStep, setActiveRoadmapStep] = useState<number>(0);

  // 3 copies to enable infinite seamless smooth sliding
  const extendedCounsellors = [...counsellors, ...counsellors, ...counsellors];

  const prevCounsellor = () => {
    setIsTransitioning(true);
    setCounsellorIndex((prev) => prev - 1);
  };

  const nextCounsellor = () => {
    setIsTransitioning(true);
    setCounsellorIndex((prev) => prev + 1);
  };

  const handleTransitionEnd = () => {
    if (counsellorIndex >= counsellors.length * 2) {
      setIsTransitioning(false);
      setCounsellorIndex((prev) => prev - counsellors.length);
      setTimeout(() => setIsTransitioning(true), 20);
    } else if (counsellorIndex < counsellors.length) {
      setIsTransitioning(false);
      setCounsellorIndex((prev) => prev + counsellors.length);
      setTimeout(() => setIsTransitioning(true), 20);
    }
  };

  const activeDot = ((counsellorIndex % counsellors.length) + counsellors.length) % counsellors.length;
  const activeStep = sessionRoadmapSteps[activeRoadmapStep] ?? sessionRoadmapSteps[0];

  return (
    <main className="min-h-screen font-sans text-slate-900 bg-[#F8FAFC] selection:bg-sky-200/70 selection:text-[#0F2B4A]">

      {/* ─── NAVBAR ─────────────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-[68px] flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3 group min-w-0">
            <div className="relative shrink-0 p-0.5 rounded-full bg-gradient-to-br from-[#0D4F80]/30 to-[#0D9488]/30">
              <img
                src={wabiLogo}
                alt="Wabi"
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full object-cover bg-white"
              />
            </div>
            <div className="min-w-0">
              <span className="font-semibold uppercase tracking-[0.11em] text-xs sm:text-sm text-slate-900 block leading-none truncate group-hover:text-[#0D4F80] transition-colors">
                Wabi Career Guidance
              </span>
              <span className="font-mono-label text-[9px] sm:text-[10px] font-medium text-slate-500 tracking-[0.16em] uppercase block mt-1 truncate">
                Career Counselling
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {[
              { to: "/faq", label: "FAQ" },
              { to: "/counsellor", label: "Counsellor Login" },
              { to: "/career-reports", label: "Explore Careers" },
              { to: "/student-internships", label: "Immersion Programs" },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="text-[13px] font-medium text-slate-600 hover:text-[#0F2B4A] px-3.5 py-2 rounded-full hover:bg-slate-100/90 transition-all"
              >
                {item.label}
              </Link>
            ))}

            <div className="pl-2">
              <button
                type="button"
                onClick={() => setIsBookingModalOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full font-semibold text-[13px] bg-[#0F2B4A] text-white hover:bg-[#163B63] transition-all shadow-[0_4px_14px_rgba(15,43,74,0.18)] hover:shadow-[0_8px_22px_rgba(15,43,74,0.26)] cursor-pointer hover:-translate-y-0.5 active:translate-y-0"
              >
                <Calendar className="w-3.5 h-3.5 text-[#5EEAD4]" />
                Book Online Counselling
              </button>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-full border border-slate-200 bg-white text-slate-700 hover:text-[#0F2B4A] shadow-2xs cursor-pointer transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Panel */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200/80 px-4 py-4 space-y-2 bg-white/98 backdrop-blur-xl animate-in slide-in-from-top-2 duration-200">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setIsBookingModalOpen(true);
              }}
              className="w-full flex items-center justify-between p-3.5 rounded-2xl font-semibold text-xs bg-[#0F2B4A] text-white shadow-sm cursor-pointer"
            >
              <span className="flex items-center gap-2.5">
                <Calendar className="w-4 h-4 text-[#5EEAD4]" />
                Book Online Counselling
              </span>
              <ChevronRight className="w-4 h-4 opacity-60" />
            </button>
            <Link
              to="/career-reports"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between p-3.5 rounded-2xl font-semibold text-xs bg-slate-50 border border-slate-200/80 text-slate-800 hover:bg-slate-100 transition-colors"
            >
              <span className="flex items-center gap-2.5">
                <BookOpen className="w-4 h-4 text-[#0D4F80]" />
                Explore Careers
              </span>
              <ChevronRight className="w-4 h-4 opacity-40" />
            </Link>
            <Link
              to="/student-internships"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between p-3.5 rounded-2xl font-semibold text-xs bg-slate-50 border border-slate-200/80 text-slate-800 hover:bg-slate-100 transition-colors"
            >
              <span className="flex items-center gap-2.5">
                <Briefcase className="w-4 h-4 text-[#0D4F80]" />
                Immersion Programs
              </span>
              <ChevronRight className="w-4 h-4 opacity-40" />
            </Link>
            <Link
              to="/faq"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between p-3.5 rounded-2xl font-semibold text-xs bg-slate-50 border border-slate-200/80 text-slate-800 hover:bg-slate-100 transition-colors"
            >
              <span className="flex items-center gap-2.5">
                <BookOpen className="w-4 h-4 text-[#0D4F80]" />
                FAQ
              </span>
              <ChevronRight className="w-4 h-4 opacity-40" />
            </Link>
            <Link
              to="/counsellor"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between p-3.5 rounded-2xl font-semibold text-xs bg-slate-50 border border-slate-200/80 text-slate-800 hover:bg-slate-100 transition-colors"
            >
              <span className="flex items-center gap-2.5">
                <Lock className="w-4 h-4 text-[#0D4F80]" />
                Counsellor Login
              </span>
              <ChevronRight className="w-4 h-4 opacity-40" />
            </Link>
          </div>
        )}
      </header>

      {/* ─── HERO ──────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b border-slate-200/80">
        {/* Crisp atmospheric gradient + subtle architectural grid */}
        <div
          className="absolute inset-0 -z-10 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 70% 55% at 78% 12%, rgba(56, 189, 248, 0.14) 0%, transparent 65%), radial-gradient(ellipse 60% 55% at 15% 5%, rgba(13, 148, 136, 0.08) 0%, transparent 70%), linear-gradient(to right, rgba(15, 43, 74, 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(15, 43, 74, 0.03) 1px, transparent 1px)",
            backgroundSize: "100% 100%, 100% 100%, 56px 56px, 56px 56px",
          }}
        />

        <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-10 sm:pt-14 pb-14 sm:pb-20">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Editorial Headline & National Studies Bento */}
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-5">
                <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-sm border border-slate-200/90 shadow-[0_1px_4px_rgba(15,43,74,0.05)]">
                  <span className="w-2 h-2 rounded-full bg-[#0D9488] animate-pulse" />
                  <span className="font-mono-label text-[11px] font-medium tracking-[0.06em] uppercase text-slate-600">
                    Personalised Career Counselling for Indian Students
                  </span>
                </div>

                <h1
                  className="font-display font-semibold leading-[1.06] tracking-[-0.025em] text-[#0F172A]"
                  style={{ fontSize: "clamp(2.25rem, 4.8vw, 3.85rem)" }}
                >
                  Every Career Decision Needs the{" "}
                  <span className="italic font-medium bg-gradient-to-r from-[#0D4F80] to-[#0D9488] bg-clip-text text-transparent">
                    Right Guidance!
                  </span>
                </h1>
              </div>

              {/* National Studies Reveal — Hairline Metric Strip */}
              <div className="rounded-3xl bg-white/90 backdrop-blur-md border border-slate-200/80 p-5 sm:p-6 shadow-[0_16px_40px_-18px_rgba(15,43,74,0.12)] space-y-4">
                <div className="flex items-center justify-between gap-3 pb-3 border-b border-slate-100">
                  <p className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0D4F80]">
                    What national studies reveal
                  </p>
                  <span className="hidden sm:inline-block h-px flex-1 bg-slate-100" />
                </div>

                <div className="grid sm:grid-cols-3 gap-4 sm:gap-5">
                  {nationalStudiesStats.map(({ stat, text, pct }) => (
                    <div
                      key={stat}
                      className="group rounded-2xl bg-[#F8FAFC] border border-slate-200/75 p-4 flex flex-col justify-between space-y-3 hover:bg-white hover:border-[#0D4F80]/35 hover:shadow-sm transition-all duration-300"
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="font-display text-3xl sm:text-[2rem] font-semibold tracking-tight text-[#0F2B4A] leading-none tabular-nums">
                            {stat}
                          </span>
                        </div>

                        {/* Precision Scale Bar */}
                        <div className="space-y-1">
                          <div className="h-1.5 w-full rounded-full bg-slate-200/80 overflow-hidden">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-[#0D4F80] to-[#0D9488] origin-left"
                              style={{
                                width: `${pct}%`,
                                animation: "barFill 1s cubic-bezier(0.22, 1, 0.36, 1) forwards",
                              }}
                            />
                          </div>
                        </div>
                      </div>

                      <p className="text-xs leading-relaxed font-medium text-slate-600">
                        {text}
                      </p>
                    </div>
                  ))}
                </div>

                <p className="text-[11px] italic text-slate-400 pt-0.5">
                  Source: Peer-reviewed research (IJNRD, 2023) &amp; India Today national investigation.
                </p>
              </div>
            </div>

            {/* Right Column: Framed Interactive Illustration + Explore Careers CTA */}
            <div className="lg:col-span-5">
              <div className="relative rounded-[28px] bg-gradient-to-b from-white to-[#EEF5FA] border border-slate-200/90 p-6 sm:p-8 shadow-[0_24px_60px_-24px_rgba(15,43,74,0.16)] overflow-hidden">
                {/* Subtle atmospheric halo matching Lottie */}
                <div
                  className="absolute -top-20 -right-20 w-56 h-56 rounded-full pointer-events-none"
                  style={{
                    background: "radial-gradient(circle, rgba(56,189,248,0.18) 0%, transparent 70%)",
                  }}
                />

                <div className="relative max-w-sm mx-auto w-full flex items-center justify-center aspect-[4/3]">
                  <DotLottieReact
                    src={questionAnimation || "/question.lottie"}
                    loop
                    autoplay
                    className="w-full h-full object-contain"
                  />
                </div>

                <div className="mt-5 pt-5 border-t border-slate-200/80 flex flex-col items-center">
                  <button
                    type="button"
                    onClick={() => navigate("/career-reports")}
                    className="w-full flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-2xl font-semibold text-sm sm:text-base bg-[#0F2B4A] text-white hover:bg-[#163B63] cursor-pointer transition-all shadow-[0_10px_24px_-8px_rgba(15,43,74,0.45)] hover:shadow-[0_14px_28px_-8px_rgba(15,43,74,0.55)] hover:-translate-y-0.5 active:translate-y-0 group"
                  >
                    <BookOpen className="w-4 h-4 text-[#5EEAD4]" />
                    <span>Explore Careers</span>
                    <ArrowRight className="w-4 h-4 ml-0.5 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes barFill {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }
        .counsellor-slider-track {
          --slide-pct: 100%;
        }
        @media (min-width: 640px) {
          .counsellor-slider-track {
            --slide-pct: 50%;
          }
        }
        @media (min-width: 1024px) {
          .counsellor-slider-track {
            --slide-pct: 25%;
          }
        }
      `}</style>

      {/* ─── CAREER COUNSELLORS CAROUSEL ───────────────────────────────────── */}
      <section className="relative bg-[#F1F5F9] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 sm:py-16">
          {/* Editorial Section Header + Top Navigation Controls */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7 sm:mb-9">
            <div className="space-y-2 max-w-2xl">
              <p className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0D4F80]">
                Certified Guidance Professionals
              </p>
              <h2
                className="font-display font-semibold leading-[1.1] tracking-[-0.02em] text-[#0F172A]"
                style={{ fontSize: "clamp(1.75rem, 3.6vw, 2.65rem)" }}
              >
                Meet Our Career Counsellors
              </h2>
            </div>

            <div className="flex items-center gap-2 self-start sm:self-end">
              <span className="font-mono-label text-xs font-medium text-slate-500 tabular-nums px-3 py-1.5 rounded-full bg-white border border-slate-200/80 shadow-2xs">
                0{activeDot + 1} / 0{counsellors.length}
              </span>
            </div>
          </div>

          {/* Smooth Sliding Gallery Track */}
          <div className="overflow-hidden py-3 -my-3">
            <div
              className="flex -mx-2.5 counsellor-slider-track"
              style={{
                transform: `translateX(calc(${counsellorIndex} * -1 * var(--slide-pct)))`,
                transition: isTransitioning
                  ? "transform 520ms cubic-bezier(0.22, 1, 0.36, 1)"
                  : "none",
              }}
              onTransitionEnd={handleTransitionEnd}
            >
              {extendedCounsellors.map((counsellor, idx) => (
                <div
                  key={`${counsellor.name}-${idx}`}
                  className="w-full sm:w-1/2 lg:w-1/4 shrink-0 px-2.5"
                >
                  <article className="rounded-[20px] border border-slate-200/90 bg-white shadow-[0_6px_24px_-12px_rgba(15,43,74,0.08)] hover:shadow-[0_22px_45px_-18px_rgba(15,43,74,0.18)] hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col group h-full">
                    {/* Portrait Frame */}
                    <div className="relative h-44 sm:h-48 bg-slate-50 border-b border-slate-100 overflow-hidden flex items-center justify-center">
                      <img
                        src={counsellor.photo}
                        alt=""
                        aria-hidden="true"
                        className="absolute inset-0 w-full h-full object-cover object-center scale-110 blur-2xl opacity-45 pointer-events-none"
                      />
                      <div className="absolute inset-0 bg-white/25 pointer-events-none" />
                      <img
                        src={counsellor.photo}
                        alt={counsellor.name}
                        className="relative z-10 w-full h-full object-contain object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </div>

                    {/* Editorial Card Body */}
                    <div className="flex-1 p-4 flex flex-col justify-between bg-white">
                      <div>
                        <p className="font-mono-label text-[10px] font-semibold uppercase tracking-[0.11em] text-[#0D9488] leading-snug mb-1">
                          {counsellor.role}
                        </p>
                        <h3 className="font-display text-lg font-semibold text-[#0F172A] leading-snug tracking-tight">
                          {counsellor.name}
                        </h3>
                        <p className="text-[11.5px] font-medium text-slate-600 mt-1 leading-snug">
                          {counsellor.qualification}
                        </p>

                        {/* Specialization Chips */}
                        <div className="flex flex-wrap gap-1.5 mt-2.5">
                          {counsellor.specializations.map((spec, i) => (
                            <span
                              key={i}
                              className="text-[10px] px-2 py-0.5 rounded-full bg-[#F0F7FF] text-[#0F2B4A] border border-[#D6E6F5] font-medium"
                            >
                              {spec}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Profile Action */}
                      <div className="pt-3 mt-3 border-t border-slate-100">
                        <button
                          type="button"
                          onClick={() => setSelectedCounsellor(counsellor)}
                          className="w-full inline-flex items-center justify-between px-3.5 py-2 rounded-xl bg-slate-50 hover:bg-[#0F2B4A] text-[#0F172A] hover:text-white text-xs font-semibold transition-colors cursor-pointer border border-slate-200/80 group/btn"
                        >
                          <span>View Full Profile</span>
                          <ArrowRight className="w-3.5 h-3.5 text-[#0D4F80] group-hover/btn:text-[#5EEAD4] transition-transform group-hover/btn:translate-x-0.5" />
                        </button>
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>

          {/* Prev / Dots / Next Controls at Bottom */}
          <div className="flex items-center justify-center gap-4 mt-6">
            <button
              type="button"
              onClick={prevCounsellor}
              aria-label="Previous profile"
              className="shrink-0 w-11 h-11 sm:w-10 sm:h-10 rounded-full border border-slate-200 bg-white hover:bg-[#0F2B4A] text-slate-700 hover:text-white hover:border-[#0F2B4A] flex items-center justify-center shadow-xs transition-all cursor-pointer active:scale-95"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2">
              {counsellors.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setIsTransitioning(true);
                    setCounsellorIndex(counsellors.length + idx);
                  }}
                  aria-label={`Go to counsellor ${idx + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === activeDot
                      ? "w-7 bg-[#0F2B4A]"
                      : "w-2 bg-slate-300 hover:bg-slate-400"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={nextCounsellor}
              aria-label="Next profile"
              className="shrink-0 w-11 h-11 sm:w-10 sm:h-10 rounded-full border border-slate-200 bg-white hover:bg-[#0F2B4A] text-slate-700 hover:text-white hover:border-[#0F2B4A] flex items-center justify-center shadow-xs transition-all cursor-pointer active:scale-95"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* ─── SESSIONS ROADMAP (INTERACTIVE ARCHITECTURAL JOURNEY) ───────────── */}
      <section className="relative overflow-hidden py-16 sm:py-24 bg-[#F8FAFC]">
        <div
          className="absolute inset-0 -z-10 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 60% 45% at 20% 20%, rgba(13, 79, 128, 0.06) 0%, transparent 70%)",
          }}
        />

        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10 sm:space-y-12">
          {/* Header + Journey Progress Bar */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200/90 shadow-2xs">
                <span className="w-2 h-2 rounded-full bg-[#0D9488]" />
                <span className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0D4F80]">
                  Session Roadmap
                </span>
              </div>

              <h2
                className="font-display font-semibold leading-[1.1] tracking-[-0.02em] text-[#0F172A]"
                style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.65rem)" }}
              >
                How Your 1-on-1 Guidance Session Works
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                A step-by-step journey from booking to career clarity. Follow the path to see what happens at every milestone.
              </p>
            </div>

            {/* Interactive Start -> 01..08 -> End Rail (Desktop/Tablet) */}
            <div className="hidden sm:flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs shrink-0">
              <span className="font-mono-label text-[11px] font-semibold uppercase tracking-wider text-[#0D4F80] pr-1">
                Start
              </span>
              <div className="flex items-center gap-1.5">
                {sessionRoadmapSteps.map((s, idx) => {
                  const isCurrent = idx === activeRoadmapStep;
                  const isPassed = idx < activeRoadmapStep;
                  return (
                    <button
                      key={s.step}
                      type="button"
                      onClick={() => setActiveRoadmapStep(idx)}
                      title={`Step ${s.step}: ${s.title}`}
                      className={`w-7 h-7 rounded-full font-mono-label text-[11px] font-semibold transition-all cursor-pointer ${
                        isCurrent
                          ? "bg-[#0F2B4A] text-white ring-2 ring-sky-400/50 scale-110"
                          : isPassed
                          ? "bg-[#E0F2FE] text-[#0D4F80] hover:bg-[#BAE6FD]"
                          : "bg-slate-50 text-slate-500 border border-slate-200 hover:border-slate-300"
                      }`}
                    >
                      {s.step}
                    </button>
                  );
                })}
              </div>
              <span className="font-mono-label text-[11px] font-semibold uppercase tracking-wider text-[#0F2B4A] pl-1">
                End 🎯
              </span>
            </div>
          </div>

          {/* 12-Col Interactive Split: Active Spotlight + Full 8-Step Path */}
          <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* Left Column: Active Step Spotlight */}
            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <div className="rounded-[26px] bg-[#0F2B4A] text-white p-6 sm:p-7 shadow-[0_24px_60px_-22px_rgba(15,43,74,0.48)] border border-[#1E446E] relative overflow-hidden sm:h-[380px] flex flex-col justify-between">
                {/* Subtle ambient glow */}
                <div
                  className="absolute -top-24 -right-24 w-60 h-60 rounded-full pointer-events-none"
                  style={{
                    background: "radial-gradient(circle, rgba(56,189,248,0.22) 0%, transparent 70%)",
                  }}
                />

                {/* Top Content */}
                <div className="relative space-y-4">
                  {/* Top Bar */}
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.08] border border-white/10 font-mono-label text-[11px] font-medium tracking-wider text-[#5EEAD4]">
                      {activeRoadmapStep === 0
                        ? "Start"
                        : activeRoadmapStep === sessionRoadmapSteps.length - 1
                        ? "End 🎯"
                        : `Step ${activeStep.step}`}
                    </span>
                    <span className="font-mono-label text-xs text-sky-200/75 tabular-nums">
                      {activeStep.step} / 0{sessionRoadmapSteps.length}
                    </span>
                  </div>

                  {/* Step Number + Title */}
                  <div className="space-y-1.5">
                    <div className="font-display text-5xl font-medium text-[#5EEAD4] leading-none tracking-tight tabular-nums">
                      {activeStep.step}
                    </div>
                    <h3 className="font-display text-2xl sm:text-[1.65rem] font-semibold text-white leading-tight pt-1">
                      {activeStep.title}
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {activeStep.description}
                    </p>
                  </div>

                  {/* Step 05 Branching Highlight (compact 2-col so card height stays identical) */}
                  {activeStep.isBranching && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-0.5">
                      <div className="rounded-xl bg-white/[0.08] border border-[#5EEAD4]/35 px-3 py-2 flex items-center gap-2">
                        <GitFork className="w-3.5 h-3.5 text-[#5EEAD4] shrink-0" />
                        <span className="text-[11px] font-semibold text-white leading-snug">
                          {activeStep.branchA}
                        </span>
                      </div>
                      <div className="rounded-xl bg-white/[0.04] border border-white/15 px-3 py-2 flex items-center gap-2">
                        <GitFork className="w-3.5 h-3.5 text-sky-300 shrink-0" />
                        <span className="text-[11px] font-semibold text-slate-200 leading-snug">
                          {activeStep.branchB}
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Progress Track */}
                <div className="relative space-y-3 pt-3 border-t border-white/10">
                  <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#38BDF8] to-[#2DD4BF] transition-all duration-300"
                      style={{
                        width: `${((activeRoadmapStep + 1) / sessionRoadmapSteps.length) * 100}%`,
                      }}
                    />
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveRoadmapStep((prev) =>
                          prev === 0 ? sessionRoadmapSteps.length - 1 : prev - 1
                        )
                      }
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/[0.08] hover:bg-white/[0.16] text-xs font-semibold text-slate-200 transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      Previous
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setActiveRoadmapStep((prev) =>
                          prev === sessionRoadmapSteps.length - 1 ? 0 : prev + 1
                        )
                      }
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2DD4BF] hover:bg-[#5EEAD4] text-xs font-bold text-[#0F172A] transition-colors cursor-pointer"
                    >
                      Next Step
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: All 8 Milestones Visible at a Glance */}
            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-3.5">
              {sessionRoadmapSteps.map((stepItem, idx) => {
                const isSelected = activeRoadmapStep === idx;
                return (
                  <button
                    key={stepItem.step}
                    type="button"
                    onClick={() => setActiveRoadmapStep(idx)}
                    className={`text-left rounded-2xl p-5 border transition-all duration-200 cursor-pointer flex flex-col justify-between gap-3 relative group ${
                      isSelected
                        ? "bg-white border-[#0D4F80] shadow-[0_14px_34px_-16px_rgba(13,79,128,0.28)] ring-1 ring-sky-400/40"
                        : "bg-white/90 border-slate-200/85 hover:bg-white hover:border-slate-300 hover:shadow-sm"
                    }`}
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center justify-center w-8 h-8 rounded-full font-mono-label text-xs font-semibold transition-colors ${
                            isSelected
                              ? "bg-[#0F2B4A] text-[#5EEAD4]"
                              : "bg-[#EEF5FA] text-[#0D4F80] group-hover:bg-[#DCEBFA]"
                          }`}
                        >
                          {stepItem.step}
                        </span>

                        {idx === 0 && (
                          <span className="font-mono-label text-[10px] font-semibold uppercase tracking-wider text-[#0D4F80] bg-[#EEF5FA] px-2.5 py-0.5 rounded-full border border-[#D6E6F5]">
                            Start
                          </span>
                        )}
                        {idx === sessionRoadmapSteps.length - 1 && (
                          <span className="font-mono-label text-[10px] font-semibold uppercase tracking-wider text-[#0F766E] bg-[#F0FDFA] px-2.5 py-0.5 rounded-full border border-[#CCFBF1]">
                            End 🎯
                          </span>
                        )}
                      </div>

                      <div>
                        <h3
                          className={`font-display text-lg font-semibold leading-snug transition-colors ${
                            isSelected ? "text-[#0D4F80]" : "text-[#0F172A]"
                          }`}
                        >
                          {stepItem.title}
                        </h3>
                        <p className="text-xs leading-relaxed text-slate-600 mt-1">
                          {stepItem.description}
                        </p>
                      </div>
                    </div>

                    {stepItem.isBranching && (
                      <div className="pt-2 border-t border-slate-100 space-y-1.5 w-full">
                        <div className="flex items-center gap-2 text-[11px] font-semibold text-[#0F2B4A] bg-[#F0F7FF] px-2.5 py-1.5 rounded-lg border border-[#D6E6F5]">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#0D4F80] shrink-0" />
                          <span>{stepItem.branchA}</span>
                        </div>
                        <div className="flex items-center gap-2 text-[11px] font-semibold text-[#0F766E] bg-[#F0FDFA] px-2.5 py-1.5 rounded-lg border border-[#CCFBF1]">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#0D9488] shrink-0" />
                          <span>{stepItem.branchB}</span>
                        </div>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ────────────────────────────────────────────────────────── */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10 space-y-8">
          <ContactUsSection variant="light" />
          <div className="pt-6 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <img
                src={wabiLogo}
                alt="Wabi"
                className="w-7 h-7 rounded-full object-cover ring-1 ring-slate-200"
              />
              <span className="text-xs font-medium text-slate-500">
                © {new Date().getFullYear()} Wabi Resolutions &amp; Career Guidance
              </span>
            </div>
            <div className="flex items-center gap-6 text-xs font-semibold text-slate-600">
              <Link to="/career-reports" className="hover:text-[#0F2B4A] transition-colors">
                Explore Careers
              </Link>
              <Link to="/faq" className="hover:text-[#0F2B4A] transition-colors">
                FAQ
              </Link>
              <Link to="/counsellor" className="hover:text-[#0F2B4A] transition-colors">
                Counsellor Login
              </Link>
            </div>
          </div>
        </div>
      </footer>

      {/* Book Online Counselling Modal */}
      <BookOnlineCounsellingModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
      />

      {/* Counsellor / Mentor Full Profile Modal */}
      <Dialog open={!!selectedCounsellor} onOpenChange={(open) => !open && setSelectedCounsellor(null)}>
        <DialogContent className="sm:max-w-lg rounded-3xl p-0 overflow-hidden bg-white border-slate-200">
          {selectedCounsellor && (
            <div>
              <div className="bg-[#0F2B4A] text-white p-5 sm:p-6 flex items-center gap-4">
                <img
                  src={selectedCounsellor.photo}
                  alt={selectedCounsellor.name}
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover object-top border border-white/15 shrink-0"
                />
                <div className="min-w-0">
                  <DialogHeader>
                    <p className="font-mono-label text-[10px] font-semibold uppercase tracking-wider text-[#5EEAD4] text-left">
                      {selectedCounsellor.role}
                    </p>
                    <DialogTitle className="font-display text-xl sm:text-2xl font-semibold text-white text-left">
                      {selectedCounsellor.name}
                    </DialogTitle>
                  </DialogHeader>
                  <p className="text-xs text-slate-300 font-medium mt-1">
                    {selectedCounsellor.qualification}
                  </p>
                </div>
              </div>

              <div className="p-5 sm:p-6 space-y-5">
                <div>
                  <h4 className="font-mono-label text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                    About the Counsellor
                  </h4>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {selectedCounsellor.bio}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono-label text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
                    Key Areas of Guidance
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedCounsellor.specializations.map((spec, i) => (
                      <span
                        key={i}
                        className="text-xs px-3 py-1 rounded-full bg-[#F0F7FF] border border-[#D6E6F5] text-[#0F2B4A] font-medium"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setSelectedCounsellor(null)}
                  className="px-4 py-2 rounded-full text-xs font-semibold text-slate-700 hover:text-slate-900 bg-white border border-slate-200 hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCounsellor(null);
                    setIsBookingModalOpen(true);
                  }}
                  className="px-5 py-2 rounded-full text-xs font-semibold text-white bg-[#0F2B4A] hover:bg-[#163B63] transition-colors cursor-pointer"
                >
                  Book Counselling
                </button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Case Study Modal: Two Students & A Dream (Plan A vs Plan B) */}
      <CaseStudyModal
        isOpen={isCaseStudyOpen}
        onClose={() => setIsCaseStudyOpen(false)}
      />

      {/* Floating Case Study Toggle */}
      <div className="fixed bottom-5 inset-x-0 pointer-events-none z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex justify-end">
          <div className="pointer-events-auto relative flex items-center">
            <button
              type="button"
              onClick={() => setIsCaseStudyOpen(true)}
              className="h-12 w-12 sm:w-auto sm:px-4 rounded-full bg-[#0F2B4A] hover:bg-[#163B63] text-white shadow-[0_12px_30px_-8px_rgba(15,43,74,0.48)] hover:shadow-[0_16px_34px_-8px_rgba(15,43,74,0.58)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 border border-[#5EEAD4]/30 cursor-pointer flex items-center justify-center gap-2.5 relative group"
              aria-label="Read Case Study: Two Students & A Dream"
              title="Read Case Study: Two Students & A Dream"
            >
              <BookOpen className="w-4 h-4 text-[#5EEAD4] shrink-0" />
              <span className="hidden sm:inline text-xs font-semibold tracking-wide pr-1">
                Case Study
              </span>
              <span className="w-2 h-2 bg-[#2DD4BF] rounded-full animate-pulse shrink-0" />
            </button>
          </div>
        </div>
      </div>

    </main>
  );
};

export default Index;
