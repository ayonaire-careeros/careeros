import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface MarqueeProps {
  items: ReactNode[];
  // Seconds for one full loop
  duration?: number;
  className?: string;
  // Accessible name for the list; the duplicate copy is hidden from assistive tech
  label: string;
}

// Infinite marquee
export const Marquee = ({ items, duration = 40, className, label }: MarqueeProps) => {
  return (
    <div className={cn("fx-marquee overflow-hidden", className)} role="group" aria-label={label}>
      <div className="fx-marquee-row" style={{ animationDuration: `${duration}s` }}>
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex shrink-0 items-center gap-14" aria-hidden={copy === 1}>
            {items.map((item, i) => (
              <li key={i} className="flex items-center gap-14 whitespace-nowrap">
                {item}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
};
