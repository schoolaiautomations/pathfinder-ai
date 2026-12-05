import React from "react";
import { Stethoscope, Code2, Calculator } from "lucide-react";

export interface ScheduleStep {
  step: number;
  title: string;
  description?: string;
  bullets?: string[];
}

export interface QuizModuleQuestion {
  id: number;
  moduleName: string;
  question: string;
  options: string[];
  correctIndex: number;
}

export interface ImmersionProgram {
  id: "doctor" | "swe" | "ca";
  shortName: string;
  title: string;
  category: "medical" | "tech" | "finance";
  categoryLabel: string;
  badgeColor: string;
  gradient: string;
  icon: React.ComponentType<{ className?: string }>;
  image: string;
  videoUrl?: string;
  eligibleStream: string;
  batchSize: string;
  cardHighlightTitle: string;
  cardHighlightText: string;
  mentorName: string;
  mentorRole: string;
  mentorTitleShort: string;
  description: string;
  morningHeader: string;
  afternoonHeader: string;
  morningSchedule: ScheduleStep[];
  afternoonSchedule: ScheduleStep[];
  afternoonDetails: {
    schoolSubjectsExample: string;
    successStorySummary: string;
    workplaceReality: string;
    keyQualities: string[];
    samplePreparedQA: { q: string; a: string }[];
  };
  quizQuestions: QuizModuleQuestion[];
  certificateProgramName: string;
  inclusions: string[];
}

