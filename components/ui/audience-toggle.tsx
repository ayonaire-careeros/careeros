"use client";

import { cn } from "@/lib/utils";
import type { Audience } from "@/types/home";

interface AudienceToggleProps {
  value: Audience;
  onChange: (value: Audience) => void;
  labels: [string, string];
  // Accessible name for the group
  label: string;
  tone?: "light" | "dark";
  className?: string;
}

// Two-option pill toggle with a sliding highlight
export const AudienceToggle = ({
  value,
  onChange,
  labels,
  label,
  tone = "light",
  className,
}: AudienceToggleProps) => {
  const dark = tone === "dark";
  const options: Audience[] = ["employer", "candidate"];
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={cn(
        "relative flex rounded-[30px] border p-[5px]",
        dark ? "border-white/18 bg-white/8" : "bg-cream border-line",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "tg-pill absolute top-[5px] bottom-[5px] left-[5px] z-0 w-[calc(50%-5px)] rounded-[25px]",
          dark ? "bg-yellow" : "bg-green",
          value === "candidate" && "[transform:translateX(100%)]",
        )}
      />
      {options.map((option, i) => {
        const on = value === option;
        return (
          <button
            key={option}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => onChange(option)}
            className={cn(
              "relative z-10 flex-1 cursor-pointer rounded-[25px] px-2 py-[13px] text-center text-[15px] leading-[1.25] transition-colors duration-400 outline-none focus-visible:ring-2 sm:px-[22px] sm:whitespace-nowrap",
              dark ? "focus-visible:ring-yellow" : "focus-visible:ring-green",
              on
                ? cn("font-semibold", dark ? "text-green" : "text-white")
                : cn("font-medium", dark ? "text-[#E6EEE9]" : "text-green"),
            )}
          >
            {labels[i]}
          </button>
        );
      })}
    </div>
  );
};
