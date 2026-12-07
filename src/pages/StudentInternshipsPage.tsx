import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Calendar,
  CheckCircle2,
  Users,
  Clock,
  ArrowRight,
  ChevronRight,
  ShieldCheck,
  X,
  Check,
  GraduationCap,
  Briefcase,
  Menu,
  Sparkles,
  Compass,
  Wallet,
  Ticket,
} from "lucide-react";
import wabiLogo from "@/lib/wabi_resolutions_logo.jpeg";
import { BookOnlineCounsellingModal } from "@/components/common/BookOnlineCounsellingModal";
import { ContactUsSection } from "@/components/common/ContactUsSection";
import {
  IMMERSION_PROGRAMS,
  CAREER_CRAFT_WORKSHOP,
  type ImmersionProgram,
} from "@/lib/immersion-programs-data";

export type InternshipCourse = ImmersionProgram;
export const INTERNSHIP_COURSES = IMMERSION_PROGRAMS;

export default function StudentInternshipsPage() {
  const [selectedCategory, setSelectedCategory] = useState<
    "all" | "medical" | "tech" | "finance"
  >("all");
  const [selectedCourse, setSelectedCourse] = useState<ImmersionProgram | null>(null);
  const [isWorkshopModalOpen, setIsWorkshopModalOpen] = useState(false);
  const [workshopTab, setWorkshopTab] = useState<"flow" | "challenge" | "inclusions">("flow");
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [isEnrollModalOpen, setIsEnrollModalOpen] = useState(false);
  const [enrollTarget, setEnrollTarget] = useState<{
    id: string;
    title: string;
    summary: string;
    previewRoute: string;
  } | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeModalTab, setActiveModalTab] = useState<
    "curriculum" | "mentor" | "inclusions"
  >("curriculum");

  const navigate = useNavigate();

  // Enrollment Form State
  const [studentName, setStudentName] = useState("");
  const [parentPhone, setParentPhone] = useState("");
  const [studentGrade, setStudentGrade] = useState("Class 10");
  const [city, setCity] = useState("");
  const [enrolledSuccess, setEnrolledSuccess] = useState(false);

  const filteredCourses =
    selectedCategory === "all"
      ? IMMERSION_PROGRAMS
      : IMMERSION_PROGRAMS.filter((c) => c.category === selectedCategory);

  const handleOpenEnroll = (course: ImmersionProgram) => {
    setEnrollTarget({
      id: course.id,
      title: course.title,
      summary: `Includes morning learn & group quiz, ${course.mentorTitleShort.toLowerCase()}-led afternoon, quiz card & certificate.`,
      previewRoute: `/student-internship/${course.id}`,
    });
    setEnrolledSuccess(false);
    setIsEnrollModalOpen(true);
  };

  const handleOpenWorkshopEnroll = () => {
    setEnrollTarget({
      id: CAREER_CRAFT_WORKSHOP.id,
      title: `${CAREER_CRAFT_WORKSHOP.title} (${CAREER_CRAFT_WORKSHOP.subtitle})`,
      summary:
        "Includes Dream Slips, Case Study, 3-Counter Path Builder, Two-Wheel Challenge, Boarding Pass & Take-Home QR Card.",
      previewRoute: "/career-craft-workshop",
    });
    setEnrolledSuccess(false);
    setIsEnrollModalOpen(true);
  };

  const handleEnrollSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setEnrolledSuccess(true);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans antialiased flex flex-col selection:bg-sky-100 selection:text-[#0F2B4A]">
      {/* ─── TOP HEADER NAVBAR ────────────────────────────────────────────── */}
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5 sm:gap-3 group min-w-0">
            <img
              src={wabiLogo}
              alt="Wabi"
              className="w-8 h-8 sm:w-10 sm:h-10 rounded-full object-cover shadow-xs shrink-0 border border-slate-200"
            />
            <div className="min-w-0">
              <span className="font-semibold uppercase tracking-wider text-xs sm:text-base text-slate-900 block leading-none truncate group-hover:text-[#0D4F80] transition-colors">
                Wabi Career Guidance
              </span>
              <span className="text-[9px] sm:text-[10px] font-semibold text-slate-400 tracking-widest uppercase block mt-0.5 truncate">
                Career Counselling & Internships
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1.5 lg:gap-2">
            <Link
              to="/"
              className="flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-600 hover:text-[#0F2B4A] px-3 py-2 rounded-full hover:bg-slate-100 transition-all"
            >
              Home
            </Link>
            <Link
              to="/career-reports"
              className="flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-600 hover:text-[#0F2B4A] px-3 py-2 rounded-full hover:bg-slate-100 transition-all"
            >
              Explore Careers
            </Link>
            <Link
              to="/student-internships"
              className="flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0F2B4A] bg-[#EEF5FA] px-3 py-2 rounded-full transition-all"
            >
              Immersion Programs
            </Link>
            <Link
              to="/faq"
              className="flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-600 hover:text-[#0F2B4A] px-3 py-2 rounded-full hover:bg-slate-100 transition-all"
            >
              FAQ
            </Link>
            <button
              type="button"
              onClick={() => setIsBookingModalOpen(true)}
              className="flex items-center gap-1.5 px-4 py-2 rounded-full font-bold text-xs sm:text-sm transition-all shadow-xs hover:shadow-md cursor-pointer hover:-translate-y-0.5 active:translate-y-0 text-white bg-[#0F2B4A] hover:bg-[#163B63]"
            >
              <Calendar className="w-3.5 h-3.5 text-[#5EEAD4]" />
              Book Counselling
            </button>
          </nav>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-full border border-slate-200 bg-white text-slate-700 hover:text-[#0F2B4A] shadow-2xs cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 px-4 py-3 space-y-2 bg-white/98 backdrop-blur-lg">
            <Link
              to="/student-internships"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between p-3 rounded-xl font-bold text-xs bg-slate-50 border border-slate-200 text-slate-800"
            >
              <span>Immersion Programs</span>
              <ChevronRight className="w-4 h-4 opacity-50" />
            </Link>
            <Link
              to="/career-reports"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between p-3 rounded-xl font-bold text-xs bg-slate-50 border border-slate-200 text-slate-800"
            >
              <span>Explore Careers</span>
              <ChevronRight className="w-4 h-4 opacity-50" />
            </Link>
            <Link
              to="/faq"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between p-3 rounded-xl font-bold text-xs bg-slate-50 border border-slate-200 text-slate-800"
            >
              <span>FAQ</span>
              <ChevronRight className="w-4 h-4 opacity-50" />
            </Link>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setIsBookingModalOpen(true);
              }}
              className="w-full flex items-center justify-between p-3 rounded-xl font-bold text-xs bg-[#0F2B4A] text-white"
            >
              <span className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#5EEAD4]" />
                Book Online Counselling
              </span>
              <ChevronRight className="w-4 h-4 opacity-50" />
            </button>
          </div>
        )}
      </header>

      {/* ─── CAREER COURSE DIRECTORY ───────────────────────────────────────── */}
      <section className="py-8 sm:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-10">
          {/* ── 1. MULTI-CAREER DISCOVERY WORKSHOP (CAREER CRAFT) ── */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D4F80] bg-[#EEF5FA] border border-[#D6E6F5] px-2.5 py-1 rounded-full mb-2">
                  <Compass className="w-3.5 h-3.5 text-[#0D9488]" />
                  <span>{CAREER_CRAFT_WORKSHOP.badge}</span>
                </div>
                <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
                  {CAREER_CRAFT_WORKSHOP.title}
                </h1>
                <p className="text-xs sm:text-sm text-slate-600 font-normal mt-1">
                  A different kind of immersion program — explore &amp; test <strong>any</strong> dream career before committing, using the Four Circles framework.
                </p>
              </div>
            </div>

            <div className="group relative bg-white border-[1.5px] border-[#CBD5E1] hover:border-[#0D4F80] rounded-2xl overflow-hidden shadow-[0_2px_12px_-2px_rgba(15,43,74,0.08)] hover:shadow-[0_14px_30px_-8px_rgba(15,43,74,0.16)] transition-all duration-200">
              <div className="h-[2px] w-full bg-gradient-to-r from-[#0F2B4A] via-[#0D4F80] to-[#0D9488]" />
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="relative h-48 sm:h-56 lg:h-auto lg:col-span-4 bg-slate-100 overflow-hidden">
                  <img
                    src={CAREER_CRAFT_WORKSHOP.image}
                    alt={CAREER_CRAFT_WORKSHOP.title}
                    className="w-full h-full object-cover object-top group-hover:scale-103 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F2B4A]/90 via-[#0F2B4A]/35 to-transparent" />
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#2DD4BF] text-[#0F172A] text-[10px] font-bold uppercase tracking-wider shadow-xs">
                    All Careers • Hands-On Game
                  </div>
                  <div className="absolute bottom-3.5 left-4 right-4 text-white space-y-0.5">
                    <div className="text-[10px] font-semibold text-[#5EEAD4] uppercase tracking-wider">
                      {CAREER_CRAFT_WORKSHOP.subtitle}
                    </div>
                    <div className="text-sm sm:text-base font-semibold leading-snug">
                      &ldquo;{CAREER_CRAFT_WORKSHOP.tagline}&rdquo;
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-8 flex flex-col justify-between">
                  <div className="p-4 sm:p-5 space-y-3">
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                      A hands-on multi-career discovery game where students map any dream career and test it across <strong>Interest, Skills, Opportunity &amp; Finance</strong> before deciding.
                    </p>

                    <div className="flex flex-wrap gap-2 text-[11px] font-semibold">
                      <span className="px-2.5 py-1 rounded-lg bg-[#F8FAFC] border border-slate-200 text-slate-700 inline-flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#0D4F80]" />
                        {CAREER_CRAFT_WORKSHOP.duration}
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-[#F8FAFC] border border-slate-200 text-slate-700 inline-flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-[#0D4F80]" />
                        30 Students
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-[#F8FAFC] border border-slate-200 text-slate-700 inline-flex items-center gap-1.5">
                        <GraduationCap className="w-3.5 h-3.5 text-[#0D4F80]" />
                        Class 8–12 • All Streams
                      </span>
                    </div>
                  </div>

                  <div className="px-4 sm:px-5 py-3 bg-[#F1F5F9]/80 border-t border-slate-200 flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        setWorkshopTab("flow");
                        setIsWorkshopModalOpen(true);
                      }}
                      className="px-4 py-2 rounded-xl text-xs font-semibold text-[#0F2B4A] bg-white border border-slate-200 hover:border-[#0D4F80] hover:bg-[#EEF5FA] transition-colors cursor-pointer"
                    >
                      More Details
                    </button>
                    <button
                      type="button"
                      onClick={handleOpenWorkshopEnroll}
                      className="ml-auto px-5 py-2 rounded-xl text-xs font-semibold text-white bg-[#0F2B4A] hover:bg-[#163B63] transition-colors shadow-xs cursor-pointer inline-flex items-center gap-1.5"
                    >
                      <span>Enroll Now</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#5EEAD4]" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ── 2. SINGLE-CAREER 1-DAY IMMERSION PROGRAMS ── */}
          <div className="space-y-5 pt-2">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F766E] bg-teal-50 border border-teal-200 px-2.5 py-1 rounded-full mb-2">
                <Briefcase className="w-3.5 h-3.5 text-[#0D9488]" />
                <span>Single-Career Deep Dive Tracks</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
                Choose a 1-Day Single-Career Immersion
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 font-normal mt-1">
                30 students per cohort (6 groups of 5) — Morning guided learning &amp; group quiz, followed by a live mentor-led afternoon session.
              </p>
            </div>

            {/* Category Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none">
              {[
                { id: "all", label: "All Careers (3)" },
                { id: "medical", label: "Medical (1)" },
                { id: "tech", label: "Engineering (1)" },
                { id: "finance", label: "Finance / CA (1)" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedCategory(tab.id as typeof selectedCategory)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                    selectedCategory === tab.id
                      ? "bg-[#0F2B4A] text-white shadow-xs"
                      : "bg-white border border-slate-300 text-slate-600 hover:text-[#0F2B4A] hover:bg-slate-50"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {filteredCourses.map((course) => {
              const IconComp = course.icon;
              return (
                <div
                  key={course.id}
                  className="bg-white border-[1.5px] border-[#CBD5E1] hover:border-[#0D4F80] rounded-2xl overflow-hidden shadow-[0_2px_10px_-2px_rgba(15,43,74,0.08)] hover:shadow-[0_14px_30px_-8px_rgba(15,43,74,0.16)] transition-all flex flex-col group hover:-translate-y-1 duration-200"
                >
                  {/* Top Accent Hairline */}
                  <div className="h-[2px] w-full bg-gradient-to-r from-[#0F2B4A] via-[#0D4F80] to-[#0D9488] opacity-75 group-hover:opacity-100 transition-opacity" />

                  {/* Card Thumbnail */}
                  <div className="relative h-44 sm:h-48 bg-slate-100 overflow-hidden">
                    <img
                      src={course.image}
                      alt={course.title}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F2B4A]/90 via-[#0F2B4A]/25 to-transparent" />

                    {/* Duration Pill */}
                    <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-xs text-[10px] font-semibold text-[#0F2B4A] shadow-xs flex items-center gap-1 border border-slate-200/80">
                      <Clock className="w-3 h-3 text-[#0D9488]" />
                      <span>1-Day Program</span>
                    </div>

                    {/* Title & Icon on Thumbnail Base */}
                    <div className="absolute bottom-3 left-3.5 right-3.5 text-white">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-lg bg-white/20 backdrop-blur-md flex items-center justify-center shrink-0">
                          <IconComp className="w-4 h-4 text-[#5EEAD4]" />
                        </div>
                        <h3 className="text-[15px] font-semibold tracking-tight leading-snug drop-shadow-xs truncate">
                          {course.title}
                        </h3>
                      </div>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                    <div className="space-y-2.5">
                      <p className="text-xs text-slate-600 line-clamp-2 leading-snug font-normal">
                        {course.description}
                      </p>

                      {/* Stream Eligibility */}
                      <div className="text-[11px] font-semibold text-[#0D4F80] bg-[#F1F5F9] border border-slate-200 px-2.5 py-1.5 rounded-lg flex items-center gap-1.5">
                        <GraduationCap className="w-3.5 h-3.5 text-[#0D4F80] shrink-0" />
                        <span className="truncate">{course.eligibleStream}</span>
                      </div>

                      {/* 1-Day Schedule Highlight Box */}
                      <div className="text-[11px] bg-[#EEF5FA] border border-[#D6E6F5] p-2.5 rounded-xl space-y-0.5">
                        <div className="font-semibold flex items-center gap-1 text-[#0D4F80]">
                          <Sparkles className="w-3 h-3 text-[#0D9488] shrink-0" />
                          <span>{course.cardHighlightTitle}</span>
                        </div>
                        <p className="text-[11px] text-slate-700 leading-snug font-normal">
                          {course.cardHighlightText}
                        </p>
                      </div>

                      {/* Mentor Badge */}
                      <div className="text-[11px] text-slate-600 bg-slate-50 border border-slate-200/80 px-2.5 py-2 rounded-xl flex items-center gap-2">
                        <div className="w-6 h-6 rounded-lg bg-[#0F2B4A] text-[#5EEAD4] flex items-center justify-center shrink-0">
                          <Users className="w-3 h-3" />
                        </div>
                        <div className="min-w-0">
                          <span className="font-semibold text-slate-900 block truncate">
                            {course.mentorName}
                          </span>
                          <span className="text-[10px] text-slate-500 block truncate">
                            {course.mentorRole}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Footer Actions */}
                  <div className="px-4 py-2.5 bg-[#F1F5F9]/80 group-hover:bg-[#EEF5FA] border-t border-slate-200 group-hover:border-[#B8D4EA] flex items-center gap-2 transition-colors">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedCourse(course);
                        setActiveModalTab("curriculum");
                      }}
                      className="flex-1 py-2 rounded-xl text-xs font-semibold text-[#0F2B4A] bg-white border border-slate-200 hover:border-[#0D4F80] transition-colors cursor-pointer text-center"
                    >
                      View 1-Day Plan
                    </button>
                    <button
                      type="button"
                      onClick={() => handleOpenEnroll(course)}
                      className="flex-1 py-2 rounded-xl text-xs font-semibold text-white bg-[#0F2B4A] hover:bg-[#163B63] transition-colors shadow-2xs hover:shadow-xs cursor-pointer text-center flex items-center justify-center gap-1.5"
                    >
                      <span>Enroll Now</span>
                      <ArrowRight className="w-3 h-3 text-[#5EEAD4]" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
          </div>
        </div>
      </section>

      {/* ─── FOOTER CTA ───────────────────────────────────────────────────── */}
      <footer className="mt-auto bg-[#0F2B4A] text-white py-10 sm:py-12 border-t border-[#1E446E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center md:text-left">
              <div className="text-lg font-black tracking-wide">
                Wabi Experiential Student Internships
              </div>
              <p className="text-xs text-sky-200/80 max-w-md">
                Helping Indian students and parents make confident, pressure-free career decisions through structured 1-day career immersions.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setIsBookingModalOpen(true)}
                className="px-5 py-2.5 rounded-full font-bold text-xs bg-[#2DD4BF] hover:bg-[#5EEAD4] text-[#0F172A] transition-all shadow-xs cursor-pointer"
              >
                Talk to a Career Counsellor
              </button>
              <Link
                to="/career-reports"
                className="px-4 py-2.5 rounded-full font-bold text-xs bg-[#163B63] hover:bg-[#1E4D7F] text-white transition-all border border-[#285380]"
              >
                Explore 30+ Roadmaps
              </Link>
            </div>
          </div>

          <div className="pt-6 border-t border-[#1E446E]">
            <ContactUsSection variant="dark" />
          </div>
        </div>
      </footer>

      {/* ─── DETAILED COURSE MODAL (1-DAY SCHEDULE BREAKDOWN) ──────────────── */}
      {selectedCourse && (
        <div className="fixed inset-0 z-50 bg-[#0F2B4A]/60 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 animate-in fade-in duration-200">
          <div className="w-full max-w-4xl bg-[#F8FAFC] border-[1.5px] border-[#CBD5E1] rounded-3xl shadow-2xl flex flex-col max-h-[92vh] overflow-hidden text-slate-900">
            {/* Modal Top Bar */}
            <div className="bg-white border-b border-slate-200 px-4 py-3 sm:px-6 sm:py-4 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center text-white bg-gradient-to-br ${selectedCourse.gradient} shadow-2xs`}
                >
                  {React.createElement(selectedCourse.icon, { className: "w-5 h-5" })}
                </div>
                <div>
                  <div className="font-mono-label text-[10px] font-semibold uppercase tracking-wider text-[#0D9488]">
                    1-Day Immersion Program
                  </div>
                  <h3 className="text-sm sm:text-base font-semibold tracking-tight text-slate-900 leading-tight">
                    {selectedCourse.title}
                  </h3>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedCourse(null)}
                className="w-7 h-7 rounded-full bg-white hover:bg-rose-50 hover:text-rose-600 border border-slate-200 text-xs flex items-center justify-center text-slate-600 shadow-2xs cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Tabs */}
            <div className="flex items-center gap-1 px-4 sm:px-6 pt-3 border-b border-slate-200 bg-white shrink-0 overflow-x-auto scrollbar-none">
              {[
                { id: "curriculum", label: "1-Day Schedule" },
                { id: "mentor", label: `${selectedCourse.mentorTitleShort}-Led Session` },
                { id: "inclusions", label: "What's Included" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveModalTab(tab.id as typeof activeModalTab)}
                  className={`px-3 py-2 text-xs font-semibold border-b-2 transition-all cursor-pointer whitespace-nowrap ${
                    activeModalTab === tab.id
                      ? "border-[#0D4F80] text-[#0D4F80]"
                      : "border-transparent text-slate-500 hover:text-slate-900"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Modal Body */}
            <div className="p-4 sm:p-6 overflow-y-auto space-y-4 text-xs font-normal text-slate-700 leading-relaxed">
              {activeModalTab === "curriculum" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Column 1: 01 Morning / Learn */}
                  <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-4">
                    <div className="bg-[#0D9488] text-white rounded-xl px-4 py-2.5 flex items-baseline gap-3 shadow-2xs">
                      <span className="text-[11px] font-semibold opacity-85">01</span>
                      <span className="text-sm sm:text-base font-semibold tracking-tight">
                        {selectedCourse.morningHeader}
                      </span>
                    </div>

                    <div className="space-y-3.5">
                      {selectedCourse.morningSchedule.map((item) => (
                        <div key={item.step} className="flex items-start gap-3">
                          <span className="w-6 h-6 rounded-md bg-teal-50 text-[#0D9488] font-semibold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                            {item.step}
                          </span>
                          <div className="space-y-1 min-w-0">
                            <h4 className="font-semibold text-slate-900 text-xs sm:text-sm leading-snug">
                              {item.title}
                            </h4>
                            {item.description && (
                              <p className="text-xs text-slate-600 leading-relaxed">
                                {item.description}
                              </p>
                            )}
                            {item.bullets && (
                              <ul className="space-y-1 text-[11px] text-slate-600 pt-0.5">
                                {item.bullets.map((b, idx) => (
                                  <li key={idx} className="flex items-start gap-1.5">
                                    <span className="text-[#0D9488] font-semibold mt-0.5">•</span>
                                    <span>{b}</span>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Column 2: 02 Afternoon / Mentor-led */}
                  <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-4">
                    <div className="bg-[#0F2B4A] text-white rounded-xl px-4 py-2.5 flex items-baseline gap-3 shadow-2xs">
                      <span className="text-[11px] font-semibold text-[#5EEAD4]">02</span>
                      <span className="text-sm sm:text-base font-semibold tracking-tight">
                        {selectedCourse.afternoonHeader}
                      </span>
                    </div>

                    <div className="space-y-3.5">
                      {selectedCourse.afternoonSchedule.map((item) => (
                        <div key={item.step} className="flex items-start gap-3">
                          <span className="w-6 h-6 rounded-md bg-[#EEF5FA] text-[#0D4F80] font-semibold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                            {item.step}
                          </span>
                          <div className="space-y-0.5 min-w-0">
                            <h4 className="font-semibold text-slate-900 text-xs sm:text-sm leading-snug">
                              {item.title}
                            </h4>
                            {item.description && (
                              <p className="text-xs text-slate-600 leading-relaxed">
                                {item.description}
                              </p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeModalTab === "mentor" && (
                <div className="space-y-3">
                  <div className="bg-white border border-slate-200 p-4 rounded-xl space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-[#EEF5FA] text-[#0D4F80] flex items-center justify-center font-semibold text-lg">
                        {selectedCourse.mentorName.charAt(0)}
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-slate-900">
                          {selectedCourse.mentorName}
                        </h4>
                        <p className="text-[11px] text-slate-500 font-normal">
                          {selectedCourse.mentorRole}
                        </p>
                      </div>
                    </div>

                    <div className="border-t border-slate-100 pt-3 space-y-2.5">
                      <div className="text-[11px] font-semibold text-slate-800">
                        What {selectedCourse.mentorTitleShort}-Led Afternoon Covers:
                      </div>
                      <ul className="space-y-1.5 text-slate-600">
                        <li className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-[#0D9488] shrink-0 mt-0.5" />
                          <span>
                            <strong className="font-semibold text-slate-800">School subjects connection:</strong>{" "}
                            {selectedCourse.afternoonDetails.schoolSubjectsExample}
                          </span>
                        </li>
                        <li className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-[#0D9488] shrink-0 mt-0.5" />
                          <span>
                            <strong className="font-semibold text-slate-800">Success story &amp; milestones:</strong>{" "}
                            {selectedCourse.afternoonDetails.successStorySummary}
                          </span>
                        </li>
                        <li className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-[#0D9488] shrink-0 mt-0.5" />
                          <span>
                            <strong className="font-semibold text-slate-800">Real workplace life:</strong>{" "}
                            {selectedCourse.afternoonDetails.workplaceReality}
                          </span>
                        </li>
                        <li className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-[#0D9488] shrink-0 mt-0.5" />
                          <span>
                            <strong className="font-semibold text-slate-800">Prepared &amp; direct Q&amp;A:</strong> Answers to every student's morning question slip plus live in-person questions.
                          </span>
                        </li>
                      </ul>
                    </div>
                  </div>

                  <div className="bg-[#EEF5FA] border border-[#D6E6F5] p-3 rounded-xl flex items-start gap-2 text-[11px] text-[#0F2B4A] font-normal">
                    <ShieldCheck className="w-4 h-4 text-[#0D4F80] shrink-0 mt-0.5" />
                    <span>
                      <strong className="font-semibold">Honest &amp; Age-Appropriate Guidance:</strong> Mentors cover real work-life balance, costs, and Plan B options openly so students and parents make informed decisions.
                    </span>
                  </div>
                </div>
              )}

              {activeModalTab === "inclusions" && (
                <div className="space-y-2">
                  {selectedCourse.inclusions.map((inc, i) => (
                    <div
                      key={i}
                      className="bg-white border border-slate-200 p-3 rounded-xl flex items-center gap-2.5 text-xs font-medium text-slate-800"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0" />
                      <span>{inc}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Modal Bottom CTA */}
            <div className="bg-white border-t border-slate-200 p-3 sm:p-4 flex flex-wrap items-center justify-between gap-2 shrink-0">
              <div className="text-[11px] text-slate-600 font-normal">
                Cohort size: <strong className="font-semibold text-slate-800">{selectedCourse.batchSize}</strong>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const c = selectedCourse;
                    setSelectedCourse(null);
                    handleOpenEnroll(c);
                  }}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-white bg-[#0F2B4A] hover:bg-[#163B63] transition-colors shadow-xs cursor-pointer flex items-center gap-1.5"
                >
                  <span>Reserve Seat in Next Batch</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#5EEAD4]" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ─── CAREER CRAFT WORKSHOP MODAL ──────────────────────────────────── */}
      {isWorkshopModalOpen && (
        <div className="fixed inset-0 z-50 bg-[#0F2B4A]/60 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 animate-in fade-in duration-200">
          <div className="w-full max-w-4xl bg-[#F8FAFC] border-[1.5px] border-[#CBD5E1] rounded-3xl shadow-2xl flex flex-col max-h-[92vh] overflow-hidden text-slate-900">
            <div className="bg-white border-b border-slate-200 px-4 py-3 sm:px-6 sm:py-4 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center text-white bg-gradient-to-br from-[#0F2B4A] to-[#0D4F80] shadow-2xs">
                  <Compass className="w-5 h-5 text-[#5EEAD4]" />
                </div>
                <div>
                  <div className="font-mono-label text-[10px] font-semibold uppercase tracking-wider text-[#0D4F80]">
                    {CAREER_CRAFT_WORKSHOP.badge}
                  </div>
                  <h3 className="text-sm sm:text-base font-semibold tracking-tight text-slate-900 leading-tight">
                    {CAREER_CRAFT_WORKSHOP.title} — {CAREER_CRAFT_WORKSHOP.subtitle}
                  </h3>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsWorkshopModalOpen(false)}
                className="w-7 h-7 rounded-full bg-white hover:bg-rose-50 hover:text-rose-600 border border-slate-200 text-xs flex items-center justify-center text-slate-600 shadow-2xs cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-1 px-4 sm:px-6 pt-3 border-b border-slate-200 bg-white shrink-0 overflow-x-auto scrollbar-none">
              {[
                { id: "flow", label: "Workshop Flow (Steps 1–5)" },
                { id: "challenge", label: "3 Counters, Wheels & Finance" },
                { id: "inclusions", label: "What's Included" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setWorkshopTab(tab.id as typeof workshopTab)}
                  className={`px-3 py-2 text-xs font-semibold border-b-2 transition-all cursor-pointer whitespace-nowrap ${
                    workshopTab === tab.id
                      ? "border-[#0D4F80] text-[#0D4F80]"
                      : "border-transparent text-slate-500 hover:text-slate-900"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="p-4 sm:p-6 overflow-y-auto space-y-4 text-xs font-normal text-slate-700 leading-relaxed">
              {workshopTab === "flow" && (
                <div className="space-y-3">
                  {CAREER_CRAFT_WORKSHOP.sections.map((sec) => (
                    <div key={sec.number} className="bg-white border border-slate-200 rounded-2xl p-4 space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span className="w-6 h-6 rounded-md bg-[#EEF5FA] text-[#0D4F80] font-semibold text-xs flex items-center justify-center shrink-0">
                            {sec.number}
                          </span>
                          <h4 className="font-semibold text-slate-900 text-sm">{sec.title}</h4>
                        </div>
                        <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                          {sec.timing}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600">{sec.summary}</p>
                      <ul className="space-y-1 text-[11px] text-slate-700">
                        {sec.highlights.map((h, i) => (
                          <li key={i} className="flex items-start gap-1.5">
                            <span className="text-[#0D9488] font-semibold">•</span>
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                  <div className="bg-teal-50 border border-teal-200 rounded-xl p-3 text-xs text-teal-950 font-medium">
                    Session Rhythm: {CAREER_CRAFT_WORKSHOP.rhythm.join(" → ")}
                  </div>
                </div>
              )}

              {workshopTab === "challenge" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {CAREER_CRAFT_WORKSHOP.counters.map((c) => (
                      <div key={c.name} className="bg-white border border-slate-200 rounded-xl p-3.5 space-y-1.5">
                        <div className="font-semibold text-slate-900">{c.name}</div>
                        <p className="text-[11px] text-slate-600">{c.detail}</p>
                        <div className="text-[10px] font-medium text-[#0D4F80] bg-[#EEF5FA] px-2 py-1 rounded">
                          Doctor example: {c.doctorExample}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-2">
                    <div className="font-semibold text-slate-900">Pre-Built Question Cards (Four Circles)</div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {CAREER_CRAFT_WORKSHOP.fourCircles.map((circle) => (
                        <div key={circle.name} className={`rounded-xl border p-3 ${circle.color}`}>
                          <div className="font-semibold text-xs">{circle.name}</div>
                          <div className="text-[11px] font-normal mt-0.5">{circle.sampleCard}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-sky-50 border border-sky-200 rounded-xl p-4 space-y-1.5">
                    <div className="font-semibold text-sky-950 flex items-center gap-1.5">
                      <Wallet className="w-4 h-4 text-sky-700" />
                      <span>Optional Finance Challenge Example</span>
                    </div>
                    <p className="text-xs text-sky-900">
                      Course Cost: <strong className="font-semibold">{CAREER_CRAFT_WORKSHOP.financeChallenge.courseCost}</strong> = Family Money (<strong className="font-semibold">{CAREER_CRAFT_WORKSHOP.financeChallenge.familyMoney}</strong>) + Scholarship (<strong className="font-semibold">{CAREER_CRAFT_WORKSHOP.financeChallenge.scholarship}</strong>) + Education Loan (<strong className="font-semibold">{CAREER_CRAFT_WORKSHOP.financeChallenge.educationLoan}</strong>).
                    </p>
                    <p className="text-[11px] text-sky-800">{CAREER_CRAFT_WORKSHOP.financeChallenge.note}</p>
                  </div>
                </div>
              )}

              {workshopTab === "inclusions" && (
                <div className="space-y-2">
                  {CAREER_CRAFT_WORKSHOP.inclusions.map((inc, i) => (
                    <div
                      key={i}
                      className="bg-white border border-slate-200 p-3 rounded-xl flex items-center gap-2.5 text-xs font-medium text-slate-800"
                    >
                      <Ticket className="w-4 h-4 text-[#0D4F80] shrink-0" />
                      <span>{inc}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-white border-t border-slate-200 p-3 sm:p-4 flex flex-wrap items-center justify-between gap-2 shrink-0">
              <div className="text-[11px] text-slate-600 font-normal">
                Cohort size: <strong className="font-semibold text-slate-800">{CAREER_CRAFT_WORKSHOP.cohortSize}</strong>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsWorkshopModalOpen(false);
                    handleOpenWorkshopEnroll();
                  }}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-white bg-[#0F2B4A] hover:bg-[#163B63] transition-colors shadow-xs cursor-pointer flex items-center gap-1.5"
                >
                  <span>Book / Enroll Workshop</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#5EEAD4]" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ─── ENROLLMENT / SEAT RESERVATION MODAL ───────────────────────────── */}
      {isEnrollModalOpen && enrollTarget && (
        <div className="fixed inset-0 z-50 bg-[#0F2B4A]/60 backdrop-blur-xs flex items-center justify-center p-2.5 sm:p-4 overflow-y-auto animate-in fade-in duration-200">
          <div className="w-full max-w-sm sm:max-w-md bg-[#F8FAFC] border-[1.5px] border-[#CBD5E1] rounded-2xl sm:rounded-3xl shadow-2xl p-4 sm:p-5 space-y-2.5 relative text-slate-900 max-h-[92vh] overflow-y-auto">
            <button
              type="button"
              onClick={() => setIsEnrollModalOpen(false)}
              className="absolute top-3.5 right-3.5 w-6 h-6 rounded-full bg-white hover:bg-rose-50 hover:text-rose-600 border border-slate-200 text-xs flex items-center justify-center text-slate-500 cursor-pointer shadow-2xs"
            >
              <X className="w-3.5 h-3.5" />
            </button>

            {!enrolledSuccess ? (
              <form onSubmit={handleEnrollSubmit} className="space-y-2">
                <div className="pr-6 space-y-0.5">
                  <span className="font-mono-label text-[9.5px] font-semibold uppercase tracking-wider text-[#0D9488] block">
                    Immersion Program • Seat / Workshop Inquiry
                  </span>
                  <h3 className="text-sm sm:text-base font-semibold tracking-tight text-slate-900 leading-tight">
                    Enroll in {enrollTarget.title}
                  </h3>
                </div>

                <div>
                  <label className="text-[10px] font-semibold text-slate-600 block mb-0.5">
                    Student Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="e.g. Rahul Sharma"
                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-[#0D4F80] font-normal"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-semibold text-slate-600 block mb-0.5">
                    Parent / Guardian Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={parentPhone}
                    onChange={(e) => setParentPhone(e.target.value)}
                    placeholder="e.g. 9876543210"
                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-[#0D4F80] font-normal"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[10px] font-semibold text-slate-600 block mb-0.5">
                      Grade / Class
                    </label>
                    <select
                      value={studentGrade}
                      onChange={(e) => setStudentGrade(e.target.value)}
                      className="w-full px-2 py-1.5 rounded-lg border border-slate-300 bg-white text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-[#0D4F80] font-normal"
                    >
                      <option>Class 8</option>
                      <option>Class 9</option>
                      <option>Class 10</option>
                      <option>Class 11</option>
                      <option>Class 12</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[10px] font-semibold text-slate-600 block mb-0.5">
                      City / District *
                    </label>
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="e.g. Hyderabad"
                      className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-[#0D4F80] font-normal"
                    />
                  </div>
                </div>

                <div className="px-2.5 py-1.5 rounded-lg bg-[#EEF5FA] border border-[#D6E6F5] text-[10px] text-[#0F2B4A] font-medium flex items-center gap-1.5">
                  <CheckCircle2 className="w-3 h-3 text-[#0D9488] shrink-0" />
                  <span>{enrollTarget.summary}</span>
                </div>

                <div className="space-y-1.5 pt-1">
                  <button
                    type="submit"
                    className="w-full py-2 rounded-xl text-xs font-semibold text-white bg-[#0F2B4A] hover:bg-[#163B63] transition-colors shadow-2xs cursor-pointer text-center"
                  >
                    Submit Application &amp; Request Callback
                  </button>
                </div>
              </form>
            ) : (
              <div className="text-center py-4 space-y-3">
                <div className="w-12 h-12 rounded-full bg-teal-100 text-[#0D9488] flex items-center justify-center mx-auto text-xl">
                  ✓
                </div>
                <h4 className="text-base font-semibold text-slate-900">
                  Application Received for {enrollTarget.title}!
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed font-normal">
                  Thank you, <strong className="font-semibold text-slate-800">{studentName}</strong>! Our coordinator will contact you at{" "}
                  <strong className="font-semibold text-slate-800">{parentPhone}</strong> within 24 hours to confirm the upcoming 1-day batch schedule.
                </p>
                <button
                  type="button"
                  onClick={() => setIsEnrollModalOpen(false)}
                  className="px-6 py-2 rounded-xl text-xs font-semibold bg-[#0F2B4A] text-white cursor-pointer"
                >
                  Done
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ─── BOOK ONLINE COUNSELLING MODAL ─────────────────────────────────── */}
      <BookOnlineCounsellingModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
      />
    </div>
  );
}
