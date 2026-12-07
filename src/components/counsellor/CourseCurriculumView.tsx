import { useState, useMemo } from "react";
import {
  ALL_18_CAREER_CURRICULA,
  CareerCurriculum,
  CourseTopicItem,
} from "@/lib/course-curriculum-data";
import {
  BookOpen,
  FlaskConical,
  Search,
  CheckCircle2,
  Printer,
  Layers,
  Copy,
  Check,
  Sparkles,
  GraduationCap,
} from "lucide-react";

export const CourseCurriculumView = () => {
  const [selectedCareerId, setSelectedCareerId] = useState<string>("swe");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [copied, setCopied] = useState(false);

  // Filter career options based on search
  const filteredCareers = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return ALL_18_CAREER_CURRICULA;
    return ALL_18_CAREER_CURRICULA.filter((c) => {
      return (
        c.title.toLowerCase().includes(q) ||
        c.shortCode.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q) ||
        c.degreeTrack.toLowerCase().includes(q) ||
        c.topics.some((t) => t.title.toLowerCase().includes(q) || t.description.toLowerCase().includes(q))
      );
    });
  }, [searchQuery]);

  const activeCareer: CareerCurriculum = useMemo(() => {
    return (
      ALL_18_CAREER_CURRICULA.find((c) => c.id === selectedCareerId) ||
      filteredCareers[0] ||
      ALL_18_CAREER_CURRICULA[0]
    );
  }, [selectedCareerId, filteredCareers]);

  const handleCopySummary = () => {
    const text = [
      `${activeCareer.icon} ${activeCareer.title} — What You Actually Study & Practice:`,
      `Degree Track: ${activeCareer.degreeTrack} (${activeCareer.duration})`,
      `Eligibility: ${activeCareer.eligibilityAfterInter}`,
      `Summary: ${activeCareer.oneLineSummary}`,
      "",
      `14 Key Subjects, Practical Labs & Real-world Training:`,
      ...activeCareer.topics.map((t) => `${t.id}. [${t.category}] ${t.title}: ${t.description}`),
    ].join("\n");

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getCategoryBadge = (category: CourseTopicItem["category"]) => {
    switch (category) {
      case "Lab & Practical":
        return "bg-emerald-100 text-emerald-800 border-emerald-300";
      case "Advanced / Project":
        return "bg-purple-100 text-purple-800 border-purple-300";
      default:
        return "bg-slate-100 text-slate-700 border-slate-300";
    }
  };

  return (
    <div className="space-y-6">
      {/* ── HEADER BANNER ── */}
      <div
        className="rounded-3xl p-5 sm:p-7 text-slate-900 shadow-sm border border-[#D6E6F5] bg-[#EEF5FA] relative overflow-hidden print:hidden"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#0F2B4A] text-white">
              <BookOpen className="w-3.5 h-3.5 text-[#5EEAD4]" />
              Career Curriculum &amp; Practical Topics
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              What Do Students Actually Study in Each Career?
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 font-medium max-w-2xl leading-relaxed">
              12–14 crisp, single-liner topics showing what students study in college/training, what practical labs they do, and hands-on skills acquired across all {ALL_18_CAREER_CURRICULA.length} career paths after intermediate.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-center">
            <button
              onClick={handleCopySummary}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-2xl bg-white border border-slate-200 text-slate-800 text-xs font-bold hover:bg-slate-50 transition-all shadow-xs cursor-pointer"
              title="Copy topics to clipboard"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4 text-[#0D4F80]" />}
              <span>{copied ? "Copied!" : "Copy List"}</span>
            </button>
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-2xl bg-white border border-slate-200 text-slate-800 text-xs font-bold hover:bg-slate-50 transition-all shadow-xs cursor-pointer"
            >
              <Printer className="w-4 h-4 text-[#0D4F80]" />
              <span>Print</span>
            </button>
          </div>
        </div>
      </div>

      {/* ── ALL 18 CAREER OPTIONS SELECTOR ── */}
      <div
        className="p-4 rounded-3xl border border-slate-200 bg-white shadow-2xs space-y-3.5 print:hidden"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <span className="text-xs font-black uppercase tracking-wider text-slate-600">
            Select Any of the 18 Career Paths:
          </span>
          <div className="relative min-w-[220px]">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by career or subject..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-[#0D4F80]"
            />
          </div>
        </div>

        {/* 18 Career Pills Grid */}
        <div className="flex items-center flex-wrap gap-2">
          {filteredCareers.map((c) => {
            const isSelected = c.id === activeCareer.id;
            return (
              <button
                key={c.id}
                onClick={() => setSelectedCareerId(c.id)}
                className={`px-3 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer flex items-center gap-1.5 ${
                  isSelected
                    ? "bg-[#0F2B4A] text-white shadow-sm scale-102"
                    : "bg-slate-100 text-slate-800 hover:bg-slate-200 border border-slate-200/80"
                }`}
              >
                <span>{c.icon}</span>
                <span>{c.shortCode}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── ACTIVE CAREER SUMMARY HEADER ── */}
      <div
        className="p-5 sm:p-6 rounded-3xl border border-slate-200 bg-white shadow-xs space-y-3"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <span className="text-xl">{activeCareer.icon}</span>
              <h1 className="text-lg sm:text-xl font-black text-slate-900">
                {activeCareer.title}
              </h1>
              <span className="px-2.5 py-0.5 rounded-lg text-xs font-bold bg-[#EEF5FA] text-[#0D4F80] border border-[#D6E6F5]">
                {activeCareer.category}
              </span>
            </div>

            <div className="flex items-center gap-3 text-xs text-slate-600 font-semibold flex-wrap">
              <span>Degree / Track: <strong className="text-slate-900">{activeCareer.degreeTrack}</strong></span>
              <span>&bull;</span>
              <span>Duration: <strong className="text-slate-900">{activeCareer.duration}</strong></span>
            </div>
          </div>

          <div className="text-xs text-slate-700 bg-[#F8FAFC] p-3 rounded-2xl border border-slate-200 max-w-md">
            <span className="font-bold text-slate-900">Eligibility After 10+2: </span>
            {activeCareer.eligibilityAfterInter}
          </div>
        </div>

        {/* 1-Line Summary Banner */}
        <div className="p-3.5 rounded-2xl bg-[#EEF5FA] border border-[#D6E6F5] text-xs font-semibold text-slate-900 flex items-start gap-2.5">
          <Sparkles className="w-4 h-4 text-[#0D4F80] shrink-0 mt-0.5" />
          <span>{activeCareer.oneLineSummary}</span>
        </div>
      </div>

      {/* ── 12-14 CRISP TOPICS LIST ── */}
      <div className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-sm sm:text-base font-black text-slate-900 flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#0D4F80]" />
            What Students Study &amp; Practice ({activeCareer.topics.length} Core Areas):
          </h3>
          <div className="flex items-center gap-2 text-[11px] font-bold text-slate-500">
            <span className="inline-flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Lab &amp; Practical
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-slate-500" /> Core Theory
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {activeCareer.topics.map((topic) => (
            <div
              key={topic.id}
              className="p-4 rounded-2xl border border-slate-200 bg-white shadow-2xs hover:border-[#0D4F80]/40 hover:shadow-xs transition-all flex items-start gap-3 group"
            >
              {/* Number Badge */}
              <div className={`w-8 h-8 rounded-xl font-black text-xs flex items-center justify-center shrink-0 mt-0.5 ${
                topic.category === "Lab & Practical"
                  ? "bg-emerald-100 text-emerald-900 border border-emerald-200"
                  : topic.category === "Advanced / Project"
                  ? "bg-purple-100 text-purple-900 border border-purple-200"
                  : "bg-[#EEF5FA] text-[#0D4F80] border border-[#D6E6F5]"
              }`}>
                {topic.id}
              </div>

              {/* Topic Info */}
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-xs sm:text-sm font-extrabold text-slate-900 leading-tight">
                    {topic.title}
                  </h4>
                  <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold border shrink-0 ${getCategoryBadge(topic.category)}`}>
                    {topic.category === "Lab & Practical" ? "🔬 Lab / Field" : topic.category === "Advanced / Project" ? "🚀 Training / Project" : "📚 Theory"}
                  </span>
                </div>

                <p className="text-xs text-slate-600 font-medium leading-relaxed">
                  {topic.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
