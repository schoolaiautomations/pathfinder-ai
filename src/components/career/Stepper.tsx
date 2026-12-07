import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

type StepperProps = {
  current: number;
  steps?: string[];
  stepTitleText?: string;
  percentText?: string;
};

export const Stepper = ({ current, steps = ["Basics", "Education", "Interests", "Skills", "Preferences", "Review"], stepTitleText, percentText }: StepperProps) => {
  const progress = (current / (steps.length - 1)) * 100;
  const titleStr = stepTitleText ? stepTitleText.replace("{current}", String(current + 1)).replace("{total}", String(steps.length)) : `Step ${current + 1} of ${steps.length}`;
  const percentStr = percentText ? percentText.replace("{percent}", String(Math.round(progress))) : `${Math.round(progress)}% complete`;

  return (
    <div className="w-full">
      <div className="flex justify-between mb-3 text-xs sm:text-sm font-medium text-slate-500">
        <span>{titleStr}</span>
        <span className="text-[#0D4F80] font-semibold">{percentStr}</span>
      </div>
      <div className="relative h-2 bg-slate-100 rounded-full overflow-hidden border border-slate-200/70">
        <div className="absolute inset-y-0 left-0 bg-[#0D9488] rounded-full transition-smooth" style={{ width: `${progress}%` }} />
      </div>
      <div className="hidden md:flex justify-between mt-4">
        {steps.map((label, i) => {
          const done = i < current;
          const active = i === current;
          return (
            <div key={label} className="flex flex-col items-center gap-2 flex-1">
              <div className={cn(
                "w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold transition-smooth",
                done && "bg-[#0D9488] text-white shadow-sm",
                active && "bg-[#0F2B4A] text-[#5EEAD4] shadow-md scale-110 ring-2 ring-[#0D4F80]/30 ring-offset-2",
                !done && !active && "bg-slate-100 text-slate-400 border border-slate-200"
              )}>
                {done ? <Check className="w-4 h-4" /> : i + 1}
              </div>
              <span className={cn("text-xs font-medium text-center", active ? "text-[#0F2B4A] font-semibold" : "text-slate-500")}>{label}</span>
            </div>
          );
        })}
      </div>
      <div className="md:hidden mt-2 text-center text-sm font-semibold text-[#0F2B4A]">{steps[current]}</div>
    </div>
  );
};

