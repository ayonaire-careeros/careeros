"use client";

import Link from "@/components/ui/link";
import Image from "next/image";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { findTalentPage } from "@/constants/boards";
import { cn } from "@/lib/utils";
import type { FinderJob, FinderTalent } from "@/types/board";
import { FilterGlyph, GridGlyph, SearchGlyph, SparkGlyph } from "./icons";
import { SelectMenu } from "@/components/ui/select-menu";

type Mode = "browse" | "match";
type Sort = "rt" | "lo" | "hi";
const LEVELS: Record<string, number> = { Entry: 0, Intermediate: 1, Expert: 2 };

interface Filters {
  q: string;
  skills: string[];
  vetted: boolean;
  available: boolean;
  level: string;
  rate: number;
}
const FRESH: Filters = { q: "", skills: [], vetted: false, available: false, level: "", rate: 50 };

// How well a freelancer fits a job: skills 70, level 15, availability 10, vetting 5
export function fitScore(t: FinderTalent, j: FinderJob) {
  const hit = j.skills.filter((s) => t.skills.includes(s)).length;
  let score = (hit / j.skills.length) * 70;
  const gap = Math.abs((LEVELS[t.level] ?? 0) - (LEVELS[j.level] ?? 0));
  score += gap === 0 ? 15 : gap === 1 ? 7 : 0;
  score += t.available ? 10 : 3;
  score += t.vetted ? 5 : 0;
  return Math.round(Math.min(score, 99));
}

const initials = (name: string) =>
  name
    .split(" ")
    .map((x) => x[0])
    .join("");

function Fit({ value }: { value: number }) {
  return (
    <b style={{ "--f": value } as React.CSSProperties}>
      <span>{value}%</span>
    </b>
  );
}

function Media({ t, size }: { t: FinderTalent; size: number }) {
  return t.image ? (
    <Image src={t.image} alt={t.name} width={size} height={size} />
  ) : (
    <span className="ft-ini">{initials(t.name)}</span>
  );
}

export const MatchDialog = ({
  talent,
  jobs,
  preset,
  onClose,
}: {
  talent: FinderTalent;
  jobs: FinderJob[];
  preset: string | null;
  onClose: () => void;
}) => {
  const [picked, setPicked] = useState<string | null>(preset);
  const [sent, setSent] = useState(false);
  const list = useMemo(
    () => jobs.map((j) => ({ j, f: fitScore(talent, j) })).sort((a, b) => b.f - a.f),
    [jobs, talent],
  );
  const cur = list.find((x) => x.j.id === picked) ?? null;
  if (sent && cur) {
    return (
      <div className="ft-done">
        <div className="ff-ei">✓</div>
        <h3>Invite sent to {talent.name.split(" ")[0]}</h3>
        <p>
          {talent.name} has been invited to “{cur.j.title}” with a {cur.f}% fit score. You’ll get a
          notification when they reply.
        </p>
        <div className="ft-mf">
          <button type="button" className="ft-b2" onClick={onClose}>
            See more matches
          </button>
        </div>
      </div>
    );
  }
  return (
    <>
      <div className="ft-mp">
        {talent.image ? (
          <Image src={talent.image} alt="" width={56} height={56} />
        ) : (
          <span>{initials(talent.name)}</span>
        )}
        <div>
          <small>Match to a job</small>
          <h3 id="ftmdh">{talent.name}</h3>
          <p>
            {talent.role} · ${talent.rate}/hr
          </p>
        </div>
      </div>
      <p className="ft-ml">
        Pick one of your open jobs. We score the fit on skills, experience level and availability.
      </p>
      <div className="ft-ml2">
        {list.map(({ j, f }) => (
          <button
            key={j.id}
            type="button"
            className={cn("ft-mj", cur?.j.id === j.id && "on")}
            onClick={() => setPicked(j.id)}
          >
            <span className="ft-fit">
              <Fit value={f} />
            </span>
            <span className="ft-mjt">
              <b>{j.title}</b>
              <small>{j.meta}</small>
              <span className="fl-sk">
                {j.skills
                  .filter((s) => talent.skills.includes(s))
                  .map((s) => (
                    <i key={s} className="hit">
                      ✓ {s}
                    </i>
                  ))}
                {j.skills
                  .filter((s) => !talent.skills.includes(s))
                  .map((s) => (
                    <i key={s} className="miss">
                      {s}
                    </i>
                  ))}
              </span>
            </span>
          </button>
        ))}
      </div>
      <Link className="ft-post" href="/post-job">
        + Post a new job
      </Link>
      <div className="ft-mf">
        <button type="button" className="ft-b1" onClick={onClose}>
          Cancel
        </button>
        <button type="button" className="ft-b2" disabled={!cur} onClick={() => setSent(true)}>
          {cur ? `Invite to “${cur.j.title}”` : "Select a job"}
        </button>
      </div>
    </>
  );
};

