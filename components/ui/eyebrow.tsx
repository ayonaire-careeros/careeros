import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

// Small uppercase label with a yellow dash
export const Eyebrow = ({ children, className }: { children: ReactNode; className?: string }) => {
  return (
    <p
      className={cn(
        "text-eyebrow text-sage before:bg-yellow mb-[18px] inline-flex items-center gap-2.5 font-semibold tracking-[0.14em] uppercase before:h-0.5 before:w-[22px] before:rounded-sm before:content-['']",
        className,
      )}
    >
      {children}
    </p>
  );
};
