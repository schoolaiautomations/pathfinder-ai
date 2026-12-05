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
    <div className="min-h-screen bg-[#FAF8F5] text-stone-900 font-sans antialiased flex flex-col selection:bg-emerald-100 selection:text-emerald-900">
      {/* ─── TOP HEADER NAVBAR ────────────────────────────────────────────── */}
      <header className="sticky top-0 z-50 border-b border-stone-200/80 bg-[#FAF8F5]/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5 sm:gap-3 group min-w-0">
            <img
              src={wabiLogo}
              alt="Wabi"
              className="w-8 h-8 sm:w-10 sm:h-10 rounded-full object-cover shadow-xs shrink-0"
            />
            <div className="min-w-0">
              <span className="font-normal uppercase tracking-wider text-xs sm:text-base text-stone-900 block leading-none truncate">
                Wabi Career Guidance
              </span>
              <span className="text-[9px] sm:text-[10px] font-semibold text-stone-400 tracking-widest uppercase block mt-0.5 truncate">
                Career Counselling & Internships
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1.5 lg:gap-2">
            <Link
              to="/"
              className="flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-stone-600 hover:text-stone-900 px-3 py-2 rounded-xl hover:bg-stone-100 transition-all"
            >
              Home
            </Link>
            <Link
              to="/career-reports"
              className="flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-stone-600 hover:text-stone-900 px-3 py-2 rounded-xl hover:bg-stone-100 transition-all"
            >
              Explore Careers
            </Link>
            <Link
              to="/student-internships"
              className="flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-stone-900 bg-stone-100 px-3 py-2 rounded-xl transition-all"
            >
              Immersion Programs
            </Link>
            <Link
              to="/faq"
              className="flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-stone-600 hover:text-stone-900 px-3 py-2 rounded-xl hover:bg-stone-100 transition-all"
            >
              FAQ
            </Link>
            <button
              type="button"
              onClick={() => setIsBookingModalOpen(true)}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl font-bold text-xs sm:text-sm transition-all shadow-xs hover:shadow-md cursor-pointer hover:-translate-y-0.5 active:translate-y-0 text-white bg-[#1C1917]"
            >
              <Calendar className="w-3.5 h-3.5 text-[#C9A97A]" />
              Book Counselling
            </button>
          </nav>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl border border-stone-200 bg-white text-stone-700 hover:text-stone-950 shadow-2xs cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-stone-200 px-4 py-3 space-y-2 bg-[#FAF8F5]/98 backdrop-blur-lg">
            <Link
              to="/student-internships"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between p-3 rounded-xl font-bold text-xs bg-white border border-stone-200 text-stone-800"
            >
              <span>Immersion Programs</span>
              <ChevronRight className="w-4 h-4 opacity-50" />
            </Link>
            <Link
              to="/career-reports"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between p-3 rounded-xl font-bold text-xs bg-white border border-stone-200 text-stone-800"
            >
              <span>Explore Careers</span>
              <ChevronRight className="w-4 h-4 opacity-50" />
            </Link>
            <Link
              to="/faq"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between p-3 rounded-xl font-bold text-xs bg-white border border-stone-200 text-stone-800"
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
              className="w-full flex items-center justify-between p-3 rounded-xl font-bold text-xs bg-[#1C1917] text-[#FAF8F5]"
            >
              <span className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#C9A97A]" />
                Book Online Counselling
              </span>
              <ChevronRight className="w-4 h-4 opacity-50" />
            </button>
          </div>
        )}
      </header>

      {/* ─── CAREER COURSE DIRECTORY ───────────────────────────────────────── */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-10">
          {/* ── 1. MULTI-CAREER DISCOVERY WORKSHOP (CAREER CRAFT) ── */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-900 bg-amber-100/80 px-2.5 py-1 rounded-md mb-2">
                  <Compass className="w-3.5 h-3.5 text-amber-700" />
                  <span>{CAREER_CRAFT_WORKSHOP.badge}</span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-black text-stone-900">
                  {CAREER_CRAFT_WORKSHOP.title}
                </h1>
                <p className="text-xs sm:text-sm text-stone-600 font-medium mt-1">
                  A different kind of immersion program — explore &amp; test <strong>any</strong> dream career before committing, using the Four Circles framework.
                </p>
              </div>
            </div>

            <div className="bg-white border border-amber-200/90 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all grid grid-cols-1 lg:grid-cols-12">
              <div className="relative h-52 sm:h-60 lg:h-auto lg:col-span-4 bg-stone-100 overflow-hidden">
                <img
                  src={CAREER_CRAFT_WORKSHOP.image}
                  alt={CAREER_CRAFT_WORKSHOP.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/85 via-stone-900/25 to-transparent" />
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-amber-400 text-stone-950 text-[10px] font-black uppercase tracking-wider shadow-xs">
                  All Careers • Hands-On Game
                </div>
                <div className="absolute bottom-4 left-4 right-4 text-white space-y-0.5">
                  <div className="text-[10px] font-bold text-amber-300 uppercase tracking-wider">
                    {CAREER_CRAFT_WORKSHOP.subtitle}
                  </div>
                  <div className="text-base font-black leading-tight">
                    &ldquo;{CAREER_CRAFT_WORKSHOP.tagline}&rdquo;
                  </div>
                </div>
              </div>

              <div className="p-5 sm:p-6 lg:col-span-8 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-medium">
                    A hands-on multi-career discovery game where students map any dream career and test it across <strong>Interest, Skills, Opportunity &amp; Finance</strong> before deciding.
                  </p>

                  <div className="flex flex-wrap gap-2 text-[11px] font-bold">
                    <span className="px-2.5 py-1 rounded-lg bg-stone-100 border border-stone-200 text-stone-700 inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-amber-700" />
                      {CAREER_CRAFT_WORKSHOP.duration}
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-stone-100 border border-stone-200 text-stone-700 inline-flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-amber-700" />
                      30 Students
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-stone-100 border border-stone-200 text-stone-700 inline-flex items-center gap-1.5">
                      <GraduationCap className="w-3.5 h-3.5 text-amber-700" />
                      Class 8–12 • All Streams
                    </span>
                  </div>
                </div>

                <div className="pt-3 border-t border-stone-100 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setWorkshopTab("flow");
                      setIsWorkshopModalOpen(true);
                    }}
                    className="px-4 py-2 rounded-xl text-xs font-bold text-stone-800 bg-stone-100 hover:bg-stone-200 transition-colors cursor-pointer"
                  >
                    More Details
                  </button>
                  <Link
                    to="/career-craft-workshop"
                    className="px-4 py-2 rounded-xl text-xs font-bold text-amber-950 bg-amber-100 hover:bg-amber-200 border border-amber-300 transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>Interactive Preview</span>
                  </Link>
                  <button
                    type="button"
                    onClick={handleOpenWorkshopEnroll}
                    className="ml-auto px-5 py-2 rounded-xl text-xs font-black text-white bg-stone-900 hover:bg-stone-800 transition-colors shadow-xs cursor-pointer inline-flex items-center gap-1.5"
                  >
                    <span>Enroll Now</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* ── 2. SINGLE-CAREER 1-DAY IMMERSION PROGRAMS ── */}
          <div className="space-y-6 pt-2">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 bg-emerald-100/70 px-2.5 py-1 rounded-md mb-2">
                <Briefcase className="w-3.5 h-3.5 text-emerald-700" />
                <span>Single-Career Deep Dive Tracks</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-stone-900">
                Choose a 1-Day Single-Career Immersion
              </h2>
              <p className="text-xs sm:text-sm text-stone-600 font-medium mt-1">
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
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                    selectedCategory === tab.id
                      ? "bg-stone-900 text-white shadow-xs"
                      : "bg-white border border-stone-200 text-stone-600 hover:text-stone-900 hover:bg-stone-50"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredCourses.map((course) => {
              const IconComp = course.icon;
              return (
                <div
                  key={course.id}
                  className="bg-white border border-stone-200/90 rounded-2xl overflow-hidden shadow-2xs hover:shadow-lg transition-all flex flex-col group hover:-translate-y-1 duration-200"
                >
                  {/* Card Thumbnail */}
                  <div className="relative h-60 sm:h-64 bg-stone-100 overflow-hidden">
                    <img
                      src={course.image}
                      alt={course.title}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-stone-900/20 to-transparent" />

                    {/* Duration Pill */}
                    <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-xs text-[10px] font-black text-stone-900 shadow-xs flex items-center gap-1">
                      <Clock className="w-3 h-3 text-teal-700" />
                      <span>1-Day Program</span>
                    </div>

                    {/* Title & Icon on Thumbnail Base */}
                    <div className="absolute bottom-3 left-3 right-3 text-white">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-lg bg-white/20 backdrop-blur-md flex items-center justify-center shrink-0">
                          <IconComp className="w-4 h-4 text-white" />
                        </div>
                        <h3 className="text-sm font-black leading-tight drop-shadow-xs truncate">
                          {course.title}
                        </h3>
                      </div>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-4 flex-1 flex flex-col justify-between space-y-3.5">
                    <div className="space-y-2.5">
                      <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed font-medium">
                        {course.description}
                      </p>

                      {/* Stream Eligibility */}
                      <div className="text-[11px] font-bold text-stone-500 bg-stone-50 border border-stone-200/80 px-2.5 py-1.5 rounded-lg flex items-center gap-1.5">
                        <GraduationCap className="w-3.5 h-3.5 text-stone-700 shrink-0" />
                        <span className="truncate">{course.eligibleStream}</span>
                      </div>

                      {/* 1-Day Schedule Highlight Box */}
                      <div className="text-[11px] font-medium text-teal-950 bg-teal-50/70 border border-teal-200/80 p-2.5 rounded-xl space-y-1">
                        <div className="font-extrabold flex items-center gap-1 text-teal-800">
                          <Sparkles className="w-3 h-3 text-teal-700 shrink-0" />
                          <span>{course.cardHighlightTitle}</span>
                        </div>
                        <p className="text-[11px] text-teal-900 leading-snug">
                          {course.cardHighlightText}
                        </p>
                      </div>

                      {/* Mentor Badge */}
                      <div className="text-[11px] text-stone-600 bg-stone-50 p-2 rounded-lg flex items-start gap-1.5">
                        <Users className="w-3.5 h-3.5 text-stone-500 shrink-0 mt-0.5" />
                        <div className="min-w-0">
                          <span className="font-bold text-stone-800 block truncate">
                            {course.mentorName}
                          </span>
                          <span className="text-[10px] text-stone-500 block truncate">
                            {course.mentorRole}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="pt-2 border-t border-stone-100 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedCourse(course);
                          setActiveModalTab("curriculum");
                        }}
                        className="flex-1 py-2 rounded-xl text-xs font-bold text-stone-700 bg-stone-100 hover:bg-stone-200/80 transition-colors cursor-pointer text-center"
                      >
                        View 1-Day Plan
                      </button>
                      <button
                        type="button"
                        onClick={() => handleOpenEnroll(course)}
                        className="flex-1 py-2 rounded-xl text-xs font-black text-white bg-emerald-700 hover:bg-emerald-600 transition-colors shadow-2xs hover:shadow-xs cursor-pointer text-center flex items-center justify-center gap-1"
                      >
                        <span>Enroll Now</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          </div>
        </div>
      </section>

      {/* ─── FOOTER CTA ───────────────────────────────────────────────────── */}
      <footer className="mt-auto bg-[#1C1917] text-[#FAF8F5] py-10 sm:py-12 border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center md:text-left">
              <div className="text-lg font-black tracking-wide">
                Wabi Experiential Student Internships
              </div>
              <p className="text-xs text-stone-400 max-w-md">
                Helping Indian students and parents make confident, pressure-free career decisions through structured 1-day career immersions.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setIsBookingModalOpen(true)}
                className="px-5 py-2.5 rounded-xl font-bold text-xs bg-emerald-600 hover:bg-emerald-500 text-white transition-all shadow-xs cursor-pointer"
              >
                Talk to a Career Counsellor
              </button>
              <Link
                to="/career-reports"
                className="px-4 py-2.5 rounded-xl font-bold text-xs bg-stone-800 hover:bg-stone-700 text-stone-200 transition-all border border-stone-700"
              >
                Explore 30+ Roadmaps
              </Link>
            </div>
          </div>

          <div className="pt-6 border-t border-stone-800">
            <ContactUsSection variant="dark" />
          </div>
        </div>
      </footer>

      {/* ─── DETAILED COURSE MODAL (1-DAY SCHEDULE BREAKDOWN) ──────────────── */}
      {selectedCourse && (
        <div className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 animate-in fade-in duration-200">
          <div className="w-full max-w-4xl bg-[#FAF8F5] border border-stone-200 rounded-3xl shadow-2xl flex flex-col max-h-[92vh] overflow-hidden text-stone-900">
            {/* Modal Top Bar */}
            <div className="bg-[#F4EFEA] border-b border-stone-200/90 px-4 py-3 sm:px-6 sm:py-4 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center text-white bg-gradient-to-br ${selectedCourse.gradient} shadow-2xs`}
                >
                  {React.createElement(selectedCourse.icon, { className: "w-5 h-5" })}
                </div>
                <div>
                  <div className="text-[10px] font-black uppercase tracking-wider text-teal-800">
                    1-Day Immersion Program
                  </div>
                  <h3 className="text-sm sm:text-base font-black text-stone-900 leading-tight">
                    {selectedCourse.title}
                  </h3>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedCourse(null)}
                className="w-7 h-7 rounded-full bg-white hover:bg-rose-50 hover:text-rose-600 border border-stone-200 text-xs flex items-center justify-center text-stone-600 shadow-2xs cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Tabs */}
            <div className="flex items-center gap-1 px-4 sm:px-6 pt-3 border-b border-stone-200 bg-white shrink-0 overflow-x-auto scrollbar-none">
              {[
                { id: "curriculum", label: "1-Day Schedule" },
                { id: "mentor", label: `${selectedCourse.mentorTitleShort}-Led Session` },
                { id: "inclusions", label: "What's Included" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveModalTab(tab.id as typeof activeModalTab)}
                  className={`px-3 py-2 text-xs font-bold border-b-2 transition-all cursor-pointer whitespace-nowrap ${
                    activeModalTab === tab.id
                      ? "border-teal-700 text-teal-800"
                      : "border-transparent text-stone-500 hover:text-stone-900"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Modal Body */}
            <div className="p-4 sm:p-6 overflow-y-auto space-y-4 text-xs font-medium text-stone-700 leading-relaxed">
              {activeModalTab === "curriculum" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Column 1: 01 Morning / Learn */}
                  <div className="bg-white border border-stone-200 rounded-2xl p-4 sm:p-5 space-y-4">
                    <div className="bg-[#0F8A88] text-white rounded-xl px-4 py-2.5 flex items-baseline gap-3 shadow-2xs">
                      <span className="text-[11px] font-bold opacity-85">01</span>
                      <span className="text-sm sm:text-base font-black tracking-tight">
                        {selectedCourse.morningHeader}
                      </span>
                    </div>

                    <div className="space-y-3.5">
                      {selectedCourse.morningSchedule.map((item) => (
                        <div key={item.step} className="flex items-start gap-3">
                          <span className="w-6 h-6 rounded-md bg-teal-50 text-teal-700 font-black text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                            {item.step}
                          </span>
                          <div className="space-y-1 min-w-0">
                            <h4 className="font-extrabold text-stone-900 text-xs sm:text-sm leading-snug">
                              {item.title}
                            </h4>
                            {item.description && (
                              <p className="text-xs text-stone-600 leading-relaxed">
                                {item.description}
                              </p>
                            )}
                            {item.bullets && (
                              <ul className="space-y-1 text-[11px] text-stone-600 pt-0.5">
                                {item.bullets.map((b, idx) => (
                                  <li key={idx} className="flex items-start gap-1.5">
                                    <span className="text-teal-700 font-bold mt-0.5">•</span>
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
                  <div className="bg-white border border-stone-200 rounded-2xl p-4 sm:p-5 space-y-4">
                    <div className="bg-[#1C5D85] text-white rounded-xl px-4 py-2.5 flex items-baseline gap-3 shadow-2xs">
                      <span className="text-[11px] font-bold opacity-85">02</span>
                      <span className="text-sm sm:text-base font-black tracking-tight">
                        {selectedCourse.afternoonHeader}
                      </span>
                    </div>

                    <div className="space-y-3.5">
                      {selectedCourse.afternoonSchedule.map((item) => (
                        <div key={item.step} className="flex items-start gap-3">
                          <span className="w-6 h-6 rounded-md bg-sky-50 text-sky-800 font-black text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                            {item.step}
                          </span>
                          <div className="space-y-0.5 min-w-0">
                            <h4 className="font-extrabold text-stone-900 text-xs sm:text-sm leading-snug">
                              {item.title}
                            </h4>
                            {item.description && (
                              <p className="text-xs text-stone-600 leading-relaxed">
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
                  <div className="bg-white border border-stone-200 p-4 rounded-xl space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-teal-100 text-teal-800 flex items-center justify-center font-bold text-lg">
                        {selectedCourse.mentorName.charAt(0)}
                      </div>
                      <div>
                        <h4 className="text-sm font-black text-stone-900">
                          {selectedCourse.mentorName}
                        </h4>
                        <p className="text-[11px] text-stone-500 font-medium">
                          {selectedCourse.mentorRole}
                        </p>
                      </div>
                    </div>

                    <div className="border-t border-stone-100 pt-3 space-y-2.5">
                      <div className="text-[11px] font-bold text-stone-800">
                        What {selectedCourse.mentorTitleShort}-Led Afternoon Covers:
                      </div>
                      <ul className="space-y-1.5 text-stone-600">
                        <li className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-teal-600 shrink-0 mt-0.5" />
                          <span>
                            <strong>School subjects connection:</strong>{" "}
                            {selectedCourse.afternoonDetails.schoolSubjectsExample}
                          </span>
                        </li>
                        <li className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-teal-600 shrink-0 mt-0.5" />
                          <span>
                            <strong>Success story &amp; milestones:</strong>{" "}
                            {selectedCourse.afternoonDetails.successStorySummary}
                          </span>
                        </li>
                        <li className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-teal-600 shrink-0 mt-0.5" />
                          <span>
                            <strong>Real workplace life:</strong>{" "}
                            {selectedCourse.afternoonDetails.workplaceReality}
                          </span>
                        </li>
                        <li className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-teal-600 shrink-0 mt-0.5" />
                          <span>
                            <strong>Prepared &amp; direct Q&amp;A:</strong> Answers to every student's morning question slip plus live in-person questions.
                          </span>
                        </li>
                      </ul>
                    </div>
                  </div>

                  <div className="bg-amber-50/70 border border-amber-200 p-3 rounded-xl flex items-start gap-2 text-[11px] text-amber-900 font-medium">
                    <ShieldCheck className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                    <span>
                      <strong>Honest &amp; Age-Appropriate Guidance:</strong> Mentors cover real work-life balance, costs, and Plan B options openly so students and parents make informed decisions.
                    </span>
                  </div>
                </div>
              )}

              {activeModalTab === "inclusions" && (
                <div className="space-y-2">
                  {selectedCourse.inclusions.map((inc, i) => (
                    <div
                      key={i}
                      className="bg-white border border-stone-200 p-3 rounded-xl flex items-center gap-2.5 text-xs font-semibold text-stone-800"
                    >
                      <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                      <span>{inc}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Modal Bottom CTA */}
            <div className="bg-[#F4EFEA] border-t border-stone-200 p-3 sm:p-4 flex flex-wrap items-center justify-between gap-2 shrink-0">
              <div className="text-[11px] text-stone-600 font-medium">
                Cohort size: <strong>{selectedCourse.batchSize}</strong>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const c = selectedCourse;
                    setSelectedCourse(null);
                    navigate(`/student-internship/${c.id}`);
                  }}
                  className="px-3 py-2 rounded-xl text-xs font-bold text-emerald-900 bg-emerald-100 hover:bg-emerald-200 border border-emerald-300 transition-colors shadow-2xs cursor-pointer flex items-center gap-1"
                >
                  <span className="px-1 py-0.2 rounded bg-emerald-700 text-white text-[9px] font-black uppercase">
                    Free
                  </span>
                  <span>Preview</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const c = selectedCourse;
                    setSelectedCourse(null);
                    handleOpenEnroll(c);
                  }}
                  className="px-4 py-2 rounded-xl text-xs font-black text-white bg-emerald-700 hover:bg-emerald-600 transition-colors shadow-xs cursor-pointer flex items-center gap-1.5"
                >
                  <span>Reserve Seat in Next Batch</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ─── CAREER CRAFT WORKSHOP MODAL ──────────────────────────────────── */}
      {isWorkshopModalOpen && (
        <div className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 animate-in fade-in duration-200">
          <div className="w-full max-w-4xl bg-[#FAF8F5] border border-stone-200 rounded-3xl shadow-2xl flex flex-col max-h-[92vh] overflow-hidden text-stone-900">
            <div className="bg-[#F4EFEA] border-b border-stone-200/90 px-4 py-3 sm:px-6 sm:py-4 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center text-white bg-gradient-to-br from-amber-600 to-amber-800 shadow-2xs">
                  <Compass className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] font-black uppercase tracking-wider text-amber-800">
                    {CAREER_CRAFT_WORKSHOP.badge}
                  </div>
                  <h3 className="text-sm sm:text-base font-black text-stone-900 leading-tight">
                    {CAREER_CRAFT_WORKSHOP.title} — {CAREER_CRAFT_WORKSHOP.subtitle}
                  </h3>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsWorkshopModalOpen(false)}
                className="w-7 h-7 rounded-full bg-white hover:bg-rose-50 hover:text-rose-600 border border-stone-200 text-xs flex items-center justify-center text-stone-600 shadow-2xs cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-1 px-4 sm:px-6 pt-3 border-b border-stone-200 bg-white shrink-0 overflow-x-auto scrollbar-none">
              {[
                { id: "flow", label: "Workshop Flow (Steps 1–5)" },
                { id: "challenge", label: "3 Counters, Wheels & Finance" },
                { id: "inclusions", label: "What's Included" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setWorkshopTab(tab.id as typeof workshopTab)}
                  className={`px-3 py-2 text-xs font-bold border-b-2 transition-all cursor-pointer whitespace-nowrap ${
                    workshopTab === tab.id
                      ? "border-amber-700 text-amber-800"
                      : "border-transparent text-stone-500 hover:text-stone-900"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="p-4 sm:p-6 overflow-y-auto space-y-4 text-xs font-medium text-stone-700 leading-relaxed">
              {workshopTab === "flow" && (
                <div className="space-y-3">
                  {CAREER_CRAFT_WORKSHOP.sections.map((sec) => (
                    <div key={sec.number} className="bg-white border border-stone-200 rounded-2xl p-4 space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span className="w-6 h-6 rounded-md bg-amber-100 text-amber-800 font-black text-xs flex items-center justify-center shrink-0">
                            {sec.number}
                          </span>
                          <h4 className="font-black text-stone-900 text-sm">{sec.title}</h4>
                        </div>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-stone-100 text-stone-600">
                          {sec.timing}
                        </span>
                      </div>
                      <p className="text-xs text-stone-600">{sec.summary}</p>
                      <ul className="space-y-1 text-[11px] text-stone-700">
                        {sec.highlights.map((h, i) => (
                          <li key={i} className="flex items-start gap-1.5">
                            <span className="text-amber-700 font-bold">•</span>
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                  <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 text-xs text-emerald-950 font-semibold">
                    Session Rhythm: {CAREER_CRAFT_WORKSHOP.rhythm.join(" → ")}
                  </div>
                </div>
              )}

              {workshopTab === "challenge" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {CAREER_CRAFT_WORKSHOP.counters.map((c) => (
                      <div key={c.name} className="bg-white border border-stone-200 rounded-xl p-3.5 space-y-1.5">
                        <div className="font-extrabold text-stone-900">{c.name}</div>
                        <p className="text-[11px] text-stone-600">{c.detail}</p>
                        <div className="text-[10px] font-bold text-amber-800 bg-amber-50 px-2 py-1 rounded">
                          Doctor example: {c.doctorExample}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-2">
                    <div className="font-extrabold text-stone-900">Pre-Built Question Cards (Four Circles)</div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {CAREER_CRAFT_WORKSHOP.fourCircles.map((circle) => (
                        <div key={circle.name} className={`rounded-xl border p-3 ${circle.color}`}>
                          <div className="font-black text-xs">{circle.name}</div>
                          <div className="text-[11px] font-medium mt-0.5">{circle.sampleCard}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-sky-50 border border-sky-200 rounded-xl p-4 space-y-1.5">
                    <div className="font-extrabold text-sky-950 flex items-center gap-1.5">
                      <Wallet className="w-4 h-4 text-sky-700" />
                      <span>Optional Finance Challenge Example</span>
                    </div>
                    <p className="text-xs text-sky-900">
                      Course Cost: <strong>{CAREER_CRAFT_WORKSHOP.financeChallenge.courseCost}</strong> = Family Money (<strong>{CAREER_CRAFT_WORKSHOP.financeChallenge.familyMoney}</strong>) + Scholarship (<strong>{CAREER_CRAFT_WORKSHOP.financeChallenge.scholarship}</strong>) + Education Loan (<strong>{CAREER_CRAFT_WORKSHOP.financeChallenge.educationLoan}</strong>).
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
                      className="bg-white border border-stone-200 p-3 rounded-xl flex items-center gap-2.5 text-xs font-semibold text-stone-800"
                    >
                      <Ticket className="w-4 h-4 text-amber-700 shrink-0" />
                      <span>{inc}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-[#F4EFEA] border-t border-stone-200 p-3 sm:p-4 flex flex-wrap items-center justify-between gap-2 shrink-0">
              <div className="text-[11px] text-stone-600 font-medium">
                Cohort size: <strong>{CAREER_CRAFT_WORKSHOP.cohortSize}</strong>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsWorkshopModalOpen(false);
                    navigate("/career-craft-workshop");
                  }}
                  className="px-3 py-2 rounded-xl text-xs font-bold text-amber-950 bg-amber-100 hover:bg-amber-200 border border-amber-300 transition-colors cursor-pointer flex items-center gap-1"
                >
                  <span className="px-1 py-0.2 rounded bg-amber-700 text-white text-[9px] font-black uppercase">
                    Free
                  </span>
                  <span>Interactive Preview</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsWorkshopModalOpen(false);
                    handleOpenWorkshopEnroll();
                  }}
                  className="px-4 py-2 rounded-xl text-xs font-black text-white bg-stone-900 hover:bg-stone-800 transition-colors shadow-xs cursor-pointer flex items-center gap-1.5"
                >
                  <span>Book / Enroll Workshop</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ─── ENROLLMENT / SEAT RESERVATION MODAL ───────────────────────────── */}
      {isEnrollModalOpen && enrollTarget && (
        <div className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-2.5 sm:p-4 overflow-y-auto animate-in fade-in duration-200">
          <div className="w-full max-w-sm sm:max-w-md bg-[#FAF8F5] border border-stone-200 rounded-2xl sm:rounded-3xl shadow-2xl p-4 sm:p-5 space-y-2.5 relative text-stone-900 max-h-[92vh] overflow-y-auto">
            <button
              type="button"
              onClick={() => setIsEnrollModalOpen(false)}
              className="absolute top-3.5 right-3.5 w-6 h-6 rounded-full bg-white hover:bg-rose-50 hover:text-rose-600 border border-stone-200 text-xs flex items-center justify-center text-stone-500 cursor-pointer shadow-2xs"
            >
              <X className="w-3.5 h-3.5" />
            </button>

            {!enrolledSuccess ? (
              <form onSubmit={handleEnrollSubmit} className="space-y-2">
                <div className="pr-6 space-y-0.5">
                  <span className="text-[9px] font-black uppercase tracking-wider text-emerald-700 block">
                    Immersion Program • Seat / Workshop Inquiry
                  </span>
                  <h3 className="text-sm sm:text-base font-black text-stone-900 leading-tight">
                    Enroll in {enrollTarget.title}
                  </h3>
                </div>

                <div>
                  <label className="text-[10px] font-bold text-stone-600 block mb-0.5">
                    Student Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="e.g. Rahul Sharma"
                    className="w-full px-2.5 py-1.5 rounded-lg border border-stone-300 bg-white text-xs text-stone-900 focus:outline-none focus:ring-1 focus:ring-emerald-500 font-medium"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-bold text-stone-600 block mb-0.5">
                    Parent / Guardian Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={parentPhone}
                    onChange={(e) => setParentPhone(e.target.value)}
                    placeholder="e.g. 9876543210"
                    className="w-full px-2.5 py-1.5 rounded-lg border border-stone-300 bg-white text-xs text-stone-900 focus:outline-none focus:ring-1 focus:ring-emerald-500 font-medium"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[10px] font-bold text-stone-600 block mb-0.5">
                      Grade / Class
                    </label>
                    <select
                      value={studentGrade}
                      onChange={(e) => setStudentGrade(e.target.value)}
                      className="w-full px-2 py-1.5 rounded-lg border border-stone-300 bg-white text-xs text-stone-900 focus:outline-none focus:ring-1 focus:ring-emerald-500 font-medium"
                    >
                      <option>Class 8</option>
                      <option>Class 9</option>
                      <option>Class 10</option>
                      <option>Class 11</option>
                      <option>Class 12</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-stone-600 block mb-0.5">
                      City / District *
                    </label>
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="e.g. Hyderabad"
                      className="w-full px-2.5 py-1.5 rounded-lg border border-stone-300 bg-white text-xs text-stone-900 focus:outline-none focus:ring-1 focus:ring-emerald-500 font-medium"
                    />
                  </div>
                </div>

                <div className="px-2.5 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 text-[10px] text-emerald-900 font-semibold flex items-center gap-1.5">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0" />
                  <span>{enrollTarget.summary}</span>
                </div>

                <div className="space-y-1.5 pt-1">
                  <button
                    type="submit"
                    className="w-full py-2 rounded-xl text-xs font-black text-white bg-emerald-700 hover:bg-emerald-600 transition-colors shadow-2xs cursor-pointer text-center"
                  >
                    Submit Application &amp; Request Callback
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      if (studentName.trim()) {
                        localStorage.setItem("wabi_student_name", studentName.trim());
                      }
                      setIsEnrollModalOpen(false);
                      navigate(enrollTarget.previewRoute);
                    }}
                    className="w-full py-2 rounded-xl text-xs font-bold text-emerald-950 bg-emerald-100 hover:bg-emerald-200 border border-emerald-300 transition-all shadow-2xs cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <span className="px-1.5 py-0.2 rounded bg-emerald-700 text-white text-[9px] font-black uppercase">
                      Free Access
                    </span>
                    <span>Preview Experience Portal →</span>
                  </button>
                </div>
              </form>
            ) : (
              <div className="text-center py-4 space-y-3">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto text-xl">
                  ✓
                </div>
                <h4 className="text-base font-black text-stone-900">
                  Application Received for {enrollTarget.title}!
                </h4>
                <p className="text-xs text-stone-600 leading-relaxed font-medium">
                  Thank you, <strong>{studentName}</strong>! Our coordinator will contact you at{" "}
                  <strong>{parentPhone}</strong> within 24 hours to confirm the upcoming 1-day batch schedule.
                </p>
                <button
                  type="button"
                  onClick={() => setIsEnrollModalOpen(false)}
                  className="px-6 py-2 rounded-xl text-xs font-bold bg-stone-900 text-white cursor-pointer"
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
