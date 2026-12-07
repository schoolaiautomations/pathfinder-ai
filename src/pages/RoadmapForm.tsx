import { useState, useEffect } from "react";
import { useNavigate, Link, useParams, useSearchParams } from "react-router-dom";
import { Map, Sparkles, User, GraduationCap, School, MapPin, Phone, Briefcase, Check, ArrowLeft, Calendar, Send, CheckCircle2, MessageSquare, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { ContactUsSection } from "@/components/common/ContactUsSection";
import {
  ROADMAP_FORM_KEY,
  roadmapEducationLevels,
  DEFAULT_CAREER_OPTIONS,
  findCareerFormatFile,
} from "@/lib/roadmap-data";
import type { RoadmapFormData } from "@/lib/roadmap-data";
import {
  saveRoadmapBasicToSupabase,
  saveBookCouncellingToSupabase,
  fetchCounsellorCustomisation,
} from "@/lib/supabase";
import type { CounsellorCustomisationData } from "@/lib/supabase";
import wabiLogo from "@/lib/wabi_resolutions_logo.jpeg";

const RoadmapForm = () => {
  const navigate = useNavigate();
  const { counsellorName } = useParams<{ counsellorName?: string }>();
  const [searchParams] = useSearchParams();
  const rawCounsellor = counsellorName || searchParams.get("counsellor") || searchParams.get("councellor") || null;

  const { toast } = useToast();
  const [form, setForm] = useState<RoadmapFormData>({
    name: "",
    currentClass: "",
    section: "",
    school: "",
    location: "",
    phone: "",
    careerGoal: "",
    councellorName: rawCounsellor || undefined,
  });

  const [customisation, setCustomisation] = useState<CounsellorCustomisationData | null>(null);
  const [isCustomSchool, setIsCustomSchool] = useState(false);

  // Booking Modal State for custom careers / guidance
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingSubmitted, setBookingSubmitted] = useState(false);
  const [bookingData, setBookingData] = useState({
    name: "",
    phone: "",
    currentClass: "",
    school: "",
    location: "",
    query: "",
  });

  useEffect(() => {
    if (rawCounsellor) {
      setForm((prev) => ({ ...prev, councellorName: rawCounsellor }));
      fetchCounsellorCustomisation(rawCounsellor).then((data) => {
        if (data) {
          setCustomisation(data);
        }
      });
    }
  }, [rawCounsellor]);

  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);

  const isCustomCareer = form.careerGoal.trim().length > 0 && !DEFAULT_CAREER_OPTIONS.some(
    (opt) => opt.label.toLowerCase() === form.careerGoal.trim().toLowerCase()
  );

  const handleSelectDefault = (opt: (typeof DEFAULT_CAREER_OPTIONS)[number]) => {
    setSelectedOptionId(opt.id);
    setForm((prev) => ({ ...prev, careerGoal: opt.label }));
  };

  const handleCustomGoalChange = (val: string) => {
    setForm((prev) => ({ ...prev, careerGoal: val }));
    const match = DEFAULT_CAREER_OPTIONS.find(
      (opt) => opt.label.toLowerCase() === val.trim().toLowerCase()
    );
    setSelectedOptionId(match ? match.id : null);
  };

  const [isBookingSubmitting, setIsBookingSubmitting] = useState(false);
  const [bookingError, setBookingError] = useState<string | null>(null);

  const handleOpenBookingModal = () => {
    setBookingData({
      name: form.name,
      phone: form.phone,
      currentClass: form.currentClass,
      school: form.school,
      location: form.location,
      query: form.careerGoal ? `Interested in guidance for custom career: ${form.careerGoal}` : "",
    });
    setBookingError(null);
    setBookingSubmitted(false);
    setIsBookingOpen(true);
  };

  const handleConfirmBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setBookingError(null);

    if (!bookingData.name.trim() || !bookingData.phone.trim()) {
      toast({
        title: "Required fields missing",
        description: "Please enter your name and phone number.",
        variant: "destructive",
      });
      return;
    }

    setIsBookingSubmitting(true);

    try {
      const result = await saveBookCouncellingToSupabase({
        councellor_name: rawCounsellor || form.councellorName || null,
        student_name: bookingData.name.trim(),
        student_phone: bookingData.phone.trim(),
        student_class: bookingData.currentClass.trim() || null,
        student_school: bookingData.school.trim() || null,
        student_location: bookingData.location.trim() || null,
        query_description: bookingData.query.trim() || (form.careerGoal ? `Custom career: ${form.careerGoal}` : null),
        career_opted: null, // explicit null from form page per requirement
      });

      if (result.isDuplicate) {
        const errorMsg = result.error || "Duplicate booking: You have already submitted a counselling booking request with this student name and phone number.";
        setBookingError(errorMsg);
        toast({
          title: "Duplicate Form Already Submitted",
          description: errorMsg,
          variant: "destructive",
        });
        return;
      }

      if (!result.success) {
        const errorMsg = result.error || "Failed to submit booking request. Please try again.";
        setBookingError(errorMsg);
        toast({
          title: "Submission Error",
          description: errorMsg,
          variant: "destructive",
        });
        return;
      }

      setBookingSubmitted(true);
      toast({
        title: "Session Request Received!",
        description: `Our expert counselor will contact you at ${bookingData.phone} shortly.`,
      });
    } catch (err: any) {
      setBookingError(err?.message || "An unexpected error occurred. Please try again.");
    } finally {
      setIsBookingSubmitting(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name.trim()) {
      toast({ title: "Name is required", description: "Please enter student full name.", variant: "destructive" });
      return;
    }
    if (!form.currentClass) {
      toast({ title: "Class is required", description: "Please select current class or stage.", variant: "destructive" });
      return;
    }
    if (!form.school.trim()) {
      toast({ title: "School / College name is required", description: "Please enter school or college name.", variant: "destructive" });
      return;
    }
    if (!form.location.trim()) {
      toast({ title: "Location is required", description: "Please enter location or city.", variant: "destructive" });
      return;
    }
    if (!form.phone.trim()) {
      toast({ title: "Phone number is required", description: "Please enter mobile number.", variant: "destructive" });
      return;
    }
    if (!form.careerGoal.trim()) {
      toast({ title: "Career goal is required", description: "Please select or enter your career goal.", variant: "destructive" });
      return;
    }

    const finalForm: RoadmapFormData = {
      ...form,
      councellorName: rawCounsellor || form.councellorName || undefined,
    };

    // 1. Save locally for roadmap generation
    localStorage.setItem(ROADMAP_FORM_KEY, JSON.stringify(finalForm));

    // 2. Save directly to Supabase table `roadmap_basic`
    saveRoadmapBasicToSupabase({
      councellor_name: rawCounsellor || form.councellorName || null,
      student_name: form.name.trim(),
      student_class: form.currentClass,
      student_section: form.section?.trim() || null,
      student_school: form.school.trim(),
      student_location: form.location.trim(),
      student_phone: form.phone.trim(),
      career_opted: form.careerGoal.trim(),
    });

    if (rawCounsellor) {
      navigate(`/roadmap/${rawCounsellor}/generating`);
    } else {
      navigate("/roadmap/generating");
    }
  };

  return (
    <main className="min-h-screen font-sans text-slate-900 flex flex-col justify-between bg-[#F8FAFC]">
      
      {/* ─── NAVBAR ─────────────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5 sm:gap-3 group min-w-0">
            <img
              src={wabiLogo}
              alt="Wabi"
              className="w-8 h-8 sm:w-10 sm:h-10 rounded-full object-cover shadow-sm shrink-0 border border-slate-200"
            />
            <div className="min-w-0">
              <span className="font-semibold uppercase tracking-wider text-xs sm:text-base text-slate-900 block leading-none truncate group-hover:text-[#0D4F80] transition-colors">
                Wabi Career Guidance
              </span>
              <span className="text-[9px] sm:text-[10px] font-semibold text-slate-400 tracking-widest uppercase block mt-0.5 truncate">
                Career Counselling
              </span>
            </div>
          </Link>

          <Link
            to="/"
            className="flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-600 hover:text-[#0F2B4A] px-3 py-1.5 rounded-full border border-slate-200 bg-white hover:bg-slate-50 transition-all shadow-2xs shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Home</span>
          </Link>
        </div>
      </header>

      {/* ─── FORM CONTENT ──────────────────────────────────────────────────── */}
      <div className="relative overflow-hidden py-6 sm:py-10 px-4 sm:px-6 flex-1">
        {/* Atmospheric background glow */}
        <div
          className="absolute inset-0 -z-10 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(13, 79, 128, 0.08) 0%, transparent 70%)",
          }}
        />

        <div className="max-w-5xl mx-auto">
          
          {/* Header (Compact) */}
          <div className="text-center mb-6 space-y-2">
            {rawCounsellor ? (
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-[11.5px] font-bold tracking-wider bg-[#EEF5FA] text-[#0F2B4A] border border-[#D6E6F5]">
                <span className="w-1.5 h-1.5 rounded-full animate-pulse bg-[#0D9488]" />
                <span>Counsellor:</span>
                <span className="font-mono text-[#0D4F80] font-extrabold">{rawCounsellor}</span>
              </div>
            ) : (
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-semibold tracking-wider uppercase bg-white text-[#0D4F80] border border-slate-200 shadow-2xs">
                <span className="w-1.5 h-1.5 rounded-full animate-pulse bg-[#0D9488]" />
                Structured Pathway &amp; 4-Circle Evaluation
              </div>
            )}
            
            <h1
              className="font-display font-semibold leading-tight tracking-tight text-[#0F172A]"
              style={{ fontSize: "clamp(1.7rem, 3.5vw, 2.4rem)" }}
            >
              Career Roadmap &amp;{" "}
              <span className="italic font-medium bg-gradient-to-r from-[#0D4F80] to-[#0D9488] bg-clip-text text-transparent">
                Fit Check
              </span>
            </h1>
            
            <p className="text-xs sm:text-sm max-w-lg mx-auto leading-relaxed font-medium text-slate-600">
              Enter student details and choose your career goal to view step-by-step stream choices, entrance exam timelines, and honest fit evaluations.
            </p>
          </div>

          {/* Form Card (Wide 2-Column Layout) */}
          <div className="rounded-3xl p-5 sm:p-7 shadow-sm transition-all bg-white border border-slate-200/90">
            <form onSubmit={handleSubmit} className="grid lg:grid-cols-12 gap-6 items-start">
              
              {/* Left Column: Student Details Box */}
              <div className="lg:col-span-5 rounded-2xl p-4 sm:p-5 space-y-3.5 bg-[#F1F5F9]/80 border border-slate-200/80">
                <div className="text-xs font-bold uppercase tracking-wider flex items-center justify-between text-[#0D4F80]">
                  <span className="flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-[#0D9488]" />
                    Student Profile
                  </span>
                  <span className="text-[10px] text-slate-400 font-normal">All fields required</span>
                </div>

                <div className="space-y-3">
                  {/* Full Name */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-900">
                      Student Name <span className="text-[#0D9488]">*</span>
                    </label>
                    <Input
                      type="text"
                      placeholder="e.g. Rahul Sharma"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="h-10 rounded-xl border-slate-200 text-xs sm:text-sm bg-white font-medium focus:border-[#0F2B4A] focus:ring-[#0F2B4A]"
                    />
                  </div>

                  {/* Class / Education Level & Section Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-900">
                        Current Class / Stage <span className="text-[#0D9488]">*</span>
                      </label>
                      <Select
                        value={form.currentClass}
                        onValueChange={(v) => setForm({ ...form, currentClass: v })}
                      >
                        <SelectTrigger className="h-10 rounded-xl border-slate-200 text-xs sm:text-sm bg-white font-medium focus:border-[#0F2B4A] focus:ring-[#0F2B4A]">
                          <SelectValue placeholder="Select current class" />
                        </SelectTrigger>
                        <SelectContent>
                          {roadmapEducationLevels.map((level) => (
                            <SelectItem key={level} value={level}>
                              {level}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-900">
                        Section
                      </label>
                      {customisation?.sections && customisation.sections.length > 0 ? (
                        <Select
                          value={form.section || ""}
                          onValueChange={(v) => setForm({ ...form, section: v })}
                        >
                          <SelectTrigger className="h-10 rounded-xl border-slate-200 text-xs sm:text-sm bg-white font-medium focus:border-[#0F2B4A] focus:ring-[#0F2B4A]">
                            <SelectValue placeholder="Select section" />
                          </SelectTrigger>
                          <SelectContent>
                            {customisation.sections.map((sec) => (
                              <SelectItem key={sec} value={sec}>
                                Section {sec}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      ) : (
                        <Input
                          type="text"
                          placeholder="e.g. A, B or C"
                          value={form.section || ""}
                          onChange={(e) => setForm({ ...form, section: e.target.value })}
                          className="h-10 rounded-xl border-slate-200 text-xs sm:text-sm bg-white font-medium focus:border-[#0F2B4A] focus:ring-[#0F2B4A]"
                        />
                      )}
                    </div>
                  </div>

                  {/* School / College Name */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-900">
                      School / College Name <span className="text-[#0D9488]">*</span>
                    </label>
                    {customisation?.school_names && customisation.school_names.length > 0 ? (
                      <div className="space-y-2">
                        <Select
                          value={isCustomSchool ? "__other__" : form.school}
                          onValueChange={(v) => {
                            if (v === "__other__") {
                              setIsCustomSchool(true);
                              setForm({ ...form, school: "" });
                            } else {
                              setIsCustomSchool(false);
                              setForm({ ...form, school: v });
                            }
                          }}
                        >
                          <SelectTrigger className="h-10 rounded-xl border-slate-200 text-xs sm:text-sm bg-white font-medium focus:border-[#0F2B4A] focus:ring-[#0F2B4A]">
                            <SelectValue placeholder="Select your school / college" />
                          </SelectTrigger>
                          <SelectContent>
                            {customisation.school_names.map((schoolName) => (
                              <SelectItem key={schoolName} value={schoolName}>
                                {schoolName}
                              </SelectItem>
                            ))}
                            <SelectItem value="__other__">Other (Enter manually)...</SelectItem>
                          </SelectContent>
                        </Select>
                        {isCustomSchool && (
                          <Input
                            type="text"
                            placeholder="Enter your school or college name"
                            value={form.school}
                            onChange={(e) => setForm({ ...form, school: e.target.value })}
                            className="h-10 rounded-xl border-slate-200 text-xs sm:text-sm bg-white font-medium focus:border-[#0F2B4A] focus:ring-[#0F2B4A]"
                            autoFocus
                          />
                        )}
                      </div>
                    ) : (
                      <Input
                        type="text"
                        placeholder="e.g. ZP High School, Kakinada"
                        value={form.school}
                        onChange={(e) => setForm({ ...form, school: e.target.value })}
                        className="h-10 rounded-xl border-slate-200 text-xs sm:text-sm bg-white font-medium focus:border-[#0F2B4A] focus:ring-[#0F2B4A]"
                      />
                    )}
                  </div>

                  {/* Location */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-900">
                      Location / City <span className="text-[#0D9488]">*</span>
                    </label>
                    <Input
                      type="text"
                      placeholder="e.g. Kakinada, Andhra Pradesh"
                      value={form.location}
                      onChange={(e) => setForm({ ...form, location: e.target.value })}
                      className="h-10 rounded-xl border-slate-200 text-xs sm:text-sm bg-white font-medium focus:border-[#0F2B4A] focus:ring-[#0F2B4A]"
                    />
                  </div>

                  {/* Phone Number */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-900">
                      Phone Number <span className="text-[#0D9488]">*</span>
                    </label>
                    <Input
                      type="tel"
                      placeholder="e.g. 9876543210"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="h-10 rounded-xl border-slate-200 text-xs sm:text-sm bg-white font-medium focus:border-[#0F2B4A] focus:ring-[#0F2B4A]"
                    />
                  </div>
                </div>
              </div>

              {/* Right Column: Career Goal Selection & Submit */}
              <div className="lg:col-span-7 space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs sm:text-sm font-bold text-slate-900 flex items-center gap-1.5">
                    <Briefcase className="w-3.5 h-3.5 text-[#0D9488]" />
                    Select Your Career Goal <span className="text-[#0D9488]">*</span>
                  </label>
                  <span className="text-[10.5px] font-semibold text-slate-500 uppercase tracking-wider">
                    {DEFAULT_CAREER_OPTIONS.length} Curated Blueprints
                  </span>
                </div>

                {/* Default Options Grid (Strictly 3 per row) */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {DEFAULT_CAREER_OPTIONS.map((opt) => {
                    const isSelected = selectedOptionId === opt.id || form.careerGoal.trim().toLowerCase() === opt.label.toLowerCase();
                    const isNotDecided = opt.id === "not-decided";
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleSelectDefault(opt)}
                        className={`flex items-center gap-2 p-2 sm:p-2.5 min-h-[40px] rounded-xl border text-left transition-all cursor-pointer select-none relative ${
                          isSelected
                            ? "bg-[#0F2B4A] text-white border-[#0F2B4A] shadow-sm scale-[1.01]"
                            : isNotDecided
                            ? "bg-[#EEF5FA] text-[#0D4F80] border-[#D6E6F5] hover:scale-[1.01] shadow-2xs"
                            : "bg-[#F8FAFC] text-slate-800 border-slate-200 hover:border-[#0D4F80]/50 hover:scale-[1.01]"
                        }`}
                      >
                        <span className="text-sm sm:text-base shrink-0">{opt.icon}</span>
                        <div className="flex-1 min-w-0 flex items-center justify-between gap-1">
                          <span className="text-[11px] sm:text-[11.5px] font-bold leading-tight">
                            {opt.label}
                          </span>
                          {isNotDecided && !isSelected && (
                            <span className="text-[8.5px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-white text-[#0D4F80] shrink-0 border border-[#D6E6F5]">
                              Guide
                            </span>
                          )}
                        </div>
                        {isSelected && <Check className="w-3 h-3 shrink-0 text-[#5EEAD4]" />}
                      </button>
                    );
                  })}
                </div>

                {/* Custom Goal Input */}
                <div className="pt-1 space-y-1.5">
                  <div className="text-[11px] font-semibold text-slate-500">
                    Or enter another custom career direction:
                  </div>
                  <Input
                    type="text"
                    placeholder="e.g. Data Scientist, Civil Judge, Commercial Diver, Animator..."
                    value={form.careerGoal}
                    onChange={(e) => handleCustomGoalChange(e.target.value)}
                    className="h-10 rounded-xl border-slate-200 text-xs sm:text-sm bg-white font-medium focus:border-[#0F2B4A] focus:ring-[#0F2B4A]"
                  />

                  {/* Dynamic Book Session Banner if Custom Career entered */}
                  {isCustomCareer && (
                    <div className="p-3 rounded-2xl border transition-all animate-fade-in flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 shadow-2xs bg-[#EEF5FA] border-[#D6E6F5]">
                      <div className="space-y-0.5">
                        <div className="text-xs font-bold text-[#0F2B4A] flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5 text-[#0D9488]" />
                          Exploring "{form.careerGoal}"?
                        </div>
                        <p className="text-[11px] text-slate-600 leading-tight">
                          Book a 1-on-1 session with our certified counsellors to get deeper personalized insights on this pathway.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={handleOpenBookingModal}
                        className="shrink-0 px-3.5 py-2 rounded-xl font-bold text-xs cursor-pointer shadow-sm hover:shadow transition-all flex items-center gap-1.5 active:scale-95 bg-[#0F2B4A] text-white hover:bg-[#163B63]"
                      >
                        <Calendar className="w-3.5 h-3.5 text-[#5EEAD4]" />
                        Book Guidance Session
                      </button>
                    </div>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isCustomCareer}
                  className={`w-full rounded-2xl h-11 sm:h-12 font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 mt-2 bg-[#0F2B4A] text-white hover:bg-[#163B63] ${
                    isCustomCareer
                      ? "opacity-40 cursor-not-allowed"
                      : "cursor-pointer shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
                  }`}
                >
                  <Sparkles className="w-4 h-4 text-[#5EEAD4]" />
                  {isCustomCareer ? "Book a Guidance Session for this career ↑" : "Generate Learning Roadmap & Fit Report"}
                </button>
              </div>

            </form>
          </div>

        </div>
      </div>

      {/* ─── BOOK COUNSELLING SESSION MODAL (MOBILE-OPTIMIZED) ─────────────── */}
      <Dialog open={isBookingOpen} onOpenChange={setIsBookingOpen}>
        <DialogContent className="max-w-md w-[92vw] sm:w-full max-h-[88vh] overflow-y-auto bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-slate-200 shadow-2xl">
          <DialogHeader className="text-left space-y-0.5 pb-1">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#0D4F80] uppercase tracking-wider">
              <Sparkles className="w-3 h-3 text-[#0D9488]" />
              Wabi Career Mentorship
            </div>
            <DialogTitle className="text-lg sm:text-xl font-extrabold text-slate-900">
              Book a Career Guidance Session
            </DialogTitle>
            <DialogDescription className="text-xs text-slate-500">
              Get personalized 1-on-1 guidance for <strong className="text-slate-900">{form.careerGoal || "your career direction"}</strong>.
            </DialogDescription>
          </DialogHeader>

          {bookingSubmitted ? (
            <div className="py-6 text-center space-y-2.5">
              <div className="w-10 h-10 rounded-full bg-green-100 text-green-700 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <h4 className="text-base font-extrabold text-slate-900">Thank You, {bookingData.name || "Student"}!</h4>
              <p className="text-xs text-slate-600 max-w-xs mx-auto leading-relaxed">
                We have received your guidance request for <strong>{form.careerGoal}</strong>. Our counselor will contact you at <strong>{bookingData.phone}</strong> shortly.
              </p>
              <div className="pt-2">
                <Button
                  type="button"
                  onClick={() => setIsBookingOpen(false)}
                  className="bg-[#0F2B4A] hover:bg-[#163B63] text-white rounded-xl px-5 h-9 text-xs font-bold cursor-pointer"
                >
                  Done
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleConfirmBooking} className="space-y-2.5 pt-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div className="space-y-0.5">
                  <label className="text-[11px] font-bold text-slate-800">Student Name *</label>
                  <Input
                    required
                    value={bookingData.name}
                    onChange={(e) => setBookingData({ ...bookingData, name: e.target.value })}
                    placeholder="Student name"
                    className="h-9 rounded-xl text-xs"
                  />
                </div>
                <div className="space-y-0.5">
                  <label className="text-[11px] font-bold text-slate-800">Phone Number *</label>
                  <Input
                    required
                    type="tel"
                    value={bookingData.phone}
                    onChange={(e) => setBookingData({ ...bookingData, phone: e.target.value })}
                    placeholder="Mobile number"
                    className="h-9 rounded-xl text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div className="space-y-0.5">
                  <label className="text-[11px] font-bold text-slate-800">Current Class</label>
                  <Input
                    value={bookingData.currentClass}
                    onChange={(e) => setBookingData({ ...bookingData, currentClass: e.target.value })}
                    placeholder="e.g. Class 10"
                    className="h-9 rounded-xl text-xs"
                  />
                </div>
                <div className="space-y-0.5">
                  <label className="text-[11px] font-bold text-slate-800">Location / City</label>
                  <Input
                    value={bookingData.location}
                    onChange={(e) => setBookingData({ ...bookingData, location: e.target.value })}
                    placeholder="e.g. Kakinada"
                    className="h-9 rounded-xl text-xs"
                  />
                </div>
              </div>

              <div className="space-y-0.5">
                <label className="text-[11px] font-bold text-slate-800">School / College Name</label>
                <Input
                  value={bookingData.school}
                  onChange={(e) => setBookingData({ ...bookingData, school: e.target.value })}
                  placeholder="School or college"
                  className="h-9 rounded-xl text-xs"
                />
              </div>

              <div className="space-y-0.5">
                <label className="text-[11px] font-bold text-slate-800">Any specific question or doubt?</label>
                <Input
                  value={bookingData.query}
                  onChange={(e) => setBookingData({ ...bookingData, query: e.target.value })}
                  placeholder="e.g. Which intermediate group to take? Fee structure details?"
                  className="h-9 rounded-xl text-xs"
                />
              </div>

              {bookingError && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-semibold flex items-start gap-2 animate-in fade-in">
                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  <span>{bookingError}</span>
                </div>
              )}

              <div className="pt-1.5 flex items-center justify-end gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsBookingOpen(false)}
                  className="rounded-xl h-9 px-4 text-xs font-semibold"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={isBookingSubmitting}
                  className="bg-[#0F2B4A] text-white hover:bg-[#163B63] rounded-xl h-9 px-4 text-xs font-bold shadow cursor-pointer disabled:opacity-50"
                >
                  <Send className="w-3 h-3 mr-1.5 text-[#5EEAD4]" />
                  {isBookingSubmitting ? "Checking & Submitting..." : "Confirm Booking Request"}
                </Button>
              </div>
            </form>
          )}
        </DialogContent>
      </Dialog>

      {/* ─── FOOTER ─────────────────────────────────────────────────────── */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-6 space-y-5 text-xs font-semibold text-slate-500">
          <ContactUsSection variant="light" />
          <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span>© {new Date().getFullYear()} Wabi Resolutions &amp; Career Guidance</span>
            <div className="flex items-center gap-4">
              <Link to="/" className="hover:text-[#0F2B4A] transition-colors">Home</Link>
              <Link to="/form" className="hover:text-[#0F2B4A] transition-colors">AI Career Test</Link>
            </div>
          </div>
        </div>
      </footer>

    </main>
  );
};

export default RoadmapForm;
