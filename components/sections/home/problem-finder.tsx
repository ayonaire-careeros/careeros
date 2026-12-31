"use client";

import { useEffect, useId, useState } from "react";
import { AudienceToggle } from "@/components/ui/audience-toggle";
import { Button } from "@/components/ui/button";
import { Disclosure } from "@/components/ui/disclosure";
import { SectionHead } from "@/components/ui/section-head";
import { Container } from "@/components/layout/container";
import { cn } from "@/lib/utils";
import {
  allowedGroups,
  ALL_GROUPS,
  defaultFilter,
  filterProblems,
  type ProblemFilter,
} from "@/lib/problems";
import type { Audience, ProblemsContent, ProblemItem } from "@/types/home";

const FILTERS: { id: ProblemFilter; label: string }[] = [
  { id: "all", label: "All" },
  ...ALL_GROUPS.map((g) => ({ id: g, label: g[0].toUpperCase() + g.slice(1) })),
];

// Problem-led solutions: pick your side, narrow by category or search, and open the problem that
// sounds like yours to see the matching solution
const idOf = (p: ProblemItem) => `${p.group}-${p.num}`;

export const ProblemFinder = ({ content }: { content: ProblemsContent }) => {
  const searchId = useId();
  // the page arrives with the problems it opens on; the rest follow once it has loaded
  const [items, setItems] = useState(content.items);
  useEffect(() => {
    void import("@/lib/api/endpoints/problems")
      .then(({ problemsApi }) => problemsApi.getProblems())
      .then(setItems);
  }, []);
  const [audience, setAudience] = useState<Audience>("employer");
  const [filter, setFilter] = useState<ProblemFilter>("attract");
  const [showAll, setShowAll] = useState(false);
  const [search, setSearch] = useState("");
  // null = "open the first match"; "" = the visitor closed everything on purpose
  const [open, setOpen] = useState<string | null>(null);

  const results = filterProblems(items, { audience, filter, showAll, search });
  const allowed = allowedGroups(audience, showAll);
  const current = open === null || (open !== "" && !results.some((r) => idOf(r) === open));
  const openValue = current ? (results[0] ? idOf(results[0]) : "") : open;

  function changeAudience(next: Audience) {
    setAudience(next);
    setShowAll(false);
    setSearch("");
    setFilter(defaultFilter(next));
    setOpen(null);
  }
  function pick(next: ProblemFilter) {
    setFilter(next);
    setOpen(null);
  }
  const group = filter === "all" ? null : content.groups[filter];

  return (
    <section
      data-notilt
      aria-labelledby="problems-title"
      className="bg-white py-16 min-[701px]:py-24"
    >
      <Container>
        <span id="problems-title" className="sr-only">
          {content.heading}
        </span>
        <SectionHead title={content.heading} lead={content.lead} titleWidth={780} leadWidth={380} />
        <div className="mt-12 grid items-start gap-8 lg:grid-cols-[360px_minmax(0,1fr)] lg:gap-[40px]">
          <div className="border-green/12 relative isolate overflow-hidden rounded-[28px] border bg-[radial-gradient(120%_70%_at_100%_0%,rgba(237,172,38,.38)_0%,rgba(237,172,38,0)_55%),radial-gradient(110%_70%_at_0%_100%,rgba(85,131,76,.30)_0%,rgba(85,131,76,0)_60%),linear-gradient(160deg,#FBF6E4_0%,#F4EDD6_55%,#EFE6C8_100%)] p-[29px] shadow-[0_30px_60px_-36px_rgba(11,82,36,.45),inset_0_1px_0_rgba(255,255,255,.7)] lg:sticky lg:top-28">
            <AudienceToggle
              label="Show problems for"
              labels={["Hiring", "Looking for Work"]}
              value={audience}
              onChange={changeAudience}
            />
            <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Categories">
              {FILTERS.filter((f) => f.id === "all" || allowed.includes(f.id)).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={filter === f.id}
                  onClick={() => pick(f.id)}
                  className={cn(
                    "ink border-line focus-visible:ring-green cursor-pointer rounded-[22px] border px-[18px] py-[9px] text-sm font-semibold outline-none focus-visible:ring-2",
                    filter === f.id
                      ? "bg-green !border-green text-white"
                      : "text-green bg-white/75 backdrop-blur-sm",
                  )}
                >
                  {f.label}
                </button>
              ))}
            </div>
            <label className="text-green mt-5 flex cursor-pointer items-center gap-2.5 text-sm">
              <input
                type="checkbox"
                checked={showAll}
                onChange={(e) => {
                  setShowAll(e.target.checked);
                  setFilter("all");
                  setOpen(null);
                }}
                className="peer sr-only"
              />
              <span
                aria-hidden="true"
                className="border-green peer-checked:bg-green peer-focus-visible:ring-green/30 relative size-5 rounded-md border-[1.5px] bg-white transition peer-focus-visible:ring-4 peer-checked:after:absolute peer-checked:after:top-[2px] peer-checked:after:left-[6px] peer-checked:after:h-2.5 peer-checked:after:w-[5px] peer-checked:after:rotate-45 peer-checked:after:border-2 peer-checked:after:border-t-0 peer-checked:after:border-l-0 peer-checked:after:border-white"
              />
              Show all 6 categories
            </label>
            <div className="border-line focus-within:border-green focus-within:ring-green/10 mt-5 flex h-[50px] items-center gap-2.5 rounded-[25px] border bg-white/75 px-4 backdrop-blur-sm transition focus-within:ring-4">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className="text-muted"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <label htmlFor={searchId} className="sr-only">
                Search problems
              </label>
              <input
                id={searchId}
                type="search"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setOpen(null);
                }}
                placeholder="Search by problem or solution…"
                className="text-green placeholder:text-muted/80 min-w-0 flex-1 border-0 bg-transparent text-[15px] outline-none"
              />
            </div>
            <div className="border-line mt-6 border-t pt-[23px]" aria-live="polite">
              <p className="text-sage m-0 text-[11.5px] font-semibold tracking-[0.12em]">
                {group ? `${filter.toUpperCase()} — ${group.label}` : "ALL CATEGORIES"}
              </p>
              <p className="text-green m-0 mt-2.5 text-[24px] leading-[1.2] font-semibold tracking-[-0.03em]">
                {group ? group.line : "Every problem we solve, in one place."}
              </p>
              <p className="text-muted m-0 mt-3.5 text-sm">
                {results.length} {results.length === 1 ? "problem" : "problems"}
              </p>
            </div>
          </div>

          <div key={audience + filter} className="fx-swap">
            {results.length === 0 ? (
              <p className="text-muted m-0 py-16 text-center text-base leading-[1.7]" role="status">
                <b className="text-green">No matching problems</b>
                <br />
                Try another search or category.
              </p>
            ) : (
              <Disclosure
                value={openValue}
                onValueChange={setOpen}
                items={results.map((p) => ({
                  value: idOf(p),
                  trigger: (
                    <>
                      <span className="border-line text-muted group-data-[state=open]:bg-green group-data-[state=open]:border-green group-hover:border-green flex size-10 flex-none items-center justify-center rounded-full border text-[13px] transition group-data-[state=open]:text-white">
                        {p.num}
                      </span>
                      <span className="text-ink group-data-[state=open]:text-green group-hover:text-green flex-1 pt-[9px] text-[18px] font-medium transition-[color,transform,translate,scale,rotate] duration-500 group-hover:translate-x-2 group-data-[state=open]:font-semibold">
                        {filter === "all" && (
                          <span className="text-sage mb-1 block text-[11px] font-semibold tracking-[0.12em]">
                            {p.group.toUpperCase()}
                          </span>
                        )}
                        {p.quote}
                      </span>
                    </>
                  ),
                  content: (
                    <>
                      <p className="text-sage m-0 text-xs font-semibold tracking-[0.12em] sm:pl-[58px]">
                        {p.tag}
                      </p>
                      <p className="text-muted mt-6 mb-[18px] max-w-[600px] text-base leading-[1.55]">
                        {p.text}
                      </p>
                      <Button href={p.href} variant="green">
                        {p.cta}
                      </Button>
                    </>
                  ),
                }))}
                itemClassName="border-b border-line"
                triggerClassName="items-start py-[22px]"
                markerClassName="text-green group-data-[state=open]:border-yellow group-data-[state=open]:bg-yellow"
                bodyClassName="pb-[26px]"
              />
            )}
          </div>
        </div>
      </Container>
    </section>
  );
};
