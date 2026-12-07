import { cn } from "@/lib/utils";
import { interestOptions } from "@/lib/career-data";

export const InterestGrid = ({ selected, onChange, labelsMap }: { selected: string[]; onChange: (n: string[]) => void; labelsMap?: Record<string, string> }) => {
  const toggle = (name: string) => {
    onChange(selected.includes(name) ? selected.filter((s) => s !== name) : [...selected, name]);
  };
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5 sm:gap-3">
      {interestOptions.map((it) => {
        const active = selected.includes(it.name);
        const displayName = labelsMap?.[it.name] || it.name;
        return (
          <button
            key={it.name}
            type="button"
            onClick={() => toggle(it.name)}
            className={cn(
              "group relative p-3 sm:p-4 rounded-xl sm:rounded-2xl border-2 text-left transition-all hover:-translate-y-0.5 active:scale-95 touch-manipulation",
              active
                ? "border-[#0D4F80] bg-[#EEF5FA] text-[#0F2B4A] shadow-sm"
                : "border-slate-200 bg-white hover:border-[#0D4F80]/50 shadow-none text-slate-800"
            )}
          >
            <div className="text-xl sm:text-2xl mb-1 sm:mb-1.5">{it.icon}</div>
            <div className={cn("text-xs sm:text-sm font-semibold leading-tight break-words", active ? "text-[#0F2B4A]" : "text-slate-800")}>{displayName}</div>
            {active && (
              <div className="absolute top-2 right-2 sm:top-2.5 sm:right-2.5 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-[#0F2B4A] flex items-center justify-center text-[#5EEAD4] text-[10px] sm:text-xs font-semibold">✓</div>
            )}
          </button>
        );
      })}
    </div>
  );
};

