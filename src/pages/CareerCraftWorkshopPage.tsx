import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  RotateCw,
  Award,
  CheckCircle2,
  Sparkles,
  HelpCircle,
  Users,
  Wallet,
  Layers,
  Ticket,
} from "lucide-react";
import { CAREER_CRAFT_WORKSHOP } from "@/lib/immersion-programs-data";
import { ContactUsSection } from "@/components/common/ContactUsSection";

const PATH_EXAMPLES = [
  {
    career: "Doctor",
    counter1: "BiPC after Class 10",
    counter2: "NEET-UG → MBBS → Internship",
    counter3: ["Scientific thinking", "Communication", "Empathy", "Calm composure"],
  },
  {
    career: "Police Officer",
    counter1: "Any Stream (MPC / BiPC / MEC / CEC) + Physical Fitness",
    counter2: "Any Degree → State PSC / UPSC CSE / Police Recruitment Exam",
    counter3: ["Discipline", "Situational awareness", "Ethical judgment", "Plan B employable skill"],
  },
  {
    career: "Software Engineer",
    counter1: "MPC after Class 10",
    counter2: "JEE / State Engineering Entrance → B.Tech (CSE / AI) → Internships",
    counter3: ["Logical thinking", "Problem decomposition", "Collaboration", "Continuous learning"],
  },
  {
    career: "Chartered Accountant (CA)",
    counter1: "MEC / CEC (or MPC) after Class 10",
    counter2: "CA Foundation → CA Intermediate → Articleship → CA Final",
    counter3: ["Numerical thinking", "Attention to detail", "Integrity", "Communication"],
  },
];

const STAGES = [
  { id: 1, label: "1. Dream Slip & Case Study" },
  { id: 2, label: "2. 3-Counter Path Builder" },
  { id: 3, label: "3. Two-Wheel & Finance" },
  { id: 4, label: "4. Four Circles & Boarding Pass" },
];

