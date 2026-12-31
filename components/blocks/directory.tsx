"use client";

import { useMemo, useState } from "react";
import { MatchDialog } from "@/components/boards/talent-finder";
import { Avatar } from "@/components/ui/avatar";
import { avatarColour } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "@/components/ui/icon";
import { Modal } from "@/components/ui/modal";
import { useToast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";
import type { FinderJob, FinderTalent } from "@/types/board";
import type { DirectoryItem, DirectorySpec, TalentProfile } from "@/types/directory";
import { SelectMenu } from "@/components/ui/select-menu";

const pillClass =
  "border-line text-green cursor-pointer rounded-[20px] border-[1.5px] bg-transparent px-4 py-[9px] min-h-[38px] text-sm leading-[1.2] font-medium pill-fill";

function Tags({ tags }: { tags: string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {tags.map((t) => (
        <span
          key={t}
          className="bg-cream text-green rounded-full px-3 py-1 text-[12.5px] font-medium"
        >
          {t}
        </span>
      ))}
    </div>
  );
}

// What the match dialog needs to score a profile against a job
const toFinderTalent = (t: TalentProfile): FinderTalent => ({
  id: t.id,
  name: t.name,
  image: null,
  role: t.role,
  location: t.location,
  skills: t.skills,
  rate: Number(t.rate.replace(/\D/g, "")),
  rating: 0,
  jobsDone: 0,
  available: /now/i.test(t.availability),
  vetted: true,
  level: t.level,
  bio: t.bio,
});

function Card({
  item,
  onOpen,
  onMatch,
}: {
  item: DirectoryItem;
  onOpen: () => void;
  onMatch: () => void;
}) {
  const { talent: t, internship: i } = item;
  return (
    <article className="card-rail border-line flex flex-col gap-3.5 rounded-3xl border bg-white p-6">
      {t && (
        <>
          <div className="flex items-center gap-3.5">
            <Avatar name={t.name} size={58} colour={avatarColour(t.name)} />
            <div>
              <h3 className="text-green m-0 text-lg font-semibold">{t.name}</h3>
              <div className="text-muted mt-0.5 text-sm">{t.role}</div>
              <span className="text-sage inline-flex items-center gap-1 text-xs font-semibold">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                Verified · {t.location}
              </span>
            </div>
          </div>
          <div className="mt-0.5 flex flex-wrap gap-1.5">
            {t.skills.map((s) => (
              <span
                key={s}
                className="bg-cream text-green rounded-[10px] px-2.5 py-[5px] text-[12.5px]"
              >
                {s}
              </span>
            ))}
          </div>
          <p className="text-muted m-0 mt-0.5 text-sm leading-[1.55]">{t.bio}</p>
          <div className="text-muted border-line mt-auto flex items-center justify-between border-t pt-3.5 text-sm">
            <span>
              <b className="text-green">{t.rate}</b> · {t.availability}
            </span>
            <span>{t.engagement}</span>
          </div>
          <div className="ft-acts mt-0!">
            <button type="button" className="ft-b1" onClick={onOpen}>
              View profile
            </button>
            <button type="button" className="ft-b2" onClick={onMatch}>
              Match to a job
            </button>
          </div>
        </>
      )}
      {i && (
        <>
          <div className="flex items-center justify-between">
            <span className="text-green rounded-[10px] bg-[rgba(237,172,38,0.18)] px-2.5 py-[5px] text-[13px] font-semibold">
              {i.category}
            </span>
            <span className="text-muted text-[13px]">{i.duration}</span>
          </div>
          <h3 className="text-green m-0 mt-0.5 text-xl font-semibold">{i.title}</h3>
          <div className="text-muted -mt-2.5 text-sm">{i.organisation}</div>
          <p className="text-muted m-0 -mt-1 flex-1 text-[14.5px] leading-[1.55]">
            {i.description}
          </p>
          <div className="mt-0.5 flex flex-wrap gap-1.5">
            {i.tags.map((s) => (
              <span
                key={s}
                className="bg-cream text-green rounded-[10px] px-2.5 py-[5px] text-[12.5px]"
              >
                {s}
              </span>
            ))}
          </div>
          <div className="border-line mt-0.5 flex items-center justify-between border-t pt-3.5 text-sm">
            <span className="text-muted">{i.fee}</span>
            <button
              type="button"
              onClick={onOpen}
              className="text-green inline-flex cursor-pointer items-center gap-1 font-semibold"
            >
              Details &amp; apply
              <ArrowUpRight size={14} />
            </button>
          </div>
        </>
      )}
    </article>
  );
}

function Detail({
  item,
  onDone,
  onClose,
}: {
  item: DirectoryItem;
  onDone: (message: string) => void;
  onClose: () => void;
}) {
  const { talent: t, internship: i } = item;
  if (t) {
    return (
      <div>
        <div className="flex items-center gap-4">
          <Avatar name={t.name} size={72} />
          <div>
            <h2 className="text-green m-0 text-2xl font-semibold">{t.name}</h2>
            <p className="text-muted m-0">
              {t.role} · {t.location}
            </p>
          </div>
        </div>
        <p className="text-muted mt-5 leading-[1.65]">{t.bio}</p>
        <div className="mt-4">
          <Tags tags={t.skills} />
        </div>
        <p className="text-green mt-5">
          <b>{t.rate}</b> · {t.availability} · {t.years} years’ experience
        </p>
        <Button
          className="mt-4"
          arrow
          onClick={() =>
            onDone("Introduction requested. We’ll confirm availability within 24 hours.")
          }
        >
          Request an introduction
        </Button>
      </div>
    );
  }
  if (!i) return null;
  return (
    <div>
      <span className="bg-cream text-green rounded-full px-3 py-[5px] text-[13px] font-semibold">
        {i.category}
      </span>
      <h2 className="text-green mt-3.5 mb-0 text-2xl font-semibold">{i.title}</h2>
      <p className="text-muted mt-1.5">
        {i.organisation} · {i.duration} · {i.fee}
      </p>
      <p className="text-muted mt-4 leading-[1.65]">{i.description}</p>
      <p className="text-muted mt-3 leading-[1.65]">
        <b className="text-green">Eligibility:</b> {i.eligibility}
      </p>
      <p className="bg-cream text-green mt-4 rounded-2xl p-4 text-sm">
        Completing an internship is not the same as being offered a job. Placement depends on
        partner capacity and your performance.
      </p>
      <Button
        className="mt-5"
        arrow
        onClick={() => {
          onClose();
          window.location.hash = "apply";
        }}
      >
        Apply for this internship
      </Button>
    </div>
  );
}

// Searchable, filterable list with a detail dialog
export const Directory = ({
  spec,
  items,
  jobs,
}: {
  spec: DirectorySpec;
  items: DirectoryItem[];
  jobs: FinderJob[];
}) => {
  const { toast } = useToast();
  const [match, setMatch] = useState<FinderTalent | null>(null);
  const [query, setQuery] = useState("");
  const [pill, setPill] = useState("");
  const [selects, setSelects] = useState<Record<string, string>>({});
  const [open, setOpen] = useState<DirectoryItem | null>(null);

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((it) => {
      if (pill && it.fields[spec.pillKey] !== pill) return false;
      for (const [k, v] of Object.entries(selects)) if (v && it.fields[k] !== v) return false;
      return !q || it.haystack.includes(q);
    });
  }, [items, pill, selects, query, spec.pillKey]);

  return (
    <div>
      <div className="mb-7 flex flex-wrap gap-3">
        <label className="border-line focus-within:border-green flex h-14 min-w-[240px] flex-1 items-center gap-3 rounded-full border-[1.5px] bg-white px-5">
          <span className="sr-only">Search</span>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
            className="text-muted flex-none"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={spec.search}
            className="text-ink w-full bg-transparent outline-none"
          />
        </label>
        {spec.selects.map((s) => (
          <SelectMenu
            filter
            key={s.key}
            aria-label={s.options[0]?.label}
            value={selects[s.key] ?? ""}
            onChange={(e) => setSelects((p) => ({ ...p, [s.key]: e.target.value }))}
            className="border-line text-green rounded-full border bg-white px-5 py-3"
          >
            {s.options.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </SelectMenu>
        ))}
      </div>
      <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Category">
        {spec.pills.map((p) => {
          const value = p === "All" ? "" : p;
          const on = pill === value;
          return (
            <button
              key={p}
              type="button"
              aria-pressed={on}
              onClick={() => setPill(value)}
              className={cn(pillClass, on && "bg-green border-green text-white after:hidden")}
            >
              {p}
            </button>
          );
        })}
      </div>
      <p className="text-muted mb-[18px] text-[15px]" aria-live="polite">
        <b className="text-green">{shown.length}</b> {spec.count}
      </p>
      {shown.length ? (
        <div
          key={JSON.stringify([pill, selects, query])}
          className="tcards-in grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:[&>:last-child:nth-child(3n+1)]:col-start-2 sm:max-lg:[&>:last-child:nth-child(odd)]:col-span-2 sm:max-lg:[&>:last-child:nth-child(odd)]:w-[calc(50%-10px)] sm:max-lg:[&>:last-child:nth-child(odd)]:justify-self-center"
        >
          {shown.map((it) => (
            <Card
              key={it.id}
              item={it}
              onOpen={() => setOpen(it)}
              onMatch={() => it.talent && setMatch(toFinderTalent(it.talent))}
            />
          ))}
        </div>
      ) : (
        <p className="text-muted border-line rounded-2xl border border-dashed p-10 text-center">
          {spec.empty}
        </p>
      )}
      <div data-board>
        <Modal
          open={match !== null}
          onOpenChange={(o) => !o && setMatch(null)}
          title={match?.name ?? "Freelancer"}
          hideTitle
        >
          {match && (
            <MatchDialog talent={match} jobs={jobs} preset={null} onClose={() => setMatch(null)} />
          )}
        </Modal>
      </div>
      <Modal
        open={open !== null}
        onOpenChange={(o) => !o && setOpen(null)}
        title={open?.talent?.name ?? open?.internship?.title ?? ""}
        hideTitle
      >
        {open && (
          <Detail
            item={open}
            onClose={() => setOpen(null)}
            onDone={(m) => {
              setOpen(null);
              toast(m);
            }}
          />
        )}
      </Modal>
    </div>
  );
};
