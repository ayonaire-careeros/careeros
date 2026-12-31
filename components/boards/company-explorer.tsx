"use client";

import Link from "@/components/ui/link";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { useToast } from "@/components/ui/toast";
import { companiesPage } from "@/constants/boards";
import { useStoredRecord } from "@/hooks/use-stored-record";
import { cn } from "@/lib/utils";
import type { Company } from "@/types/board";
import { HeartGlyph, SearchGlyph } from "./icons";
import { SelectMenu } from "@/components/ui/select-menu";

interface Filters {
  q: string;
  industry: string;
  country: string;
  pay: boolean;
  hiring: boolean;
  sort: string;
}

const FRESH: Filters = { q: "", industry: "", country: "", pay: false, hiring: true, sort: "most" };
const TEAM = ["p1", "p6", "t2", "p5"];

const sorters: Record<string, (a: Company, b: Company) => number> = {
  most: (a, b) => b.openRoles - a.openRoles,
  rated: (a, b) => b.rating - a.rating,
  reply: (a, b) => a.replyHours - b.replyHours,
  new: (a, b) => a.joinedDaysAgo - b.joinedDaysAgo,
  az: (a, b) => a.name.localeCompare(b.name),
};

function Cover({ company, height }: { company: Company; height?: number }) {
  return (
    <div
      className="jb-cv"
      style={{
        background: `linear-gradient(135deg,${company.colors[0]},${company.colors[1]})`,
        ...(height ? { height } : {}),
      }}
    >
      <b>{company.name}</b>
      <small>
        {company.hq} • {company.industry}
      </small>
    </div>
  );
}

function HeartButton({
  company,
  on,
  onToggle,
}: {
  company: Company;
  on: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      className={cn("jb-heart", on && "on")}
      aria-pressed={on}
      aria-label={`Follow ${company.name}`}
      onClick={(e) => {
        e.stopPropagation();
        onToggle();
      }}
    >
      <HeartGlyph />
    </button>
  );
}

