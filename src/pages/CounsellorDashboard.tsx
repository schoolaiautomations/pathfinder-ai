import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ContactUsSection } from "@/components/common/ContactUsSection";
import {
  ArrowLeft,
  Lock,
  LogIn,
  Users,
  Calendar,
  Phone,
  MapPin,
  School,
  GraduationCap,
  Briefcase,
  Eye,
  EyeOff,
  RefreshCw,
  ClipboardList,
  Sparkles,
  LogOut,
  ArrowLeftRight,
  ChevronRight,
  Clock,
  FileText,
  UserCheck,
  Search,
  Filter,
  X,
  AlertTriangle,
  CheckCircle2,
  TrendingDown,
  TrendingUp,
  PieChart,
  BarChart3,
  BookOpen,
  FlaskConical,
  Printer,
  GitFork,
  ChevronDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import {
  fetchRoadmapBasicByCounsellor,
  fetchBookCouncellingAll,
  fetchCounsellorCustomisation,
  verifyCounsellorLogin,
  resetCounsellorPassword,
} from "@/lib/supabase";
import type { RoadmapBasicRow, BookCouncellingRow } from "@/lib/supabase";
import { StudentProfileView } from "@/components/counsellor/StudentProfileView";
import { DetailedReportsView } from "@/components/counsellor/DetailedReportsView";
import { CompareCareersView } from "@/components/counsellor/CompareCareersView";
import { DailyLifeView } from "@/components/counsellor/DailyLifeView";
import { CareerAnalyticsView } from "@/components/counsellor/CareerAnalyticsView";
import { CourseCurriculumView } from "@/components/counsellor/CourseCurriculumView";
import { CareersTreeView } from "@/components/counsellor/CareersTreeView";
import { DEFAULT_CAREER_OPTIONS } from "@/lib/roadmap-data";
import wabiLogo from "@/lib/wabi_resolutions_logo.jpeg";

// Class Teachers & Total Strengths Rosters
export interface ClassTeacherRosterItem {
  id: string;
  gradeLabel: string;   // "8th", "9th", "10th"
  gradeNumber: number;  // 8, 9, 10
  section: string;      // "A", "B", "C"
  teacherName: string;
  totalStrength: number;
  phone?: string;
  subject?: string;
}

export type SchoolRosterId = "lingamparthi" | "jeddangi" | "yeleswaram" | "ghs_yeleswaram" | "tirumali" | "peddanapalli" | "vommangi" | "prathipadu" | "lampakalova" | "dharmavaram";

export interface SchoolRosterConfig {
  id: SchoolRosterId;
  schoolName: string;
  badgeName: string;
  headmasterName: string;
  headmasterPhone?: string;
  matchSchool: (schoolName: string, location?: string) => boolean;
  teachers: ClassTeacherRosterItem[];
}

export const SCHOOL_ROSTERS: Record<SchoolRosterId, SchoolRosterConfig> = {
  lingamparthi: {
    id: "lingamparthi",
    schoolName: "ZPHS Lingamparthi",
    badgeName: "ZPHS Lingamparthi",
    headmasterName: "D Ravikumar",
    matchSchool: (sch: string) => {
      const s = (sch || "").toLowerCase().trim();
      return (
        s.includes("lingamparthi") ||
        s.includes("lingam parthi") ||
        s.includes("lingamparti") ||
        s.includes("లింగంపర్తి")
      );
    },
    teachers: [
      { id: "8-A", gradeLabel: "8th", gradeNumber: 8, section: "A", teacherName: "Vijay Stalin", totalStrength: 39 },
      { id: "8-B", gradeLabel: "8th", gradeNumber: 8, section: "B", teacherName: "Nagendra Rao", totalStrength: 31 },
      { id: "8-C", gradeLabel: "8th", gradeNumber: 8, section: "C", teacherName: "Ravikumar", totalStrength: 36 },
      { id: "9-A", gradeLabel: "9th", gradeNumber: 9, section: "A", teacherName: "Pushpa Kumari", totalStrength: 37 },
      { id: "9-B", gradeLabel: "9th", gradeNumber: 9, section: "B", teacherName: "Savithri", totalStrength: 33 },
      { id: "9-C", gradeLabel: "9th", gradeNumber: 9, section: "C", teacherName: "Gangaraju", totalStrength: 33 },
      { id: "10-A", gradeLabel: "10th", gradeNumber: 10, section: "A", teacherName: "Rajeev", totalStrength: 32 },
      { id: "10-B", gradeLabel: "10th", gradeNumber: 10, section: "B", teacherName: "Murthy", totalStrength: 37 },
      { id: "10-C", gradeLabel: "10th", gradeNumber: 10, section: "C", teacherName: "Vanaja", totalStrength: 34 },
    ],
  },
  jeddangi: {
    id: "jeddangi",
    schoolName: "ZPHS Jeddangi Annavaram",
    badgeName: "ZPHS Jeddangi Annavaram",
    headmasterName: "J Venkata Ramana",
    headmasterPhone: "8500460885",
    matchSchool: (sch: string) => {
      const s = (sch || "").toLowerCase().trim();
      if (
        s.includes("lingamparthi") ||
        s.includes("siripuram") ||
        s.includes("tirumali") ||
        s.includes("peddanapalli")
      ) return false;
      return (
        s.includes("jeddangi") ||
        s.includes("zeddangi") ||
        s.includes("jaddangi") ||
        s.includes("jedding") ||
        s.includes("j annavaram") ||
        s.includes("j. annavaram") ||
        s.includes("j.annavaram") ||
        (s.includes("annavaram") && !s.includes("tirumali"))
      );
    },
    teachers: [
      { id: "8-A", gradeLabel: "8th", gradeNumber: 8, section: "A", teacherName: "D Ramakrishna", totalStrength: 34 },
      { id: "9-A", gradeLabel: "9th", gradeNumber: 9, section: "A", teacherName: "G Venkateswararao Padal", totalStrength: 39 },
      { id: "10-A", gradeLabel: "10th", gradeNumber: 10, section: "A", teacherName: "D Venkatesh", totalStrength: 37 },
    ],
  },
  yeleswaram: {
    id: "yeleswaram",
    schoolName: "ZPHS (Girls) Yeleswaram",
    badgeName: "ZPHS Girls Yeleswaram",
    headmasterName: "CH. Rajasri",
    matchSchool: (sch: string) => {
      const s = (sch || "").toLowerCase().trim();
      if (
        s.includes("ghs") ||
        s.includes("g.h.s") ||
        s.includes("government high school") ||
        s.includes("govt high school") ||
        s.includes("boys")
      ) return false;
      if (
        s.includes("lingamparthi") ||
        s.includes("jeddangi") ||
        s.includes("siripuram") ||
        s.includes("tirumali") ||
        s.includes("peddanapalli")
      ) return false;

      const isYeleswaram =
        s.includes("yeleswaram") ||
        s.includes("eleswaram") ||
        s.includes("yeleshwaram") ||
        s.includes("yeleswram") ||
        s.includes("eleshwram") ||
        s.includes("yeleswarm") ||
        s.includes("ఏలేశ్వరం");

      const isGirls = s.includes("girl");

      return (
        (isYeleswaram && isGirls) ||
        (isYeleswaram && s.includes("zphs")) ||
        (isGirls && !s.includes("kakinada") && !s.includes("rajahmundry"))
      );
    },
    teachers: [
      { id: "8-A", gradeLabel: "8th", gradeNumber: 8, section: "A", teacherName: "Ch. Vijayakumari", totalStrength: 38 },
      { id: "8-B", gradeLabel: "8th", gradeNumber: 8, section: "B", teacherName: "M A Padmavathi Devi", totalStrength: 35 },
      { id: "8-C", gradeLabel: "8th", gradeNumber: 8, section: "C", teacherName: "K Ashakiran", totalStrength: 34 },
      { id: "9-A", gradeLabel: "9th", gradeNumber: 9, section: "A", teacherName: "K Lingeswari", totalStrength: 34 },
      { id: "9-B", gradeLabel: "9th", gradeNumber: 9, section: "B", teacherName: "M Manikumari", totalStrength: 37 },
      { id: "9-C", gradeLabel: "9th", gradeNumber: 9, section: "C", teacherName: "Y Punavathi", totalStrength: 37 },
      { id: "10-A", gradeLabel: "10th", gradeNumber: 10, section: "A", teacherName: "M Indrani Devi", totalStrength: 32 },
      { id: "10-B", gradeLabel: "10th", gradeNumber: 10, section: "B", teacherName: "S Krishnaveni", totalStrength: 36 },
      { id: "10-C", gradeLabel: "10th", gradeNumber: 10, section: "C", teacherName: "B Satyaveni", totalStrength: 35 },
    ],
  },
  ghs_yeleswaram: {
    id: "ghs_yeleswaram",
    schoolName: "GHS Yeleswaram",
    badgeName: "GHS Yeleswaram",
    headmasterName: "N Lakshmi Tulasi",
    headmasterPhone: "8019226359",
    matchSchool: (sch: string) => {
      const s = (sch || "").toLowerCase().trim();
      if (
        s.includes("girl") ||
        s.includes("lingamparthi") ||
        s.includes("jeddangi") ||
        s.includes("siripuram") ||
        s.includes("tirumali") ||
        s.includes("peddanapalli")
      ) return false;
      return (
        s.includes("ghs") ||
        s.includes("g.h.s") ||
        s.includes("government high school") ||
        s.includes("govt high school") ||
        s.includes("boys") ||
        ((s.includes("yeleswaram") || s.includes("eleswaram") || s.includes("ఏలేశ్వరం")) && !s.includes("zphs"))
      );
    },
    teachers: [
      { id: "8-A", gradeLabel: "8th", gradeNumber: 8, section: "A", teacherName: "S Rajya Lakshmi", totalStrength: 58 },
      { id: "8-B", gradeLabel: "8th", gradeNumber: 8, section: "B", teacherName: "K V S Raju", totalStrength: 55 },
      { id: "8-C", gradeLabel: "8th", gradeNumber: 8, section: "C", teacherName: "P Lovaraju", totalStrength: 57 },
      { id: "9-A", gradeLabel: "9th", gradeNumber: 9, section: "A", teacherName: "Ch Dorababu", totalStrength: 56 },
      { id: "9-B", gradeLabel: "9th", gradeNumber: 9, section: "B", teacherName: "K Sirisha", totalStrength: 59 },
      { id: "9-C", gradeLabel: "9th", gradeNumber: 9, section: "C", teacherName: "Ch S S Kishore", totalStrength: 53 },
      { id: "10-A", gradeLabel: "10th", gradeNumber: 10, section: "A", teacherName: "M Anjaneyulu", totalStrength: 49 },
      { id: "10-B", gradeLabel: "10th", gradeNumber: 10, section: "B", teacherName: "V Sriram Murthy", totalStrength: 48 },
      { id: "10-C", gradeLabel: "10th", gradeNumber: 10, section: "C", teacherName: "B Ganga Raja Reddy", totalStrength: 47 },
    ],
  },
  tirumali: {
    id: "tirumali",
    schoolName: "ZPHS Tirumali",
    badgeName: "ZPHS Tirumali",
    headmasterName: "M Rajani Kumari",
    headmasterPhone: "9494006738",
    matchSchool: (sch: string) => {
      const s = (sch || "").toLowerCase().trim();
      if (
        s.includes("lingamparthi") ||
        s.includes("jeddangi") ||
        s.includes("yeleswaram") ||
        s.includes("ghs")
      ) return false;
      return (
        s.includes("tirumali") ||
        s.includes("thirumali") ||
        s.includes("తిరుమలి") ||
        s.includes("tirumala") ||
        s.includes("thirumala")
      );
    },
    teachers: [
      { id: "8-A", gradeLabel: "8th", gradeNumber: 8, section: "A", teacherName: "A S Subhashini", totalStrength: 31, phone: "9849857572", subject: "NS" },
      { id: "8-B", gradeLabel: "8th", gradeNumber: 8, section: "B", teacherName: "V Viswanath", totalStrength: 31, phone: "9949397566", subject: "PS" },
      { id: "9-A", gradeLabel: "9th", gradeNumber: 9, section: "A", teacherName: "P Varalakshmi", totalStrength: 44, phone: "8500396760", subject: "Social" },
      { id: "10-A", gradeLabel: "10th", gradeNumber: 10, section: "A", teacherName: "P Gopala Krishna", totalStrength: 38, phone: "9398917754" },
    ],
  },
  peddanapalli: {
    id: "peddanapalli",
    schoolName: "ZPHS Peddanapalli",
    badgeName: "ZPHS Peddanapalli",
    headmasterName: "P V Srinivasa Rao",
    headmasterPhone: "8008516025",
    matchSchool: (sch: string, loc?: string) => {
      const s = (sch || "").toLowerCase().trim();
      const l = (loc || "").toLowerCase().trim();
      if (
        s.includes("lingamparthi") ||
        s.includes("jeddangi") ||
        s.includes("yeleswaram") ||
        s.includes("tirumali") ||
        s.includes("ghs")
      ) return false;
      return (
        s.includes("peddanapalli") ||
        s.includes("peddana palli") ||
        s.includes("peddhanapalli") ||
        s.includes("peddanapally") ||
        s.includes("pedanapalli") ||
        s.includes("peddanappalli") ||
        s.includes("పెద్దనపల్లి") ||
        s.includes("పెదనపల్లి") ||
        ((l.includes("peddanapalli") || l.includes("peddanappalli") || l.includes("పెద్దనపల్లి")) && (s.includes("zphs") || !s))
      );
    },
    teachers: [
      { id: "8-A", gradeLabel: "8th", gradeNumber: 8, section: "A", teacherName: "S Satyanarayana", totalStrength: 32, phone: "9182201628", subject: "PS" },
      { id: "8-B", gradeLabel: "8th", gradeNumber: 8, section: "B", teacherName: "T Mangaratnam", totalStrength: 30, phone: "8331909914", subject: "Social" },
      { id: "9-A", gradeLabel: "9th", gradeNumber: 9, section: "A", teacherName: "G Trimurthulu", totalStrength: 47, phone: "9848379114", subject: "Maths" },
      { id: "10-A", gradeLabel: "10th", gradeNumber: 10, section: "A", teacherName: "V S Kavitha", totalStrength: 28, phone: "9948272827", subject: "English" },
      { id: "10-B", gradeLabel: "10th", gradeNumber: 10, section: "B", teacherName: "D Prakashrao", totalStrength: 26, phone: "9912916564", subject: "English" },
    ],
  },
  vommangi: {
    id: "vommangi",
    schoolName: "ZPHS Vommangi",
    badgeName: "ZPHS Vommangi",
    headmasterName: "D Kiran Mayi",
    headmasterPhone: "9441607632",
    matchSchool: (sch: string, loc?: string) => {
      const s = (sch || "").toLowerCase().trim();
      const l = (loc || "").toLowerCase().trim();
      if (
        s.includes("lingamparthi") ||
        s.includes("jeddangi") ||
        s.includes("yeleswaram") ||
        s.includes("tirumali") ||
        s.includes("peddanapalli") ||
        s.includes("ghs")
      ) return false;
      return (
        s.includes("vommangi") ||
        s.includes("vomangi") ||
        s.includes("vommangy") ||
        s.includes("vommagi") ||
        s.includes("వొమ్మంగి") ||
        s.includes("వొమంగి") ||
        ((l.includes("vommangi") || l.includes("వొమ్మంగి")) && (s.includes("zphs") || !s))
      );
    },
    teachers: [
      { id: "8-A", gradeLabel: "8th", gradeNumber: 8, section: "A", teacherName: "J Seshu Kumar", totalStrength: 40, phone: "9848620232", subject: "Maths" },
      { id: "8-B", gradeLabel: "8th", gradeNumber: 8, section: "B", teacherName: "M B Naga Lakshmi", totalStrength: 40, phone: "9492074632", subject: "PS" },
      { id: "8-C", gradeLabel: "8th", gradeNumber: 8, section: "C", teacherName: "S Saraswathi Devi", totalStrength: 33, phone: "9701516110", subject: "NS" },
      { id: "9-A", gradeLabel: "9th", gradeNumber: 9, section: "A", teacherName: "R Kumari", totalStrength: 41, phone: "8333844088", subject: "English" },
      { id: "9-B", gradeLabel: "9th", gradeNumber: 9, section: "B", teacherName: "G Nuka Raju", totalStrength: 40, phone: "9963037387", subject: "Telugu" },
      { id: "10-A", gradeLabel: "10th", gradeNumber: 10, section: "A", teacherName: "V Y Prakash", totalStrength: 36, phone: "9246536209", subject: "English" },
      { id: "10-B", gradeLabel: "10th", gradeNumber: 10, section: "B", teacherName: "K S Ranganayaki", totalStrength: 38, phone: "9959335951", subject: "Maths" },
      { id: "10-C", gradeLabel: "10th", gradeNumber: 10, section: "C", teacherName: "K V V S N Murthy", totalStrength: 39, phone: "9299358254", subject: "English" },
    ],
  },
  prathipadu: {
    id: "prathipadu",
    schoolName: "ZPHS Prathipadu",
    badgeName: "ZPHS Prathipadu",
    headmasterName: "Ch John Prasad",
    headmasterPhone: "9948142008",
    matchSchool: (sch: string, loc?: string) => {
      const s = (sch || "").toLowerCase().trim();
      const l = (loc || "").toLowerCase().trim();
      if (
        s.includes("lingamparthi") ||
        s.includes("jeddangi") ||
        s.includes("yeleswaram") ||
        s.includes("tirumali") ||
        s.includes("peddanapalli") ||
        s.includes("vommangi") ||
        s.includes("ghs")
      ) return false;
      return (
        s.includes("prathipadu") ||
        s.includes("pratthipadu") ||
        s.includes("pratipadu") ||
        s.includes("prattipadu") ||
        s.includes("ప్రత్తిపాడు") ||
        s.includes("ప్రతిపాడు") ||
        ((l.includes("prathipadu") || l.includes("ప్రత్తిపాడు") || l.includes("prattipadu")) && (s.includes("zphs") || !s))
      );
    },
    teachers: [
      { id: "8-A", gradeLabel: "8th", gradeNumber: 8, section: "A", teacherName: "SK Sabeenabanu", totalStrength: 39, phone: "6305893599", subject: "English" },
      { id: "8-B", gradeLabel: "8th", gradeNumber: 8, section: "B", teacherName: "K Ramana", totalStrength: 34, phone: "7386365178", subject: "Social Science" },
      { id: "8-C", gradeLabel: "8th", gradeNumber: 8, section: "C", teacherName: "S V S Narayana", totalStrength: 41, phone: "9989343798", subject: "Maths" },
      { id: "9-A", gradeLabel: "9th", gradeNumber: 9, section: "A", teacherName: "K Ratna Raju", totalStrength: 39, phone: "9515154729", subject: "BS" },
      { id: "9-B", gradeLabel: "9th", gradeNumber: 9, section: "B", teacherName: "K Kameswari", totalStrength: 44, phone: "9441969718", subject: "Telugu" },
      { id: "9-C", gradeLabel: "9th", gradeNumber: 9, section: "C", teacherName: "B Sireesha Devi", totalStrength: 40, phone: "6303963545", subject: "Telugu" },
      { id: "10-A", gradeLabel: "10th", gradeNumber: 10, section: "A", teacherName: "D Vishnu Murthy", totalStrength: 45, phone: "9848072678", subject: "Maths" },
      { id: "10-B", gradeLabel: "10th", gradeNumber: 10, section: "B", teacherName: "Ch Raja Kumar", totalStrength: 50, phone: "9490150250", subject: "Telugu" },
      { id: "10-C", gradeLabel: "10th", gradeNumber: 10, section: "C", teacherName: "G V Ramana", totalStrength: 37, phone: "9959940203", subject: "PS" },
    ],
  },
  lampakalova: {
    id: "lampakalova",
    schoolName: "ZPHS Lampakalova",
    badgeName: "ZPHS Lampakalova",
    headmasterName: "D Vani Prabha",
    headmasterPhone: "9441141428",
    matchSchool: (sch: string, loc?: string) => {
      const s = (sch || "").toLowerCase().trim();
      const l = (loc || "").toLowerCase().trim();
      if (
        s.includes("lingamparthi") ||
        s.includes("jeddangi") ||
        s.includes("yeleswaram") ||
        s.includes("tirumali") ||
        s.includes("peddanapalli") ||
        s.includes("vommangi") ||
        s.includes("prathipadu") ||
        s.includes("ghs")
      ) return false;
      return (
        s.includes("lampakalova") ||
        s.includes("lampa kalova") ||
        s.includes("lampakalva") ||
        s.includes("lompakalova") ||
        s.includes("లంపాకలోవ") ||
        s.includes("లంపకలోవ") ||
        ((l.includes("lampakalova") || l.includes("లంపాకలోవ")) && (s.includes("zphs") || !s))
      );
    },
    teachers: [
      { id: "8-A", gradeLabel: "8th", gradeNumber: 8, section: "A", teacherName: "R Meena Devi", totalStrength: 35, phone: "6301796965", subject: "Hindi" },
      { id: "8-B", gradeLabel: "8th", gradeNumber: 8, section: "B", teacherName: "S K Meharunnisa lal Beebi", totalStrength: 39, phone: "8519898322", subject: "Social" },
      { id: "9-A", gradeLabel: "9th", gradeNumber: 9, section: "A", teacherName: "K Karuna Sri", totalStrength: 28, phone: "6303688229", subject: "Maths" },
      { id: "9-B", gradeLabel: "9th", gradeNumber: 9, section: "B", teacherName: "A Nagapparao", totalStrength: 27, phone: "8985679822", subject: "Telugu" },
      { id: "10-A", gradeLabel: "10th", gradeNumber: 10, section: "A", teacherName: "P Kameswararao", totalStrength: 38, phone: "9493102589", subject: "English" },
    ],
  },
  dharmavaram: {
    id: "dharmavaram",
    schoolName: "ZPHS Dharmavaram",
    badgeName: "ZPHS Dharmavaram",
    headmasterName: "K China Rama Murthy",
    headmasterPhone: "8500655588",
    matchSchool: (sch: string, loc?: string) => {
      const s = (sch || "").toLowerCase().trim();
      const l = (loc || "").toLowerCase().trim();
      if (
        s.includes("lingamparthi") ||
        s.includes("jeddangi") ||
        s.includes("yeleswaram") ||
        s.includes("tirumali") ||
        s.includes("peddanapalli") ||
        s.includes("vommangi") ||
        s.includes("prathipadu") ||
        s.includes("lampakalova") ||
        s.includes("ghs")
      ) return false;
      return (
        s.includes("dharmavaram") ||
        s.includes("dharma varam") ||
        s.includes("dharmavaramu") ||
        s.includes("ధర్మవరం") ||
        ((l.includes("dharmavaram") || l.includes("ధర్మవరం")) && (s.includes("zphs") || !s))
      );
    },
    teachers: [
      { id: "8-A", gradeLabel: "8th", gradeNumber: 8, section: "A", teacherName: "V Jhansi Lakshmi", totalStrength: 32, phone: "9949842652", subject: "English" },
      { id: "8-B", gradeLabel: "8th", gradeNumber: 8, section: "B", teacherName: "A Ajay", totalStrength: 32, phone: "8143899480", subject: "PS" },
      { id: "8-C", gradeLabel: "8th", gradeNumber: 8, section: "C", teacherName: "B Durga Bhavani", totalStrength: 33, phone: "8328399788", subject: "Social" },
      { id: "9-A", gradeLabel: "9th", gradeNumber: 9, section: "A", teacherName: "K Venkateswararao", totalStrength: 48, phone: "9490633688", subject: "PS" },
      { id: "9-B", gradeLabel: "9th", gradeNumber: 9, section: "B", teacherName: "S Nagaveni", totalStrength: 47, phone: "9441385228", subject: "Social" },
      { id: "10-A", gradeLabel: "10th", gradeNumber: 10, section: "A", teacherName: "Ch Srinivas", totalStrength: 32, phone: "9676741116", subject: "Maths" },
      { id: "10-B", gradeLabel: "10th", gradeNumber: 10, section: "B", teacherName: "S Veerabhadra Rao", totalStrength: 31, phone: "8500490157", subject: "Telugu" },
      { id: "10-C", gradeLabel: "10th", gradeNumber: 10, section: "C", teacherName: "M Ramesh", totalStrength: 30, phone: "9948048076", subject: "Maths" },
    ],
  },
};

export const CLASS_TEACHERS_ROSTER: ClassTeacherRosterItem[] = SCHOOL_ROSTERS.lingamparthi.teachers;

const CounsellorDashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  // Auth state
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState("");

  // Module state (null = main dashboard hub with 8 cards)
  const [activeModule, setActiveModule] = useState<"student_profile" | "requests" | "detailed_reports" | "compare" | "daily_life" | "analytics" | "curriculum" | "tree" | null>(null);

  // Data state
  const [allSubmissions, setAllSubmissions] = useState<RoadmapBasicRow[]>([]);
  const [allBookings, setAllBookings] = useState<BookCouncellingRow[]>([]);
  const [submissions, setSubmissions] = useState<RoadmapBasicRow[]>([]);
  const [bookings, setBookings] = useState<BookCouncellingRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<"submissions" | "bookings">("submissions");

  // Filter and search state
  const [schoolFilter, setSchoolFilter] = useState<string>("ALL");
  const [classFilter, setClassFilter] = useState<string>("ALL");
  const [sectionFilter, setSectionFilter] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [customSections, setCustomSections] = useState<string[]>([]);
  const [customSchools, setCustomSchools] = useState<string[]>([]);
  const [isRosterModalOpen, setIsRosterModalOpen] = useState(false);
  const [activeRosterSchoolId, setActiveRosterSchoolId] = useState<SchoolRosterId>("lingamparthi");
  const [isAnalyticsModalOpen, setIsAnalyticsModalOpen] = useState(false);

  // Check sessionStorage for existing login
  useEffect(() => {
    const saved = sessionStorage.getItem("counsellor_logged_in");
    if (saved) {
      setIsLoggedIn(true);
      setUsername(saved);
    }
  }, []);

  // Fetch data on login
  useEffect(() => {
    if (isLoggedIn && username) {
      loadData();
    }
  }, [isLoggedIn, username]);

  // Deduplicate bookings: uniquely identify each student booking based on student_name only
  const deduplicateBookings = (rows: BookCouncellingRow[]): BookCouncellingRow[] => {
    const seen = new Set<string>();
    const result: BookCouncellingRow[] = [];

    for (const row of rows) {
      const name = (row.student_name || "").toLowerCase().trim().replace(/\s+/g, " ");
      // Uniquely identify each row based on student_name only.
      // If name is absent/blank, treat as distinct so anonymous submissions are preserved.
      const key = name && name !== "—" && name !== "-"
        ? `name:${name}`
        : `row:${row.id || Math.random()}`;

      if (!seen.has(key)) {
        seen.add(key);
        result.push(row);
      }
    }
    return result;
  };

  // Deduplicate submissions: uniquely identify each student submission based on student_name only
  const deduplicateSubmissions = (rows: RoadmapBasicRow[]): RoadmapBasicRow[] => {
    const seen = new Set<string>();
    const result: RoadmapBasicRow[] = [];

    for (const row of rows) {
      const name = (row.student_name || "").toLowerCase().trim().replace(/\s+/g, " ");
      // Uniquely identify each row based on student_name only.
      // If name is absent/blank, treat as distinct so anonymous submissions are preserved.
      const key = name && name !== "—" && name !== "-"
        ? `name:${name}`
        : `row:${row.id || Math.random()}`;

      if (!seen.has(key)) {
        seen.add(key);
        result.push(row);
      }
    }
    return result;
  };

  // Apply filter: strictly only this counsellor's submissions & deduplicate
  useEffect(() => {
    const u = username.toLowerCase().trim();
    const normalize = (s: string | null) => (s || "").toLowerCase().replace(/[\s_-]+/g, "");
    
    const filteredSubs = allSubmissions.filter((row) => {
      if (!row.councellor_name) return false;
      return normalize(row.councellor_name) === normalize(u) ||
             row.councellor_name.toLowerCase().trim() === u;
    });

    const filteredBooks = allBookings.filter((row) => {
      if (!row.councellor_name) return false;
      return normalize(row.councellor_name) === normalize(u) ||
             row.councellor_name.toLowerCase().trim() === u;
    });

    // In the dashboard: show all submissions & bookings with this counsellor URL
    setSubmissions(filteredSubs);
    setBookings(filteredBooks);
  }, [allSubmissions, allBookings, username]);

  const loadData = async () => {
    setLoading(true);
    try {
      // Fetch all records and customisation settings for maximum resilience
      const [subs, books, custom] = await Promise.all([
        fetchRoadmapBasicByCounsellor(), // fetches all
        fetchBookCouncellingAll(),      // fetches all
        username ? fetchCounsellorCustomisation(username) : Promise.resolve(null),
      ]);
      setAllSubmissions(subs);
      setAllBookings(books);
      if (custom) {
        if (Array.isArray(custom.sections)) {
          setCustomSections(custom.sections.filter(Boolean));
        }
        if (Array.isArray(custom.school_names)) {
          setCustomSchools(custom.school_names.filter(Boolean));
        }
      }
    } catch (err) {
      console.warn("Error loading dashboard data:", err);
    }
    setLoading(false);
  };

  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Reset password state
  const [isResetPasswordOpen, setIsResetPasswordOpen] = useState(false);
  const [resetOldPassword, setResetOldPassword] = useState("");
  const [resetNewPassword, setResetNewPassword] = useState("");
  const [resetConfirmPassword, setResetConfirmPassword] = useState("");
  const [resetError, setResetError] = useState("");
  const [resetSuccess, setResetSuccess] = useState(false);
  const [isResetting, setIsResetting] = useState(false);
  const [showResetOld, setShowResetOld] = useState(false);
  const [showResetNew, setShowResetNew] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");

    const trimmedUser = username.trim().toLowerCase();
    if (!trimmedUser) {
      setLoginError("Please enter your counsellor name (URL slug).");
      return;
    }
    if (!password) {
      setLoginError("Please enter your password.");
      return;
    }

    setIsLoggingIn(true);
    try {
      const result = await verifyCounsellorLogin(trimmedUser, password);
      if (!result.success) {
        setLoginError(result.error || "Login failed.");
        setIsLoggingIn(false);
        return;
      }

      const activeSlug = result.counsellorName || trimmedUser;
      sessionStorage.setItem("counsellor_logged_in", activeSlug);
      setUsername(activeSlug);
      setIsLoggedIn(true);
      toast({ title: "Welcome!", description: `Logged in as ${activeSlug}` });
    } catch (err) {
      setLoginError("Unable to verify credentials. Please try again.");
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setResetError("");
    setResetSuccess(false);

    if (!resetOldPassword || !resetNewPassword) {
      setResetError("All fields are required.");
      return;
    }
    if (resetNewPassword !== resetConfirmPassword) {
      setResetError("New passwords do not match.");
      return;
    }
    if (resetNewPassword.length < 6) {
      setResetError("New password must be at least 6 characters.");
      return;
    }

    setIsResetting(true);
    try {
      const result = await resetCounsellorPassword(username, resetOldPassword, resetNewPassword);
      if (!result.success) {
        setResetError(result.error || "Password reset failed.");
      } else {
        setResetSuccess(true);
        setResetOldPassword("");
        setResetNewPassword("");
        setResetConfirmPassword("");
        toast({ title: "Password Updated", description: "Your password has been changed successfully." });
      }
    } catch (err) {
      setResetError("Network error. Please try again.");
    } finally {
      setIsResetting(false);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem("counsellor_logged_in");
    setIsLoggedIn(false);
    setUsername("");
    setPassword("");
    setSubmissions([]);
    setBookings([]);
  };

  const formatDate = (dateStr: string) => {
    try {
      return new Date(dateStr).toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return dateStr;
    }
  };

  return (
    <main className="min-h-screen font-sans text-stone-900 flex flex-col" style={{ background: "#FAF8F5" }}>
      {/* ─── NAVBAR ─────────────────────────────────────────────────────────── */}
      <header
        className="sticky top-0 z-50 border-b border-stone-200/70"
        style={{ background: "rgba(250,248,245,0.92)", backdropFilter: "blur(16px)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <img src={wabiLogo} alt="Wabi" className="w-8 h-8 sm:w-10 sm:h-10 rounded-full object-cover shadow-sm shrink-0" />
            <div className="min-w-0">
              <span className="font-normal uppercase tracking-wider text-xs sm:text-base text-stone-900 block leading-none truncate">
                Wabi Career Guidance
              </span>
              <span className="text-[9px] sm:text-[10px] font-semibold text-stone-400 tracking-widest uppercase block mt-0.5 truncate">
                Counsellor Dashboard
              </span>
            </div>
          </div>

          {isLoggedIn ? (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setResetError("");
                  setResetSuccess(false);
                  setResetOldPassword("");
                  setResetNewPassword("");
                  setResetConfirmPassword("");
                  setIsResetPasswordOpen(true);
                }}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-stone-700 hover:text-stone-950 px-3 py-1.5 rounded-xl border border-stone-200 bg-white hover:bg-stone-50 transition-all cursor-pointer shadow-2xs shrink-0"
              >
                <Lock className="w-3.5 h-3.5 text-stone-500" />
                <span className="hidden sm:inline">Change Password</span>
              </button>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-stone-700 hover:text-stone-950 px-3.5 py-1.5 rounded-xl border border-stone-200 bg-white hover:bg-stone-50 transition-all cursor-pointer shadow-2xs shrink-0"
              >
                <LogOut className="w-3.5 h-3.5 text-stone-500" />
                <span>Logout</span>
              </button>
            </div>
          ) : (
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-stone-600 hover:text-stone-900 px-3 py-1.5 rounded-xl border border-stone-200 bg-white hover:bg-stone-50 transition-all shadow-2xs shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Home</span>
            </Link>
          )}
        </div>
      </header>

      <div className="flex-1 py-6 sm:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          {!isLoggedIn ? (
            /* ─── LOGIN FORM ──────────────────────────────────────────────── */
            <div className="flex items-center justify-center min-h-[60vh]">
              <div
                className="w-full max-w-sm rounded-3xl p-6 sm:p-8 shadow-sm"
                style={{ background: "#F5F1EC", border: "1.5px solid #E0D6CA" }}
              >
                <div className="text-center mb-6">
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-3" style={{ background: "#E8DFD0" }}>
                    <Lock className="w-6 h-6" style={{ color: "#7C5C3E" }} />
                  </div>
                  <h2 className="text-xl font-extrabold text-stone-900">Counsellor Login</h2>
                  <p className="text-xs text-stone-500 mt-1">
                    Enter your counsellor name (same as your URL slug) and password.
                  </p>
                </div>

                <form onSubmit={handleLogin} className="space-y-3.5">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-stone-800">Username (Counsellor Name)</label>
                    <Input
                      type="text"
                      placeholder="Enter username"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="h-10 rounded-xl border-[#D5C9BE] text-sm bg-white font-medium focus:border-stone-900 focus:ring-stone-900"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-stone-800">Password</label>
                    <div className="relative">
                      <Input
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="h-10 rounded-xl border-[#D5C9BE] text-sm bg-white font-medium focus:border-stone-900 focus:ring-stone-900 pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 cursor-pointer"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {loginError && (
                    <p className="text-xs text-red-600 font-semibold">{loginError}</p>
                  )}

                  <Button
                    type="submit"
                    disabled={isLoggingIn}
                    className="w-full h-11 rounded-xl font-bold text-sm shadow cursor-pointer disabled:opacity-60"
                    style={{ background: "#1C1917", color: "#FAF8F5" }}
                  >
                    {isLoggingIn ? (
                      <>
                        <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                        Verifying...
                      </>
                    ) : (
                      <>
                        <LogIn className="w-4 h-4 mr-2" />
                        Login to Dashboard
                      </>
                    )}
                  </Button>
                </form>

                <div className="text-center mt-3">
                  <button
                    type="button"
                    onClick={() => {
                      if (!username.trim()) {
                        setLoginError("Please enter your counsellor name (URL slug) first.");
                        return;
                      }
                      setResetError("");
                      setResetSuccess(false);
                      setResetOldPassword("");
                      setResetNewPassword("");
                      setResetConfirmPassword("");
                      setIsResetPasswordOpen(true);
                    }}
                    className="text-xs font-semibold text-stone-500 hover:text-[#7C5C3E] underline underline-offset-2 cursor-pointer transition-colors"
                  >
                    Forgot / Reset Password?
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* ─── DASHBOARD ──────────────────────────────────────────────── */
            <div className="space-y-6">
              {activeModule === null ? (
                /* ─── MAIN HUB: 4 CARDS VIEW ─── */
                <div className="space-y-6">
                  {/* Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h1 className="text-xl sm:text-2xl font-extrabold text-stone-900">
                        Dashboard —{" "}
                        <span style={{ color: "#7C5C3E" }}>{username}</span>
                      </h1>
                      <p className="text-xs text-stone-500 mt-0.5">
                        Submissions received through referral link:{" "}
                        <code className="bg-stone-100 px-1.5 py-0.5 rounded text-[11px] font-mono">/roadmap/{username}</code>
                      </p>
                    </div>
                    
                    <div className="flex items-center gap-2 self-start sm:self-auto">
                      <button
                        onClick={loadData}
                        disabled={loading}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-white border border-stone-200 hover:bg-stone-50 transition-all cursor-pointer shadow-2xs disabled:opacity-50"
                      >
                        <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
                        Refresh
                      </button>
                    </div>
                  </div>

                  {/* ─── MAIN DASHBOARD HUB CARDS ─── */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {/* Card 1: Student Profile (FIRST) */}
                    <div
                      onClick={() => setActiveModule("student_profile")}
                      className="p-5 rounded-3xl border bg-white text-stone-900 border-stone-200/90 hover:border-stone-400 hover:bg-stone-50/80 transition-all cursor-pointer shadow-xs hover:shadow-md hover:-translate-y-1 flex flex-col justify-between group min-h-[210px]"
                    >
                      <div className="space-y-3.5">
                        <div className="flex items-center justify-between">
                          <div className="w-11 h-11 rounded-2xl flex items-center justify-center bg-stone-100 text-[#7C5C3E] group-hover:bg-stone-900 group-hover:text-[#C9A97A] transition-colors">
                            <UserCheck className="w-5 h-5" />
                          </div>
                          <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-stone-100 text-stone-700">
                            Session Tool
                          </span>
                        </div>
                        <div>
                          <h3 className="font-extrabold text-base text-stone-900 group-hover:text-[#7C5C3E] transition-colors leading-tight">
                            Student Profile
                          </h3>
                          <p className="text-xs mt-1.5 text-stone-500 line-clamp-2 leading-relaxed">
                            Fill in student diagnostic questionnaire and export session summary to PDF.
                          </p>
                        </div>
                      </div>
                      <div className="pt-3.5 flex items-center justify-between text-xs font-bold text-stone-900 border-t border-stone-100">
                        <span>Fill Profile</span>
                        <ChevronRight className="w-4 h-4 text-stone-400 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>

                    {/* Card 2: Career Requests & Submissions */}
                    <div
                      onClick={() => setActiveModule("requests")}
                      className="p-5 rounded-3xl border bg-white text-stone-900 border-stone-200/90 hover:border-stone-400 hover:bg-stone-50/80 transition-all cursor-pointer shadow-xs hover:shadow-md hover:-translate-y-1 flex flex-col justify-between group min-h-[210px]"
                    >
                      <div className="space-y-3.5">
                        <div className="flex items-center justify-between">
                          <div className="w-11 h-11 rounded-2xl flex items-center justify-center bg-stone-100 text-[#7C5C3E] group-hover:bg-stone-900 group-hover:text-[#C9A97A] transition-colors">
                            <ClipboardList className="w-5 h-5" />
                          </div>
                          <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-stone-100 text-stone-700">
                            {submissions.length + bookings.length} Total
                          </span>
                        </div>
                        <div>
                          <h3 className="font-extrabold text-base text-stone-900 group-hover:text-[#7C5C3E] transition-colors leading-tight">
                            Career Requests &amp; Submissions
                          </h3>
                          <p className="text-xs mt-1.5 text-stone-500 line-clamp-2 leading-relaxed">
                            View all roadmap student leads and 1-on-1 career guidance booking requests.
                          </p>
                        </div>
                      </div>
                      <div className="pt-3.5 flex items-center justify-between text-xs font-bold text-stone-900 border-t border-stone-100">
                        <span>Open Submissions</span>
                        <ChevronRight className="w-4 h-4 text-stone-400 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>

                    {/* Card 3: Detailed Report of Career */}
                    <div
                      onClick={() => setActiveModule("detailed_reports")}
                      className="p-5 rounded-3xl border bg-white text-stone-900 border-stone-200/90 hover:border-stone-400 hover:bg-stone-50/80 transition-all cursor-pointer shadow-xs hover:shadow-md hover:-translate-y-1 flex flex-col justify-between group min-h-[210px]"
                    >
                      <div className="space-y-3.5">
                        <div className="flex items-center justify-between">
                          <div className="w-11 h-11 rounded-2xl flex items-center justify-center bg-stone-100 text-[#7C5C3E] group-hover:bg-stone-900 group-hover:text-[#C9A97A] transition-colors">
                            <FileText className="w-5 h-5" />
                          </div>
                          <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-stone-100 text-stone-700">
                            {DEFAULT_CAREER_OPTIONS.length} Blueprints
                          </span>
                        </div>
                        <div>
                          <h3 className="font-extrabold text-base text-stone-900 group-hover:text-[#7C5C3E] transition-colors leading-tight">
                            Detailed Report of Career
                          </h3>
                          <p className="text-xs mt-1.5 text-stone-500 line-clamp-2 leading-relaxed">
                            Generate full AI student assessments and browse complete 4-circle blueprints.
                          </p>
                        </div>
                      </div>
                      <div className="pt-3.5 flex items-center justify-between text-xs font-bold text-stone-900 border-t border-stone-100">
                        <span>Explore Blueprints</span>
                        <ChevronRight className="w-4 h-4 text-stone-400 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>

                    {/* Card 4: Compare Careers */}
                    <div
                      onClick={() => setActiveModule("compare")}
                      className="p-5 rounded-3xl border bg-white text-stone-900 border-stone-200/90 hover:border-stone-400 hover:bg-stone-50/80 transition-all cursor-pointer shadow-xs hover:shadow-md hover:-translate-y-1 flex flex-col justify-between group min-h-[210px]"
                    >
                      <div className="space-y-3.5">
                        <div className="flex items-center justify-between">
                          <div className="w-11 h-11 rounded-2xl flex items-center justify-center bg-stone-100 text-[#7C5C3E] group-hover:bg-stone-900 group-hover:text-[#C9A97A] transition-colors">
                            <ArrowLeftRight className="w-5 h-5" />
                          </div>
                          <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-stone-100 text-stone-700">
                            Side-by-Side
                          </span>
                        </div>
                        <div>
                          <h3 className="font-extrabold text-base text-stone-900 group-hover:text-[#7C5C3E] transition-colors leading-tight">
                            Compare Careers
                          </h3>
                          <p className="text-xs mt-1.5 text-stone-500 line-clamp-2 leading-relaxed">
                            Compare two career paths across streams, study costs, salaries, and plan B backups.
                          </p>
                        </div>
                      </div>
                      <div className="pt-3.5 flex items-center justify-between text-xs font-bold text-stone-900 border-t border-stone-100">
                        <span>Compare Paths</span>
                        <ChevronRight className="w-4 h-4 text-stone-400 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>

                    {/* Card 5: A daily life of a career */}
                    <div
                      onClick={() => setActiveModule("daily_life")}
                      className="p-5 rounded-3xl border bg-white text-stone-900 border-stone-200/90 hover:border-stone-400 hover:bg-stone-50/80 transition-all cursor-pointer shadow-xs hover:shadow-md hover:-translate-y-1 flex flex-col justify-between group min-h-[210px]"
                    >
                      <div className="space-y-3.5">
                        <div className="flex items-center justify-between">
                          <div className="w-11 h-11 rounded-2xl flex items-center justify-center bg-stone-100 text-[#7C5C3E] group-hover:bg-stone-900 group-hover:text-[#C9A97A] transition-colors">
                            <Clock className="w-5 h-5" />
                          </div>
                          <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-stone-100 text-stone-700">
                            Hour-by-Hour
                          </span>
                        </div>
                        <div>
                          <h3 className="font-extrabold text-base text-stone-900 group-hover:text-[#7C5C3E] transition-colors leading-tight">
                            A daily life of a career
                          </h3>
                          <p className="text-xs mt-1.5 text-stone-500 line-clamp-2 leading-relaxed">
                            Real workday routines, hour-by-hour schedules, challenges, and workplace settings.
                          </p>
                        </div>
                      </div>
                      <div className="pt-3.5 flex items-center justify-between text-xs font-bold text-stone-900 border-t border-stone-100">
                        <span>View Daily Life</span>
                        <ChevronRight className="w-4 h-4 text-stone-400 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>

                    {/* Card 6: Career Analytics & Insights */}
                    <div
                      onClick={() => setActiveModule("analytics")}
                      className="p-5 rounded-3xl border bg-white text-stone-900 border-stone-200/90 hover:border-stone-400 hover:bg-stone-50/80 transition-all cursor-pointer shadow-xs hover:shadow-md hover:-translate-y-1 flex flex-col justify-between group min-h-[210px]"
                    >
                      <div className="space-y-3.5">
                        <div className="flex items-center justify-between">
                          <div className="w-11 h-11 rounded-2xl flex items-center justify-center bg-stone-100 text-[#7C5C3E] group-hover:bg-stone-900 group-hover:text-[#C9A97A] transition-colors">
                            <PieChart className="w-5 h-5" />
                          </div>
                          <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-stone-100 text-stone-700">
                            Pie &amp; Trends
                          </span>
                        </div>
                        <div>
                          <h3 className="font-extrabold text-base text-stone-900 group-hover:text-[#7C5C3E] transition-colors leading-tight">
                            Career Analytics &amp; Insights
                          </h3>
                          <p className="text-xs mt-1.5 text-stone-500 line-clamp-2 leading-relaxed">
                            Visual pie charts, most selected careers, class-wise trends, and school comparison.
                          </p>
                        </div>
                      </div>
                      <div className="pt-3.5 flex items-center justify-between text-xs font-bold text-stone-900 border-t border-stone-100">
                        <span>View Visual Analytics</span>
                        <ChevronRight className="w-4 h-4 text-stone-400 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>

                    {/* Card 7: Course Curriculum, Syllabus & Labs */}
                    <div
                      onClick={() => setActiveModule("curriculum")}
                      className="p-5 rounded-3xl border bg-white text-stone-900 border-stone-200/90 hover:border-stone-400 hover:bg-stone-50/80 transition-all cursor-pointer shadow-xs hover:shadow-md hover:-translate-y-1 flex flex-col justify-between group min-h-[210px]"
                    >
                      <div className="space-y-3.5">
                        <div className="flex items-center justify-between">
                          <div className="w-11 h-11 rounded-2xl flex items-center justify-center bg-stone-100 text-[#7C5C3E] group-hover:bg-stone-900 group-hover:text-[#C9A97A] transition-colors">
                            <BookOpen className="w-5 h-5" />
                          </div>
                          <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-stone-100 text-stone-700">
                            Syllabus &amp; Labs
                          </span>
                        </div>
                        <div>
                          <h3 className="font-extrabold text-base text-stone-900 group-hover:text-[#7C5C3E] transition-colors leading-tight">
                            Course Syllabus &amp; Labs
                          </h3>
                          <p className="text-xs mt-1.5 text-stone-500 line-clamp-2 leading-relaxed">
                            Year-by-year subjects, practical lab experiments, equipment, and skills across courses.
                          </p>
                        </div>
                      </div>
                      <div className="pt-3.5 flex items-center justify-between text-xs font-bold text-stone-900 border-t border-stone-100">
                        <span>Explore Syllabus &amp; Labs</span>
                        <ChevronRight className="w-4 h-4 text-stone-400 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                /* ─── DEDICATED SUB-SCREEN VIEW (WITH BACK BUTTON) ─── */
                <div className="space-y-6 animate-in fade-in duration-150">
                  {/* Sub-Screen Top Bar */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-stone-200/80 print:hidden">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => setActiveModule(null)}
                        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-extrabold bg-stone-900 text-white hover:bg-stone-800 transition-all cursor-pointer shadow-xs"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        <span>Back to Dashboard</span>
                      </button>

                      <div className="h-4 w-px bg-stone-300 hidden sm:block" />

                      <span className="text-xs font-bold text-stone-500 hidden sm:inline">
                        {username} /{" "}
                        <span className="text-stone-900">
                          {activeModule === "student_profile" && "Student Profile & Session Assessment"}
                          {activeModule === "requests" && "Career Requests & Submissions"}
                          {activeModule === "detailed_reports" && "Detailed Report of Career"}
                          {activeModule === "compare" && "Compare Careers"}
                          {activeModule === "daily_life" && "A daily life of a career"}
                          {activeModule === "analytics" && "Career Analytics & Pie Charts"}
                          {activeModule === "curriculum" && "Course Curriculum, Syllabus & Practical Labs"}
                          {activeModule === "tree" && "Careers Tree & Master Guidance Diagram"}
                        </span>
                      </span>
                    </div>

                    {(activeModule === "requests" || activeModule === "analytics") && (
                      <div className="flex items-center gap-2 self-start sm:self-auto">
                        <button
                          onClick={loadData}
                          disabled={loading}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-white border border-stone-200 hover:bg-stone-50 transition-all cursor-pointer shadow-2xs disabled:opacity-50"
                        >
                          <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
                          Refresh
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Sub-Screen Content */}
                  {activeModule === "student_profile" && <StudentProfileView counsellorName={username} />}
                  {activeModule === "detailed_reports" && <DetailedReportsView />}
                  {activeModule === "compare" && <CompareCareersView />}
                  {activeModule === "daily_life" && <DailyLifeView />}
                  {activeModule === "analytics" && <CareerAnalyticsView submissions={submissions} bookings={bookings} />}
                  {activeModule === "curriculum" && <CourseCurriculumView />}
                  {activeModule === "tree" && <CareersTreeView onBack={() => setActiveModule(null)} showBackToDashboard={false} />}

                  {activeModule === "requests" && (() => {
                    const activeList = activeTab === "submissions" ? submissions : bookings;

                    // 1. Schools List & Counts
                    const schoolCounts = activeList.reduce<Record<string, number>>((acc, row) => {
                      const rawSchool = (row.student_school || "").trim();
                      const school = rawSchool && rawSchool !== "—" && rawSchool !== "-" ? rawSchool : "Other / Not Specified";
                      acc[school] = (acc[school] || 0) + 1;
                      return acc;
                    }, {});

                    const isKaranamRaviteja = username.toLowerCase().trim() === "karanam-raviteja";

                    const allSchoolKeys = new Set([
                      ...Object.keys(schoolCounts),
                      ...customSchools,
                      ...(isKaranamRaviteja ? Object.values(SCHOOL_ROSTERS).map((r) => r.schoolName) : []),
                    ]);
                    const uniqueSchools = Array.from(allSchoolKeys).filter(Boolean).sort((a, b) => a.localeCompare(b));

                    // 2. Classes List & Counts
                    const classCounts = activeList.reduce<Record<string, number>>((acc, row) => {
                      const rawClass = (row.student_class || "").trim();
                      const cls = rawClass && rawClass !== "—" && rawClass !== "-" ? rawClass : "Other / Not Specified";
                      acc[cls] = (acc[cls] || 0) + 1;
                      return acc;
                    }, {});
                    const uniqueClasses = Object.keys(classCounts).sort((a, b) => a.localeCompare(b));

                    // 3. Sections List & Counts (fetched from councellor_customisation + data)
                    const sectionCounts = activeList.reduce<Record<string, number>>((acc, row) => {
                      const rawSec = ((row as any).student_section || "").trim();
                      if (rawSec && rawSec !== "—" && rawSec !== "-") {
                        acc[rawSec] = (acc[rawSec] || 0) + 1;
                      }
                      return acc;
                    }, {});

                    const allSectionKeys = new Set([...customSections, ...Object.keys(sectionCounts)]);
                    const uniqueSections = Array.from(allSectionKeys).filter(Boolean).sort((a, b) => a.localeCompare(b));

                    // Filter Submissions
                    const displayedSubmissions = submissions.filter((row) => {
                      const rawSchool = (row.student_school || "").trim();
                      const school = rawSchool && rawSchool !== "—" && rawSchool !== "-" ? rawSchool : "Other / Not Specified";
                      const matchesSchool = schoolFilter === "ALL" || school.toLowerCase() === schoolFilter.toLowerCase();

                      const rawClass = (row.student_class || "").trim();
                      const cls = rawClass && rawClass !== "—" && rawClass !== "-" ? rawClass : "Other / Not Specified";
                      const matchesClass = classFilter === "ALL" || cls.toLowerCase() === classFilter.toLowerCase();

                      const rawSec = (row.student_section || "").trim();
                      const matchesSection = sectionFilter === "ALL" || (rawSec && rawSec.toLowerCase() === sectionFilter.toLowerCase());

                      const q = searchQuery.toLowerCase().trim();
                      const matchesSearch = !q ||
                        (row.student_name || "").toLowerCase().includes(q) ||
                        (row.student_phone || "").toLowerCase().includes(q) ||
                        (row.student_school || "").toLowerCase().includes(q) ||
                        (row.student_location || "").toLowerCase().includes(q) ||
                        (row.student_class || "").toLowerCase().includes(q) ||
                        (row.student_section || "").toLowerCase().includes(q) ||
                        (row.career_opted || "").toLowerCase().includes(q);

                      return matchesSchool && matchesClass && matchesSection && matchesSearch;
                    });

                    // Filter Bookings
                    const displayedBookings = bookings.filter((row) => {
                      const rawSchool = (row.student_school || "").trim();
                      const school = rawSchool && rawSchool !== "—" && rawSchool !== "-" ? rawSchool : "Other / Not Specified";
                      const matchesSchool = schoolFilter === "ALL" || school.toLowerCase() === schoolFilter.toLowerCase();

                      const rawClass = (row.student_class || "").trim();
                      const cls = rawClass && rawClass !== "—" && rawClass !== "-" ? rawClass : "Other / Not Specified";
                      const matchesClass = classFilter === "ALL" || cls.toLowerCase() === classFilter.toLowerCase();

                      const rawSec = ((row as any).student_section || "").trim();
                      const matchesSection = sectionFilter === "ALL" || (rawSec && rawSec.toLowerCase() === sectionFilter.toLowerCase());

                      const q = searchQuery.toLowerCase().trim();
                      const matchesSearch = !q ||
                        (row.student_name || "").toLowerCase().includes(q) ||
                        (row.student_phone || "").toLowerCase().includes(q) ||
                        (row.student_school || "").toLowerCase().includes(q) ||
                        (row.student_location || "").toLowerCase().includes(q) ||
                        (row.student_class || "").toLowerCase().includes(q) ||
                        (row.career_opted || "").toLowerCase().includes(q) ||
                        (row.query_description || "").toLowerCase().includes(q);

                      return matchesSchool && matchesClass && matchesSection && matchesSearch;
                    });

                    const currentDisplayed = activeTab === "submissions" ? displayedSubmissions : displayedBookings;
                    const hasActiveFilters = schoolFilter !== "ALL" || classFilter !== "ALL" || sectionFilter !== "ALL" || searchQuery.trim() !== "";

                    // Class Teachers Roster Analytics (Checking BOTH roadmap_basic & book_councelling tables)
                    const computeRosterStats = (config: SchoolRosterConfig) => {
                      const u = username.toLowerCase().trim();
                      const norm = (s: string | null) => (s || "").toLowerCase().replace(/[\s_-]+/g, "");
                      const matchesCounsellor = (cName: string | null | undefined) => {
                        if (!cName) return true; // general or unassigned for this school
                        return norm(cName) === norm(u) || cName.toLowerCase().trim() === u;
                      };

                      // 1. Filter submissions from roadmap_basic belonging strictly to this school
                      const sourceSubmissions = allSubmissions.length > 0 ? allSubmissions : submissions;
                      const schoolSubmissions = sourceSubmissions.filter((row) => {
                        const sch = (row.student_school || "").trim();
                        const loc = (row.student_location || "").trim();
                        return config.matchSchool(sch, loc) && matchesCounsellor(row.councellor_name);
                      });

                      // 2. Filter bookings from book_councelling belonging strictly to this school
                      const sourceBookings = allBookings.length > 0 ? allBookings : bookings;
                      const schoolBookings = sourceBookings.filter((row) => {
                        const sch = (row.student_school || "").trim();
                        const loc = (row.student_location || "").trim();
                        return config.matchSchool(sch, loc) && matchesCounsellor(row.councellor_name);
                      });

                      // Helper to parse grade (8, 9, 10) and section (A, B, C, D) from any class string
                      const parseStudentGradeAndSec = (
                        rawClass: string | null | undefined,
                        rawSec: string | null | undefined,
                        extraText?: string | null | undefined
                      ) => {
                        const cls = (rawClass || "").toLowerCase().trim();
                        const extra = (extraText || "").toLowerCase().trim();
                        const combined = `${cls} ${extra}`;

                        let gradeNumber: number | null = null;
                        if (
                          cls.includes("8") ||
                          cls.includes("eighth") ||
                          cls.includes("viii") ||
                          /\b8\b/.test(combined)
                        ) {
                          gradeNumber = 8;
                        } else if (
                          cls.includes("9") ||
                          cls.includes("ninth") ||
                          cls.includes("ix") ||
                          /\b9\b/.test(combined)
                        ) {
                          gradeNumber = 9;
                        } else if (
                          cls.includes("10") ||
                          cls.includes("tenth") ||
                          cls.includes("x") ||
                          /\b10\b/.test(combined)
                        ) {
                          gradeNumber = 10;
                        }

                        let section = "";
                        if (rawSec && rawSec.trim() && rawSec.trim() !== "—" && rawSec.trim() !== "-") {
                          const s = rawSec.trim().toUpperCase().replace(/SECTION/i, "").trim();
                          section = s ? s[0] : "";
                        } else {
                          const explicitSec = combined.match(/(?:section|sec|sec\.)\s*([a-d])\b/i);
                          if (explicitSec && explicitSec[1]) {
                            section = explicitSec[1].toUpperCase();
                          } else {
                            const patternedSec =
                              combined.match(/(?:8|9|10)(?:th)?\s*[-–—/]\s*([a-d])\b/i) ||
                              combined.match(/(?:8|9|10)(?:th)?\s+([a-d])\b/i) ||
                              combined.match(/(?:class\s*(?:8|9|10)?\s*)([a-d])\b/i) ||
                              combined.match(/\b([a-d])\s*(?:section|sec)\b/i) ||
                              combined.match(/(?:8|9|10)([a-d])\b/i);

                            if (patternedSec && patternedSec[1]) {
                              section = patternedSec[1].toUpperCase();
                            }
                          }
                        }

                        return { gradeNumber, section };
                      };

                      // 3. Unified student map deduplicated strictly by student name
                      // (so distinct students sharing a school/teacher phone number are preserved)
                      interface UnifiedStudent {
                        name: string;
                        gradeNumber: number | null;
                        section: string;
                        source: "roadmap" | "booking";
                      }

                      const studentMap = new Map<string, UnifiedStudent>();

                      // Add roadmap submissions
                      for (const row of schoolSubmissions) {
                        const name = (row.student_name || "").toLowerCase().trim().replace(/\s+/g, " ");
                        const key = name && name !== "—" && name !== "-" ? `name:${name}` : `sub:${row.id || Math.random()}`;
                        const { gradeNumber, section } = parseStudentGradeAndSec(
                          row.student_class,
                          row.student_section,
                          row.student_location
                        );
                        if (!studentMap.has(key)) {
                          studentMap.set(key, {
                            name: row.student_name || "",
                            gradeNumber,
                            section,
                            source: "roadmap",
                          });
                        }
                      }

                      // Add book_councelling submissions (counts students even if not in roadmap_basic)
                      for (const row of schoolBookings) {
                        const name = (row.student_name || "").toLowerCase().trim().replace(/\s+/g, " ");
                        const key = name && name !== "—" && name !== "-" ? `name:${name}` : `book:${row.id || Math.random()}`;
                        const { gradeNumber, section } = parseStudentGradeAndSec(
                          row.student_class,
                          (row as any).student_section,
                          `${row.query_description || ""} ${row.student_location || ""}`
                        );
                        if (!studentMap.has(key)) {
                          studentMap.set(key, {
                            name: row.student_name || "",
                            gradeNumber,
                            section,
                            source: "booking",
                          });
                        } else {
                          // Merge grade and section if this entry has more specific info
                          const existing = studentMap.get(key)!;
                          if (!existing.gradeNumber && gradeNumber) existing.gradeNumber = gradeNumber;
                          if (!existing.section && section) existing.section = section;
                        }
                      }

                      const uniqueStudents = Array.from(studentMap.values());

                      // 4. Match students to teachers & calculate section metrics
                      const stats = config.teachers.map((item) => {
                        const matchingStudents = uniqueStudents.filter((student) => {
                          const matchesGrade = student.gradeNumber === item.gradeNumber;
                          if (!matchesGrade) return false;

                          const hasSingleSection =
                            config.teachers.filter((t) => t.gradeNumber === item.gradeNumber).length === 1;

                          if (hasSingleSection) {
                            return (
                              !student.section ||
                              student.section === item.section ||
                              student.section.startsWith(item.section)
                            );
                          } else {
                            if (student.section) {
                              return student.section === item.section || student.section.startsWith(item.section);
                            }
                            // If student didn't specify section in a multi-section school, default to Section A
                            return item.section === "A";
                          }
                        });

                        const receivedCount = matchingStudents.length;
                        const percentage = item.totalStrength > 0 ? Math.round((receivedCount / item.totalStrength) * 100) : 0;
                        const tier: "red" | "orange" | "green" =
                          percentage < 70 ? "red" : percentage <= 90 ? "orange" : "green";
                        const isBelowThreshold = percentage < 70;

                        return {
                          ...item,
                          receivedCount,
                          percentage,
                          tier,
                          isBelowThreshold,
                        };
                      });

                      const totalEnrolled = config.teachers.reduce((acc, curr) => acc + curr.totalStrength, 0);
                      const sectionSum = stats.reduce((acc, curr) => acc + curr.receivedCount, 0);
                      const totalRosterReceived = Math.max(sectionSum, uniqueStudents.length);
                      const overallPercentage = totalEnrolled > 0 ? Math.round((totalRosterReceived / totalEnrolled) * 100) : 0;
                      const overallTier: "red" | "orange" | "green" =
                        overallPercentage < 70 ? "red" : overallPercentage <= 90 ? "orange" : "green";
                      const belowThresholdCount = stats.filter((r) => r.tier === "red").length;
                      const orangeCount = stats.filter((r) => r.tier === "orange").length;
                      const greenCount = stats.filter((r) => r.tier === "green").length;

                      return {
                        config,
                        stats,
                        totalEnrolled,
                        totalRosterReceived,
                        overallPercentage,
                        overallTier,
                        belowThresholdCount,
                        orangeCount,
                        greenCount,
                      };
                    };

                    const lingamparthiData = computeRosterStats(SCHOOL_ROSTERS.lingamparthi);
                    const jeddangiData = computeRosterStats(SCHOOL_ROSTERS.jeddangi);
                    const yeleswaramData = computeRosterStats(SCHOOL_ROSTERS.yeleswaram);
                    const ghsYeleswaramData = computeRosterStats(SCHOOL_ROSTERS.ghs_yeleswaram);
                    const tirumaliData = computeRosterStats(SCHOOL_ROSTERS.tirumali);
                    const peddanapalliData = computeRosterStats(SCHOOL_ROSTERS.peddanapalli);
                    const vommangiData = computeRosterStats(SCHOOL_ROSTERS.vommangi);
                    const prathipaduData = computeRosterStats(SCHOOL_ROSTERS.prathipadu);
                    const lampakalovaData = computeRosterStats(SCHOOL_ROSTERS.lampakalova);
                    const dharmavaramData = computeRosterStats(SCHOOL_ROSTERS.dharmavaram);

                    const combinedEnrolled =
                      lingamparthiData.totalEnrolled +
                      jeddangiData.totalEnrolled +
                      yeleswaramData.totalEnrolled +
                      ghsYeleswaramData.totalEnrolled +
                      tirumaliData.totalEnrolled +
                      peddanapalliData.totalEnrolled +
                      vommangiData.totalEnrolled +
                      prathipaduData.totalEnrolled +
                      lampakalovaData.totalEnrolled +
                      dharmavaramData.totalEnrolled;
                    const combinedReceived =
                      lingamparthiData.totalRosterReceived +
                      jeddangiData.totalRosterReceived +
                      yeleswaramData.totalRosterReceived +
                      ghsYeleswaramData.totalRosterReceived +
                      tirumaliData.totalRosterReceived +
                      peddanapalliData.totalRosterReceived +
                      vommangiData.totalRosterReceived +
                      prathipaduData.totalRosterReceived +
                      lampakalovaData.totalRosterReceived +
                      dharmavaramData.totalRosterReceived;
                    const combinedOverallPct = combinedEnrolled > 0 ? Math.round((combinedReceived / combinedEnrolled) * 100) : 0;
                    const combinedBelowThreshold =
                      lingamparthiData.belowThresholdCount +
                      jeddangiData.belowThresholdCount +
                      yeleswaramData.belowThresholdCount +
                      ghsYeleswaramData.belowThresholdCount +
                      tirumaliData.belowThresholdCount +
                      peddanapalliData.belowThresholdCount +
                      vommangiData.belowThresholdCount +
                      prathipaduData.belowThresholdCount +
                      lampakalovaData.belowThresholdCount +
                      dharmavaramData.belowThresholdCount;

                    const currentRosterData =
                      activeRosterSchoolId === "jeddangi"
                        ? jeddangiData
                        : activeRosterSchoolId === "yeleswaram"
                        ? yeleswaramData
                        : activeRosterSchoolId === "ghs_yeleswaram"
                        ? ghsYeleswaramData
                        : activeRosterSchoolId === "tirumali"
                        ? tirumaliData
                        : activeRosterSchoolId === "peddanapalli"
                        ? peddanapalliData
                        : activeRosterSchoolId === "vommangi"
                        ? vommangiData
                        : activeRosterSchoolId === "prathipadu"
                        ? prathipaduData
                        : activeRosterSchoolId === "lampakalova"
                        ? lampakalovaData
                        : activeRosterSchoolId === "dharmavaram"
                        ? dharmavaramData
                        : lingamparthiData;

                    const handlePrintRosterPDF = (rosterData: typeof currentRosterData) => {
                      const dateStr = new Date().toLocaleDateString("en-IN", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      });

                      const rowsHtml = rosterData.stats
                        .map((item) => {
                          const textColor = item.tier === "red" ? "#dc2626" : item.tier === "orange" ? "#d97706" : "#047857";
                          const badgeStyle =
                            item.tier === "red"
                              ? "background: #fee2e2; color: #991b1b; border: 1px solid #fca5a5;"
                              : item.tier === "orange"
                              ? "background: #fef3c7; color: #92400e; border: 1px solid #fcd34d;"
                              : "background: #d1fae5; color: #065f46; border: 1px solid #a7f3d0;";
                          const statusLabel =
                            item.tier === "red"
                              ? "⚠️ Under 70% (Action Required)"
                              : item.tier === "orange"
                              ? "⚡ 70%–90% (Progressing)"
                              : "✓ Above 90% (Target Met)";

                          return `
                        <tr style="border-bottom: 1px solid #e5e7eb;">
                          <td style="padding: 10px 14px; font-weight: 700; color: #111827;">${item.gradeLabel} - Section ${item.section}</td>
                          <td style="padding: 10px 14px; font-weight: 600; color: #1f2937;">
                            ${item.teacherName} ${item.subject ? `<span style="font-size: 10px; background: #f3f4f6; border: 1px solid #d1d5db; padding: 1px 6px; border-radius: 4px; color: #4b5563;">${item.subject}</span>` : ""}
                            ${item.phone ? `<div style="font-size: 11px; color: #6b7280; font-weight: 500; margin-top: 2px;">Ph: ${item.phone}</div>` : ""}
                          </td>
                          <td style="padding: 10px 14px; text-align: center; color: #4b5563;">${item.totalStrength}</td>
                          <td style="padding: 10px 14px; text-align: center; font-weight: 700; color: ${textColor};">${item.receivedCount}</td>
                          <td style="padding: 10px 14px; text-align: center;">
                            <span style="display: inline-block; padding: 3px 10px; border-radius: 9999px; font-size: 11px; font-weight: 700; ${badgeStyle}">
                              ${item.percentage}%
                            </span>
                          </td>
                          <td style="padding: 10px 14px; text-align: center; font-size: 11px; font-weight: 700; color: ${textColor};">
                            ${statusLabel}
                          </td>
                        </tr>`;
                        })
                        .join("");

                      const hmContact = rosterData.config.headmasterPhone ? ` &bull; Contact: <strong>${rosterData.config.headmasterPhone}</strong>` : "";

                      const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <title>${rosterData.config.schoolName} - Teachers &amp; Submission Coverage Report</title>
  <style>
    @page { size: A4 portrait; margin: 14mm; }
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; color: #1f2937; margin: 0; padding: 12px; }
    .header { border-bottom: 2px solid #1c1917; padding-bottom: 14px; margin-bottom: 16px; }
    .badge { display: inline-block; font-size: 10px; font-weight: 800; text-transform: uppercase; color: #7c5c3e; letter-spacing: 0.05em; margin-bottom: 4px; }
    .title { font-size: 20px; font-weight: 800; color: #111827; margin: 0 0 4px 0; }
    .subtitle { font-size: 13px; color: #4b5563; margin: 0 0 10px 0; font-weight: 500; }
    .meta-bar { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 10px; font-size: 12px; }
    .meta-item { background: #f5f1ec; padding: 6px 12px; border-radius: 8px; border: 1px solid #e0d6ca; }
    .meta-item strong { color: #111827; }
    .summary-cards { display: flex; gap: 12px; margin: 16px 0; }
    .card { flex: 1; padding: 12px 14px; border-radius: 8px; background: #fafaf9; border: 1px solid #e7e5e4; }
    .card-title { font-size: 10px; text-transform: uppercase; color: #78716c; font-weight: 700; letter-spacing: 0.05em; }
    .card-val { font-size: 18px; font-weight: 800; color: #1c1917; margin-top: 2px; }
    table { width: 100%; border-collapse: collapse; margin-top: 14px; font-size: 12px; }
    th { background: #f5f1ec; color: #44403c; text-align: left; padding: 10px 14px; font-weight: 700; text-transform: uppercase; font-size: 10px; letter-spacing: 0.05em; border-bottom: 2px solid #d6d3d1; }
    .footer { margin-top: 40px; padding-top: 16px; display: flex; justify-content: space-between; align-items: flex-end; font-size: 12px; color: #6b7280; }
    .sig-box { text-align: center; min-width: 240px; }
    .sig-line { border-top: 1px dashed #9ca3af; margin-top: 45px; padding-top: 6px; font-weight: 700; color: #111827; font-size: 12px; }
    .no-print { margin-bottom: 16px; }
    .btn { background: #1c1917; color: #fff; border: none; padding: 9px 18px; border-radius: 8px; font-weight: 700; cursor: pointer; font-size: 13px; }
    @media print { .no-print { display: none !important; } body { padding: 0; } }
  </style>
</head>
<body>
  <div class="no-print">
    <button class="btn" onclick="window.print()">🖨️ Print / Save as PDF</button>
  </div>

  <div class="header">
    <div class="badge">Wabi Career Guidance &bull; School Administration Diagnostic Report</div>
    <h1 class="title">${rosterData.config.schoolName} — Class Teachers &amp; Submission Coverage</h1>
    <div class="subtitle">Classes 8–10 Career Roadmap Submission &amp; Diagnostic Participation Coverage</div>
    <div class="meta-bar">
      <div class="meta-item">🏫 School: <strong>${rosterData.config.schoolName}</strong></div>
      <div class="meta-item">👤 Headmaster: <strong>${rosterData.config.headmasterName}</strong>${hmContact}</div>
      <div class="meta-item">📅 Generated: <strong>${dateStr}</strong></div>
      <div class="meta-item">🎯 Benchmark Targets: <strong>&lt;70% Red &bull; 70–90% Orange &bull; &gt;90% Green</strong></div>
    </div>
  </div>

  <div class="summary-cards">
    <div class="card">
      <div class="card-title">Total Enrolled (8th–10th)</div>
      <div class="card-val">${rosterData.totalEnrolled} Students</div>
    </div>
    <div class="card">
      <div class="card-title">Received Submissions</div>
      <div class="card-val" style="color: ${rosterData.overallTier === "red" ? "#dc2626" : rosterData.overallTier === "orange" ? "#d97706" : "#047857"};">
        ${rosterData.totalRosterReceived} (${rosterData.overallPercentage}%)
      </div>
    </div>
    <div class="card">
      <div class="card-title">Target Compliance</div>
      <div class="card-val" style="color: ${rosterData.belowThresholdCount > 0 ? "#dc2626" : rosterData.orangeCount > 0 ? "#d97706" : "#047857"};">
        ${rosterData.belowThresholdCount > 0 ? `${rosterData.belowThresholdCount} Section${rosterData.belowThresholdCount > 1 ? "s" : ""} &lt;70%` : "All Sections &ge; 70%"}
      </div>
    </div>
  </div>

  <table>
    <thead>
      <tr>
        <th>Class &amp; Section</th>
        <th>Class Teacher</th>
        <th style="text-align: center;">Total Strength</th>
        <th style="text-align: center;">Submissions</th>
        <th style="text-align: center;">Coverage %</th>
        <th style="text-align: center;">Status</th>
      </tr>
    </thead>
    <tbody>
      ${rowsHtml}
    </tbody>
  </table>

  <div class="footer">
    <div>
      <div style="font-weight: 700; color: #111827;">Wabi Career Guidance Portal</div>
      <div style="font-size: 11px; margin-top: 2px;">School: ${rosterData.config.schoolName} &bull; Headmaster: ${rosterData.config.headmasterName}</div>
    </div>
    <div class="sig-box">
      <div class="sig-line">
        ${rosterData.config.headmasterName}<br/>
        <span style="font-weight: 500; font-size: 11px; color: #4b5563;">Headmaster, ${rosterData.config.schoolName}</span>
      </div>
    </div>
  </div>
</body>
</html>`;

                      const printWindow = window.open("", "_blank");
                      if (printWindow) {
                        printWindow.document.write(html);
                        printWindow.document.close();
                        printWindow.onload = () => {
                          setTimeout(() => printWindow.print(), 250);
                        };
                      }
                    };

                    return (
                      <div className="space-y-6">
                        {/* Stats */}
                        <div className="grid grid-cols-2 gap-3">
                          <div className="rounded-2xl p-4" style={{ background: "#F0EBE1", border: "1px solid #DDD3C5" }}>
                            <div className="text-[11px] font-semibold text-stone-500 uppercase tracking-wider mb-1">Roadmap Submissions</div>
                            <div className="text-2xl font-extrabold text-stone-900">{submissions.length}</div>
                          </div>
                          <div className="rounded-2xl p-4" style={{ background: "#F0EBE1", border: "1px solid #DDD3C5" }}>
                            <div className="text-[11px] font-semibold text-stone-500 uppercase tracking-wider mb-1">Booking Requests</div>
                            <div className="text-2xl font-extrabold text-stone-900">{bookings.length}</div>
                          </div>
                        </div>

                        {/* ── TWO ACTION CARDS: 1. CAREER ANALYTICS, 2. CLASS TEACHERS & SCHOOL ROSTERS ── */}
                        <div className={`grid grid-cols-1 ${isKaranamRaviteja ? "lg:grid-cols-2" : ""} gap-3.5`}>
                          {/* Card 1: Career Analytics & Pie Charts */}
                          <div
                            className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3.5 p-4 sm:p-5 rounded-3xl border shadow-xs bg-white"
                            style={{ borderColor: "#E0D6CA" }}
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <div className="w-11 h-11 rounded-2xl bg-[#7C5C3E] text-white flex items-center justify-center shrink-0 shadow-xs">
                                <PieChart className="w-5 h-5" />
                              </div>
                              <div className="min-w-0">
                                <div className="text-sm font-black text-stone-900 truncate">
                                  Career Analytics &amp; Pie Charts
                                </div>
                                <p className="text-xs text-stone-500 font-medium mt-0.5 truncate">
                                  Most selected careers, class trends &amp; school stats
                                </p>
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={() => setIsAnalyticsModalOpen(true)}
                              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-extrabold bg-[#7C5C3E] text-white hover:bg-[#634830] transition-all cursor-pointer shadow-sm hover:scale-102 active:scale-98 shrink-0"
                            >
                              <span>View Analytics</span>
                              <ChevronRight className="w-3.5 h-3.5 text-[#C9A97A]" />
                            </button>
                          </div>

{/* Card 2: Single Unified Class Teachers & School Rosters Card (karanam-raviteja only) */}
                          {isKaranamRaviteja && (
                          <div
                            className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3.5 p-4 sm:p-5 rounded-3xl border shadow-xs bg-white"
                            style={{ borderColor: "#E0D6CA" }}
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <div className="w-11 h-11 rounded-2xl bg-stone-900 text-[#C9A97A] flex items-center justify-center shrink-0 shadow-xs">
                                <GraduationCap className="w-5 h-5" />
                              </div>
                              <div className="min-w-0">
                                <div className="text-sm font-black text-stone-900 truncate">
                                  Class Teachers &amp; School Rosters
                                </div>
                                <p className="text-xs text-stone-500 font-medium mt-0.5 truncate">
                                  Lingamparthi &bull; Jeddangi &bull; Yeleswaram (Girls) &bull; GHS Yeleswaram &bull; Tirumali &bull; Peddanapalli &bull; Vommangi &bull; Prathipadu &bull; Lampakalova &bull; Dharmavaram &bull; Received: <strong>{combinedReceived}</strong> / {combinedEnrolled} ({combinedOverallPct}%)
                                </p>
                              </div>
                            </div>

                            <div className="flex items-center gap-2 shrink-0 self-end sm:self-auto">
                              {combinedBelowThreshold > 0 ? (
                                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-[11px] font-black bg-rose-100 text-rose-800 border border-rose-300">
                                  <AlertTriangle className="w-3 h-3 text-rose-600 animate-pulse" />
                                  {combinedBelowThreshold} &lt;70%
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-[11px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
                                  <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                                  Target Met (&ge;70%)
                                </span>
                              )}

                              <button
                                type="button"
                                onClick={() => setIsRosterModalOpen(true)}
                                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-extrabold bg-stone-900 text-white hover:bg-stone-800 transition-all cursor-pointer shadow-sm hover:scale-102 active:scale-98"
                              >
                                <span>Roster</span>
                                <ChevronRight className="w-3.5 h-3.5 text-[#C9A97A]" />
                              </button>
                            </div>
                          </div>
                          )}
                        </div>

                        {/* ── DIALOG POPUP: CAREER ANALYTICS & PIE CHARTS ── */}
                        <Dialog open={isAnalyticsModalOpen} onOpenChange={setIsAnalyticsModalOpen}>
                          <DialogContent
                            className="max-w-4xl max-h-[92vh] flex flex-col p-0 rounded-3xl overflow-hidden border shadow-2xl bg-[#FAF8F5]"
                            style={{ borderColor: "#E0D6CA" }}
                          >
                            <div className="p-4 sm:p-6 overflow-y-auto flex-1">
                              <CareerAnalyticsView
                                submissions={submissions}
                                bookings={bookings}
                                onClose={() => setIsAnalyticsModalOpen(false)}
                                isModal={true}
                              />
                            </div>
                          </DialogContent>
                        </Dialog>

                        {/* ── DIALOG POPUP: VERTICALLY ALIGNED FOR MOBILE (karanam-raviteja only) ── */}
                        {isKaranamRaviteja && (
                        <Dialog open={isRosterModalOpen} onOpenChange={setIsRosterModalOpen}>
                          <DialogContent
                            showCloseButton={false}
                            className="max-w-xl max-h-[90vh] flex flex-col p-0 rounded-3xl overflow-hidden border shadow-2xl bg-[#FAF8F5]"
                            style={{ borderColor: "#E0D6CA" }}
                          >
                            {/* School Switcher Dropdown Bar */}
                            <div className="px-4 sm:px-5 py-3 bg-[#F0EBE1] border-b border-[#DDD3C5] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 shrink-0">
                              <div className="flex items-center gap-2.5 min-w-0 flex-1">
                                <div className="w-8 h-8 rounded-xl bg-stone-900 text-[#C9A97A] flex items-center justify-center shrink-0 shadow-2xs">
                                  <School className="w-4 h-4" />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <label htmlFor="school-roster-select" className="text-[10px] font-black uppercase tracking-wider text-stone-500 block mb-0.5">
                                    Select School Roster
                                  </label>
                                  <div className="relative">
                                    <select
                                      id="school-roster-select"
                                      value={activeRosterSchoolId}
                                      onChange={(e) => setActiveRosterSchoolId(e.target.value as SchoolRosterId)}
                                      className="w-full bg-white border border-[#DDD3C5] rounded-xl px-3 py-1.5 text-xs sm:text-sm font-extrabold text-stone-900 shadow-2xs focus:outline-none focus:ring-2 focus:ring-stone-900 cursor-pointer appearance-none pr-8"
                                    >
                                      <option value="lingamparthi">
                                        ZPHS Lingamparthi ({lingamparthiData.totalRosterReceived}/{lingamparthiData.totalEnrolled})
                                      </option>
                                      <option value="jeddangi">
                                        ZPHS Jeddangi Annavaram ({jeddangiData.totalRosterReceived}/{jeddangiData.totalEnrolled})
                                      </option>
                                      <option value="yeleswaram">
                                        ZPHS (Girls) Yeleswaram ({yeleswaramData.totalRosterReceived}/{yeleswaramData.totalEnrolled})
                                      </option>
                                      <option value="ghs_yeleswaram">
                                        GHS Yeleswaram ({ghsYeleswaramData.totalRosterReceived}/{ghsYeleswaramData.totalEnrolled})
                                      </option>
                                      <option value="tirumali">
                                        ZPHS Tirumali ({tirumaliData.totalRosterReceived}/{tirumaliData.totalEnrolled})
                                      </option>
                                      <option value="peddanapalli">
                                        ZPHS Peddanapalli ({peddanapalliData.totalRosterReceived}/{peddanapalliData.totalEnrolled})
                                      </option>
                                      <option value="vommangi">
                                        ZPHS Vommangi ({vommangiData.totalRosterReceived}/{vommangiData.totalEnrolled})
                                      </option>
                                      <option value="prathipadu">
                                        ZPHS Prathipadu ({prathipaduData.totalRosterReceived}/{prathipaduData.totalEnrolled})
                                      </option>
                                      <option value="lampakalova">
                                        ZPHS Lampakalova ({lampakalovaData.totalRosterReceived}/{lampakalovaData.totalEnrolled})
                                      </option>
                                      <option value="dharmavaram">
                                        ZPHS Dharmavaram ({dharmavaramData.totalRosterReceived}/{dharmavaramData.totalEnrolled})
                                      </option>
                                    </select>
                                    <ChevronDown className="w-4 h-4 text-stone-600 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                                  </div>
                                </div>
                              </div>

                              <div className="flex items-center gap-2 self-start sm:self-center shrink-0">
                                <span
                                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-black shadow-2xs border ${
                                    currentRosterData.overallTier === "red"
                                      ? "bg-rose-100 text-rose-800 border-rose-300"
                                      : currentRosterData.overallTier === "orange"
                                      ? "bg-amber-100 text-amber-800 border-amber-300"
                                      : "bg-emerald-100 text-emerald-800 border-emerald-300"
                                  }`}
                                >
                                  {currentRosterData.overallTier === "red" ? (
                                    <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />
                                  ) : currentRosterData.overallTier === "orange" ? (
                                    <TrendingUp className="w-3.5 h-3.5 text-amber-600" />
                                  ) : (
                                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                                  )}
                                  <span>{currentRosterData.totalRosterReceived} / {currentRosterData.totalEnrolled} ({currentRosterData.overallPercentage}%)</span>
                                </span>
                              </div>
                            </div>

                            {/* Top Header with Close/Cancel button and Print PDF option */}
                            <div className="p-4 sm:p-5 border-b border-stone-200 bg-white flex items-start justify-between gap-3 shrink-0">
                              <div>
                                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-stone-900 text-[#FAF8F5]">
                                    <GraduationCap className="w-3.5 h-3.5 text-[#C9A97A]" />
                                    {currentRosterData.config.badgeName} Roster
                                  </div>
                                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#E8DFD0] text-stone-900 border border-[#DDD3C5]">
                                    <UserCheck className="w-3 h-3 text-[#7C5C3E]" />
                                    Headmaster: <span className="font-black text-stone-900">{currentRosterData.config.headmasterName}</span>
                                    {currentRosterData.config.headmasterPhone && (
                                      <span className="text-[10px] text-stone-600 font-semibold ml-0.5">({currentRosterData.config.headmasterPhone})</span>
                                    )}
                                  </div>
                                </div>
                                <DialogTitle className="text-base sm:text-lg font-black text-stone-900">
                                  Class Teachers &amp; Submission Coverage
                                </DialogTitle>
                                <DialogDescription className="text-xs text-stone-500 font-medium mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1">
                                  <span>Classes 8–10 (Total Strength: <strong className="text-stone-900">{currentRosterData.totalEnrolled} students</strong>)</span>
                                  <span>&bull;</span>
                                  <span>Headmaster: <strong className="text-stone-900">{currentRosterData.config.headmasterName}</strong></span>
                                  <span>&bull;</span>
                                  <span>Targets: <span className="text-rose-600 font-bold">&lt;70% Red</span> &bull; <span className="text-amber-600 font-bold">70–90% Orange</span> &bull; <span className="text-emerald-700 font-bold">&gt;90% Green</span></span>
                                </DialogDescription>
                              </div>

                              <div className="flex items-center gap-2 shrink-0">
                                <button
                                  type="button"
                                  onClick={() => handlePrintRosterPDF(currentRosterData)}
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-stone-900 text-white hover:bg-stone-800 transition-all cursor-pointer shadow-xs hover:scale-102 active:scale-98"
                                  title="Print or Save PDF"
                                >
                                  <Printer className="w-3.5 h-3.5 text-[#C9A97A]" />
                                  <span>Print PDF</span>
                                </button>

                                <button
                                  type="button"
                                  onClick={() => setIsRosterModalOpen(false)}
                                  className="p-2 rounded-xl text-stone-500 hover:text-stone-900 bg-stone-100 hover:bg-stone-200 transition-colors cursor-pointer shrink-0"
                                  aria-label="Close"
                                >
                                  <X className="w-4 h-4" />
                                </button>
                              </div>
                            </div>

                            {/* Summary Status Strip */}
                            <div className="px-4 sm:px-5 py-2.5 bg-[#F0EBE1] border-b border-[#DDD3C5] flex items-center justify-between text-xs font-bold text-stone-700 shrink-0">
                              <span>
                                Received: <strong className="text-stone-900">{currentRosterData.totalRosterReceived}</strong> / {currentRosterData.totalEnrolled} ({currentRosterData.overallPercentage}%)
                              </span>
                              <div className="flex items-center gap-2">
                                {currentRosterData.belowThresholdCount > 0 && (
                                  <span className="text-rose-700 font-black flex items-center gap-1">
                                    <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />
                                    {currentRosterData.belowThresholdCount} &lt;70%
                                  </span>
                                )}
                                {currentRosterData.orangeCount > 0 && (
                                  <span className="text-amber-800 font-bold flex items-center gap-1">
                                    <TrendingUp className="w-3.5 h-3.5 text-amber-600" />
                                    {currentRosterData.orangeCount} (70–90%)
                                  </span>
                                )}
                                {currentRosterData.greenCount > 0 && (
                                  <span className="text-emerald-700 font-bold flex items-center gap-1">
                                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                                    {currentRosterData.greenCount} &gt;90%
                                  </span>
                                )}
                              </div>
                            </div>

                            {/* Vertically Aligned Scrollable List for Mobile & Desktop */}
                            <div className="p-4 sm:p-5 overflow-y-auto space-y-3 flex-1">
                              {currentRosterData.stats.map((item) => (
                                <div
                                  key={item.id}
                                  onClick={() => {
                                    const matchingSchoolOption =
                                      uniqueSchools.find((s) => s.toLowerCase() === currentRosterData.config.schoolName.toLowerCase()) ||
                                      uniqueSchools.find((s) => s.toLowerCase() === currentRosterData.config.badgeName.toLowerCase()) ||
                                      uniqueSchools.find((s) => currentRosterData.config.matchSchool(s)) ||
                                      "ALL";
                                    const matchingClass = uniqueClasses.find((c) => c.toLowerCase().includes(String(item.gradeNumber))) || `Class ${item.gradeNumber}`;
                                    setSchoolFilter(matchingSchoolOption);
                                    setClassFilter(matchingClass);
                                    setSectionFilter(item.section);
                                    setActiveTab("submissions");
                                    setIsRosterModalOpen(false);
                                  }}
                                  className={`p-3.5 rounded-2xl border transition-all cursor-pointer shadow-2xs hover:shadow-md ${
                                    item.tier === "red"
                                      ? "bg-rose-50/70 border-rose-300 hover:border-rose-400 hover:bg-rose-50"
                                      : item.tier === "orange"
                                      ? "bg-amber-50/60 border-amber-300 hover:border-amber-400 hover:bg-amber-50"
                                      : "bg-emerald-50/40 border-emerald-200 hover:border-emerald-300 hover:bg-emerald-50/70"
                                  }`}
                                >
                                  <div className="flex items-center justify-between gap-2 mb-1.5">
                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-lg text-xs font-black bg-stone-900 text-white tracking-wide">
                                      {item.gradeLabel} - Section {item.section}
                                    </span>

                                    {item.tier === "red" && (
                                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-black bg-rose-600 text-white shadow-2xs">
                                        <TrendingDown className="w-3 h-3" />
                                        {item.percentage}% (&lt;70%)
                                      </span>
                                    )}
                                    {item.tier === "orange" && (
                                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-black bg-amber-600 text-white shadow-2xs">
                                        <TrendingUp className="w-3 h-3" />
                                        {item.percentage}% (70–90%)
                                      </span>
                                    )}
                                    {item.tier === "green" && (
                                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-black bg-emerald-700 text-white shadow-2xs">
                                        <CheckCircle2 className="w-3 h-3" />
                                        {item.percentage}% (&gt;90%)
                                      </span>
                                    )}
                                  </div>

                                  {/* Teacher Name */}
                                  <div className="my-1.5">
                                    <div className="text-[10px] uppercase font-bold text-stone-500 tracking-wider">Class Teacher</div>
                                    <div
                                      className={`text-sm tracking-tight flex items-center gap-1.5 mt-0.5 ${
                                        item.tier === "red"
                                          ? "font-black text-rose-700"
                                          : item.tier === "orange"
                                          ? "font-extrabold text-amber-900"
                                          : "font-extrabold text-emerald-900"
                                      }`}
                                    >
                                      <UserCheck
                                        className={`w-4 h-4 shrink-0 ${
                                          item.tier === "red" ? "text-rose-600" : item.tier === "orange" ? "text-amber-600" : "text-emerald-600"
                                        }`}
                                      />
                                      <span className="truncate">{item.teacherName}</span>
                                       {item.subject && (
                                         <span className="text-[10px] font-bold text-stone-600 bg-stone-100 px-1.5 py-0.5 rounded border border-stone-200 shrink-0">
                                           {item.subject}
                                         </span>
                                       )}
                                       {item.phone && (
                                         <a
                                           href={`tel:${item.phone}`}
                                           onClick={(e) => e.stopPropagation()}
                                           className="inline-flex items-center gap-1 text-[11px] font-bold text-stone-600 hover:text-stone-900 bg-stone-100 hover:bg-stone-200 px-1.5 py-0.5 rounded transition-colors ml-1 shrink-0"
                                           title={`Call ${item.teacherName}: ${item.phone}`}
                                         >
                                           <Phone className="w-3 h-3 text-emerald-600" />
                                           <span>{item.phone}</span>
                                         </a>
                                       )}
                                      {item.tier === "red" && (
                                        <span className="ml-auto text-[10px] font-black uppercase tracking-wider text-rose-700 bg-rose-200/80 px-1.5 py-0.5 rounded border border-rose-300">
                                          Action Req. (&lt;70%)
                                        </span>
                                      )}
                                      {item.tier === "orange" && (
                                        <span className="ml-auto text-[10px] font-black uppercase tracking-wider text-amber-800 bg-amber-200/80 px-1.5 py-0.5 rounded border border-amber-300">
                                          Progressing (70–90%)
                                        </span>
                                      )}
                                      {item.tier === "green" && (
                                        <span className="ml-auto text-[10px] font-black uppercase tracking-wider text-emerald-800 bg-emerald-100 px-1.5 py-0.5 rounded border border-emerald-300">
                                          Target Met (&gt;90%)
                                        </span>
                                      )}
                                    </div>
                                  </div>

                                  {/* Submissions & Strength Count */}
                                  <div className="flex items-center justify-between text-xs text-stone-600 font-semibold mb-1.5 pt-1 border-t border-stone-100">
                                    <span>
                                      Submissions:{" "}
                                      <strong
                                        className={
                                          item.tier === "red"
                                            ? "text-rose-700 font-extrabold"
                                            : item.tier === "orange"
                                            ? "text-amber-700 font-extrabold"
                                            : "text-emerald-700 font-extrabold"
                                        }
                                      >
                                        {item.receivedCount}
                                      </strong>{" "}
                                      / {item.totalStrength} students
                                    </span>
                                    <span className="text-[11px] text-stone-400">Total: {item.totalStrength}</span>
                                  </div>

                                  {/* Progress Bar */}
                                  <div className="w-full bg-stone-200 h-2 rounded-full overflow-hidden">
                                    <div
                                      className={`h-full transition-all duration-500 rounded-full ${
                                        item.tier === "red" ? "bg-rose-500" : item.tier === "orange" ? "bg-amber-500" : "bg-emerald-600"
                                      }`}
                                      style={{ width: `${Math.min(100, item.percentage)}%` }}
                                    />
                                  </div>
                                </div>
                              ))}
                            </div>
                          </DialogContent>
                        </Dialog>
                        )}

                        {/* Tabs */}
                        <div className="flex gap-1 p-1 rounded-xl" style={{ background: "#E8DFD0" }}>
                          <button
                            onClick={() => {
                              setActiveTab("submissions");
                              setSchoolFilter("ALL");
                              setClassFilter("ALL");
                              setSectionFilter("ALL");
                            }}
                            className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                              activeTab === "submissions"
                                ? "bg-white shadow-sm text-stone-900"
                                : "text-stone-500 hover:text-stone-700"
                            }`}
                          >
                            <ClipboardList className="w-3.5 h-3.5" />
                            Roadmap Submissions ({submissions.length})
                          </button>
                          <button
                            onClick={() => {
                              setActiveTab("bookings");
                              setSchoolFilter("ALL");
                              setClassFilter("ALL");
                              setSectionFilter("ALL");
                            }}
                            className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                              activeTab === "bookings"
                                ? "bg-white shadow-sm text-stone-900"
                                : "text-stone-500 hover:text-stone-700"
                            }`}
                          >
                            <Calendar className="w-3.5 h-3.5" />
                            Booking Requests ({bookings.length})
                          </button>
                        </div>

                        {/* ── Filter Bar: School, Class, Section Dropdowns + Search Input ── */}
                        <div
                          className="flex flex-col gap-3 p-3.5 rounded-2xl border bg-white shadow-2xs"
                          style={{ borderColor: "#E0D6CA" }}
                        >
                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                            {/* School Dropdown */}
                            <div
                              className="flex items-center gap-2 px-3 py-2 rounded-xl border bg-stone-50 min-w-0"
                              style={{ borderColor: "#DDD3C5" }}
                            >
                              <School className="w-4 h-4 text-[#7C5C3E] shrink-0" />
                              <select
                                value={schoolFilter}
                                onChange={(e) => setSchoolFilter(e.target.value)}
                                className="w-full bg-transparent text-xs font-bold text-stone-900 focus:outline-none cursor-pointer truncate"
                              >
                                <option value="ALL">All Schools</option>
                                {uniqueSchools.map((sch) => (
                                  <option key={sch} value={sch}>
                                    {sch} ({schoolCounts[sch] || 0})
                                  </option>
                                ))}
                              </select>
                            </div>

                            {/* Class Dropdown */}
                            <div
                              className="flex items-center gap-2 px-3 py-2 rounded-xl border bg-stone-50 min-w-0"
                              style={{ borderColor: "#DDD3C5" }}
                            >
                              <GraduationCap className="w-4 h-4 text-[#7C5C3E] shrink-0" />
                              <select
                                value={classFilter}
                                onChange={(e) => setClassFilter(e.target.value)}
                                className="w-full bg-transparent text-xs font-bold text-stone-900 focus:outline-none cursor-pointer truncate"
                              >
                                <option value="ALL">All Classes</option>
                                {uniqueClasses.map((cls) => (
                                  <option key={cls} value={cls}>
                                    {cls}
                                  </option>
                                ))}
                              </select>
                            </div>

                            {/* Section Dropdown (customisation + data) */}
                            <div
                              className="flex items-center gap-2 px-3 py-2 rounded-xl border bg-stone-50 min-w-0"
                              style={{ borderColor: "#DDD3C5" }}
                            >
                              <Users className="w-4 h-4 text-[#7C5C3E] shrink-0" />
                              <select
                                value={sectionFilter}
                                onChange={(e) => setSectionFilter(e.target.value)}
                                className="w-full bg-transparent text-xs font-bold text-stone-900 focus:outline-none cursor-pointer truncate"
                              >
                                <option value="ALL">All Sections</option>
                                {uniqueSections.map((sec) => (
                                  <option key={sec} value={sec}>
                                    Section {sec}
                                  </option>
                                ))}
                              </select>
                            </div>

                            {/* Search Input */}
                            <div className="relative min-w-0">
                              <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                              <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search name, phone..."
                                className="w-full h-9 pl-8 pr-8 text-xs rounded-xl border bg-stone-50 font-medium text-stone-800 placeholder:text-stone-400 focus:outline-none focus:bg-white transition-colors"
                                style={{ borderColor: "#DDD3C5" }}
                              />
                              {searchQuery && (
                                <button
                                  onClick={() => setSearchQuery("")}
                                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 cursor-pointer"
                                >
                                  <X className="w-3.5 h-3.5" />
                                </button>
                              )}
                            </div>
                          </div>

                          {/* Filter Status & Reset */}
                          {hasActiveFilters && (
                            <div className="flex items-center justify-between pt-1 border-t border-stone-100">
                              <span className="text-[11px] font-bold text-stone-600 bg-stone-100 px-2.5 py-1 rounded-lg border border-stone-200">
                                Showing {currentDisplayed.length} of {activeList.length} matching students
                              </span>
                              <button
                                onClick={() => {
                                  setSchoolFilter("ALL");
                                  setClassFilter("ALL");
                                  setSectionFilter("ALL");
                                  setSearchQuery("");
                                }}
                                className="flex items-center gap-1 text-[11px] font-bold text-rose-600 hover:text-rose-800 transition-colors cursor-pointer px-2 py-1 rounded-lg hover:bg-rose-50"
                              >
                                <X className="w-3 h-3" />
                                Reset all filters
                              </button>
                            </div>
                          )}
                        </div>

                        {/* Data Table */}
                        {loading ? (
                          <div className="py-16 text-center text-sm text-stone-400 font-semibold">Loading data...</div>
                        ) : activeTab === "submissions" ? (
                          /* ── SUBMISSIONS TABLE ── */
                          submissions.length === 0 ? (
                            <div className="py-16 text-center rounded-2xl border" style={{ background: "#F5F1EC", borderColor: "#E0D6CA" }}>
                              <Users className="w-10 h-10 mx-auto text-stone-300 mb-3" />
                              <p className="text-sm font-bold text-stone-500">No submissions found</p>
                              <p className="text-xs text-stone-400 mt-1">
                                Share your referral link <code className="bg-stone-100 px-1.5 py-0.5 rounded text-[11px] font-mono">/roadmap/{username}</code> to start receiving submissions.
                              </p>
                            </div>
                          ) : displayedSubmissions.length === 0 ? (
                            <div className="py-12 text-center rounded-2xl border bg-white" style={{ borderColor: "#E0D6CA" }}>
                              <School className="w-8 h-8 mx-auto text-stone-300 mb-2" />
                              <p className="text-xs font-bold text-stone-600">No submissions match the current school / search filter</p>
                              <button
                                onClick={() => { setSchoolFilter("ALL"); setSearchQuery(""); }}
                                className="mt-2 text-xs text-blue-600 hover:underline font-bold cursor-pointer"
                              >
                                Clear filters
                              </button>
                            </div>
                          ) : (
                            <div className="rounded-2xl border overflow-hidden" style={{ borderColor: "#E0D6CA" }}>
                              <div className="overflow-x-auto">
                                <table className="w-full text-xs">
                                  <thead>
                                    <tr style={{ background: "#F0EBE1" }}>
                                      <th className="text-left px-3 py-2.5 font-bold text-stone-600 uppercase tracking-wider text-[10px]">#</th>
                                      <th className="text-left px-3 py-2.5 font-bold text-stone-600 uppercase tracking-wider text-[10px]">Student Name</th>
                                      <th className="text-left px-3 py-2.5 font-bold text-stone-600 uppercase tracking-wider text-[10px]">Phone</th>
                                      <th className="text-left px-3 py-2.5 font-bold text-stone-600 uppercase tracking-wider text-[10px]">Class</th>
                                      <th className="text-left px-3 py-2.5 font-bold text-stone-600 uppercase tracking-wider text-[10px]">Section</th>
                                      <th className="text-left px-3 py-2.5 font-bold text-stone-600 uppercase tracking-wider text-[10px]">School</th>
                                      <th className="text-left px-3 py-2.5 font-bold text-stone-600 uppercase tracking-wider text-[10px]">Location</th>
                                      <th className="text-left px-3 py-2.5 font-bold text-stone-600 uppercase tracking-wider text-[10px]">Career Opted</th>
                                      <th className="text-left px-3 py-2.5 font-bold text-stone-600 uppercase tracking-wider text-[10px]">Date</th>
                                    </tr>
                                  </thead>
                                  <tbody>
                                    {displayedSubmissions.map((row, i) => (
                                      <tr
                                        key={row.id}
                                        className="border-t hover:bg-stone-50/50 transition-colors"
                                        style={{ borderColor: "#E8DFD0" }}
                                      >
                                        <td className="px-3 py-2.5 font-mono text-stone-400">{i + 1}</td>
                                        <td className="px-3 py-2.5 font-bold text-stone-900">{row.student_name || "—"}</td>
                                        <td className="px-3 py-2.5 text-stone-700">{row.student_phone || "—"}</td>
                                        <td className="px-3 py-2.5 text-stone-700">{row.student_class || "—"}</td>
                                        <td className="px-3 py-2.5 text-stone-700 font-medium">{row.student_section || "—"}</td>
                                        <td className="px-3 py-2.5 text-stone-700 whitespace-normal break-words leading-relaxed min-w-[140px] max-w-[240px]">{row.student_school || "—"}</td>
                                        <td className="px-3 py-2.5 text-stone-700 whitespace-normal break-words leading-relaxed min-w-[120px] max-w-[200px]">{row.student_location || "—"}</td>
                                        <td className="px-3 py-2.5">
                                          <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-bold" style={{ background: "#E8DFD0", color: "#7C5C3E" }}>
                                            {row.career_opted || "—"}
                                          </span>
                                        </td>
                                        <td className="px-3 py-2.5 text-stone-400 text-[10px] whitespace-nowrap">{formatDate(row.created_at)}</td>
                                      </tr>
                                    ))}
                                  </tbody>
                                </table>
                              </div>
                            </div>
                          )
                        ) : (
                          /* ── BOOKINGS TABLE ── */
                          bookings.length === 0 ? (
                            <div className="py-16 text-center rounded-2xl border" style={{ background: "#F5F1EC", borderColor: "#E0D6CA" }}>
                              <Calendar className="w-10 h-10 mx-auto text-stone-300 mb-3" />
                              <p className="text-sm font-bold text-stone-500">No booking requests found</p>
                              <p className="text-xs text-stone-400 mt-1">
                                Booking requests from students using your link will appear here.
                              </p>
                            </div>
                          ) : displayedBookings.length === 0 ? (
                            <div className="py-12 text-center rounded-2xl border bg-white" style={{ borderColor: "#E0D6CA" }}>
                              <School className="w-8 h-8 mx-auto text-stone-300 mb-2" />
                              <p className="text-xs font-bold text-stone-600">No booking requests match the current school / search filter</p>
                              <button
                                onClick={() => { setSchoolFilter("ALL"); setSearchQuery(""); }}
                                className="mt-2 text-xs text-blue-600 hover:underline font-bold cursor-pointer"
                              >
                                Clear filters
                              </button>
                            </div>
                          ) : (
                            <div className="rounded-2xl border overflow-hidden" style={{ borderColor: "#E0D6CA" }}>
                              <div className="overflow-x-auto">
                                <table className="w-full text-xs">
                                  <thead>
                                    <tr style={{ background: "#F0EBE1" }}>
                                      <th className="text-left px-3 py-2.5 font-bold text-stone-600 uppercase tracking-wider text-[10px]">#</th>
                                      <th className="text-left px-3 py-2.5 font-bold text-stone-600 uppercase tracking-wider text-[10px]">Student Name</th>
                                      <th className="text-left px-3 py-2.5 font-bold text-stone-600 uppercase tracking-wider text-[10px]">Phone</th>
                                      <th className="text-left px-3 py-2.5 font-bold text-stone-600 uppercase tracking-wider text-[10px]">Class</th>
                                      <th className="text-left px-3 py-2.5 font-bold text-stone-600 uppercase tracking-wider text-[10px]">School</th>
                                      <th className="text-left px-3 py-2.5 font-bold text-stone-600 uppercase tracking-wider text-[10px]">Location</th>
                                      <th className="text-left px-3 py-2.5 font-bold text-stone-600 uppercase tracking-wider text-[10px]">Career Opted</th>
                                      <th className="text-left px-3 py-2.5 font-bold text-stone-600 uppercase tracking-wider text-[10px]">Query</th>
                                      <th className="text-left px-3 py-2.5 font-bold text-stone-600 uppercase tracking-wider text-[10px]">Date</th>
                                    </tr>
                                  </thead>
                                  <tbody>
                                    {displayedBookings.map((row, i) => (
                                      <tr
                                        key={row.id}
                                        className="border-t hover:bg-stone-50/50 transition-colors"
                                        style={{ borderColor: "#E8DFD0" }}
                                      >
                                        <td className="px-3 py-2.5 font-mono text-stone-400">{i + 1}</td>
                                        <td className="px-3 py-2.5 font-bold text-stone-900">{row.student_name || "—"}</td>
                                        <td className="px-3 py-2.5 text-stone-700">{row.student_phone || "—"}</td>
                                        <td className="px-3 py-2.5 text-stone-700">{row.student_class || "—"}</td>
                                        <td className="px-3 py-2.5 text-stone-700 whitespace-normal break-words leading-relaxed min-w-[140px] max-w-[240px]">{row.student_school || "—"}</td>
                                        <td className="px-3 py-2.5 text-stone-700 whitespace-normal break-words leading-relaxed min-w-[120px] max-w-[200px]">{row.student_location || "—"}</td>
                                        <td className="px-3 py-2.5">
                                          {row.career_opted ? (
                                            <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-bold" style={{ background: "#E8DFD0", color: "#7C5C3E" }}>
                                              {row.career_opted}
                                            </span>
                                          ) : (
                                            <span className="text-stone-400">—</span>
                                          )}
                                        </td>
                                        <td className="px-3 py-2.5 text-stone-700 min-w-[180px] max-w-[400px] whitespace-normal break-words leading-relaxed">
                                          {row.query_description || "—"}
                                        </td>
                                        <td className="px-3 py-2.5 text-stone-400 text-[10px] whitespace-nowrap">{formatDate(row.created_at)}</td>
                                      </tr>
                                    ))}
                                  </tbody>
                                </table>
                              </div>
                            </div>
                          )
                        )}
                      </div>
                    );
                  })()}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* ─── FOOTER ───────────────────────────────────────────────────────── */}
      <footer style={{ borderTop: "1px solid #E0D6CA", background: "#F0EBE1" }}>
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-6 space-y-4 text-xs font-semibold text-stone-500">
          <ContactUsSection variant="warm" />
          <div className="pt-3 border-t border-[#E0D6CA] text-center">
            <span>© {new Date().getFullYear()} Wabi Resolutions &amp; Career Guidance</span>
          </div>
        </div>
      </footer>

      {/* ─── RESET PASSWORD DIALOG ─── */}
      <Dialog open={isResetPasswordOpen} onOpenChange={setIsResetPasswordOpen}>
        <DialogContent className="sm:max-w-md rounded-2xl" style={{ background: "#FAF8F5" }}>
          <DialogHeader>
            <DialogTitle className="text-lg font-extrabold text-stone-900">Reset Password</DialogTitle>
            <DialogDescription className="text-xs text-stone-500">
              Change password for counsellor <code className="font-mono bg-stone-100 px-1 py-0.5 rounded text-[11px] text-[#7C5C3E] font-bold">{username || "your account"}</code>
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleResetPassword} className="space-y-3 mt-2">
            {resetError && (
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs font-medium">
                <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                <span>{resetError}</span>
              </div>
            )}
            {resetSuccess && (
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-green-50 border border-green-200 text-green-800 text-xs font-medium">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                <span>Password updated and encrypted with bcrypt successfully!</span>
              </div>
            )}

            <div className="space-y-1">
              <label className="text-xs font-bold text-stone-700">Current Password</label>
              <div className="relative">
                <Input
                  type={showResetOld ? "text" : "password"}
                  value={resetOldPassword}
                  onChange={(e) => setResetOldPassword(e.target.value)}
                  placeholder="Enter current password"
                  className="h-10 rounded-xl border-stone-300 text-sm pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowResetOld(!showResetOld)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 cursor-pointer"
                >
                  {showResetOld ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-stone-700">New Password</label>
              <div className="relative">
                <Input
                  type={showResetNew ? "text" : "password"}
                  value={resetNewPassword}
                  onChange={(e) => setResetNewPassword(e.target.value)}
                  placeholder="Enter new password (min 6 characters)"
                  className="h-10 rounded-xl border-stone-300 text-sm pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowResetNew(!showResetNew)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 cursor-pointer"
                >
                  {showResetNew ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-stone-700">Confirm New Password</label>
              <Input
                type="password"
                value={resetConfirmPassword}
                onChange={(e) => setResetConfirmPassword(e.target.value)}
                placeholder="Re-enter new password"
                className="h-10 rounded-xl border-stone-300 text-sm"
              />
            </div>

            <div className="flex gap-2 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsResetPasswordOpen(false)}
                className="flex-1 h-10 rounded-xl text-xs font-bold cursor-pointer"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isResetting}
                className="flex-1 h-10 rounded-xl text-xs font-bold cursor-pointer"
                style={{ background: "#1C1917", color: "#FAF8F5" }}
              >
                {isResetting ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 mr-1.5 animate-spin" />
                    Updating...
                  </>
                ) : (
                  <>
                    <Lock className="w-3.5 h-3.5 mr-1.5" />
                    Save Password
                  </>
                )}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </main>
  );
};

export default CounsellorDashboard;
