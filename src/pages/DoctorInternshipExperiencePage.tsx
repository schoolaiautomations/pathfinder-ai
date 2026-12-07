import React, { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Play,
  CheckCircle2,
  Lock,
  Award,
  Download,
  RotateCcw,
  Users,
  MessageSquarePlus,
  BookOpen,
  Sparkles,
} from "lucide-react";
import {
  getImmersionProgramById,
  type QuizModuleQuestion,
} from "@/lib/immersion-programs-data";
import { ContactUsSection } from "@/components/common/ContactUsSection";

export type QuizQuestion = QuizModuleQuestion;

const STAGES_META = [
  { stage: 1, label: "1. Morning: Intro & Roadmap", shortLabel: "Morning: Learn" },
  { stage: 2, label: "2. Group Quiz & Slips", shortLabel: "Quiz & Slips" },
  { stage: 3, label: "3. Afternoon: Mentor-Led", shortLabel: "Afternoon" },
  { stage: 4, label: "4. Closing & Certificate", shortLabel: "Certificate" },
];

export const DoctorInternshipExperiencePage: React.FC = () => {
  const { careerId } = useParams<{ careerId?: string }>();
  const program = getImmersionProgramById(careerId);
  const storageKey = `wabi_1day_completed_${program.id}`;

  const [completedStages, setCompletedStages] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [activeStage, setActiveStage] = useState<number>(1);
  const [videoProgress, setVideoProgress] = useState<number>(0);
  const [isVideoPlaying, setIsVideoPlaying] = useState<boolean>(false);

  // Stage 2: 6-Module Quiz + Question Slip
  const [quizIndex, setQuizIndex] = useState<number>(0);
  const [quizAnswers, setQuizAnswers] = useState<{ [qId: number]: number }>({});
  const [quizFinished, setQuizFinished] = useState<boolean>(false);
  const [quizScore, setQuizScore] = useState<number>(0);
  const [questionSlip, setQuestionSlip] = useState<string>("");

  // Student name
  const [studentName, setStudentName] = useState<string>(() => {
    return localStorage.getItem("wabi_student_name") || "Rahul Sharma";
  });

  // Reload state when switching between doctor / swe / ca routes
  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      setCompletedStages(saved ? JSON.parse(saved) : []);
    } catch {
      setCompletedStages([]);
    }
    setActiveStage(1);
    setVideoProgress(0);
    setIsVideoPlaying(false);
    setQuizIndex(0);
    setQuizAnswers({});
    setQuizFinished(false);
    setQuizScore(0);
    setQuestionSlip("");
  }, [storageKey]);

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(completedStages));
  }, [completedStages, storageKey]);

  const isUnlocked = (s: number) => {
    if (s === 1) return true;
    return completedStages.includes(s - 1);
  };

  const isCompleted = (s: number) => completedStages.includes(s);

  const completeCurrentStage = (s: number) => {
    if (!completedStages.includes(s)) {
      setCompletedStages((prev) => [...prev, s]);
    }
    if (s < 4) {
      setActiveStage(s + 1);
    }
  };

  const handleWatchVideo = () => {
    setIsVideoPlaying(true);
    let p = 0;
    const interval = setInterval(() => {
      p += 25;
      if (p >= 100) {
        p = 100;
        clearInterval(interval);
        setVideoProgress(100);
        setIsVideoPlaying(false);
      } else {
        setVideoProgress(p);
      }
    }, 250);
  };

  const totalQuestions = program.quizQuestions.length;
  const passScore = Math.ceil(totalQuestions * 0.65);

  const handleSubmitQuiz = () => {
    let score = 0;
    program.quizQuestions.forEach((q) => {
      if (quizAnswers[q.id] === q.correctIndex) {
        score += 1;
      }
    });
    setQuizScore(score);
    setQuizFinished(true);
  };

  const handleReset = () => {
    if (window.confirm("Reset your 1-day immersion preview back to Step 1?")) {
      setCompletedStages([]);
      setActiveStage(1);
      setQuizAnswers({});
      setQuizFinished(false);
      setQuizIndex(0);
      setVideoProgress(0);
      setQuestionSlip("");
      localStorage.removeItem(storageKey);
    }
  };

  const IconComp = program.icon;
  const roadmapStep = program.morningSchedule.find((s) => s.title === "Career roadmap");

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans flex flex-col selection:bg-sky-100">
      {/* ─── SLEEK MINIMAL TOP BAR ─────────────────────────────────────── */}
      <header className="sticky top-0 z-30 bg-white/85 backdrop-blur-xl border-b border-slate-200 px-4 sm:px-8 py-3">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link
              to="/student-internships"
              className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-slate-500 hover:text-[#0F2B4A] hover:bg-slate-100 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <div className="flex items-center gap-2.5">
              <div
                className={`w-8 h-8 rounded-xl bg-gradient-to-br ${program.gradient} text-white flex items-center justify-center shrink-0`}
              >
                <IconComp className="w-4 h-4" />
              </div>
              <div>
                <h1 className="text-sm sm:text-base font-black text-slate-900 tracking-tight">
                  {program.shortName} • 1-Day Immersion
                </h1>
                <span className="text-[11px] text-slate-500 font-semibold">
                  {completedStages.length} of 4 Sections Completed
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleReset}
              className="text-[11px] font-bold text-slate-500 hover:text-slate-900 px-2.5 py-1 rounded-lg border border-slate-200 hover:bg-slate-100 transition-colors cursor-pointer"
              title="Reset progress"
            >
              Reset
            </button>
            <Link
              to="/student-internships"
              className="text-xs font-bold px-3 py-1.5 rounded-xl bg-[#0F2B4A] hover:bg-[#163B63] text-white transition-colors"
            >
              Exit
            </Link>
          </div>
        </div>
      </header>

      {/* ─── 1-DAY PROGRAM STAGE TABS ─────────────────────────────────── */}
      <div className="bg-white border-b border-slate-200/80 py-2.5 px-4 sticky top-[57px] z-20 overflow-x-auto scrollbar-none">
        <div className="max-w-3xl mx-auto flex items-center justify-between gap-1.5 sm:gap-2">
          {STAGES_META.map((item) => {
            const unlocked = isUnlocked(item.stage);
            const done = isCompleted(item.stage);
            const active = activeStage === item.stage;

            return (
              <button
                key={item.stage}
                type="button"
                disabled={!unlocked}
                onClick={() => setActiveStage(item.stage)}
                className={`flex-1 py-1.5 px-2.5 rounded-xl text-center transition-all cursor-pointer flex items-center justify-center gap-1.5 whitespace-nowrap text-xs ${
                  active
                    ? "bg-[#0F2B4A] text-white font-bold shadow-2xs"
                    : done
                    ? "bg-teal-50 text-[#0F766E] border border-teal-200 font-bold hover:bg-teal-100"
                    : unlocked
                    ? "bg-slate-100 text-slate-700 font-semibold hover:bg-slate-200"
                    : "bg-slate-100/50 text-slate-400 opacity-40 cursor-not-allowed"
                }`}
              >
                <span className="hidden sm:inline">{item.label}</span>
                <span className="sm:hidden">{item.shortLabel}</span>
                {done ? (
                  <CheckCircle2 className={`w-3.5 h-3.5 ${active ? "text-[#5EEAD4]" : "text-[#0D9488]"}`} />
                ) : !unlocked ? (
                  <Lock className="w-3 h-3 text-slate-400" />
                ) : null}
              </button>
            );
          })}
        </div>
      </div>

      {/* ─── FOCUSED CLEAN WORKSPACE ───────────────────────────────────── */}
      <main className="max-w-3xl mx-auto px-4 py-8 flex-1 w-full flex flex-col justify-center">
        {/* ════════════════════════════════════════════════════════════════
            STAGE 1: MORNING / LEARN — WELCOME, INTRO VIDEO & ROADMAP
           ════════════════════════════════════════════════════════════════ */}
        {activeStage === 1 && (
          <div className="space-y-5">
            <div className="bg-[#0D9488] text-white rounded-2xl px-4 py-3 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider opacity-85 block">
                  01 Morning / Learn
                </span>
                <h2 className="text-base sm:text-lg font-black">
                  Welcome, Intro Video &amp; Career Roadmap
                </h2>
              </div>
              <span className="text-[11px] font-bold bg-white/15 px-2.5 py-1 rounded-lg flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5" />
                6 Groups of 5
              </span>
            </div>

            {/* Welcome Card */}
            <div className="bg-white border border-slate-200 rounded-2xl p-4 text-xs text-slate-700 flex items-start gap-3">
              <span className="w-6 h-6 rounded-md bg-teal-50 text-[#0D9488] font-black text-xs flex items-center justify-center shrink-0">
                1
              </span>
              <div>
                <div className="font-extrabold text-slate-900 text-sm">Welcome</div>
                <p className="text-slate-600 mt-0.5">
                  Coordinator explains the 1-day immersion plan and forms six collaborative groups of five students.
                </p>
              </div>
            </div>

            {/* Intro Video */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-slate-900">
                  2. Intro Video: A Day in a {program.shortName}&apos;s Life
                </span>
              </div>

              {program.videoUrl ? (
                <div className="relative rounded-2xl overflow-hidden bg-black aspect-video shadow-md border border-slate-200">
                  <iframe
                    className="w-full h-full"
                    src={program.videoUrl}
                    title={`A Day in the Life of a ${program.shortName}`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              ) : (
                <div className="relative rounded-2xl overflow-hidden bg-[#0F2B4A] aspect-video shadow-md flex flex-col justify-between p-4 sm:p-5 text-white">
                  <img
                    src={program.image}
                    alt={program.title}
                    className="absolute inset-0 w-full h-full object-cover opacity-45"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F2B4A] via-[#0F2B4A]/20 to-[#0F2B4A]/50" />

                  <div className="relative z-10 flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-200">
                      Animated Day-in-the-Life Preview
                    </span>
                    <span className="text-[10px] bg-[#0F2B4A]/80 px-2 py-0.5 rounded text-slate-300">
                      {videoProgress > 0 ? `${videoProgress}%` : "Short Animated Video"}
                    </span>
                  </div>

                  <div className="relative z-10 flex flex-col items-center justify-center my-auto">
                    <button
                      type="button"
                      onClick={handleWatchVideo}
                      className="w-16 h-16 rounded-full bg-[#0D9488] hover:bg-teal-600 text-white flex items-center justify-center shadow-lg hover:scale-105 transition-all cursor-pointer"
                    >
                      <Play className="w-8 h-8 fill-white translate-x-0.5" />
                    </button>
                  </div>

                  <div className="relative z-10 space-y-1.5">
                    <div className="w-full bg-white/20 h-1.5 rounded-full overflow-hidden">
                      <div
                        className="bg-[#5EEAD4] h-full transition-all duration-300 rounded-full"
                        style={{ width: `${videoProgress}%` }}
                      />
                    </div>
                    <div className="flex items-center justify-between text-[10px] text-slate-300">
                      <span>
                        {isVideoPlaying
                          ? "Playing intro video..."
                          : videoProgress === 100
                          ? "Finished"
                          : "Click Play to preview"}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Step-by-Step Career Roadmap */}
            {roadmapStep && (
              <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-2.5">
                <div className="flex items-center gap-2 font-extrabold text-slate-900 text-sm">
                  <BookOpen className="w-4 h-4 text-[#0D9488]" />
                  <span>3. Career Roadmap (Step by Step)</span>
                </div>
                <ul className="space-y-1.5 text-xs text-slate-700 font-medium">
                  {roadmapStep.bullets?.map((b, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-[#0D9488] font-black">•</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="pt-1 flex justify-end">
              <button
                type="button"
                onClick={() => completeCurrentStage(1)}
                className="px-6 py-2.5 rounded-xl text-xs font-black text-white bg-[#0F2B4A] hover:bg-[#163B63] transition-colors shadow-xs cursor-pointer flex items-center gap-1.5"
              >
                <span>Continue to Group Quiz &amp; Question Slips</span>
                <ArrowRight className="w-4 h-4 text-[#5EEAD4]" />
              </button>
            </div>
          </div>
        )}

        {/* ════════════════════════════════════════════════════════════════
            STAGE 2: MORNING / LEARN — 6-MODULE GROUP QUIZ & QUESTION SLIPS
           ════════════════════════════════════════════════════════════════ */}
        {activeStage === 2 && (
          <div className="space-y-5">
            {!quizFinished ? (
              <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-sm space-y-6">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-[#0D9488] uppercase tracking-wider text-[11px]">
                      {program.quizQuestions[quizIndex].moduleName} • Question {quizIndex + 1} of {totalQuestions}
                    </span>
                    <span className="text-slate-400 font-medium">
                      6-Module Group Quiz
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-[#0D4F80] to-[#0D9488] h-full rounded-full transition-all duration-300"
                      style={{ width: `${((quizIndex + 1) / totalQuestions) * 100}%` }}
                    />
                  </div>
                </div>

                <h3 className="text-base sm:text-lg font-black text-slate-900 leading-snug">
                  {program.quizQuestions[quizIndex].question}
                </h3>

                <div className="space-y-2">
                  {program.quizQuestions[quizIndex].options.map((opt, optIdx) => {
                    const currentQ = program.quizQuestions[quizIndex];
                    const selected = quizAnswers[currentQ.id] === optIdx;

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        onClick={() =>
                          setQuizAnswers((prev) => ({
                            ...prev,
                            [currentQ.id]: optIdx,
                          }))
                        }
                        className={`w-full p-3.5 rounded-2xl border text-left text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center justify-between ${
                          selected
                            ? "bg-[#EEF5FA] border-[#0D4F80] text-[#0F2B4A] ring-1 ring-[#0D4F80]"
                            : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={`w-5 h-5 rounded-full border text-[10px] font-black flex items-center justify-center shrink-0 ${
                              selected
                                ? "bg-[#0F2B4A] border-[#0F2B4A] text-white"
                                : "border-slate-300 text-slate-500"
                            }`}
                          >
                            {String.fromCharCode(65 + optIdx)}
                          </span>
                          <span>{opt}</span>
                        </div>
                        {selected && <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0" />}
                      </button>
                    );
                  })}
                </div>

                <div className="pt-2 flex items-center justify-between">
                  <button
                    type="button"
                    disabled={quizIndex === 0}
                    onClick={() => setQuizIndex((i) => Math.max(0, i - 1))}
                    className="px-4 py-2 rounded-xl text-xs font-bold text-slate-500 hover:text-slate-900 disabled:opacity-30 cursor-pointer"
                  >
                    ← Back
                  </button>

                  {quizIndex < totalQuestions - 1 ? (
                    <button
                      type="button"
                      onClick={() => setQuizIndex((i) => i + 1)}
                      className="px-5 py-2.5 rounded-xl text-xs font-black text-white bg-[#0F2B4A] hover:bg-[#163B63] transition-colors shadow-xs cursor-pointer flex items-center gap-1.5"
                    >
                      <span>Next Module</span>
                      <ArrowRight className="w-4 h-4 text-[#5EEAD4]" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={Object.keys(quizAnswers).length < totalQuestions}
                      onClick={handleSubmitQuiz}
                      className="px-6 py-2.5 rounded-xl text-xs font-black text-white bg-[#0F2B4A] hover:bg-[#163B63] disabled:bg-slate-300 transition-colors shadow-xs cursor-pointer"
                    >
                      Lock Quiz Card
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-sm space-y-5">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-wider text-[#0D9488]">
                      Quiz Card Recorded
                    </span>
                    <h3 className="text-lg font-black text-slate-900">
                      {quizScore >= passScore ? "Great Group Collaboration!" : "Quiz Card Saved for Verification"}
                    </h3>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-black text-[#0F2B4A]">
                      {quizScore} / {totalQuestions}
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setQuizFinished(false);
                        setQuizIndex(0);
                        setQuizAnswers({});
                      }}
                      className="text-[11px] font-bold text-slate-500 hover:text-slate-900 inline-flex items-center gap-1 cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3" /> Retake
                    </button>
                  </div>
                </div>

                {/* Question Slip Step */}
                <div className="space-y-2">
                  <label className="text-xs font-extrabold text-slate-900 flex items-center gap-1.5">
                    <MessageSquarePlus className="w-4 h-4 text-[#0D9488]" />
                    <span>6. Morning Question Slip: Write one question for {program.mentorName}</span>
                  </label>
                  <textarea
                    rows={2}
                    value={questionSlip}
                    onChange={(e) => setQuestionSlip(e.target.value)}
                    placeholder={`e.g. What is the toughest part of a ${program.shortName.toLowerCase()}'s daily routine?`}
                    className="w-full p-3 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-[#0D4F80]"
                  />
                </div>

                <div className="flex items-center justify-between pt-1">
                  <span className="text-[11px] font-medium text-slate-500">
                    7. Break &amp; Lunch → Next: {program.afternoonHeader}
                  </span>
                  <button
                    type="button"
                    onClick={() => completeCurrentStage(2)}
                    className="px-6 py-2.5 rounded-xl text-xs font-black text-white bg-[#0F2B4A] hover:bg-[#163B63] transition-colors shadow-xs cursor-pointer flex items-center gap-1.5"
                  >
                    <span>Start Afternoon Session</span>
                    <ArrowRight className="w-4 h-4 text-[#5EEAD4]" />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ════════════════════════════════════════════════════════════════
            STAGE 3: AFTERNOON / MENTOR-LED SESSION
           ════════════════════════════════════════════════════════════════ */}
        {activeStage === 3 && (
          <div className="space-y-4">
            <div className="bg-[#0F2B4A] text-white rounded-2xl px-4 py-3 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#5EEAD4] block">
                  02 {program.afternoonHeader}
                </span>
                <h2 className="text-base sm:text-lg font-black">
                  Live Session with {program.mentorName}
                </h2>
              </div>
              <span className="text-[11px] font-semibold bg-white/15 px-2.5 py-1 rounded-lg">
                {program.mentorTitleShort}-Led
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-1.5">
                <span className="text-[10px] font-black uppercase text-[#0D4F80]">
                  1. School Subjects Connection
                </span>
                <p className="text-slate-700 leading-relaxed">
                  {program.afternoonDetails.schoolSubjectsExample}
                </p>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-1.5">
                <span className="text-[10px] font-black uppercase text-[#0D4F80]">
                  2. Success Story &amp; Milestones
                </span>
                <p className="text-slate-700 leading-relaxed">
                  {program.afternoonDetails.successStorySummary}
                </p>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-1.5">
                <span className="text-[10px] font-black uppercase text-[#0D4F80]">
                  3. Real Workplace Life
                </span>
                <p className="text-slate-700 leading-relaxed">
                  {program.afternoonDetails.workplaceReality}
                </p>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-1.5">
                <span className="text-[10px] font-black uppercase text-[#0D4F80]">
                  4. Qualities That Matter
                </span>
                <ul className="space-y-1 text-slate-700">
                  {program.afternoonDetails.keyQualities.map((q, i) => (
                    <li key={i} className="flex items-center gap-1.5">
                      <Sparkles className="w-3 h-3 text-[#0D9488] shrink-0" />
                      <span>{q}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Prepared Q&A + Student's Question Slip */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3 text-xs">
              <div className="font-extrabold text-slate-900">
                6–7. Prepared Q&amp;A (Question Slips) &amp; Direct Questions
              </div>

              {questionSlip.trim() && (
                <div className="bg-[#EEF5FA] border border-[#D6E6F5] rounded-xl p-3 space-y-1">
                  <div className="text-[10px] font-black uppercase text-[#0D4F80]">
                    Your Morning Question Slip
                  </div>
                  <div className="font-bold text-slate-900">&ldquo;{questionSlip}&rdquo;</div>
                  <p className="text-slate-600">
                    Queued for {program.mentorName} during the live afternoon Prepared Q&amp;A segment.
                  </p>
                </div>
              )}

              <div className="space-y-2">
                {program.afternoonDetails.samplePreparedQA.map((item, idx) => (
                  <div key={idx} className="bg-slate-50 border border-slate-200/80 rounded-xl p-3 space-y-1">
                    <div className="font-bold text-slate-900">Q: {item.q}</div>
                    <div className="text-slate-600">A: {item.a}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end pt-1">
              <button
                type="button"
                onClick={() => completeCurrentStage(3)}
                className="px-6 py-2.5 rounded-xl text-xs font-black text-white bg-[#0F2B4A] hover:bg-[#163B63] transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <span>Proceed to Closing &amp; Certificate</span>
                <ArrowRight className="w-4 h-4 text-[#5EEAD4]" />
              </button>
            </div>
          </div>
        )}

        {/* ════════════════════════════════════════════════════════════════
            STAGE 4: CLOSING — VERIFIED QUIZ CARD & CERTIFICATE
           ════════════════════════════════════════════════════════════════ */}
        {activeStage === 4 && (
          <div className="space-y-4 max-w-lg mx-auto text-center">
            <div className="bg-white rounded-3xl border-2 border-[#0D4F80] p-8 shadow-lg space-y-4">
              <Award className="w-10 h-10 text-[#0D9488] mx-auto" />
              <div>
                <span className="text-[10px] font-black uppercase tracking-widest text-[#0D4F80]">
                  Wabi Closing Credential
                </span>
                <h3 className="text-xl font-black text-slate-900 font-display">
                  Certificate of Career Immersion
                </h3>
              </div>

              <input
                type="text"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                className="text-lg font-black text-slate-900 text-center w-full border-b border-slate-300 pb-1 focus:outline-none"
              />

              <p className="text-xs text-slate-600 leading-relaxed">
                Successfully completed the <strong>{program.certificateProgramName}</strong>, including Morning Learn (roadmap &amp; 6-module group quiz: <strong>{quizScore}/{totalQuestions}</strong>) and the Afternoon {program.mentorTitleShort}-led Q&amp;A with <strong>{program.mentorName}</strong>.
              </p>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="px-5 py-2.5 rounded-xl text-xs font-bold text-[#0F2B4A] bg-[#EEF5FA] hover:bg-[#DCEBFA] border border-[#D6E6F5] transition-colors cursor-pointer inline-flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5 text-[#0D4F80]" />
                  <span>Download Certificate</span>
                </button>
              </div>
            </div>

            <Link
              to="/student-internships"
              className="inline-block text-xs font-bold text-slate-500 hover:text-[#0F2B4A] underline"
            >
              ← Back to 1-Day Immersion Programs
            </Link>
          </div>
        )}
      </main>
      <ContactUsSection variant="light" withWrapperFooter />
    </div>
  );
};

export default DoctorInternshipExperiencePage;
