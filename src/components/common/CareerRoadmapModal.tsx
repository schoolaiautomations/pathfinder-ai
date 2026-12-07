import React from "react";
import {
  Route,
  X,
  Clock,
  Calendar,
  Sparkles,
} from "lucide-react";

export interface RoadmapStep {
  title: string;
  duration?: string;
  description: string;
  type: "start" | "education" | "exam" | "degree" | "career" | "growth";
  icon?: string;
}

export interface CareerRoadmap {
  careerId: string;
  careerName: string;
  totalDuration: string;
  startingSalary?: string;
  steps: RoadmapStep[];
}

interface CareerRoadmapModalProps {
  roadmap: CareerRoadmap | null;
  onClose: () => void;
  onOpenBooking: () => void;
}

// ── Vibrant color palette matching the infographic reference ──
const MILESTONE_THEMES = [
  { primary: "#FF5B5A", light: "#FFF1F2" }, // 01 Coral Red
  { primary: "#00B6D6", light: "#F0F9FF" }, // 02 Cyan Sky
  { primary: "#496D89", light: "#F8FAFC" }, // 03 Slate Indigo
  { primary: "#223956", light: "#F1F5F9" }, // 04 Deep Navy
  { primary: "#7F7899", light: "#FAF5FF" }, // 05 Mauve Purple
  { primary: "#059669", light: "#ECFDF5" }, // 06 Emerald Green
  { primary: "#D97706", light: "#FFFBEB" }, // 07 Amber Gold
  { primary: "#E11D48", light: "#FFF1F2" }, // 08 Crimson
  { primary: "#4338CA", light: "#EEF2FF" }, // 09 Royal Indigo
];

// Checkered finish line flag
const FinishLineFlag = () => (
  <div className="absolute -top-6 -right-1 flex flex-col items-center animate-bounce z-20 pointer-events-none">
    <div className="relative flex items-start">
      {/* Checkered flag banner */}
      <div className="w-6 h-4 rounded-xs overflow-hidden border border-slate-800 shadow-sm bg-slate-900 flex flex-wrap">
        <div className="w-1.5 h-2 bg-white" />
        <div className="w-1.5 h-2 bg-black" />
        <div className="w-1.5 h-2 bg-white" />
        <div className="w-1.5 h-2 bg-black" />
        <div className="w-1.5 h-2 bg-black" />
        <div className="w-1.5 h-2 bg-white" />
        <div className="w-1.5 h-2 bg-black" />
        <div className="w-1.5 h-2 bg-white" />
      </div>
      {/* Flag pole */}
      <div className="w-0.5 h-6 bg-slate-700 -ml-6 mt-0.5 rounded-full" />
    </div>
    <span className="font-mono-label text-[7px] font-semibold uppercase tracking-wider text-emerald-800 bg-emerald-100 px-1 py-0.2 rounded border border-emerald-300 shadow-2xs mt-0.5">
      FINISH
    </span>
  </div>
);

// Clean, perfectly smooth S-curve connector without crumpling or distortion
const SerpentineConnector: React.FC<{
  fromRight: boolean; // true = from Right (88%) to Left (12%), false = from Left to Right
  color: string;
}> = ({ fromRight, color }) => {
  // Pure, mathematically smooth S-curve with zero kinks or overlaps
  const smoothPath = fromRight
    ? "M 88 0 C 88 22, 12 22, 12 44"
    : "M 12 0 C 12 22, 88 22, 88 44";

  return (
    <div className="w-full h-11 sm:h-13 -my-0.5 relative pointer-events-none select-none">
      <svg
        viewBox="0 0 100 44"
        preserveAspectRatio="none"
        className="w-full h-full overflow-visible"
      >
        {/* Soft base track */}
        <path
          d={smoothPath}
          fill="none"
          stroke="#F1F5F9"
          strokeWidth="8"
          strokeLinecap="round"
        />

        {/* Subtle colored glow */}
        <path
          d={smoothPath}
          fill="none"
          stroke={color}
          strokeWidth="6"
          strokeOpacity="0.18"
          strokeLinecap="round"
        />

        {/* Main vibrant smooth ribbon */}
        <path
          d={smoothPath}
          fill="none"
          stroke={color}
          strokeWidth="4"
          strokeLinecap="round"
        />

        {/* Center dashed racing line */}
        <path
          d={smoothPath}
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.2"
          strokeDasharray="4 4"
          strokeOpacity="0.9"
        />
      </svg>
    </div>
  );
};

