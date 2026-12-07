import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { DEFAULT_CAREER_OPTIONS } from "@/lib/roadmap-data";
import {
  FileText,
  Sparkles,
  Search,
  ExternalLink,
  ArrowRight,
  Eye,
  CheckCircle,
  X,
  Printer,
  Users,
} from "lucide-react";
import { fetchStudentProfilesFromSupabase } from "@/lib/supabase";
import { DiagnosticReportModal } from "./DiagnosticReportModal";

export const DetailedReportsView = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [previewFile, setPreviewFile] = useState<string | null>(null);
  const [previewTitle, setPreviewTitle] = useState<string>("");
  const [savedProfiles, setSavedProfiles] = useState<any[]>([]);
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [selectedProfileForModal, setSelectedProfileForModal] = useState<any | null>(null);

  const handleReportSaved = (updatedProfile: any) => {
    setSavedProfiles((prev) =>
      prev.map((p) => (p.id === updatedProfile.id ? { ...p, ...updatedProfile } : p))
    );
  };

  useEffect(() => {
    fetchStudentProfilesFromSupabase().then((profiles) => {
      if (profiles && profiles.length > 0) {
        setSavedProfiles(profiles);
      }
    });
  }, []);

  const filteredOptions = DEFAULT_CAREER_OPTIONS.filter((opt) =>
    opt.label.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const openPreview = (file: string, title: string) => {
    setPreviewFile(`/career-format/${file}`);
    setPreviewTitle(title);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner / Assessment Launcher */}
      <div
        className="rounded-3xl p-6 sm:p-8 text-slate-900 shadow-sm border border-[#D6E6F5] bg-[#EEF5FA] relative overflow-hidden"
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#0F2B4A] text-white">
              <Sparkles className="w-3.5 h-3.5 text-[#5EEAD4]" />
              In-Depth AI Career Diagnostics
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">Detailed Report of Career</h2>
            <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
              Launch a full multi-dimensional student psychometric assessment or inspect our {DEFAULT_CAREER_OPTIONS.length} comprehensive Four-Circles career blueprints covering passion, natural stream fit, market viability, and backup plans.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 shrink-0">
            <button
              onClick={() => {
                setSelectedProfileForModal(savedProfiles[0] || null);
                setReportModalOpen(true);
              }}
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl font-bold text-xs sm:text-sm transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 cursor-pointer bg-[#0F2B4A] text-white hover:bg-[#163B63]"
            >
              <Users className="w-4 h-4 text-[#5EEAD4]" />
              <span>Report from Saved Profile</span>
            </button>

            <button
              onClick={() => navigate("/form")}
              className="inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-2xl font-bold text-xs sm:text-sm transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 cursor-pointer border border-slate-200 bg-white text-slate-900 hover:bg-slate-50"
            >
              <Sparkles className="w-4 h-4 text-[#0D4F80]" />
              <span>Generate Full Student Report</span>
              <ArrowRight className="w-4 h-4 ml-0.5 opacity-60" />
            </button>
          </div>
        </div>
      </div>

      {/* Blueprints Library Search */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
              Browse 4-Circles Career Blueprints ({DEFAULT_CAREER_OPTIONS.length})
            </h3>
            <p className="text-xs text-slate-500 font-medium">
              Click any career card below to inspect the complete full-length blueprint report.
            </p>
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search career blueprint..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full h-10 pl-9 pr-3 text-xs rounded-xl border border-slate-200 bg-white font-medium focus:ring-2 focus:ring-[#0D4F80] outline-none"
            />
          </div>
        </div>

        {/* Career Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
          {filteredOptions.map((opt) => (
            <div
              key={opt.id}
              onClick={() => openPreview(opt.file, opt.label)}
              className="group p-4 rounded-2xl border border-slate-200 bg-white hover:bg-[#F8FAFC] hover:border-[#0D4F80]/40 transition-all cursor-pointer shadow-2xs hover:shadow hover:-translate-y-0.5 flex items-center justify-between"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="text-2xl shrink-0 p-2 rounded-xl bg-[#EEF5FA] border border-[#D6E6F5] group-hover:scale-110 transition-transform">
                  {opt.icon}
                </span>
                <div className="min-w-0">
                  <h4 className="font-extrabold text-xs sm:text-sm text-slate-900 truncate group-hover:text-[#0D4F80] transition-colors">
                    {opt.label}
                  </h4>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mt-0.5">
                    4-Circles Report
                  </span>
                </div>
              </div>

              <div className="p-2 rounded-xl bg-slate-100 group-hover:bg-[#0F2B4A] group-hover:text-[#5EEAD4] transition-colors text-slate-600">
                <Eye className="w-4 h-4" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Embedded Report Preview Modal */}
      {previewFile && (
        <div className="fixed inset-0 z-50 bg-[#0F2B4A]/60 backdrop-blur-xs flex items-center justify-center p-2 sm:p-6 animate-in fade-in duration-150">
          <div className="bg-white w-full max-w-5xl h-[92vh] rounded-3xl shadow-2xl flex flex-col overflow-hidden border border-slate-200">
            {/* Modal Header */}
            <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between bg-[#F8FAFC]">
              <div className="flex items-center gap-2.5">
                <FileText className="w-4 h-4 text-[#0D4F80]" />
                <span className="font-extrabold text-sm text-slate-900">
                  {previewTitle} — Detailed Career Blueprint
                </span>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={previewFile}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-xs font-bold text-slate-700 shadow-2xs"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Open Full Tab</span>
                </a>
                <button
                  onClick={() => setPreviewFile(null)}
                  className="p-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Iframe Viewer */}
            <div className="flex-1 w-full bg-slate-100 overflow-hidden">
              <iframe
                src={previewFile}
                title={previewTitle}
                className="w-full h-full border-0"
              />
            </div>
          </div>
        </div>
      )}

      <DiagnosticReportModal
        isOpen={reportModalOpen}
        onClose={() => setReportModalOpen(false)}
        profile={selectedProfileForModal}
        savedProfiles={savedProfiles}
        onReportSaved={handleReportSaved}
      />
    </div>
  );
};
