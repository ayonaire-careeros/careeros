"use client";

import { useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

// Tab strip over panels
export const TabbedBlock = ({ tabs }: { tabs: { label: string; content: ReactNode }[] }) => {
  const [active, setActive] = useState(0);
  return (
    <div>
      <div role="tablist" className="mb-12 flex flex-wrap justify-center gap-2">
        {tabs.map((t, i) => (
          <button
            key={t.label}
            type="button"
            role="tab"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            className={cn(
              "cursor-pointer rounded-full border px-6 py-3 text-[15.5px] font-medium transition-[background,color] duration-350",
              i === active ? "bg-green border-green text-white" : "border-line text-green bg-white",
            )}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div key={active} role="tabpanel" className="tpanel-in">
        {tabs[active]?.content}
      </div>
    </div>
  );
};
