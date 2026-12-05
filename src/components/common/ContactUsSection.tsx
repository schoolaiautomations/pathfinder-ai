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
    ? "bg-stone-800/80 border-stone-700 text-stone-100"
    : isWarm
    ? "bg-[#FAF8F5] border-[#E0D6CA] text-stone-900"
    : "bg-stone-50 border-stone-200 text-stone-900";

  const roleClasses = isDark
    ? "text-stone-300"
    : isWarm
    ? "text-[#6B5E53]"
    : "text-stone-600";

  const phoneClasses = isDark
    ? "text-emerald-400 hover:text-emerald-300"
    : "text-emerald-700 hover:text-emerald-800";

  const headingClasses = isDark
    ? "text-stone-300"
    : isWarm
    ? "text-[#7C6C62]"
    : "text-stone-500";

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
          ? "bg-[#1C1917] text-[#FAF8F5] border-t border-stone-800"
          : isWarm
          ? "bg-[#F0EBE1] border-t border-[#E0D6CA]"
          : "bg-white border-t border-stone-200"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-6 space-y-4">
        {content}
        <div
          className={`pt-3 border-t text-center text-[11px] font-semibold ${
            isDark
              ? "border-stone-800 text-stone-400"
              : isWarm
              ? "border-[#E0D6CA] text-[#7C6C62]"
              : "border-stone-200 text-stone-500"
          }`}
        >
          © {new Date().getFullYear()} Wabi Resolutions &amp; Career Guidance
        </div>
      </div>
    </footer>
  );
};
