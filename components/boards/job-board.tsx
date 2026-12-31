"use client";

import Link from "@/components/ui/link";
import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { useToast } from "@/components/ui/toast";
import { jobsPage } from "@/constants/boards";
import { useStoredRecord } from "@/hooks/use-stored-record";
import { cn } from "@/lib/utils";
import type { Job } from "@/types/board";
import { CompanyLogo } from "./company-logo";
import {
  BookmarkGlyph,
  ChevronGlyph,
  EyeGlyph,
  PinGlyph,
  SearchGlyph,
  SendGlyph,
  ShareGlyph,
  TrendGlyph,
} from "./icons";
import { CountUp } from "./count-up";
import { SelectMenu } from "@/components/ui/select-menu";

type Filters = Partial<Record<"mode" | "pay" | "f" | "lv" | "d", string[]>>;
interface State {
  q: string;
  loc: string;
  sort: string;
  f: Filters;
  show: number;
}

const FIRST: State = { q: "", loc: "", sort: "best", f: {}, show: 8 };
const FUNCTIONS = ["Engineering", "Product", "Design", "Data", "AI & ML", "Sales & growth"];

function when(d: number) {
  if (d === 0) return "Today";
  if (d === 1) return "Yesterday";
  if (d < 7) return `${d} days ago`;
  if (d < 14) return "1 week ago";
  return `${Math.floor(d / 7)} weeks ago`;
}

function matches(j: Job, s: State) {
  const { f } = s;
  if (f.mode?.length && !f.mode.includes(j.workMode)) return false;
  if (f.pay?.length && !j.salary) return false;
  if (f.f?.length && !f.f.includes(j.function)) return false;
  if (f.lv?.length && !f.lv.includes(j.level)) return false;
  if (f.d?.length) {
    const max = Math.max(...f.d.map((x) => (x.includes("24") ? 0 : x.includes("3") ? 3 : 7)));
    if (j.daysAgo > max) return false;
  }
  if (s.q) {
    const hay =
      `${j.title} ${j.company} ${j.function} ${j.industry} ${j.skills.join(" ")}`.toLowerCase();
    if (s.q.split(/\s+/).some((w) => !hay.includes(w))) return false;
  }
  if (s.loc) {
    const place = `${j.location} ${j.workMode}`.toLowerCase();
    if (!place.includes(s.loc) && !(s.loc === "remote" && j.workMode === "Remote")) return false;
  }
  return true;
}

// Turn a browse chip or collection label into a search state
function stateFor(label: string): State {
  const v = label.replace(/ jobs?$/i, "");
  const next: State = { ...FIRST, f: {} };
  const place = /^Jobs in (.+?)(,|$)/.exec(v);
  if (place) next.loc = place[1].toLowerCase();
  else if (/remote/i.test(v)) next.f.mode = ["Remote"];
  else if (/salary up front/i.test(v)) next.f.pay = ["Shows salary"];
  else if (/entry/i.test(v)) next.f.lv = ["Entry"];
  else if (/senior/i.test(v)) next.f.lv = ["Senior", "Lead"];
  else if (FUNCTIONS.map((x) => x.toLowerCase()).includes(v.toLowerCase()))
    next.f.f = [v.replace("growth", "Growth")];
  else next.q = v.toLowerCase().replace(/ & /, " ");
  return next;
}

