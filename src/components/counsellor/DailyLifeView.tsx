import { useState, useEffect } from "react";
import { CAREER_PROFILES } from "@/lib/career-comparison-data";
import { CAREER_AI_IMPACT } from "@/lib/career-ai-impact-data";
import {
  Clock,
  Building,
  CheckCircle,
  XCircle,
  Flame,
  Wrench,
  Sun,
  Sunrise,
  Sunset,
  Moon,
  Sparkles,
  X,
  Cpu,
} from "lucide-react";

export const DailyLifeView = () => {
  const [selectedCareerId, setSelectedCareerId] = useState<string>("ias");
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);

  const career = CAREER_PROFILES.find((c) => c.id === selectedCareerId) || CAREER_PROFILES[0];
  const { dayInTheLife } = career;
  const aiImpact = CAREER_AI_IMPACT[career.id];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsAiModalOpen(false);
      }
    };
    if (isAiModalOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isAiModalOpen]);

  return (
    <div className="space-y-6">
      {/* Header & Career Selector */}
      <div
        className="rounded-3xl p-6 sm:p-8 text-slate-900 shadow-sm border border-[#D6E6F5] bg-[#EEF5FA] relative overflow-hidden"
      >
        <div className="max-w-2xl space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#0F2B4A] text-white">
            <Clock className="w-3.5 h-3.5 text-[#5EEAD4]" />
            Behind the Scenes
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">A Daily Life of a Career</h2>
          <p className="text-xs sm:text-sm text-slate-600 font-medium">
            Explore hour-by-hour operational routines, workplace atmospheres, common stressors, and real daily realities beyond the surface glamour.
          </p>
        </div>

        {/* Dropdown Selector */}
        <div className="mt-6 pt-6 border-t border-slate-200/80 max-w-md">
          <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-1.5">
            Select Career Profession
          </label>
          <select
            value={selectedCareerId}
            onChange={(e) => setSelectedCareerId(e.target.value)}
            className="w-full h-11 px-3.5 rounded-xl border border-slate-200 bg-white font-bold text-sm text-slate-900 focus:ring-2 focus:ring-[#0D4F80] outline-none shadow-2xs"
          >
            {CAREER_PROFILES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.icon} {c.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Career Overview Header */}
      <div className="rounded-3xl p-6 sm:p-8 bg-white border border-slate-200 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
          <div className="flex items-center gap-4">
            <span className="text-5xl">{career.icon}</span>
            <div>
              <div className="inline-block text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-[#EEF5FA] text-[#0D4F80] border border-[#D6E6F5] mb-1">
                {career.category}
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">{career.name}</h3>
              <p className="text-xs sm:text-sm text-slate-600 font-medium">{career.tagline}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:flex-col sm:items-end">
            <div className="flex flex-wrap gap-2">
              <div className="px-3.5 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-800">
                ⏱️ Shift: {dayInTheLife.workHours}
              </div>
              <div className="px-3.5 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-800">
                🏢 Setting: {dayInTheLife.workEnvironment}
              </div>
            </div>

            {aiImpact && (
              <button
                type="button"
                onClick={() => setIsAiModalOpen(true)}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-extrabold bg-[#0F2B4A] text-white hover:bg-[#163B63] transition-all cursor-pointer shadow-xs hover:scale-102 active:scale-98"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#5EEAD4]" />
                <span>AI Impact on this Career</span>
              </button>
            )}
          </div>
        </div>

        {/* Myths vs Reality Strip */}
        <div>
          <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#0D4F80]" />
            What People Imagine vs Daily Reality
          </h4>
          <div className="grid md:grid-cols-2 gap-3">
            {dayInTheLife.mythsVsReality.map((item, mIdx) => (
              <div
                key={mIdx}
                className="p-4 rounded-2xl border border-slate-200 bg-[#F8FAFC] space-y-2"
              >
                <div className="flex items-start gap-2 text-xs font-bold text-rose-800">
                  <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                  <span>Myth: "{item.myth}"</span>
                </div>
                <div className="flex items-start gap-2 text-xs font-medium text-emerald-950 pl-6 border-l-2 border-emerald-400">
                  <span>Reality: {item.reality}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Hour-by-Hour Timeline */}
        <div className="pt-4">
          <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-4 flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#0D4F80]" />
            A Typical Hour-by-Hour Workday Routine
          </h4>

          <div className="relative pl-6 sm:pl-8 space-y-6 before:absolute before:left-2.5 sm:before:left-3.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
            {dayInTheLife.timeline.map((slot, sIdx) => (
              <div key={sIdx} className="relative group">
                {/* Timeline Dot */}
                <div
                  className="absolute -left-6 sm:-left-8 top-1 w-4 h-4 rounded-full border-2 border-white shadow-xs"
                  style={{ background: sIdx % 2 === 0 ? "#0F2B4A" : "#0D4F80" }}
                />

                <div className="rounded-2xl p-4 sm:p-5 border border-slate-200 bg-slate-50/70 hover:bg-slate-50 transition-colors">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <span className="font-mono text-xs font-extrabold px-2.5 py-0.5 rounded-lg bg-[#EEF5FA] text-[#0D4F80] border border-[#D6E6F5]">
                      {slot.time}
                    </span>
                    <span className="text-xs font-extrabold text-slate-900">{slot.title}</span>
                  </div>
                  <p className="text-xs text-slate-600 font-medium leading-relaxed mt-1">
                    {slot.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Details: Daily Challenges & Tools */}
        <div className="grid md:grid-cols-2 gap-4 pt-4 border-t border-slate-100">
          <div className="p-5 rounded-2xl bg-amber-50/60 border border-amber-200/70 space-y-2">
            <h5 className="text-xs font-bold text-amber-900 uppercase tracking-wider flex items-center gap-2">
              <Flame className="w-4 h-4 text-amber-600" />
              High-Pressure Moments & Challenges
            </h5>
            <ul className="space-y-1.5">
              {dayInTheLife.dailyChallenges.map((ch, cIdx) => (
                <li key={cIdx} className="text-xs text-amber-950 font-medium flex items-start gap-2">
                  <span className="text-amber-500 font-bold">•</span>
                  <span>{ch}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
            <h5 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2">
              <Wrench className="w-4 h-4 text-[#0D4F80]" />
              Core Equipment & Digital Tools Used
            </h5>
            <div className="flex flex-wrap gap-2 pt-1">
              {dayInTheLife.toolsUsed.map((tool, tIdx) => (
                <span
                  key={tIdx}
                  className="px-2.5 py-1 rounded-xl text-xs font-bold bg-white border border-slate-200 text-slate-800 shadow-2xs"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ─── AI IMPACT POPUP MODAL ─── */}
      {isAiModalOpen && aiImpact && (
        <div
          className="fixed inset-0 z-50 bg-[#0F2B4A]/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-in fade-in duration-150"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsAiModalOpen(false);
          }}
        >
          <div className="bg-[#F8FAFC] w-full max-w-2xl max-h-[90vh] rounded-3xl shadow-2xl flex flex-col overflow-hidden border border-slate-200 animate-in zoom-in-95 duration-150">
            {/* Modal Header */}
            <div className="p-5 sm:p-6 border-b border-slate-200 bg-[#EEF5FA] flex items-start justify-between gap-4">
              <div className="space-y-1.5 min-w-0">
                <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full text-[10.5px] font-black uppercase tracking-wider bg-[#0F2B4A] text-white">
                  <Sparkles className="w-3 h-3 text-[#5EEAD4]" />
                  Careers &amp; AI Impact
                </div>
                <div className="flex items-center gap-2.5 flex-wrap">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 flex items-center gap-2">
                    <span>{career.icon}</span>
                    <span>{aiImpact.title}</span>
                  </h3>
                  <span
                    className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${
                      aiImpact.badgeColor === "emerald"
                        ? "bg-emerald-100 text-emerald-900 border-emerald-300"
                        : aiImpact.badgeColor === "amber"
                        ? "bg-amber-100 text-amber-900 border-amber-300"
                        : aiImpact.badgeColor === "rose"
                        ? "bg-rose-100 text-rose-900 border-rose-300"
                        : "bg-blue-100 text-blue-900 border-blue-300"
                    }`}
                  >
                    {aiImpact.badge}
                  </span>
                </div>
                <p className="text-xs text-slate-600 font-medium leading-relaxed">
                  {aiImpact.tagline}
                </p>
              </div>

              <button
                onClick={() => setIsAiModalOpen(false)}
                className="p-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 cursor-pointer shrink-0 transition-colors shadow-2xs"
                title="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-5 sm:p-6 overflow-y-auto space-y-4 flex-1">
              {/* Executive Overview */}
              <div className="p-4 rounded-2xl border border-slate-200 bg-white space-y-1.5 shadow-2xs">
                <div className="text-[10.5px] font-extrabold uppercase tracking-wider text-slate-500">
                  Overview &amp; Reality Check
                </div>
                <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">
                  {aiImpact.intro}
                </p>
              </div>

              {/* Structured Key Shifts / Points */}
              <div className="space-y-2.5">
                <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-2 pt-1">
                  <Cpu className="w-4 h-4 text-[#0D4F80]" />
                  What's Changing vs. What Stays Human
                </h4>

                <div className="grid gap-2.5">
                  {aiImpact.points.map((pt, pIdx) => (
                    <div
                      key={pIdx}
                      className="p-4 rounded-2xl border border-slate-200 bg-white space-y-1 shadow-2xs"
                    >
                      <div className="text-xs font-extrabold text-slate-900 flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#0D4F80]" />
                        <span>{pt.heading}</span>
                      </div>
                      <p className="text-xs text-slate-600 font-medium leading-relaxed pl-3">
                        {pt.body}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Net Effect Box */}
              <div
                className="p-5 rounded-2xl border border-[#D6E6F5] bg-[#EEF5FA] space-y-2 shadow-xs"
              >
                <div className="flex items-center gap-2">
                  <span className="text-base">🎯</span>
                  <h5 className="text-xs font-black uppercase tracking-wider text-[#0F2B4A]">
                    Net Takeaway &amp; Strategic Advice
                  </h5>
                </div>
                <p className="text-xs sm:text-sm font-semibold text-slate-800 leading-relaxed">
                  {aiImpact.netEffect}
                </p>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-5 py-3.5 border-t border-slate-200 bg-[#F1F5F9] flex items-center justify-between gap-3">
              <span className="text-[11px] font-semibold text-slate-500 truncate">
                Wabi Career Guidance · Profession AI Impact Analysis
              </span>
              <button
                type="button"
                onClick={() => setIsAiModalOpen(false)}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-[#0F2B4A] text-white hover:bg-[#163B63] transition-all cursor-pointer shadow-2xs shrink-0"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