export const IMMERSION_PROGRAMS: ImmersionProgram[] = [
  {
    id: "doctor",
    shortName: "Doctor",
    title: "Doctor (MBBS & Clinical Care)",
    category: "medical",
    categoryLabel: "Medical & Healthcare",
    badgeColor: "bg-rose-50 text-rose-700 border-rose-200",
    gradient: "from-rose-500 to-red-600",
    icon: Stethoscope,
    image: "/simulation_pics/doctor/Caring Pediatric Checkup.jpg",
    videoUrl: "https://www.youtube.com/embed/x95X_umdOc8?rel=0&modestbranding=1",
    eligibleStream: "Class 8–12 • BiPC / Pre-Med / NEET Aspirants",
    batchSize: "30 Students (6 Groups of 5)",
    cardHighlightTitle: "1-Day Immersion Format:",
    cardHighlightText:
      "Morning: Intro video, NEET/MBBS roadmap & 6-group quiz • Afternoon: Doctor-led session, Q&A & certificates",
    mentorName: "Dr. K. Srinivas Rao, MD, DNB",
    mentorRole: "Senior Consultant Physician & Medical Superintendent (18+ yrs exp)",
    mentorTitleShort: "Doctor",
    description:
      "Experience a full 1-day immersion into a doctor's real world. Understand the MBBS roadmap, test your instincts in a 6-group quiz, and interact live with a practicing physician.",
    morningHeader: "Morning / Learn",
    afternoonHeader: "Afternoon / Doctor-led",
    morningSchedule: [
      {
        step: 1,
        title: "Welcome",
        description: "Coordinator explains the day and forms six groups of five.",
      },
      {
        step: 2,
        title: "Intro video",
        description: "Short animated video: a day in a doctor's life.",
      },
      {
        step: 3,
        title: "Career roadmap",
        description: "Explain one step at a time:",
        bullets: [
          "Classes 11-12 Science → NEET-UG → MBBS → internship → specialization",
          "What to focus on in Classes 8-10: subjects, hobbies and habits",
          "Plan B, related careers and a simple, honest view of costs",
        ],
      },
      {
        step: 4,
        title: "Short break",
      },
      {
        step: 5,
        title: "Group quiz",
        description: "Six modules; same topics, different questions.",
        bullets: [
          "A quick game determines who selects first",
          "Each group collaborates; every student has a role",
          "Answers are verified later; groups keep their question card",
        ],
      },
      {
        step: 6,
        title: "Question slips",
        description: "Each student writes one question for the doctor.",
      },
      {
        step: 7,
        title: "Break and lunch",
      },
    ],
    afternoonSchedule: [
      {
        step: 1,
        title: "School subjects",
        description: "How subjects learned today connect to medicine.",
      },
      {
        step: 2,
        title: "Success story",
        description: "The doctor's personal journey and milestones.",
      },
      {
        step: 3,
        title: "Hospital life",
        description: "What working in a hospital is really like.",
      },
      {
        step: 4,
        title: "Good doctor qualities",
        description: "Skills, values and attitudes that matter.",
      },
      {
        step: 5,
        title: "Stretch break",
        description: "Placed wherever it suits the doctor's flow.",
      },
      {
        step: 6,
        title: "Prepared Q&A",
        description: "Respond to question slips collected in the morning.",
      },
      {
        step: 7,
        title: "Direct questions",
        description: "Take 2-3 questions from students in person.",
      },
      {
        step: 8,
        title: "Closing",
        description: "Hand out verified quiz cards and certificates.",
      },
    ],
    afternoonDetails: {
      schoolSubjectsExample:
        "Biology (human physiology & genetics), Chemistry (pharmacology & lab diagnostics), Physics (medical imaging like X-rays/MRI), and English (clear, empathetic patient communication).",
      successStorySummary:
        "Dr. Srinivas Rao shares his journey from Class 10 curiosity through NEET preparation, MBBS clinical postings, residency nights, and becoming a senior physician.",
      workplaceReality:
        "Behind the white coat: OPD patient rushes, team coordination with nurses, emergency triage pressure, continuous learning, and the emotional reward of saving lives.",
      keyQualities: [
        "Calm composure during emergencies",
        "Deep empathy & active listening",
        "Lifelong reading & diagnostic curiosity",
        "Ethical integrity & teamwork",
      ],
      samplePreparedQA: [
        {
          q: "Is MBBS worth it if I am scared of blood at first?",
          a: "Most medical students feel uneasy initially; structured anatomy and clinical training help you build steady composure step by step.",
        },
        {
          q: "How many hours does a doctor actually work?",
          a: "Training years (MBBS internship & PG) have demanding shifts, while senior consultants balance scheduled OPDs with on-call duties.",
        },
      ],
    },
    quizQuestions: [
      {
        id: 1,
        moduleName: "Module 1 • Emergency Triage",
        question:
          "A patient arrives at the Emergency Room with sudden chest pain and cold sweats. What is the first diagnostic test ordered?",
        options: ["Complete Blood Count (CBC)", "12-Lead ECG", "Abdominal Ultrasound", "Brain MRI Scan"],
        correctIndex: 1,
      },
      {
        id: 2,
        moduleName: "Module 2 • Vitals & Diagnostics",
        question: "What does an SpO2 reading from a pulse oximeter indicate?",
        options: [
          "Fasting blood sugar",
          "Blood oxygen saturation percentage",
          "White blood cell count",
          "Arterial pressure",
        ],
        correctIndex: 1,
      },
      {
        id: 3,
        moduleName: "Module 3 • Pediatric Care",
        question:
          "Why are pediatric medication doses calculated by body weight (mg/kg) instead of giving adult tablets?",
        options: [
          "Children metabolize and clear drugs differently based on weight",
          "Adult tablets are too bitter",
          "Child doses are experimental",
          "Pediatric measuring units differ from adult units",
        ],
        correctIndex: 0,
      },
      {
        id: 4,
        moduleName: "Module 4 • Medical Ethics",
        question: "What constitutes legally and ethically valid 'Informed Consent' before surgery?",
        options: [
          "Signing a blank admission sheet",
          "Clear explanation of procedure, risks, alternatives, and voluntary agreement",
          "Verbal approval by a neighbor over phone",
          "Informing family after the operation",
        ],
        correctIndex: 1,
      },
      {
        id: 5,
        moduleName: "Module 5 • Hospital Communication",
        question: "What is the purpose of the SBAR format used during doctor shift handovers?",
        options: [
          "Hospital billing calculations",
          "Structured handoff: Situation, Background, Assessment, Recommendation",
          "Ordering surgical tools",
          "Selecting night shift doctors",
        ],
        correctIndex: 1,
      },
      {
        id: 6,
        moduleName: "Module 6 • Medical Roadmap",
        question: "What is the standard structure of the undergraduate MBBS degree in India?",
        options: [
          "3 academic years without internship",
          "4.5 academic years + 1 year compulsory rotatory internship (5.5 yrs total)",
          "2 years classroom + 4 years clinic",
          "6 academic years + 2 years rural service",
        ],
        correctIndex: 1,
      },
    ],
    certificateProgramName: "1-Day Medical Career Immersion (Doctor)",
    inclusions: [
      "Morning coordinator-led session in 6 collaborative groups of 5",
      "Animated day-in-the-life video & step-by-step NEET/MBBS career roadmap",
      "6-module interactive group quiz with verified question card",
      "Afternoon live Doctor-led session, prepared Q&A & direct student questions",
      "Official Certificate of Career Immersion",
    ],
  },
  {
    id: "swe",
    shortName: "Software Engineer",
    title: "Software Engineer (AI, Cloud & Full-Stack)",
    category: "tech",
    categoryLabel: "Engineering & Tech",
    badgeColor: "bg-blue-50 text-blue-700 border-blue-200",
    gradient: "from-blue-600 to-indigo-600",
    icon: Code2,
    image: "/simulation_pics/software_engineer/Write the code.png",
    eligibleStream: "Class 8–12 • MPC / B.Tech CSE / AI Aspirants",
    batchSize: "30 Students (6 Groups of 5)",
    cardHighlightTitle: "1-Day Immersion Format:",
    cardHighlightText:
      "Morning: Intro video, JEE/B.Tech roadmap & 6-group quiz • Afternoon: Engineer-led session, Q&A & certificates",
    mentorName: "R. Karthik, B.Tech (IIT), M.S.",
    mentorRole: "Senior Staff Engineer & Ex-FAANG Architect (12+ yrs exp)",
    mentorTitleShort: "Engineer",
    description:
      "Experience a full 1-day immersion into real software engineering beyond textbook coding. Explore the engineering roadmap, solve a 6-group tech quiz, and learn directly from a senior engineer.",
    morningHeader: "Morning / Learn",
    afternoonHeader: "Afternoon / Engineer-led",
    morningSchedule: [
      {
        step: 1,
        title: "Welcome",
        description: "Coordinator explains the day and forms six groups of five.",
      },
      {
        step: 2,
        title: "Intro video",
        description: "Short animated video: a day in a software engineer's life.",
      },
      {
        step: 3,
        title: "Career roadmap",
        description: "Explain one step at a time:",
        bullets: [
          "Classes 11-12 MPC → JEE / Engineering Entrance → B.Tech (CSE / AI) → internships → specialization",
          "What to focus on in Classes 8-10: subjects, hobbies and habits",
          "Plan B, related careers and a simple, honest view of costs",
        ],
      },
      {
        step: 4,
        title: "Short break",
      },
      {
        step: 5,
        title: "Group quiz",
        description: "Six modules; same topics, different questions.",
        bullets: [
          "A quick game determines who selects first",
          "Each group collaborates; every student has a role",
          "Answers are verified later; groups keep their question card",
        ],
      },
      {
        step: 6,
        title: "Question slips",
        description: "Each student writes one question for the engineer.",
      },
      {
        step: 7,
        title: "Break and lunch",
      },
    ],
    afternoonSchedule: [
      {
        step: 1,
        title: "School subjects",
        description: "How subjects learned today connect to software & AI.",
      },
      {
        step: 2,
        title: "Success story",
        description: "The engineer's personal journey and milestones.",
      },
      {
        step: 3,
        title: "Tech workplace life",
        description: "What working in a software company is really like.",
      },
      {
        step: 4,
        title: "Good engineer qualities",
        description: "Skills, values and attitudes that matter.",
      },
      {
        step: 5,
        title: "Stretch break",
        description: "Placed wherever it suits the engineer's flow.",
      },
      {
        step: 6,
        title: "Prepared Q&A",
        description: "Respond to question slips collected in the morning.",
      },
      {
        step: 7,
        title: "Direct questions",
        description: "Take 2-3 questions from students in person.",
      },
      {
        step: 8,
        title: "Closing",
        description: "Hand out verified quiz cards and certificates.",
      },
    ],
    afternoonDetails: {
      schoolSubjectsExample:
        "Mathematics (logic, algebra & probability for AI), Physics (systems thinking & hardware basics), Computer Science (problem decomposition), and English (clear technical specs & teamwork).",
      successStorySummary:
        "Karthik shares how he moved from solving logic puzzles in school to cracking engineering entrances, shipping products used by millions, and adapting to AI tools.",
      workplaceReality:
        "Beyond solo coding: morning stand-ups, designing architecture on whiteboards, debugging production issues calmly, code reviews, and collaborating with designers and product teams.",
      keyQualities: [
        "Structured problem decomposition",
        "Curiosity & adaptability as tools evolve",
        "Clear written & verbal communication",
        "Patience when debugging complex issues",
      ],
      samplePreparedQA: [
        {
          q: "Will AI replace software engineers by the time I graduate?",
          a: "AI automates repetitive boilerplate, but engineers who understand system design, user problems, and verification become far more valuable.",
        },
        {
          q: "Do I need an IIT seat to have a great tech career?",
          a: "Top colleges give a strong head start, but consistent project building, fundamentals, and internships matter hugely across any good engineering college.",
        },
      ],
    },
    quizQuestions: [
      {
        id: 1,
        moduleName: "Module 1 • Problem Decomposition",
        question:
          "Before writing code for a food-delivery app, what is the best first step a software engineer takes?",
        options: [
          "Pick button colors immediately",
          "Break the problem into clear workflows, data models, and edge cases",
          "Buy 100 cloud servers",
          "Copy random code without testing",
        ],
        correctIndex: 1,
      },
      {
        id: 2,
        moduleName: "Module 2 • Debugging & Incidents",
        question:
          "A live app suddenly crashes for users after a new update. What is the engineer's immediate priority?",
        options: [
          "Blame the design team",
          "Roll back or stabilize the release, inspect logs, and identify the root cause",
          "Turn off everyone's laptops",
          "Wait a week to see if users notice",
        ],
        correctIndex: 1,
      },
      {
        id: 3,
        moduleName: "Module 3 • Daily Team Workflow",
        question: "Why do software teams hold a short 15-minute daily stand-up meeting?",
        options: [
          "To take attendance for HR",
          "To align on progress, surface blockers early, and coordinate tasks",
          "To write documentation together",
          "To test internet speed",
        ],
        correctIndex: 1,
      },
      {
        id: 4,
        moduleName: "Module 4 • Code Quality & Reviews",
        question: "What is the main purpose of Peer Code Review before merging new features?",
        options: [
          "Slowing down delivery",
          "Catching bugs early, improving readability, and sharing knowledge across the team",
          "Counting how many lines someone typed",
          "Replacing automated testing completely",
        ],
        correctIndex: 1,
      },
      {
        id: 5,
        moduleName: "Module 5 • AI & Responsible Tech",
        question: "When using AI coding assistants on a real project, what remains the engineer's responsibility?",
        options: [
          "Accepting every suggestion blindly",
          "Understanding security, correctness, edge cases, and testing the output",
          "Removing all comments from code",
          "Skipping user privacy checks",
        ],
        correctIndex: 1,
      },
      {
        id: 6,
        moduleName: "Module 6 • Engineering Roadmap",
        question: "Which Class 11–12 subject combination is standard for B.Tech Computer Science / AI programs in India?",
        options: [
          "Commerce without Mathematics",
          "MPC (Mathematics, Physics, Chemistry)",
          "Only Humanities",
          "Biology without Mathematics",
        ],
        correctIndex: 1,
      },
    ],
    certificateProgramName: "1-Day Engineering & Tech Career Immersion (Software Engineer)",
    inclusions: [
      "Morning coordinator-led session in 6 collaborative groups of 5",
      "Animated day-in-the-life video & step-by-step JEE/B.Tech career roadmap",
      "6-module interactive group quiz with verified question card",
      "Afternoon live Engineer-led session, prepared Q&A & direct student questions",
      "Official Certificate of Career Immersion",
    ],
  },
  {
    id: "ca",
    shortName: "Chartered Accountant",
    title: "Chartered Accountant (CA & Corporate Finance)",
    category: "finance",
    categoryLabel: "Commerce & Finance",
    badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
    gradient: "from-emerald-600 to-teal-700",
    icon: Calculator,
    image: "/simulation_pics/chartered_accountant/Audit Day.jpg",
    eligibleStream: "Class 8–12 • MEC / CEC / MPC / CA Foundation Aspirants",
    batchSize: "30 Students (6 Groups of 5)",
    cardHighlightTitle: "1-Day Immersion Format:",
    cardHighlightText:
      "Morning: Intro video, CA Foundation/Articleship roadmap & 6-group quiz • Afternoon: CA-led session, Q&A & certificates",
    mentorName: "CA. P. Haritha, FCA, DISA",
    mentorRole: "Senior Partner, Audit & Corporate Advisory (14+ yrs exp)",
    mentorTitleShort: "CA",
    description:
      "Experience a full 1-day immersion into India's premier finance profession. Understand the CA Foundation-to-Final path, solve a 6-group audit & finance quiz, and learn directly from a practicing Fellow CA.",
    morningHeader: "Morning / Learn",
    afternoonHeader: "Afternoon / CA-led",
    morningSchedule: [
      {
        step: 1,
        title: "Welcome",
        description: "Coordinator explains the day and forms six groups of five.",
      },
      {
        step: 2,
        title: "Intro video",
        description: "Short animated video: a day in a Chartered Accountant's life.",
      },
      {
        step: 3,
        title: "Career roadmap",
        description: "Explain one step at a time:",
        bullets: [
          "Classes 11-12 Commerce (or any stream) → CA Foundation → CA Intermediate → Articleship → CA Final",
          "What to focus on in Classes 8-10: subjects, hobbies and habits",
          "Plan B, related careers and a simple, honest view of costs",
        ],
      },
      {
        step: 4,
        title: "Short break",
      },
      {
        step: 5,
        title: "Group quiz",
        description: "Six modules; same topics, different questions.",
        bullets: [
          "A quick game determines who selects first",
          "Each group collaborates; every student has a role",
          "Answers are verified later; groups keep their question card",
        ],
      },
      {
        step: 6,
        title: "Question slips",
        description: "Each student writes one question for the CA.",
      },
      {
        step: 7,
        title: "Break and lunch",
      },
    ],
    afternoonSchedule: [
      {
        step: 1,
        title: "School subjects",
        description: "How subjects learned today connect to accounting & finance.",
      },
      {
        step: 2,
        title: "Success story",
        description: "The CA's personal journey and milestones.",
      },
      {
        step: 3,
        title: "CA practice life",
        description: "What working in an audit & finance firm is really like.",
      },
      {
        step: 4,
        title: "Good CA qualities",
        description: "Skills, values and attitudes that matter.",
      },
      {
        step: 5,
        title: "Stretch break",
        description: "Placed wherever it suits the CA's flow.",
      },
      {
        step: 6,
        title: "Prepared Q&A",
        description: "Respond to question slips collected in the morning.",
      },
      {
        step: 7,
        title: "Direct questions",
        description: "Take 2-3 questions from students in person.",
      },
      {
        step: 8,
        title: "Closing",
        description: "Hand out verified quiz cards and certificates.",
      },
    ],
    afternoonDetails: {
      schoolSubjectsExample:
        "Mathematics (ratios, compounding & financial modeling), Social Studies / Economics (markets, taxation & policy), Accountancy basics (balance & precision), and English (legal interpretation & client advisory).",
      successStorySummary:
        "CA Haritha walks through clearing CA exams with disciplined habits, hands-on client learning during Articleship, and advising startups and established companies.",
      workplaceReality:
        "Beyond calculators: reviewing company balance sheets, spotting compliance gaps, advising founders on tax and fundraising, meeting statutory deadlines, and upholding public trust.",
      keyQualities: [
        "Attention to detail & analytical rigor",
        "Unwavering ethical independence",
        "Resilience & structured exam discipline",
        "Clear business communication",
      ],
      samplePreparedQA: [
        {
          q: "Can a science (MPC) student become a Chartered Accountant?",
          a: "Yes! Students from any Class 12 stream—Commerce, MPC, or others—can register for CA Foundation and succeed with strong analytical habits.",
        },
        {
          q: "Why is Articleship considered the heart of the CA course?",
          a: "Articleship gives 2–3 years of real client audit, tax, and advisory training under a practicing CA before you qualify.",
        },
      ],
    },
    quizQuestions: [
      {
        id: 1,
        moduleName: "Module 1 • Financial Statements",
        question: "What does a company's Balance Sheet show at a specific point in time?",
        options: [
          "Only employee attendance",
          "Assets, Liabilities, and Owner's Equity",
          "Marketing slogans",
          "Daily office lunch expenses only",
        ],
        correctIndex: 1,
      },
      {
        id: 2,
        moduleName: "Module 2 • Statutory Audit",
        question: "Why is an independent Chartered Accountant hired to audit a company's accounts?",
        options: [
          "To design the company logo",
          "To verify that financial statements present a true and fair view",
          "To hide business losses",
          "To manage social media accounts",
        ],
        correctIndex: 1,
      },
      {
        id: 3,
        moduleName: "Module 3 • Taxation & Compliance",
        question: "In India, what is GST (Goods and Services Tax) primarily applied to?",
        options: [
          "Supply of goods and services across the value chain",
          "Personal school report cards",
          "Only bank ATM withdrawals",
          "Agricultural rainfall measurements",
        ],
        correctIndex: 0,
      },
      {
        id: 4,
        moduleName: "Module 4 • Professional Ethics",
        question:
          "During an audit, a client pressures a CA to certify inflated revenue figures. What must the CA do?",
        options: [
          "Agree to keep the client happy",
          "Refuse and uphold professional ethics, reporting accurately with evidence",
          "Delete the ledger files",
          "Ask a junior intern to sign instead",
        ],
        correctIndex: 1,
      },
      {
        id: 5,
        moduleName: "Module 5 • Startup Advisory",
        question:
          "Why does an early-stage startup consult a CA before raising investor funding?",
        options: [
          "To check compliance, valuation, shareholding structure, and tax readiness",
          "To write mobile app UI code",
          "To book flight tickets",
          "To paint the office walls",
        ],
        correctIndex: 0,
      },
      {
        id: 6,
        moduleName: "Module 6 • CA Career Roadmap",
        question: "Which practical training stage is mandatory during the Chartered Accountancy program?",
        options: [
          "Hospital Ward Residency",
          "Articleship under a practicing Chartered Accountant",
          "Courtroom Moot Trial",
          "Flight Simulator Hours",
        ],
        correctIndex: 1,
      },
    ],
    certificateProgramName: "1-Day Finance Career Immersion (Chartered Accountant)",
    inclusions: [
      "Morning coordinator-led session in 6 collaborative groups of 5",
      "Animated day-in-the-life video & step-by-step CA Foundation-to-Final roadmap",
      "6-module interactive group quiz with verified question card",
      "Afternoon live CA-led session, prepared Q&A & direct student questions",
      "Official Certificate of Career Immersion",
    ],
  },
];

