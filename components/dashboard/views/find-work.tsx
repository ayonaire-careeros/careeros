"use client";

import { useState } from "react";
import { JOB_FORM } from "@/constants/dashboard-copy";
import type { DashboardJob } from "@/types/dashboard";
import { DashIcon } from "@/components/dashboard/icons";
import { Bt, EmptyState } from "@/components/dashboard/parts";
import { useWorkspace } from "@/components/dashboard/workspace-provider";
import { JobCard } from "./job-card";

type Tab = "foryou" | "all" | "saved";

const TABS: { id: Tab; label: string }[] = [
  { id: "foryou", label: "For You" },
  { id: "all", label: "All Jobs" },
  { id: "saved", label: "Saved Jobs" },
];

const INTRO: Record<Tab, string> = {
  foryou: "Opportunities selected around your skills, experience and professional interests.",
  all: "Browse the latest freelance projects and contract opportunities available on Cavaliers OS.",
  saved: "Keep interesting opportunities in one place and come back to them when you’re ready.",
};

export function filterJobs(
  jobs: DashboardJob[],
  saved: Record<string, boolean>,
  filters: { tab: Tab; query: string; category: string; level: string; type: string },
): DashboardJob[] {
  const q = filters.query.trim().toLowerCase();
  return jobs.filter((j) => {
    if (filters.tab === "saved" && !saved[j.id]) return false;
    if (filters.tab === "foryou" && j.fit < 70) return false;
    const haystack = `${j.title} ${j.company} ${j.skills.join(" ")} ${j.category}`.toLowerCase();
    if (q && !haystack.includes(q)) return false;
    return (
      (!filters.category || j.category === filters.category) &&
      (!filters.level || j.level === filters.level) &&
      (!filters.type || j.type === filters.type)
    );
  });
}

export const FindWork = () => {
  const { data, state } = useWorkspace();
  const [tab, setTab] = useState<Tab>("foryou");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [level, setLevel] = useState("");
  const [type, setType] = useState("");
  const [budget, setBudget] = useState(JOB_FORM.budgets[0]);

  const list = filterJobs(data.records.jobs, state.saved, { tab, query, category, level, type });
  const savedCount = Object.values(state.saved).filter(Boolean).length;

  function clear() {
    setQuery("");
    setCategory("");
    setLevel("");
    setType("");
    setBudget(JOB_FORM.budgets[0]);
  }

  return (
    <>
      <div className="sp">
        <div className="tabs" role="tablist">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={tab === t.id}
              className={tab === t.id ? "on" : undefined}
              onClick={() => setTab(t.id)}
            >
              {t.label}
              {t.id === "saved" ? <b>{savedCount}</b> : null}
            </button>
          ))}
        </div>
        <form
          className="ap-search"
          style={{ width: "min(380px,100%)" }}
          role="search"
          onSubmit={(e) => e.preventDefault()}
        >
          <DashIcon name="search" />
          <input
            placeholder="Search by job title, skill or keyword..."
            value={query}
            aria-label="Search jobs"
            onChange={(e) => setQuery(e.target.value)}
          />
        </form>
      </div>
      <p className="mut" style={{ margin: "-6px 0 16px" }}>
        {INTRO[tab]}
      </p>
      <div className="fl">
        <div className="cd fbox">
          <h3>
            Filters{" "}
            <Bt small tone="ghost" onClick={clear}>
              Clear All
            </Bt>
          </h3>
          <label htmlFor="fcat">Categories</label>
          <select
            id="fcat"
            className="in"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">All categories</option>
            {JOB_FORM.filterCategories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
          <label htmlFor="flv">Experience Level</label>
          <select id="flv" className="in" value={level} onChange={(e) => setLevel(e.target.value)}>
            <option value="">Any level</option>
            {JOB_FORM.levels.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
          <label htmlFor="fty">Project Type</label>
          <select id="fty" className="in" value={type} onChange={(e) => setType(e.target.value)}>
            <option value="">Any type</option>
            {JOB_FORM.filterTypes.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
          <label htmlFor="fbud">Budget Range</label>
          <select
            id="fbud"
            className="in"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
          >
            {JOB_FORM.budgets.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
        <div>
          <div className="mut" style={{ marginBottom: 10 }}>
            <b style={{ color: "#0B5224" }}>{list.length}</b> job{list.length === 1 ? "" : "s"}
          </div>
          <div className="g">
            {list.length ? (
              list.map((j) => <JobCard key={j.id} job={j} />)
            ) : tab === "saved" ? (
              <EmptyState
                icon="bookmark"
                title="Keep track of the projects you’re interested in"
                text="When you find a project you’d like to consider, save it using the bookmark icon. You’ll be able to return to it here whenever you’re ready."
                action={<Bt onClick={() => setTab("all")}>Explore Available Jobs</Bt>}
              />
            ) : (
              <EmptyState
                icon="search"
                title="We couldn’t find a match for those filters"
                text="Try changing your search terms or removing a few filters. There may be other opportunities worth exploring."
                action={<Bt onClick={clear}>Clear Filters</Bt>}
              />
            )}
          </div>
        </div>
      </div>
    </>
  );
};