export const CareerCraftWorkshopPage: React.FC = () => {
  const [activeStage, setActiveStage] = useState(1);
  const [studentName, setStudentName] = useState(
    () => localStorage.getItem("wabi_student_name") || "Rahul Sharma"
  );
  const [dreamCareer, setDreamCareer] = useState("Doctor");
  const [selectedExampleIdx, setSelectedExampleIdx] = useState(0);

  // Two-Wheel Challenge state
  const [wheel1Index, setWheel1Index] = useState(0);
  const [wheel2Number, setWheel2Number] = useState(14);
  const [hasSpunWheel, setHasSpunWheel] = useState(false);

  const selectedPath = PATH_EXAMPLES[selectedExampleIdx];
  const selectedCircle = CAREER_CRAFT_WORKSHOP.fourCircles[wheel1Index];

  const handleSpinWheels = () => {
    const nextCircle = Math.floor(Math.random() * 4);
    const nextStudent = Math.floor(Math.random() * 30) + 1;
    setWheel1Index(nextCircle);
    setWheel2Number(nextStudent);
    setHasSpunWheel(true);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans flex flex-col">
      {/* Top Header */}
      <header className="sticky top-0 z-30 bg-white/85 backdrop-blur-xl border-b border-slate-200 px-4 sm:px-8 py-3">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link
              to="/student-internships"
              className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-slate-500 hover:text-[#0F2B4A] hover:bg-slate-100 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <div>
              <h1 className="text-sm sm:text-base font-black text-slate-900 tracking-tight">
                Career Craft Workshop • Four Circles Discovery
              </h1>
              <span className="text-[11px] text-[#0D4F80] font-semibold">
                {CAREER_CRAFT_WORKSHOP.tagline}
              </span>
            </div>
          </div>

          <Link
            to="/student-internships"
            className="text-xs font-bold px-3 py-1.5 rounded-xl bg-[#0F2B4A] hover:bg-[#163B63] text-white transition-colors"
          >
            Exit
          </Link>
        </div>
      </header>

      {/* Stage Tabs */}
      <div className="bg-white border-b border-slate-200/80 py-2.5 px-4 sticky top-[57px] z-20 overflow-x-auto scrollbar-none">
        <div className="max-w-3xl mx-auto flex items-center gap-1.5 sm:gap-2">
          {STAGES.map((st) => (
            <button
              key={st.id}
              type="button"
              onClick={() => setActiveStage(st.id)}
              className={`flex-1 py-1.5 px-2.5 rounded-xl text-center transition-all cursor-pointer whitespace-nowrap text-xs ${
                activeStage === st.id
                  ? "bg-[#0F2B4A] text-white font-bold shadow-2xs"
                  : "bg-slate-100 text-slate-700 font-semibold hover:bg-slate-200"
              }`}
            >
              {st.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-3xl mx-auto px-4 py-8 flex-1 w-full">
        {activeStage === 1 && (
          <div className="space-y-5">
            <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
              <span className="text-[10px] font-black uppercase tracking-wider text-[#0D4F80]">
                1. Opening (0–5 mins) • Career Dream Slip
              </span>
              <h2 className="text-base sm:text-lg font-black text-slate-900">
                &ldquo;I want to become _______.&rdquo;
              </h2>
              <p className="text-xs text-slate-600">
                Write your name and dream career without worrying about judgment. We will check this dream step by step.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div>
                  <label className="text-[11px] font-bold text-slate-600 block mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-slate-600 block mb-1">
                    Your Career Dream
                  </label>
                  <input
                    type="text"
                    value={dreamCareer}
                    onChange={(e) => setDreamCareer(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold"
                  />
                </div>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
              <span className="text-[10px] font-black uppercase tracking-wider text-slate-500">
                2. Case Study (5–15 mins) • Two Students &amp; A Dream
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3.5 space-y-1.5">
                  <div className="font-extrabold text-emerald-950">
                    Student A — Plans for uncertainty
                  </div>
                  <ul className="space-y-1 text-emerald-900">
                    <li>• Knows vacancies or exam dates may change.</li>
                    <li>• Prepares for Police while building a parallel employable skill.</li>
                  </ul>
                </div>
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-3.5 space-y-1.5">
                  <div className="font-extrabold text-amber-950">
                    Student B — Assumes the timeline
                  </div>
                  <ul className="space-y-1 text-amber-900">
                    <li>• Assumes opportunities arrive on a fixed schedule.</li>
                    <li>• Faces heavy pressure when delays happen.</li>
                  </ul>
                </div>
              </div>
              <div className="bg-[#0F2B4A] text-white rounded-xl p-3.5 text-xs font-semibold">
                Core Difference: Plan B is not the enemy of Plan A. Sometimes, Plan B protects Plan A.
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setActiveStage(2)}
                className="px-5 py-2.5 rounded-xl text-xs font-black text-white bg-[#0F2B4A] hover:bg-[#163B63] cursor-pointer flex items-center gap-1.5"
              >
                <span>Go to 3-Counter Path Builder</span>
                <ArrowRight className="w-4 h-4 text-[#5EEAD4]" />
              </button>
            </div>
          </div>
        )}

        {activeStage === 2 && (
          <div className="space-y-5">
            <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-[#0D4F80]">
                  3 &amp; 4. Build Your Career Path
                </span>
                <h2 className="text-base sm:text-lg font-black text-slate-900">
                  Visit All 3 Counters + Help Counter
                </h2>
                <p className="text-xs text-slate-600 mt-0.5">
                  Explore sample pathways from the workshop’s 15+ career options:
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {PATH_EXAMPLES.map((item, idx) => (
                  <button
                    key={item.career}
                    type="button"
                    onClick={() => {
                      setSelectedExampleIdx(idx);
                      setDreamCareer(item.career);
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition-all ${
                      selectedExampleIdx === idx
                        ? "bg-[#0F2B4A] text-white"
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                    }`}
                  >
                    {item.career}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-1">
                  <div className="text-[10px] font-black uppercase text-[#0D4F80]">
                    Counter 1 • After Class 10
                  </div>
                  <div className="font-bold text-slate-900">{selectedPath.counter1}</div>
                </div>
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-1">
                  <div className="text-[10px] font-black uppercase text-[#0D4F80]">
                    Counter 2 • Qualification
                  </div>
                  <div className="font-bold text-slate-900">{selectedPath.counter2}</div>
                </div>
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-1">
                  <div className="text-[10px] font-black uppercase text-[#0D4F80]">
                    Counter 3 • 3–5 Skills
                  </div>
                  <ul className="space-y-0.5 font-semibold text-slate-800">
                    {selectedPath.counter3.map((sk) => (
                      <li key={sk}>• {sk}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="bg-[#EEF5FA] border border-[#D6E6F5] rounded-xl p-3.5 flex items-start gap-2.5 text-xs text-[#0F2B4A]">
                <HelpCircle className="w-4 h-4 text-[#0D4F80] shrink-0 mt-0.5" />
                <span>
                  <strong>Help Counter:</strong> If a career, exam, or skill token is missing, the facilitator provides the right token without any penalty.
                </span>
              </div>
            </div>

            <div className="flex justify-between">
              <button
                type="button"
                onClick={() => setActiveStage(1)}
                className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                ← Back
              </button>
              <button
                type="button"
                onClick={() => setActiveStage(3)}
                className="px-5 py-2.5 rounded-xl text-xs font-black text-white bg-[#0F2B4A] hover:bg-[#163B63] cursor-pointer flex items-center gap-1.5"
              >
                <span>Play Two-Wheel Challenge</span>
                <ArrowRight className="w-4 h-4 text-[#5EEAD4]" />
              </button>
            </div>
          </div>
        )}

        {activeStage === 3 && (
          <div className="space-y-5">
            <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-wider text-[#0D4F80]">
                    4A &amp; 4B. Two-Wheel Career Challenge
                  </span>
                  <h2 className="text-base sm:text-lg font-black text-slate-900">
                    Spin Wheel 1 (Four Circles) &amp; Wheel 2 (Student #1–30)
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={handleSpinWheels}
                  className="px-4 py-2 rounded-xl text-xs font-black text-white bg-[#0F2B4A] hover:bg-[#163B63] cursor-pointer inline-flex items-center gap-1.5"
                >
                  <RotateCw className="w-3.5 h-3.5 text-[#5EEAD4]" />
                  <span>Spin Both Wheels</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className={`rounded-xl border p-4 space-y-1.5 ${selectedCircle.color}`}>
                  <div className="text-[10px] font-black uppercase tracking-wider">
                    Wheel 1 Result • Selected Circle
                  </div>
                  <div className="text-lg font-black">{selectedCircle.name}</div>
                  <p className="text-xs font-semibold">{selectedCircle.sampleCard}</p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-1.5">
                  <div className="text-[10px] font-black uppercase tracking-wider text-slate-500">
                    Wheel 2 Result • Peer Asker
                  </div>
                  <div className="text-lg font-black text-slate-900">
                    Student #{wheel2Number}
                  </div>
                  <p className="text-xs text-slate-600">
                    {hasSpunWheel
                      ? `Student #${wheel2Number} asks a ${selectedCircle.name} question about ${dreamCareer}.`
                      : "Click Spin Both Wheels to simulate a live round!"}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
                  <div className="font-extrabold text-slate-900">Lifeline 1: Help Counter</div>
                  <p className="text-slate-600 mt-0.5">
                    Facilitator gives a hint or guiding question (never supplies the answer).
                  </p>
                </div>
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
                  <div className="font-extrabold text-slate-900">Lifeline 2: Audience Poll</div>
                  <p className="text-slate-600 mt-0.5">
                    Presenter chooses one classmate to help answer (max 1 lifeline per turn).
                  </p>
                </div>
              </div>

              {/* Optional Finance Surprise */}
              <div className="bg-sky-50 border border-sky-200 rounded-xl p-4 space-y-2 text-xs">
                <div className="font-extrabold text-sky-950 flex items-center gap-1.5">
                  <Wallet className="w-4 h-4 text-sky-700" />
                  <span>Optional Finance Challenge: Can You Fund Your Career?</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
                  <div className="bg-white rounded-lg p-2 border border-sky-200">
                    <div className="text-[10px] text-slate-500 font-bold">Course Cost</div>
                    <div className="font-black text-slate-900">{CAREER_CRAFT_WORKSHOP.financeChallenge.courseCost}</div>
                  </div>
                  <div className="bg-white rounded-lg p-2 border border-sky-200">
                    <div className="text-[10px] text-slate-500 font-bold">Family Money</div>
                    <div className="font-black text-slate-900">{CAREER_CRAFT_WORKSHOP.financeChallenge.familyMoney}</div>
                  </div>
                  <div className="bg-white rounded-lg p-2 border border-sky-200">
                    <div className="text-[10px] text-slate-500 font-bold">Scholarship</div>
                    <div className="font-black text-emerald-700">₹1 Lakh</div>
                  </div>
                  <div className="bg-white rounded-lg p-2 border border-sky-200">
                    <div className="text-[10px] text-slate-500 font-bold">Education Loan</div>
                    <div className="font-black text-[#0D4F80]">₹1 Lakh</div>
                  </div>
                </div>
                <p className="text-[11px] text-sky-900">
                  {CAREER_CRAFT_WORKSHOP.financeChallenge.note}
                </p>
              </div>
            </div>

            <div className="flex justify-between">
              <button
                type="button"
                onClick={() => setActiveStage(2)}
                className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                ← Back
              </button>
              <button
                type="button"
                onClick={() => setActiveStage(4)}
                className="px-5 py-2.5 rounded-xl text-xs font-black text-white bg-[#0D9488] hover:bg-[#0F766E] cursor-pointer flex items-center gap-1.5"
              >
                <span>Four Circles &amp; Boarding Pass</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {activeStage === 4 && (
          <div className="space-y-5">
            <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-[#0D4F80]">
                  5. Teach the Four Circles
                </span>
                <h2 className="text-base sm:text-lg font-black text-slate-900">
                  Four Checks Before Choosing Any Career
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {CAREER_CRAFT_WORKSHOP.fourCircles.map((circle) => (
                  <div key={circle.name} className={`rounded-xl border p-3.5 space-y-1 ${circle.color}`}>
                    <span className={`inline-block text-[10px] font-black uppercase px-2 py-0.5 rounded ${circle.badgeColor}`}>
                      {circle.name}
                    </span>
                    <div className="font-bold pt-0.5">{circle.question}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Boarding Pass */}
            <div className="bg-[#0F2B4A] text-white rounded-3xl p-6 shadow-xl space-y-3 border border-[#1E446E]">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <Ticket className="w-5 h-5 text-[#5EEAD4]" />
                  <span className="text-xs font-black uppercase tracking-wider text-[#5EEAD4]">
                    Career Craft Boarding Pass
                  </span>
                </div>
                <span className="text-[10px] font-mono text-sky-200/75">
                  Never Withheld
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="text-[10px] text-sky-200/75 uppercase block">Explorer</span>
                  <span className="text-base font-black">{studentName}</span>
                </div>
                <div>
                  <span className="text-[10px] text-sky-200/75 uppercase block">Investigated Dream</span>
                  <span className="text-base font-black text-[#5EEAD4]">{dreamCareer}</span>
                </div>
              </div>
              <p className="text-[11px] text-slate-300">
                Session Rhythm: {CAREER_CRAFT_WORKSHOP.rhythm.join(" → ")}
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-2">
                <Link
                  to="/career-reports"
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-[#2DD4BF] hover:bg-[#5EEAD4] text-[#0F172A]"
                >
                  Explore Career Reports
                </Link>
                <Link
                  to="/career-game"
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-[#163B63] hover:bg-[#1E4D7F] text-white border border-[#285380]"
                >
                  Play Career Quizzes
                </Link>
              </div>
            </div>
          </div>
        )}
      </main>

      <ContactUsSection variant="light" withWrapperFooter />
    </div>
  );
};

export default CareerCraftWorkshopPage;