export function getImmersionProgramById(id?: string): ImmersionProgram {
  if (!id) return IMMERSION_PROGRAMS[0];
  const normalized = id.toLowerCase();
  if (normalized === "engineer") {
    return IMMERSION_PROGRAMS.find((p) => p.id === "swe") || IMMERSION_PROGRAMS[0];
  }
  return IMMERSION_PROGRAMS.find((p) => p.id === normalized) || IMMERSION_PROGRAMS[0];
}

export interface CareerCraftSection {
  number: string;
  title: string;
  timing: string;
  purpose: string;
  summary: string;
  highlights: string[];
}

export const CAREER_CRAFT_WORKSHOP = {
  id: "career-craft" as const,
  badge: "Multi-Career Discovery Workshop",
  title: "Career Craft Workshop",
  subtitle: "Four Circles Career Discovery Session",
  tagline: "Dream big — but investigate your dream.",
  duration: "60–90 Min Interactive Session",
  cohortSize: "Around 30 Students (Numbers 1–30)",
  eligibleStream: "Class 8–12 • All Streams • 15+ Career Options + Help Counter",
  image: "/learning_roadmap_journey.jpg",
  rhythm: ["Hear", "Think", "Choose", "Collect", "Explain", "Question", "Learn", "Act"],
  description:
    "Unlike our single-career 1-day immersions (Doctor, Engineer, CA), the Career Craft Workshop helps students investigate any dream career through hands-on pathway building, the Two-Wheel Challenge, and the Four Circles framework.",
  sections: [
    {
      number: "1",
      title: "Opening — Career Dream Slips",
      timing: "0–5 minutes",
      purpose: "Capture students' career dreams and create curiosity.",
      summary:
        'Each student writes their name and dream ("I want to become ______.") on a paper slip. 4–5 careers are read aloud without judgment to spark curiosity.',
      highlights: [
        "Slips are kept for Section 4 (Build Your Career Path)",
        "Students may keep the same career or change it during the game",
        "No justification asked yet — purely to spark curiosity",
      ],
    },
    {
      number: "2",
      title: "Case Study — Two Students & A Dream",
      timing: "5–15 minutes",
      purpose: "Show that dreams need information and planning.",
      summary:
        "Student A (plans for uncertainty) vs Student B (assumes the timeline) both want to become police officers. Core takeaway: Plan B is not the enemy of Plan A. Sometimes, Plan B protects Plan A.",
      highlights: [
        "Student A learns vacancies/exam dates may change and builds a parallel employable skill",
        "Student B assumes a fixed timeline and faces pressure when delays happen",
        "Transition question: Before choosing a career, what should we actually check?",
      ],
    },
    {
      number: "3",
      title: "Game Setup & Help Counter",
      timing: "15–20 minutes",
      purpose: "Start the game smoothly and support missing tokens.",
      summary:
        "Students receive numbers 1–30 (used later for Wheel 2), bring out their dream slips, and visit three counters plus a supportive Help Counter.",
      highlights: [
        "Counter 1: After Class 10 route (MPC, BiPC, MEC, CEC, Diploma, ITI, or Multiple Routes)",
        "Counter 2: Qualification (Degree, course, entrance exam, licence, or training after Class 12)",
        "Counter 3: Skills (Choose 3–5 relevant skills like communication, numerical thinking, discipline, empathy)",
        "Help Counter provides missing tokens during collection and acts as a 1-time lifeline during the wheel",
      ],
    },
    {
      number: "4",
      title: "Activity — Build Your Career Path & Two-Wheel Challenge",
      timing: "20–60 minutes (flexible)",
      purpose: "Turn a career dream into an education-and-skills pathway and test it via the Four Circles.",
      summary:
        "Students pick from ~15 career options (plus Help Counter), collect tokens from all 3 counters, explain their path, spin Wheel 1 (Four Circles) + Wheel 2 (Student #1–30 asker), optionally take the Finance Challenge, and receive their Boarding Pass.",
      highlights: [
        "Wheel 1 selects Interest, Skills, Opportunity, or Finance; Wheel 2 selects a peer asker (#1–30)",
        "Lifelines (max 1 per turn): Help Counter hint or Audience Poll (1 classmate)",
        "Optional Finance Surprise: Dummy money + Scholarship Counter (Good Rank card) + Education Loan gap plan",
        "Everyone receives a Boarding Pass — never withheld",
      ],
    },
    {
      number: "5",
      title: "Teach the Four Circles & Closing",
      timing: "After the game",
      purpose: "Connect the wheel game to four checks students can use for any career.",
      summary:
        "Students learn the Four Circles recap and leave with a take-home action card + QR code for Career Finder quizzes, Telugu audio summaries, and step-by-step roadmaps.",
      highlights: [
        "Interest = Do I really want the work — not just the idea of it?",
        "Skills = Do I have — or can I build — what this needs?",
        "Opportunity = Is there a realistic route into learning and later into work?",
        "Finance = Can my family and I realistically manage the pathway?",
      ],
    },
  ] as CareerCraftSection[],
  counters: [
    {
      name: "Counter 1: After Class 10",
      detail: "Intermediate group / route: MPC, BiPC, MEC, CEC, Diploma, ITI, or Multiple Routes.",
      doctorExample: "BiPC after Class 10",
    },
    {
      name: "Counter 2: Qualification",
      detail: "Degree, course, entrance exam, licence, professional qualification, or training after Class 12.",
      doctorExample: "NEET → MBBS → Internship",
    },
    {
      name: "Counter 3: Skills",
      detail: "Choose 3–5 relevant skills: communication, numerical thinking, discipline, empathy, technical skills, etc.",
      doctorExample: "Scientific thinking, communication, empathy",
    },
  ],
  fourCircles: [
    {
      name: "Interest",
      question: "Do I really want the work — not just the idea of it?",
      sampleCard: "What would you do on an ordinary day in this career? What part interests you most?",
      color: "bg-rose-50 border-rose-200 text-rose-900",
      badgeColor: "bg-rose-700 text-white",
    },
    {
      name: "Skills",
      question: "Do I have — or can I build — what this needs?",
      sampleCard: "Which of your chosen skills will be most important, and how could you improve it?",
      color: "bg-amber-50 border-amber-200 text-amber-900",
      badgeColor: "bg-amber-700 text-white",
    },
    {
      name: "Opportunity",
      question: "Is there a realistic route into learning and later into work?",
      sampleCard: "Which exam, course or selection step helps you enter this career? What is an alternative route?",
      color: "bg-emerald-50 border-emerald-200 text-emerald-900",
      badgeColor: "bg-emerald-700 text-white",
    },
    {
      name: "Finance",
      question: "Can my family and I realistically manage the pathway?",
      sampleCard: "What costs might come before your first salary, and how could you plan for them?",
      color: "bg-sky-50 border-sky-200 text-sky-900",
      badgeColor: "bg-sky-700 text-white",
    },
  ],
  financeChallenge: {
    courseCost: "₹4 Lakh",
    familyMoney: "₹2 Lakh",
    scholarship: "₹1 Lakh (with Good Rank in Entrance Exam card)",
    educationLoan: "₹1 Lakh",
    note: "Scholarship: financial support that normally does not need to be repaid. Education loan: borrowed money that usually must be repaid with interest. (Game illustration, not an actual funding offer.)",
  },
  inclusions: [
    "Career Dream Slips opening & Two Students Case Study (Plan A vs Plan B)",
    "Hands-on 3-Counter Pathway Builder across 15+ career options + Help Counter",
    "Interactive Two-Wheel Career Challenge (Four Circles + Student #1–30)",
    "Optional Finance Surprise (Scholarship Counter & Education Loan planning)",
    "Official Boarding Pass & Take-Home Action Card with QR access to Career Finder",
  ],
};