export const CareerRoadmapModal: React.FC<CareerRoadmapModalProps> = ({
  roadmap,
  onClose,
  onOpenBooking,
}) => {
  if (!roadmap) return null;

  const steps = roadmap.steps;
  const totalSteps = steps.length;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-2.5 sm:p-5"
      onClick={onClose}
    >
      {/* Dark backdrop */}
      <div className="absolute inset-0 bg-[#0F2B4A]/60 backdrop-blur-sm" />

      {/* Modal Dialog */}
      <div
        className="relative w-full max-w-xl sm:max-w-2xl max-h-[92vh] bg-[#F8FAFC] rounded-3xl border-[1.5px] border-[#CBD5E1] shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* ── Modal Header (NO salary tag, responsive wrap) ── */}
        <div className="px-4 sm:px-6 pt-4 pb-3.5 border-b border-slate-200 shrink-0 bg-white/95 backdrop-blur-md">
          <div className="flex items-start justify-between gap-2.5">
            <div className="flex items-start gap-3 min-w-0">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-2xl bg-[#EEF5FA] border border-[#D6E6F5] flex items-center justify-center shadow-2xs shrink-0 mt-0.5">
                <Route className="w-4 h-4 sm:w-5 sm:h-5 text-[#0D9488]" />
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-display text-base sm:text-xl font-semibold tracking-tight text-[#0F172A] leading-tight">
                    {roadmap.careerName}
                  </h2>
                  <span className="font-mono-label inline-flex items-center px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider bg-[#EEF5FA] text-[#0D4F80] border border-[#D6E6F5] shrink-0">
                    General Roadmap
                  </span>
                </div>
                <p className="font-mono-label text-[10px] text-slate-500 font-medium uppercase tracking-wider mt-1">
                  Standard Pathway &bull; Alternative routes exist
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 sm:p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
              aria-label="Close Roadmap"
            >
              <X className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>

          {/* Duration Badge & Milestone Counter */}
          <div className="flex items-center justify-between gap-2 mt-3">
            <span className="font-mono-label inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-[#EEF5FA] text-[#0D4F80] border border-[#D6E6F5]">
              <Clock className="w-3 h-3 text-[#0D4F80] shrink-0" />
              <span>{roadmap.totalDuration}</span>
            </span>

            <span className="font-mono-label inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-teal-50 text-[#0D9488] border border-teal-200">
              <Sparkles className="w-3 h-3 text-[#0D9488] shrink-0" />
              <span>{totalSteps} Milestones Mapped</span>
            </span>
          </div>

          {/* Accent Pathway Header Line */}
          <div className="w-full h-[2.5px] bg-gradient-to-r from-[#0F2B4A] via-[#0D4F80] to-[#0D9488] rounded-full mt-3 opacity-80" />
        </div>

        {/* ── Scrollable Mobile-First Responsive Infographic Canvas ── */}
        <div className="flex-1 overflow-y-auto px-3 sm:px-6 py-5 space-y-0">
          <div className="w-full max-w-lg mx-auto">
            {steps.map((step, idx) => {
              const isLast = idx === totalSteps - 1;
              const isRightSide = idx % 2 === 0; // Alternating serpentine flow: Even on Right, Odd on Left
              const theme = MILESTONE_THEMES[idx % MILESTONE_THEMES.length];
              const stepNumberFormatted = String(idx + 1).padStart(2, "0");

              return (
                <div key={idx} className="w-full">
                  {/* Milestone Row (Mobile friendly: Card on one side, Circle on other) */}
                  <div
                    className={`w-full flex items-center justify-between gap-3 sm:gap-4 py-1 transition-all ${
                      isRightSide ? "flex-row" : "flex-row-reverse"
                    }`}
                  >
                    {/* 1. Milestone Card Content (Crisp editorial card typography) */}
                    <div
                      className="flex-1 min-w-0 bg-white border border-slate-200/90 rounded-2xl p-3 sm:p-3.5 shadow-[0_2px_10px_-3px_rgba(15,43,74,0.06)] text-left"
                    >
                      {/* Category Pill + Duration */}
                      <div className="flex flex-wrap items-center gap-1.5 mb-1">
                        <span
                          className="font-mono-label text-[9px] sm:text-[9.5px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-md"
                          style={{
                            color: theme.primary,
                            backgroundColor: `${theme.primary}15`,
                          }}
                        >
                          {step.type.toUpperCase()}
                        </span>
                        {step.duration && (
                          <span className="font-mono-label text-[8.5px] sm:text-[9.5px] font-medium uppercase tracking-wider text-slate-600 bg-slate-100 px-2 py-0.5 rounded-md border border-slate-200/80">
                            {step.duration}
                          </span>
                        )}
                      </div>

                      {/* Milestone Title */}
                      <h3 className="text-xs sm:text-[14px] font-semibold tracking-tight text-[#0F172A] leading-snug">
                        {step.title}
                      </h3>

                      {/* Description */}
                      <p className="text-[11px] sm:text-xs text-slate-600 font-normal leading-relaxed mt-0.5">
                        {step.description}
                      </p>
                    </div>

                    {/* 2. Infographic Milestone Circular Node */}
                    <div className="flex flex-col items-center justify-center shrink-0 w-14 sm:w-16 relative select-none">
                      {/* Checkered Finish Flag for the last milestone */}
                      {isLast && <FinishLineFlag />}

                      {/* Outer Colored Ring with Floating Shadow */}
                      <div
                        className="w-11 h-11 sm:w-13 sm:h-13 rounded-full flex items-center justify-center p-1 transition-all shadow-md"
                        style={{
                          backgroundColor: theme.primary,
                          boxShadow: `0 6px 14px ${theme.primary}35`,
                        }}
                      >
                        {/* Inner Crisp White Disc with Icon */}
                        <div className="w-full h-full rounded-full bg-white flex items-center justify-center shadow-inner border border-slate-100">
                          <span className="text-sm sm:text-base">
                            {step.icon || "📍"}
                          </span>
                        </div>
                      </div>

                      {/* "01 STEP" Label Underneath */}
                      <div className="text-center mt-1 leading-none font-mono-label">
                        <div
                          className="text-[11px] sm:text-xs font-semibold tracking-tight"
                          style={{ color: theme.primary }}
                        >
                          {stepNumberFormatted}
                        </div>
                        <div
                          className="text-[7px] sm:text-[8px] font-semibold uppercase tracking-wider mt-0.5 opacity-85"
                          style={{ color: theme.primary }}
                        >
                          STEP
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 3. Responsive Serpentine Curved S-Connector */}
                  {!isLast && (
                    <SerpentineConnector
                      fromRight={isRightSide}
                      color={theme.primary}
                    />
                  )}
                </div>
              );
            })}
          </div>

          {/* ── Victory Finish Banner at Bottom ── */}
          <div className="mt-5 p-4 rounded-2xl bg-gradient-to-r from-[#EEF5FA] via-teal-50/70 to-emerald-50/70 border border-[#0D9488]/35 text-center space-y-2 shadow-sm animate-in fade-in duration-300">
            <div className="w-10 h-10 rounded-2xl bg-white border border-teal-200 mx-auto flex items-center justify-center text-xl shadow-xs">
              🏁
            </div>
            <div>
              <h4 className="font-display text-sm sm:text-base font-semibold text-[#0F172A]">
                Career Destination Reached!
              </h4>
              <p className="text-xs text-slate-600 font-normal mt-0.5 max-w-sm mx-auto">
                Full milestone pathway for <strong className="font-semibold text-slate-800">{roadmap.careerName}</strong>. Ready to personalize this roadmap?
              </p>
            </div>
            <div className="pt-1">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenBooking();
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-[#0F2B4A] text-white hover:bg-[#163B63] transition-all cursor-pointer shadow-xs active:scale-98"
              >
                <Calendar className="w-3.5 h-3.5 text-[#5EEAD4]" />
                <span>Book 1-on-1 Career Counselling</span>
              </button>
            </div>
          </div>
        </div>

        {/* ── Modal Footer (Mobile optimized) ── */}
        <div className="px-4 sm:px-6 py-2.5 border-t border-slate-200 shrink-0 bg-white/95 backdrop-blur-md flex items-center justify-between gap-2">
          <p className="font-mono-label text-[10px] font-medium text-slate-400 truncate">
            Powered by Wabi &bull; General Pathway
          </p>
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenBooking();
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-[#0F2B4A] text-white hover:bg-[#163B63] transition-all cursor-pointer shadow-xs shrink-0"
          >
            <Calendar className="w-3.5 h-3.5 text-[#5EEAD4]" />
            <span>Book Counselling</span>
          </button>
        </div>
      </div>
    </div>
  );
};
