import React from "react";
import { Phone } from "lucide-react";

export const CONTACT_PEOPLE = [
  {
    name: "Neeli Sivasai",
    role: "Ex- Oracle Engineer, NIT Agartala Graduate",
    phone: "9701358146",
  },
  {
    name: "KJD Raviteja",
    role: "IIM Visakhapatnam",
    phone: "9110392014",
  },
] as const;

interface ContactUsSectionProps {
  variant?: "warm" | "light" | "dark";
  withWrapperFooter?: boolean;
  className?: string;
}

export const ContactUsSection: React.FC<ContactUsSectionProps> = ({
  variant = "warm",
  withWrapperFooter = false,
  className = "",
}) => {
  const isDark = variant === "dark";
  const isWarm = variant === "warm";

  const cardClasses = isDark
    ? "bg-[#163B63]/70 border-[#285380] text-white"
    : isWarm
    ? "bg-[#F8FAFC] border-slate-200 text-slate-900"
    : "bg-[#F8FAFC] border-slate-200 text-slate-900";

  const roleClasses = isDark
    ? "text-sky-200/80"
    : isWarm
    ? "text-slate-600"
    : "text-slate-600";

  const phoneClasses = isDark
    ? "text-[#5EEAD4] hover:text-teal-200"
    : "text-[#0D9488] hover:text-[#0F766E]";

  const headingClasses = isDark
    ? "text-sky-200/90"
    : isWarm
    ? "text-[#0D4F80]"
    : "text-slate-500";

  const content = (
    <div className={`space-y-2.5 ${className}`}>
      <div
        className={`text-[11px] font-black uppercase tracking-widest ${headingClasses}`}
      >
        Contact Us
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {CONTACT_PEOPLE.map((person) => (
          <div
            key={person.phone}
            className={`rounded-xl border px-3.5 py-2.5 flex items-center justify-between gap-3 ${cardClasses}`}
          >
            <div className="min-w-0">
              <div className="text-xs sm:text-sm font-extrabold leading-tight truncate">
                {person.name}
              </div>
              <div className={`text-[11px] font-medium mt-0.5 truncate ${roleClasses}`}>
                {person.role}
              </div>
            </div>
            <a
              href={`tel:${person.phone}`}
              className={`inline-flex items-center gap-1.5 text-xs font-black whitespace-nowrap shrink-0 ${phoneClasses}`}
            >
              <Phone className="w-3.5 h-3.5 shrink-0" />
              <span>{person.phone}</span>
            </a>
          </div>
        ))}
      </div>
    </div>
  );

  if (!withWrapperFooter) {
    return content;
  }

  return (
    <footer
      className={`mt-auto print:hidden no-print ${
        isDark
          ? "bg-[#0F2B4A] text-white border-t border-[#1E446E]"
          : isWarm
          ? "bg-white border-t border-slate-200"
          : "bg-white border-t border-slate-200"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-6 space-y-4">
        {content}
        <div
          className={`pt-3 border-t text-center text-[11px] font-semibold ${
            isDark
              ? "border-[#1E446E] text-sky-200/75"
              : isWarm
              ? "border-slate-200/80 text-slate-500"
              : "border-slate-200 text-slate-500"
          }`}
        >
          © {new Date().getFullYear()} Wabi Resolutions &amp; Career Guidance
        </div>
      </div>
    </footer>
  );
};
