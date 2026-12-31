"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import type { FaqHubBlock } from "@/types/page";
import { FaqList } from "./faq-list";

// FAQ grouped by topic, with an "All questions" tab
export const FaqHub = ({ block }: { block: FaqHubBlock }) => {
  const [active, setActive] = useState(0);
  const tab = block.tabs[active];
  return (
    <div className="grid items-start gap-10 lg:grid-cols-[280px_1fr]">
      <div
        role="tablist"
        aria-orientation="vertical"
        className="flex flex-wrap gap-2 lg:sticky lg:top-[120px] lg:flex-col"
      >
        {block.tabs.map((t, i) => (
          <button
            key={t.label}
            type="button"
            role="tab"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            className={cn(
              "cursor-pointer rounded-2xl border px-5 py-3 text-left text-[15.5px] font-medium transition-[background,color] duration-350",
              i === active ? "bg-green border-green text-white" : "border-line text-green bg-white",
            )}
          >
            {t.label}
          </button>
        ))}
      </div>
      {tab && (
        <div key={tab.label} role="tabpanel" className="tpanel-in">
          <p className="text-sage m-0 text-[12.5px] font-semibold tracking-[0.14em] uppercase">
            {tab.count}
          </p>
          <h3 className="text-green mt-2 mb-6 text-[28px] font-semibold">{tab.title}</h3>
          <FaqList key={tab.label} items={tab.items} />
        </div>
      )}
    </div>
  );
};