export const TalentFinder = ({ talent, jobs }: { talent: FinderTalent[]; jobs: FinderJob[] }) => {
  const [mode, setMode] = useState<Mode>("browse");
  const [filters, setFilters] = useState<Filters>(FRESH);
  const [draft, setDraft] = useState("");
  const [sort, setSort] = useState<Sort>("rt");
  const [jobId, setJobId] = useState<string | null>(null);
  const [jobQuery, setJobQuery] = useState("");
  const [dialog, setDialog] = useState<{ kind: "video" | "match"; id: string } | null>(null);

  const job = jobs.find((j) => j.id === jobId) ?? null;
  const rows = useMemo(() => {
    const filtered = talent.filter((t) => {
      if (filters.vetted && !t.vetted) return false;
      if (filters.available && !t.available) return false;
      if (filters.level && t.level !== filters.level) return false;
      if (t.rate > filters.rate && filters.rate < 50) return false;
      if (filters.skills.length && !filters.skills.some((s) => t.skills.includes(s))) return false;
      const q = filters.q.toLowerCase();
      if (q && !`${t.name} ${t.role} ${t.skills.join(" ")} ${t.location}`.toLowerCase().includes(q))
        return false;
      return true;
    });
    if (job) {
      return filtered
        .map((t) => ({ t, f: fitScore(t, job) }))
        .filter((x) => x.f >= 25)
        .sort((a, b) => b.f - a.f);
    }
    const sorted = [...filtered];
    if (sort === "lo") sorted.sort((a, b) => a.rate - b.rate);
    else if (sort === "hi") sorted.sort((a, b) => b.rate - a.rate);
    else sorted.sort((a, b) => b.rating - a.rating);
    return sorted.map((t) => ({ t, f: 0 }));
  }, [talent, filters, job, sort]);

  const showCards = !(mode === "match" && !job);
  const active = talent.find((t) => t.id === dialog?.id) ?? null;
  const patch = (p: Partial<Filters>) => setFilters((f) => ({ ...f, ...p }));
  const clear = () => {
    setFilters(FRESH);
    setDraft("");
  };
  const switchMode = (m: Mode) => {
    setMode(m);
    if (m === "browse") setJobId(null);
  };
  const toggleSkill = (s: string) =>
    patch({
      skills: filters.skills.includes(s)
        ? filters.skills.filter((x) => x !== s)
        : [...filters.skills, s],
    });

  const pageSub = mode === "match" ? findTalentPage.subMatch : findTalentPage.subBrowse;

  return (
    <>
      <section className="ft">
        <div className="wrap">
          <div className="ft-top">
            <div>
              <div className="crumb">
                {findTalentPage.crumbs.map((c) => (
                  <span key={c.href}>
                    <a href={c.href}>{c.label}</a> /{" "}
                  </span>
                ))}
                <b>Find Talent</b>
              </div>
              <h1 className="ft-h1">{findTalentPage.title}</h1>
              <p className="ft-sub">{pageSub}</p>
            </div>
            <div className="ft-mode">
              <button
                type="button"
                className={cn(mode === "browse" && "on")}
                onClick={() => switchMode("browse")}
              >
                <GridGlyph /> Browse
              </button>
              <button
                type="button"
                className={cn(mode === "match" && "on")}
                onClick={() => switchMode("match")}
              >
                <SparkGlyph /> Match
              </button>
            </div>
          </div>
          <form
            className="ft-search"
            onSubmit={(e) => {
              e.preventDefault();
              patch({ q: draft.trim() });
            }}
          >
            <span>
              <SearchGlyph />
            </span>
            <input
              placeholder={findTalentPage.searchPlaceholder}
              aria-label="Search talent"
              value={draft}
              onChange={(e) => {
                setDraft(e.target.value);
                if (!e.target.value) patch({ q: "" });
              }}
            />
            <Button variant="green" arrow={false} type="submit">
              Search
            </Button>
          </form>

          <div className="ft-grid">
            <aside className="ft-side">
              <div className="ft-fh">
                <b>
                  <FilterGlyph /> Filters
                </b>
                <button type="button" onClick={clear}>
                  Clear all
                </button>
              </div>
              <label className="ft-ck">
                <input
                  type="checkbox"
                  checked={filters.vetted}
                  onChange={(e) => patch({ vetted: e.target.checked })}
                />{" "}
                Vetted only
              </label>
              <label className="ft-ck">
                <input
                  type="checkbox"
                  checked={filters.available}
                  onChange={(e) => patch({ available: e.target.checked })}
                />{" "}
                Available now
              </label>
              <div className="ft-blk">
                <b>Skills</b>
                {findTalentPage.skillGroups.map((g) => (
                  <div key={g.label} className="ft-sg">
                    <small>{g.label}</small>
                    <div>
                      {g.skills.map((s) => (
                        <button
                          key={s}
                          type="button"
                          className={cn(filters.skills.includes(s) && "on")}
                          aria-pressed={filters.skills.includes(s)}
                          onClick={() => toggleSkill(s)}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <div className="ft-blk">
                <b>Experience level</b>
                <div className="ft-rad">
                  {findTalentPage.levels.map((l) => (
                    <label key={l.label}>
                      <input
                        type="radio"
                        name="lv"
                        value={l.value}
                        checked={filters.level === l.value}
                        onChange={() => patch({ level: l.value })}
                      />{" "}
                      {l.label}
                    </label>
                  ))}
                </div>
              </div>
              <div className="ft-blk">
                <b>Max hourly rate</b>
                <input
                  type="range"
                  min={10}
                  max={50}
                  step={1}
                  value={filters.rate}
                  aria-label="Max hourly rate"
                  onChange={(e) => patch({ rate: Number(e.target.value) })}
                />
                <div className="ft-rv">
                  <span>$10</span>
                  <span>{filters.rate >= 50 ? "$50+" : `$${filters.rate}`}</span>
                </div>
              </div>
            </aside>

            <div className="ft-main">
              <div className="ft-banner" hidden={mode === "match"}>
                <span>
                  <SparkGlyph />
                </span>
                <div>
                  <b>{findTalentPage.bannerTitle}</b>
                  <small>{findTalentPage.bannerText}</small>
                </div>
                <Button variant="yellow" size="sm" onClick={() => switchMode("match")}>
                  Select a Job
                </Button>
              </div>

              <div className="ft-mpanel" hidden={mode !== "match"}>
                <div className="ft-mh">
                  <SparkGlyph />
                  <b>
                    Select a job for better matches <span>(optional)</span>
                  </b>
                </div>
                <div className="ft-jsearch">
                  <SearchGlyph size={16} />
                  <input
                    placeholder="Search your jobs..."
                    value={jobQuery}
                    onChange={(e) => setJobQuery(e.target.value)}
                  />
                </div>
                <div className="ft-jobs">
                  {jobs.map((j) => (
                    <button
                      key={j.id}
                      type="button"
                      className={cn("ft-job", jobId === j.id && "on")}
                      hidden={
                        !`${j.title} ${j.meta} ${j.skills.join(" ")}`
                          .toLowerCase()
                          .includes(jobQuery.toLowerCase())
                      }
                      onClick={() => setJobId(jobId === j.id ? null : j.id)}
                    >
                      <b>{j.title}</b>
                      <small>{j.meta}</small>
                      <span>
                        {j.skills.map((s) => (
                          <i key={s}>{s}</i>
                        ))}
                      </span>
                    </button>
                  ))}
                </div>
                <Link className="ft-post" href="/post-job">
                  + Post a New Job
                </Link>
              </div>

              <div className="ft-mempty" hidden={showCards}>
                <div className="ff-ei">
                  <SparkGlyph />
                </div>
                <h3>{findTalentPage.matchEmptyTitle}</h3>
                <p>{findTalentPage.matchEmptyText}</p>
              </div>

              <div className="ft-bar" hidden={!showCards}>
                <span>
                  {job
                    ? `${rows.length} freelancers ranked for “${job.title}”`
                    : `${rows.length} freelancer${rows.length === 1 ? "" : "s"} found`}
                </span>
                <SelectMenu
                  aria-label="Sort freelancers"
                  value={sort}
                  onChange={(e) => setSort(e.target.value as Sort)}
                >
                  <option value="rt">Highest Rated</option>
                  <option value="lo">Rate: Low to High</option>
                  <option value="hi">Rate: High to Low</option>
                  <option value="fit" hidden>
                    Best Fit
                  </option>
                </SelectMenu>
              </div>

              <div className="ft-cards" hidden={!showCards}>
                {rows.map(({ t, f }) => (
                  <article key={t.id} className={cn("ft-c", job && "ranked")}>
                    <div className="ft-media">
                      <Media t={t} size={320} />
                      <button
                        type="button"
                        className="ft-vid"
                        onClick={() => setDialog({ kind: "video", id: t.id })}
                      >
                        ▶ Intro video ›
                      </button>
                      {job && (
                        <div className="ft-fit">
                          <Fit value={f} />
                          <small>FIT</small>
                        </div>
                      )}
                      {t.vetted && <em className="ft-vt">✓ Vetted</em>}
                    </div>
                    <div className="ft-ch">
                      <div>
                        <b>{t.name}</b>
                        <small>
                          {t.role} · {t.location}
                        </small>
                      </div>
                      <span className="ft-rt">★ {t.rating.toFixed(1)}</span>
                    </div>
                    <div className="ft-tags">
                      {t.available ? (
                        <em className="ava">● Available now</em>
                      ) : (
                        <em className="busy">Busy · next month</em>
                      )}
                      <em>{t.jobsDone} jobs done</em>
                      <em>{t.level}</em>
                    </div>
                    <p className="ft-bio">{t.bio}</p>
                    <div className="fl-sk">
                      {t.skills.map((s) => (
                        <i key={s} className={cn(job?.skills.includes(s) && "hit")}>
                          {s}
                        </i>
                      ))}
                    </div>
                    <div className="ft-ft">
                      <strong>
                        ${t.rate} <small>/hr</small>
                      </strong>
                      <small>Remote</small>
                    </div>
                    <div className="ft-acts">
                      <Link className="ft-b1" href={`/freelancers/${t.id}`}>
                        View profile
                      </Link>
                      <button
                        type="button"
                        className="ft-b2"
                        onClick={() => setDialog({ kind: "match", id: t.id })}
                      >
                        {job ? "Invite to job" : "Match to a job"}
                      </button>
                    </div>
                  </article>
                ))}
              </div>

              <div className="ff-empty" hidden={!(showCards && rows.length === 0)}>
                <div className="ff-ei">
                  <SearchGlyph size={22} />
                </div>
                <h3>No freelancers match those filters</h3>
                <p>Try removing a filter or searching for a different skill.</p>
                <Button variant="green" onClick={clear}>
                  Clear Filters
                </Button>
              </div>
              <p className="fl-note">{findTalentPage.note}</p>
            </div>
          </div>
        </div>
      </section>

      <Modal
        open={!!active}
        onOpenChange={(o) => !o && setDialog(null)}
        title={active ? `${active.name}` : "Freelancer"}
        hideTitle
      >
        {active && dialog?.kind === "video" && (
          <>
            <div className="ft-vp">
              {active.image && <Image src={active.image} alt="" width={480} height={300} />}
              <span>▶</span>
            </div>
            <h3 id="ftmdh" className="ft-vh">
              {active.name} · {active.role}
            </h3>
            <p className="ft-ml">
              Every profile carries a 60-second intro video where the freelancer explains their work
              and how they like to collaborate. Sample profile shown.
            </p>
            <div className="ft-mf">
              <Link className="ft-b1" href={`/freelancers/${active.id}`}>
                View profile
              </Link>
              <button
                type="button"
                className="ft-b2"
                onClick={() => setDialog({ kind: "match", id: active.id })}
              >
                Match to a job
              </button>
            </div>
          </>
        )}
        {active && dialog?.kind === "match" && (
          <MatchDialog
            key={active.id}
            talent={active}
            jobs={jobs}
            preset={jobId}
            onClose={() => setDialog(null)}
          />
        )}
      </Modal>
    </>
  );
};