export const CompanyExplorer = ({ companies }: { companies: Company[] }) => {
  const { toast } = useToast();
  const [hearts, toggleHeart] = useStoredRecord("jb_hearts");
  const [filters, setFilters] = useState<Filters>(FRESH);
  const [openId, setOpenId] = useState<string | null>(null);
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const track = useRef<HTMLDivElement>(null);

  const featured = useMemo(
    () => [...companies].sort((a, b) => b.rating - a.rating).slice(0, 6),
    [companies],
  );
  const rowData = useMemo(
    () => ({
      most: [...companies].sort((a, b) => b.openRoles - a.openRoles),
      pay: companies.filter((c) => c.payShown >= 60).sort((a, b) => b.payShown - a.payShown),
      new: companies
        .filter((c) => c.joinedDaysAgo <= 60)
        .sort((a, b) => a.joinedDaysAgo - b.joinedDaysAgo),
    }),
    [companies],
  );
  const all = useMemo(() => {
    const q = filters.q.trim().toLowerCase();
    return companies
      .filter((c) => {
        if (filters.industry && c.industry !== filters.industry) return false;
        if (filters.country && c.country !== filters.country) return false;
        if (filters.pay && c.payShown < 50) return false;
        if (filters.hiring && !c.openRoles) return false;
        if (q && !`${c.name} ${c.industry} ${c.hq} ${c.tagline}`.toLowerCase().includes(q))
          return false;
        return true;
      })
      .sort(sorters[filters.sort]);
  }, [companies, filters]);

  const opened = companies.find((c) => c.id === openId) ?? null;

  const goTo = (index: number) => {
    const el = track.current;
    const card = el?.querySelector<HTMLElement>(".jb-fc");
    if (!el || !card) return;
    const next = Math.max(0, Math.min(index, featured.length - 1));
    el.scrollTo({ left: next * (card.offsetWidth + 18), behavior: "smooth" });
  };

  const onScroll = () => {
    const el = track.current;
    const card = el?.querySelector<HTMLElement>(".jb-fc");
    if (!el || !card) return;
    setSlide(Math.round(el.scrollLeft / (card.offsetWidth + 18)));
  };

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (document.hidden) return;
      const el = track.current;
      const card = el?.querySelector<HTMLElement>(".jb-fc");
      if (!el || !card) return;
      const i = Math.round(el.scrollLeft / (card.offsetWidth + 18)) + 1;
      el.scrollTo({
        left: (i > featured.length - 2 ? 0 : i) * (card.offsetWidth + 18),
        behavior: "smooth",
      });
    }, 5000);
    return () => window.clearInterval(id);
  }, [paused, featured.length]);

  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (!hash || !companies.some((c) => c.id === hash)) return;
    const t = window.setTimeout(() => setOpenId(hash), 400);
    return () => window.clearTimeout(t);
  }, [companies]);

  const follow = (c: Company) => {
    const on = !hearts[c.id];
    toggleHeart(c.id, on);
    toast(on ? "Following. We’ll tell you when they post a role." : "Unfollowed");
  };

  const showMore = (key: "most" | "pay" | "new") => {
    setFilters({ ...FRESH, sort: key === "new" ? "new" : "most", pay: key === "pay" });
    document.getElementById("all")?.scrollIntoView({ behavior: "smooth" });
  };

  const card = (c: Company) => (
    <article
      key={c.id}
      className="jb-cc"
      tabIndex={0}
      aria-label={c.name}
      onClick={() => setOpenId(c.id)}
      onKeyDown={(e) => {
        if ((e.key === "Enter" || e.key === " ") && e.target === e.currentTarget) {
          e.preventDefault();
          setOpenId(c.id);
        }
      }}
    >
      <HeartButton company={c} on={!!hearts[c.id]} onToggle={() => follow(c)} />
      <Cover company={c} />
      <div className="jb-cb">
        <p>{c.tagline}</p>
        <div className="s">
          <span>{c.payShown}% show pay</span>
          <span>★ {c.rating}</span>
          <span>Replies in ~{c.replyHours}h</span>
        </div>
        <span className="o">
          {c.openRoles} open role{c.openRoles === 1 ? "" : "s"} →
        </span>
      </div>
    </article>
  );

  return (
    <>
      <section className="jb-hero ex">
        <div className="wrap">
          <div className="jb-exh">
            <div>
              <div className="jb-eyb">{companiesPage.eyebrow}</div>
              <h1 className="jb-h1">{companiesPage.title}</h1>
              <p className="jb-sub">{companiesPage.sub}</p>
            </div>
            <p className="jb-exp">{companiesPage.intro}</p>
          </div>
          <form className="jb-exs" onSubmit={(e) => e.preventDefault()}>
            <label className="jb-in big">
              <SearchGlyph />
              <input
                placeholder={companiesPage.searchPlaceholder}
                aria-label="Search companies"
                value={filters.q}
                onChange={(e) => {
                  setFilters({ ...filters, q: e.target.value });
                  if (e.target.value.trim())
                    document
                      .getElementById("all")
                      ?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
              />
            </label>
            <span>{all.length} found</span>
          </form>
        </div>
      </section>

      <section className="sec tight">
        <div className="wrap">
          <div className="jb-box">
            <div className="jb-boxh">
              <h2>{companiesPage.featuredTitle}</h2>
              <div className="jb-arr">
                <button
                  type="button"
                  aria-label="Previous"
                  onClick={() => {
                    setPaused(true);
                    goTo(slide - 1);
                  }}
                >
                  ←
                </button>
                <button
                  type="button"
                  aria-label="Next"
                  onClick={() => {
                    setPaused(true);
                    goTo(slide + 1);
                  }}
                >
                  →
                </button>
              </div>
            </div>
            <div
              ref={track}
              className="jb-feat"
              onScroll={onScroll}
              onPointerEnter={() => setPaused(true)}
            >
              {featured.map((c) => (
                <article
                  key={c.id}
                  className="jb-fc"
                  tabIndex={0}
                  aria-label={c.name}
                  onClick={() => setOpenId(c.id)}
                  onKeyDown={(e) => {
                    if ((e.key === "Enter" || e.key === " ") && e.target === e.currentTarget) {
                      e.preventDefault();
                      setOpenId(c.id);
                    }
                  }}
                >
                  <div
                    className="bg"
                    style={{ background: `linear-gradient(135deg,${c.colors[0]},${c.colors[1]})` }}
                  >
                    <i style={{ width: 260, height: 260, right: -60, top: -80 }} />
                    <i
                      style={{ width: 140, height: 140, right: 120, bottom: -60, opacity: 0.18 }}
                    />
                  </div>
                  <span className="big">{c.name[0]}</span>
                  <HeartButton company={c} on={!!hearts[c.id]} onToggle={() => follow(c)} />
                  <h3>{c.name}</h3>
                  <p>
                    {c.hq} • {c.industry}
                  </p>
                  <em>{c.openRoles} open roles</em>
                </article>
              ))}
            </div>
            <div className="jb-dots">
              {featured.map((c, i) => (
                <button
                  key={c.id}
                  type="button"
                  aria-label={`Go to slide ${i + 1}`}
                  className={cn(i === slide && "on")}
                  onClick={() => {
                    setPaused(true);
                    goTo(i);
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {companiesPage.rows.map((row) => (
        <section key={row.key} className="sec tight">
          <div className="wrap">
            <div className="jb-rowh">
              <div>
                <h2>{row.title}</h2>
                <p>{row.text}</p>
              </div>
              <button type="button" className="jb-showme" onClick={() => showMore(row.key)}>
                Show me more →
              </button>
            </div>
            <div className="jb-g3">{rowData[row.key].slice(0, 3).map(card)}</div>
          </div>
        </section>
      ))}

      <section className="sec cream" id="all">
        <div className="wrap">
          <div className="jb-rowh">
            <div>
              <h2>{companiesPage.allTitle}</h2>
              <p>{companiesPage.allText}</p>
            </div>
          </div>
          <div className="jb-chips">
            {["", ...companiesPage.industries].map((name) => (
              <button
                key={name || "all"}
                type="button"
                className={cn("jb-chip", filters.industry === name && "on")}
                onClick={() => setFilters({ ...filters, industry: name })}
              >
                {name || "All"}
              </button>
            ))}
          </div>
          <div className="jb-xf">
            <SelectMenu
              aria-label="Country"
              className="jb-sel"
              value={filters.country}
              onChange={(e) => setFilters({ ...filters, country: e.target.value })}
            >
              <option value="">All countries</option>
              {companiesPage.countries.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </SelectMenu>
            <label className="jb-tg">
              <input
                type="checkbox"
                checked={filters.pay}
                onChange={(e) => setFilters({ ...filters, pay: e.target.checked })}
              />{" "}
              Shows salaries
            </label>
            <label className="jb-tg">
              <input
                type="checkbox"
                checked={filters.hiring}
                onChange={(e) => setFilters({ ...filters, hiring: e.target.checked })}
              />{" "}
              Hiring now
            </label>
            <span className="jb-sp" />
            <SelectMenu
              aria-label="Sort companies"
              className="jb-sel"
              value={filters.sort}
              onChange={(e) => setFilters({ ...filters, sort: e.target.value })}
            >
              {companiesPage.sorts.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </SelectMenu>
          </div>
          <div className="jb-g3" aria-live="polite">
            {all.map(card)}
          </div>
          <div className="ff-empty" hidden={all.length > 0}>
            <h3>No companies match those filters</h3>
            <p>Try another industry or country.</p>
            <Button variant="green" onClick={() => setFilters(FRESH)}>
              Clear filters
            </Button>
          </div>
        </div>
      </section>

      <section className="sec tight">
        <div className="wrap">
          <div className="jb-cta">
            <div>
              <span>{companiesPage.cta.eyebrow}</span>
              <h3>{companiesPage.cta.title}</h3>
            </div>
            <div className="btns" style={{ margin: 0 }}>
              <Button variant="yellow" href={companiesPage.cta.primary.href}>
                {companiesPage.cta.primary.label}
              </Button>
              <Button variant="ghost" href={companiesPage.cta.secondary.href}>
                {companiesPage.cta.secondary.label}
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Modal
        open={!!opened}
        onOpenChange={(o) => !o && setOpenId(null)}
        title={opened?.name ?? "Company"}
        hideTitle
      >
        {opened && (
          <div className="jb-cm">
            <Cover company={opened} height={170} />
            <p style={{ color: "#3B4A3D" }}>
              {opened.tagline}. Team of {opened.size} people, headquartered in {opened.hq}.
            </p>
            <div className="jb-meta">
              <span className="jb-tag">★ {opened.rating} rating</span>
              <span className="jb-tag">Replies in ~{opened.replyHours}h</span>
              <span className="jb-tag">{opened.payShown}% of roles show pay</span>
            </div>
            <h4>Meet the team</h4>
            <div className="jb-team">
              {TEAM.map((i) => (
                <Image
                  key={i}
                  src={`/assets/images/people/${i}.jpg`}
                  alt=""
                  width={64}
                  height={64}
                />
              ))}
            </div>
            <h4>Open roles</h4>
            <div className="jb-roles">
              {opened.roles.length ? (
                opened.roles.map((r) => (
                  <Link key={r.id} href={`/jobs#${r.id}`}>
                    <span>
                      <b>{r.title}</b>
                      <br />
                      <small>
                        {r.location} · {r.workMode}
                      </small>
                    </span>
                    <small>{r.salary ?? "Salary not listed"}</small>
                  </Link>
                ))
              ) : (
                <p>No open roles right now.</p>
              )}
            </div>
            <div className="btns" style={{ marginTop: 18 }}>
              <Button variant="green" href="/jobs">
                See all jobs
              </Button>
              <Button variant="outline" onClick={() => follow(opened)}>
                {hearts[opened.id] ? "Following" : "Follow company"}
              </Button>
            </div>
            <p style={{ fontSize: 12.5, color: "#8A968B", marginTop: 12 }}>
              Sample company shown for illustration.
            </p>
          </div>
        )}
      </Modal>
    </>
  );
};