function Detail({
  job,
  saved,
  applied,
  onSave,
  onApply,
  onShare,
}: {
  job: Job;
  saved: boolean;
  applied: boolean;
  onSave: () => void;
  onApply: () => void;
  onShare: () => void;
}) {
  return (
    <>
      <div className="jb-pvh">
        <div className="jb-pvt">
          <CompanyLogo name={job.company} colors={job.colors} size="lg" />
          <div>
            <h2>{job.title}</h2>
            <p>
              {job.company} · {job.location} · {job.workMode}
            </p>
          </div>
          <div className="jb-pva">
            <button type="button" className="jb-ib" aria-label="Share role" onClick={onShare}>
              <ShareGlyph />
            </button>
            <button
              type="button"
              className={cn("jb-ib", saved && "on")}
              aria-label="Save role"
              onClick={onSave}
            >
              <BookmarkGlyph />
            </button>
            <button type="button" className={cn("jb-apply", applied && "dn")} onClick={onApply}>
              {applied ? "Applied ✓" : "Apply"}
            </button>
          </div>
        </div>
      </div>
      <div className="jb-pvb">
        <p>{job.summary}</p>
        <div className="jb-grid">
          <div>
            <small>Salary</small>
            <b>{job.salary ?? "Not listed"}</b>
          </div>
          <div>
            <small>Seniority</small>
            <b>{job.level}</b>
          </div>
          <div>
            <small>Experience</small>
            <b>{job.years}</b>
          </div>
          <div>
            <small>Work mode</small>
            <b>{job.workMode}</b>
          </div>
          <div>
            <small>Location</small>
            <b>{job.location}</b>
          </div>
          <div>
            <small>Company size</small>
            <b>{job.companySize}</b>
          </div>
        </div>
        <h4>What you’ll do</h4>
        <ul>
          {job.responsibilities.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
        <h4>What they’re looking for</h4>
        <ul>
          {job.requirements.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
        <h4>Skills</h4>
        <div className="jb-meta" style={{ marginTop: 0 }}>
          {job.skills.map((s) => (
            <span key={s} className="jb-tag">
              {s}
            </span>
          ))}
        </div>
        <div className="jb-abt">
          <CompanyLogo name={job.company} colors={job.colors} />
          <div>
            <b>About {job.company}</b>
            <small>
              {job.tagline} · {job.companySize} people · {job.industry}
            </small>
          </div>
          <Link href={`/companies#${job.companyId}`}>View company →</Link>
        </div>
        <p className="mut" style={{ marginTop: 14, fontSize: 12.5, color: "#8A968B" }}>
          Sample listing shown for illustration.
        </p>
      </div>
    </>
  );
}

export const JobBoard = ({ jobs }: { jobs: Job[] }) => {
  const { toast } = useToast();
  const [saved, toggleSaved] = useStoredRecord("jb_saved");
  const [applied, toggleApplied] = useStoredRecord("jb_applied");
  const [state, setState] = useState<State>(FIRST);
  const [selected, setSelected] = useState<string | null>(null);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [sheet, setSheet] = useState<Job | null>(null);
  const [applying, setApplying] = useState<Job | null>(null);
  const [stuck, setStuck] = useState(false);
  const bar = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLFormElement>(null);

  const rows = useMemo(() => {
    const r = jobs.filter((j) => matches(j, state));
    if (state.sort === "new") r.sort((a, b) => a.daysAgo - b.daysAgo);
    else if (state.sort === "pay") r.sort((a, b) => b.salaryMax - a.salaryMax);
    else r.sort((a, b) => b.views / (b.daysAgo + 2) - a.views / (a.daysAgo + 2));
    return r;
  }, [jobs, state]);

  const trending = useMemo(() => [...jobs].sort((a, b) => b.views - a.views).slice(0, 6), [jobs]);
  const shown = rows.slice(0, state.show);
  const active = rows.find((j) => j.id === selected) ?? shown[0] ?? null;
  const withPay = rows.filter((j) => j.salary).length;
  const anyFilter =
    !!state.q || !!state.loc || Object.values(state.f).some((v) => v && v.length > 0);

  useEffect(() => {
    const el = bar.current;
    if (!el) return;
    const measure = () => {
      document.documentElement.style.setProperty("--pvt", `${el.offsetHeight + 12}px`);
      const top = el.getBoundingClientRect().top <= 0.5 && window.scrollY > 200;
      setStuck(top);
    };
    measure();
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle("jb-stuck", stuck);
    return () => document.body.classList.remove("jb-stuck");
  }, [stuck]);

  useEffect(() => {
    document.body.style.overflow = sheet ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [sheet]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setSheet(null);
      setOpenMenu(null);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const apply = useCallback((patch: Partial<State>) => {
    setState((s) => ({ ...s, show: 8, ...patch }));
  }, []);

  const browse = (label: string) => {
    setState(stateFor(label));
    bar.current?.scrollIntoView({ behavior: "smooth" });
  };

  const openJob = (job: Job) => {
    setSelected(job.id);
    if (window.matchMedia("(max-width:900px)").matches) setSheet(job);
    else if (!shown.some((j) => j.id === job.id)) setState((s) => ({ ...s, show: 99 }));
  };

  const save = (job: Job) => {
    const on = !saved[job.id];
    toggleSaved(job.id, on);
    toast(
      on ? "Role saved. Find it in your saved jobs after you sign in." : "Removed from saved roles",
    );
  };

  const share = async (job: Job) => {
    const url = `${window.location.href.split("#")[0]}#${job.id}`;
    try {
      await navigator.clipboard.writeText(url);
      toast("Link copied");
    } catch {
      toast(url);
    }
  };

  const toggleOption = (key: keyof Filters, value: string) => {
    const cur = state.f[key] ?? [];
    const next = cur.includes(value) ? cur.filter((v) => v !== value) : [...cur, value];
    apply({ f: { ...state.f, [key]: next } });
  };

  const onSearch = (e: FormEvent<HTMLFormElement>) => {
    const form = e.currentTarget;
    const data = new FormData(form);
    apply({
      q: String(data.get("q") ?? "")
        .trim()
        .toLowerCase(),
      loc: String(data.get("loc") ?? "")
        .trim()
        .toLowerCase(),
    });
  };

  const reset = () => {
    setState(FIRST);
    searchRef.current?.reset();
  };

  const detail = (job: Job) => (
    <Detail
      job={job}
      saved={!!saved[job.id]}
      applied={!!applied[job.id]}
      onSave={() => save(job)}
      onShare={() => void share(job)}
      onApply={() => !applied[job.id] && setApplying(job)}
    />
  );

  return (
    <>
      <section className="jb-hero" id="top">
        <div className="wrap jb-hg">
          <div className="jb-hcard">
            <div className="jb-eyb">{jobsPage.eyebrow}</div>
            <h1 className="jb-h1">{jobsPage.title}</h1>
            <p className="jb-lead">{jobsPage.lead}</p>
            <div className="jb-browse">
              <span>BROWSE</span>
              {jobsPage.browse.map((label, i) => (
                <button
                  key={label}
                  type="button"
                  className={cn("jb-bc", `c${i % 4}`)}
                  onClick={() => browse(label)}
                >
                  {label}
                </button>
              ))}
              <a href="#collections" className="jb-all">
                All collections →
              </a>
            </div>
          </div>
          <div className="jb-stats">
            <div className="jb-st g">
              <small>OPEN ROLES</small>
              <b>
                <CountUp to={jobs.length} />
              </b>
              <p>{jobsPage.statNotes.roles}</p>
            </div>
            <div className="jb-st y">
              <small>COMPANIES HIRING</small>
              <b>
                <CountUp to={new Set(jobs.map((j) => j.companyId)).size} />
              </b>
              <p>{jobsPage.statNotes.companies}</p>
            </div>
          </div>
        </div>
      </section>

      <div ref={bar} className={cn("jb-bar", stuck && "stuck")}>
        <div className="wrap">
          <form
            ref={searchRef}
            className="jb-sr"
            onSubmit={(e) => e.preventDefault()}
            onInput={onSearch}
          >
            <label className="jb-in big">
              <SearchGlyph />
              <input
                name="q"
                placeholder="Title, skill or company"
                aria-label="Search title, skill or company"
              />
            </label>
            <label className="jb-in">
              <PinGlyph />
              <input name="loc" placeholder="Anywhere" aria-label="Location" />
            </label>
          </form>
          <div className="jb-filters">
            {jobsPage.filters.map((menu) => {
              const chosen = state.f[menu.key] ?? [];
              const open = openMenu === menu.key;
              return (
                <div key={menu.key} className={cn("jb-dd", chosen.length > 0 && "act")}>
                  <button
                    type="button"
                    className="jb-pill"
                    aria-haspopup="true"
                    aria-expanded={open}
                    onClick={() => setOpenMenu(open ? null : menu.key)}
                  >
                    {menu.label}
                    <span>{chosen.length ? ` · ${chosen.length}` : ""}</span>
                    <ChevronGlyph />
                  </button>
                  <div className="jb-menu" hidden={!open}>
                    {menu.options.map((o) => (
                      <label key={o}>
                        <input
                          type="checkbox"
                          checked={chosen.includes(o)}
                          onChange={() => toggleOption(menu.key, o)}
                        />{" "}
                        {o}
                      </label>
                    ))}
                    <button
                      type="button"
                      className="jb-clr"
                      onClick={() => apply({ f: { ...state.f, [menu.key]: [] } })}
                    >
                      Clear
                    </button>
                  </div>
                </div>
              );
            })}
            <span className="jb-sp" />
            <button type="button" className="jb-pill" hidden={!anyFilter} onClick={reset}>
              Reset
            </button>
            <label className="jb-pill jb-sort">
              Sort:{" "}
              <SelectMenu
                aria-label="Sort"
                value={state.sort}
                onChange={(e) => apply({ sort: e.target.value })}
              >
                {jobsPage.sorts.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </SelectMenu>
            </label>
          </div>
        </div>
      </div>

      <section className="jb-res">
        <div className="wrap">
          <div className="jb-trend">
            <div className="jb-th">
              <span>
                <TrendGlyph /> TRENDING THIS WEEK
              </span>
              <small>Most viewed in the last 7 days</small>
            </div>
            <div className="jb-trs">
              {trending.map((j) => (
                <button key={j.id} type="button" className="jb-tr" onClick={() => openJob(j)}>
                  <CompanyLogo name={j.company} colors={j.colors} size="sm" />
                  <small>{j.company}</small>
                  <b>{j.title}</b>
                  <em>{j.views} views this week</em>
                </button>
              ))}
            </div>
          </div>
          <div className="jb-rh">
            <h2>
              {rows.length} role{rows.length === 1 ? "" : "s"}
              {rows.length ? ` · ${withPay} show the salary` : ""}
            </h2>
          </div>
          <div className="jb-split">
            <div className="jb-list" aria-live="polite">
              {rows.length === 0 && (
                <div className="jb-empty">
                  <h3>No roles match those filters</h3>
                  <p>Try fewer filters or a broader search. New roles are added every week.</p>
                  <Button variant="green" onClick={reset}>
                    Clear all filters
                  </Button>
                </div>
              )}
              {shown.map((j) => (
                <article
                  key={j.id}
                  className={cn("jb-card", active?.id === j.id && "on")}
                  tabIndex={0}
                  aria-label={`${j.title} at ${j.company}`}
                  onClick={() => openJob(j)}
                  onKeyDown={(e) => {
                    if ((e.key === "Enter" || e.key === " ") && e.target === e.currentTarget) {
                      e.preventDefault();
                      openJob(j);
                    }
                  }}
                >
                  <div className="jb-ch2">
                    <CompanyLogo name={j.company} colors={j.colors} />
                    <div>
                      <b>{j.company}</b>
                      <small>{j.tagline}</small>
                      <small>{j.companySize} people</small>
                    </div>
                    <span className="jb-when">{when(j.daysAgo)}</span>
                    <button
                      type="button"
                      className={cn("jb-sv", saved[j.id] && "on")}
                      aria-pressed={!!saved[j.id]}
                      aria-label="Save role"
                      onClick={(e) => {
                        e.stopPropagation();
                        save(j);
                      }}
                    >
                      <BookmarkGlyph />
                    </button>
                  </div>
                  <h3>{j.title}</h3>
                  <div className="jb-loc">{j.location}</div>
                  <p className="jb-snip">{j.summary}</p>
                  <div className="jb-meta">
                    <span className={cn("jb-pay", !j.salary && "no")}>
                      {j.salary ?? "Salary not listed"}
                    </span>
                    <span className="jb-tag i">{j.industry}</span>
                    <span className="jb-tag w">{j.workMode}</span>
                  </div>
                  <div className="jb-sig">
                    <span>
                      <EyeGlyph />
                      {j.views} viewed
                    </span>
                    <span>
                      <SendGlyph />
                      {j.applicants + (applied[j.id] ? 1 : 0)} applied
                    </span>
                  </div>
                </article>
              ))}
            </div>
            <aside className="jb-pv" aria-label="Role preview">
              {active && detail(active)}
            </aside>
          </div>
          <div className="jb-more" hidden={rows.length <= state.show}>
            <Button variant="outline" onClick={() => setState((s) => ({ ...s, show: s.show + 8 }))}>
              Show more roles
            </Button>
          </div>
        </div>
      </section>

      <section className="sec cream">
        <div className="wrap">
          <div id="collections" className="jb-ch">
            <div className="eyb">{jobsPage.collectionsEyebrow}</div>
            <h2 className="h2">{jobsPage.collectionsTitle}</h2>
          </div>
          <div className="jb-cols">
            {jobsPage.collections.map(([label, note]) => (
              <a
                key={label}
                className="jb-col"
                href="#top"
                onClick={(e) => {
                  e.preventDefault();
                  browse(label);
                }}
              >
                <b>{label}</b>
                <small>{note}</small>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="sec tight">
        <div className="wrap">
          <div className="jb-cta">
            <div>
              <span>{jobsPage.cta.eyebrow}</span>
              <h3>{jobsPage.cta.title}</h3>
            </div>
            <div className="btns" style={{ margin: 0 }}>
              <Button variant="yellow" href={jobsPage.cta.primary.href}>
                {jobsPage.cta.primary.label}
              </Button>
              <Button variant="ghost" href={jobsPage.cta.secondary.href}>
                {jobsPage.cta.secondary.label}
              </Button>
            </div>
          </div>
        </div>
      </section>

      <div
        className="jb-sheet"
        hidden={!sheet}
        onClick={(e) => e.target === e.currentTarget && setSheet(null)}
      >
        {sheet && (
          <div role="dialog" aria-modal="true" aria-label={sheet.title}>
            <div className="jb-x">
              <button type="button" onClick={() => setSheet(null)}>
                Close
              </button>
            </div>
            {detail(sheet)}
          </div>
        )}
      </div>

      <Modal
        open={!!applying}
        onOpenChange={(o) => !o && setApplying(null)}
        title={applying ? `Apply to ${applying.title}` : "Apply"}
        hideTitle
      >
        {applying && (
          <>
            <h3 className="h3" style={{ color: "#0B5224" }}>
              Apply to {applying.title}
            </h3>
            <p style={{ color: "#5B6B5D", margin: "6px 0 18px" }}>
              {applying.company} · {applying.location}
            </p>
            <p style={{ marginBottom: 18 }}>
              Sign in or create a free account to apply with your Cavaliers OS profile. Your
              application goes straight to the hiring team.
            </p>
            <div className="btns" style={{ margin: 0 }}>
              <Button variant="green" href="/login">
                Log in to apply
              </Button>
              <Button variant="outline" href="/login#signup">
                Create an account
              </Button>
              <Button
                variant="ghost"
                arrow={false}
                onClick={() => {
                  toggleApplied(applying.id, true);
                  setApplying(null);
                  toast("Application sent. The team replies within 48 hours.");
                }}
              >
                Mark as applied (demo)
              </Button>
            </div>
          </>
        )}
      </Modal>
    </>
  );
};
