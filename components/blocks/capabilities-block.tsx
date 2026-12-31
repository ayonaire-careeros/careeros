"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import type { CapabilitiesBlock as Data } from "@/types/page";
import { BlockHead, PageIcon } from "./shared";

// Product capabilities grouped by category, one category at a time
export const CapabilitiesBlock = ({ block }: { block: Data }) => {
  const [active, setActive] = useState(0);
  const tab = block.tabs[active];
  // capabilities are numbered straight through every tab
  const before = block.tabs.slice(0, active).reduce((n, t) => n + t.items.length, 0);
  return (
    <>
      <BlockHead header={block} tone={block.tone} className="mb-14" />
      <div
        role="tablist"
        aria-label="Capability categories"
        className="bg-cream border-line mb-9 inline-flex flex-wrap gap-1 rounded-[30px] border p-1.5"
      >
        {block.tabs.map((t, i) => (
          <button
            key={t.label}
            type="button"
            role="tab"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            className={cn(
              "cursor-pointer rounded-3xl px-5 py-3 text-[15px] whitespace-nowrap transition-[background,color] duration-350",
              i === active ? "bg-green font-semibold text-white" : "text-green font-medium",
            )}
          >
            {t.label}
          </button>
        ))}
      </div>
      {tab && (
        <div
          key={tab.label}
          role="tabpanel"
          className="tpanel-in grid items-start gap-10 min-[701px]:grid-cols-[.8fr_1.2fr]"
        >
          <div className="bg-green text-cream rounded-[26px] p-8 min-[701px]:sticky min-[701px]:top-[120px]">
            <PageIcon name={tab.icon} size={30} className="text-yellow" />
            <h3 className="mt-4 mb-0 text-[26px] font-semibold">{tab.title}</h3>
            <p className="mt-3 mb-0 leading-[1.6] text-[#C9D6C3]">{tab.text}</p>
            <p className="text-yellow mt-5 mb-0 text-sm font-semibold">{tab.count}</p>
          </div>
          <ul className="m-0 flex list-none flex-wrap gap-2.5 p-0">
            {tab.items.map((it, i) => (
              <li
                key={it}
                className="border-line hover:border-green flex items-center gap-2.5 rounded-2xl border bg-white px-4 py-3 text-[14.5px] text-[#2e3b30] transition-colors"
              >
                <i className="text-sage min-w-6 text-xs font-semibold not-italic">
                  {String(before + i + 1).padStart(2, "0")}
                </i>
                {it}
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
};
