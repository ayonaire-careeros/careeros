"use client";

import Link from "@/components/ui/link";
import { useMemo, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { FreelanceJob } from "@/types/board";
import type { FreelanceBoardBlock } from "@/types/page";
import { BookmarkGlyph, BriefcaseGlyph, SearchGlyph } from "./icons";
import { SelectMenu } from "@/components/ui/select-menu";

type Tab = "you" | "all" | "saved";
interface Draft {
  sort: string;
  cat: string;
  budget: string;
  lv: string;
  pt: string;
  sk: string;
}
const NONE: Draft = { sort: "", cat: "", budget: "", lv: "", pt: "", sk: "" };

const TABS: { key: Tab; label: string; text: string }[] = [
  {
    key: "you",
    label: "For You",
    text: "Opportunities selected around your skills, experience and professional interests.",
  },
  {
    key: "all",
    label: "All Jobs",
    text: "Browse the latest freelance projects and contract opportunities available on Cavaliers OS.",
  },
  {
    key: "saved",
    label: "Saved Jobs",
    text: "Keep interesting opportunities in one place and come back to them when you’re ready.",
  },
];

const FILTERS: { key: Exclude<keyof Draft, "sk">; label: string; options: string[] }[] = [
  { key: "sort", label: "Sort by", options: ["Newest first", "Highest budget", "Lowest budget"] },
  {
    key: "cat",
    label: "Categories",
    options: [
      "Technology & Software",
      "AI & Data",
      "Product & Design",
      "Marketing & Content",
      "Business & Operations",
    ],
  },
  {
    key: "budget",
    label: "Budget Range",
    options: ["Under $1,000", "$1,000 – $3,000", "Over $3,000"],
  },
  { key: "lv", label: "Experience Level", options: ["Entry level", "Intermediate", "Expert"] },
  {
    key: "pt",
    label: "Project Type",
    options: ["Fixed price", "Hourly", "Monthly retainer", "Per deliverable"],
  },
];

function budgetOk(j: FreelanceJob, b: string) {
  if (!b) return true;
  if (b === "Under $1,000") return j.budgetValue < 1000;
  if (b === "Over $3,000") return j.budgetValue > 3000;
  return j.budgetValue >= 1000 && j.budgetValue <= 3000;
}

function Empty({
  eyebrow,
  title,
  text,
  children,
}: {
  eyebrow: string;
  title: string;
  text: string;
  children: React.ReactNode;
}) {
  return (
    <div className="ff-empty">
      <div className="ff-ei">
        <BriefcaseGlyph size={26} />
      </div>
      <div className="eyb">{eyebrow}</div>
      <h3>{title}</h3>
      <p>{text}</p>
      {children}
    </div>
  );
}

export const FreelanceBoard = ({
  block,
  jobs,
}: {
  block: FreelanceBoardBlock;
  jobs: FreelanceJob[];
}) => {
  const [tab, setTab] = useState<Tab>("you");
  const [query, setQuery] = useState("");
  const [typed, setTyped] = useState("");
  const [saved, setSaved] = useState<Record<string, boolean>>({});
  const [draft, setDraft] = useState<Draft>(NONE);
  const [applied, setApplied] = useState<Draft>(NONE);

  const skills = useMemo(
    () => [...new Set(jobs.flatMap((j) => j.skills))].sort((a, b) => a.localeCompare(b)),
    [jobs],
  );

  const rows = useMemo(() => {
    const r = jobs.filter((j) => {
      if (tab === "you" && !j.featured) return false;
      if (tab === "saved" && !saved[j.id]) return false;
      if (query) {
        const hay = `${j.title} ${j.client} ${j.category} ${j.skills.join(" ")}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      if (applied.cat && j.category !== applied.cat) return false;
      if (applied.lv && j.level !== applied.lv) return false;
      if (applied.pt && j.payType !== applied.pt) return false;
      if (applied.sk && !j.skills.includes(applied.sk)) return false;
      return budgetOk(j, applied.budget);
    });
    if (applied.sort === "Highest budget") r.sort((a, b) => b.budgetValue - a.budgetValue);
    if (applied.sort === "Lowest budget") r.sort((a, b) => a.budgetValue - b.budgetValue);
    return r;
  }, [jobs, tab, saved, query, applied]);

  const noSaved = tab === "saved" && !Object.values(saved).some(Boolean);

  const submitSearch = (e: FormEvent) => {
    e.preventDefault();
    setQuery(typed.trim().toLowerCase());
    if (tab === "you") setTab("all");
  };
  const applyFilters = () => {
    setApplied(draft);
    if (tab === "you" && Object.entries(draft).some(([k, v]) => k !== "sort" && v)) setTab("all");
  };
  const clearAll = () => {
    setDraft(NONE);
    setApplied(NONE);
    setQuery("");
    setTyped("");
  };

  return (
    <section className="sec" id={block.id} style={block.spaced ? undefined : { paddingTop: 0 }}>
      <div className="wrap">
        <div className="fl-c">
          <div className="eyb">{block.eyebrow}</div>
          <h2 className="h2">
            {block.titleBefore}
            {block.titleMark && (
              <>
                {" "}
                <span className="fl-mark">{block.titleMark}</span>
              </>
            )}
          </h2>
          <p className="lead" style={{ marginTop: 14, maxWidth: 680 }}>
            {block.lead}
          </p>
        </div>
        <form
          className="fl-search"
          onSubmit={submitSearch}
          style={{ maxWidth: "none", marginTop: 30 }}
        >
          <span>
            <SearchGlyph />
          </span>
          <input
            placeholder="Search by job title, skill or keyword..."
            aria-label="Search jobs"
            value={typed}
            onChange={(e) => setTyped(e.target.value)}
          />
          <Button variant="green" arrow={false} type="submit">
            Search Jobs
          </Button>
        </form>
        <div className="ff-tabs" role="tablist">
          {TABS.map((t) => (
            <button
              key={t.key}
              type="button"
              role="tab"
              aria-selected={tab === t.key}
              className={cn(tab === t.key && "on")}
              onClick={() => setTab(t.key)}
            >
              {t.label}
            </button>
          ))}
        </div>
        {TABS.map((t) => (
          <p key={t.key} className="ff-td" hidden={tab !== t.key}>
            {t.text}
          </p>
        ))}
        <div className="ff-grid">
          <aside className="ff-side">
            <div className="ff-sh">
              <div className="eyb">FILTER YOUR SEARCH</div>
              <h3>Find work that fits your plans</h3>
              <p>
                Not every project is the right fit. Use the available filters to narrow your search
                and spend more time on opportunities that make sense for you.
              </p>
            </div>
            {FILTERS.map((f) => (
              <label key={f.key} className="ff-f">
                <span>{f.label}</span>
                <SelectMenu
                  value={draft[f.key]}
                  onChange={(e) => setDraft({ ...draft, [f.key]: e.target.value })}
                >
                  <option value="">Any</option>
                  {f.options.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </SelectMenu>
              </label>
            ))}
            <label className="ff-f">
              <span>Skills Required</span>
              <SelectMenu
                value={draft.sk}
                onChange={(e) => setDraft({ ...draft, sk: e.target.value })}
              >
                <option value="">Any</option>
                {skills.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </SelectMenu>
            </label>
            <div className="ff-fb">
              <Button variant="green" size="sm" arrow={false} onClick={applyFilters}>
                Apply Filters
              </Button>
              <button type="button" className="ff-clear" onClick={clearAll}>
                Clear All
              </button>
            </div>
          </aside>
          <div className="ff-main">
            <div className="ff-lh">
              <div>
                <h3>Opportunities worth taking a closer look at</h3>
                <p>
                  Every project has different expectations. Review the details, understand what the
                  client needs, and decide whether the work is right for you before sending a
                  proposal.
                </p>
              </div>
              <span className="ff-count">
                {rows.length} PROJECT{rows.length === 1 ? "" : "S"}
              </span>
            </div>
            <div className="ff-list">
              {rows.map((j) => (
                <article key={j.id} className="ff-job">
                  <div className="ff-jt">
                    <div>
                      <b>{j.title}</b>
                      <small>
                        {j.client} · {j.category}
                      </small>
                    </div>
                    <button
                      type="button"
                      className={cn("ff-sv", saved[j.id] && "on")}
                      aria-label="Save job"
                      aria-pressed={!!saved[j.id]}
                      onClick={() => setSaved({ ...saved, [j.id]: !saved[j.id] })}
                    >
                      <BookmarkGlyph />
                    </button>
                  </div>
                  <div className="ff-jm">
                    <span>
                      <strong>{j.budget}</strong>
                    </span>
                    <span>{j.payType}</span>
                    <span>{j.level}</span>
                    <span>Posted {j.posted}</span>
                  </div>
                  <p className="ff-jo">{j.summary}</p>
                  <div className="fl-sk">
                    {j.skills.map((s) => (
                      <i key={s}>{s}</i>
                    ))}
                  </div>
                  <div className="ff-ja">
                    <Button variant="green" size="sm" href="/join-as-talent">
                      Submit Proposal
                    </Button>
                    <button
                      type="button"
                      className="lnk"
                      onClick={() => setSaved({ ...saved, [j.id]: !saved[j.id] })}
                    >
                      {saved[j.id] ? "Saved" : "Save Job"}
                    </button>
                    <Link className="lnk" href="/freelance-jobs">
                      View Details →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
            {noSaved && (
              <Empty
                eyebrow="NO SAVED JOBS YET"
                title="Keep track of the projects you’re interested in"
                text="When you find a project you’d like to consider, save it using the bookmark icon. You’ll be able to return to it here whenever you’re ready."
              >
                <Button variant="green" onClick={() => setTab("all")}>
                  Explore Available Jobs
                </Button>
              </Empty>
            )}
            {rows.length === 0 && !noSaved && (
              <Empty
                eyebrow="NO JOBS FOUND"
                title="We couldn’t find a match for those filters"
                text="Try changing your search terms or removing a few filters. There may be other opportunities worth exploring."
              >
                <Button variant="green" onClick={clearAll}>
                  Clear Filters
                </Button>
              </Empty>
            )}
            <p className="fl-note">Sample listings shown for illustration.</p>
          </div>
        </div>
      </div>
    </section>
  );
};
