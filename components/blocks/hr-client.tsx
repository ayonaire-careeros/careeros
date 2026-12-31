"use client";

import * as RadixTabs from "@/components/ui/tab-parts";
import { useState } from "react";
import { MockApp } from "@/components/product/mock-app";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { JourneyBlock, ProductTabsBlock, TiersBlock } from "@/types/page";
import { BlockHead } from "./shared";
import { SelectMenu } from "@/components/ui/select-menu";

const pillTab =
  "border-line text-green data-[state=active]:bg-green data-[state=active]:border-green focus-visible:ring-green cursor-pointer rounded-full border bg-white px-5 py-3 text-[15px] font-medium transition duration-[250ms] ease-[ease] outline-none focus-visible:ring-2 data-[state=active]:text-white data-[state=active]:shadow-[0_12px_24px_-14px_rgba(11,82,36,.7)]";

// Pill tabs that swap a headline, solution list and product preview
export const ProductTabs = ({ block }: { block: ProductTabsBlock }) => {
  return (
    <>
      <BlockHead header={block} tone={block.tone} className="mb-9" />
      <RadixTabs.Root defaultValue="0">
        <RadixTabs.List
          className="mb-[30px] flex flex-wrap justify-center gap-2"
          aria-label={block.title}
        >
          {block.panes.map((p, i) => (
            <RadixTabs.Trigger key={p.tab} value={String(i)} className={pillTab}>
              {p.tab}
            </RadixTabs.Trigger>
          ))}
        </RadixTabs.List>
        {block.panes.map((p, i) => (
          <RadixTabs.Content key={p.tab} value={String(i)} className="outline-none">
            <div
              className={cn(
                "wkin-40 grid items-center gap-10",
                block.bare
                  ? "min-[1001px]:grid-cols-[.8fr_1.2fr]"
                  : "border-line rounded-[32px] border bg-white p-6 min-[1001px]:grid-cols-[1fr_1.1fr] min-[1001px]:p-10",
              )}
            >
              <div className="min-w-0">
                <div className="mb-2.5 text-[12.5px] font-semibold tracking-[0.12em] text-[#c88d14] uppercase">
                  {p.num}
                </div>
                <h3 className="text-green m-0 text-[clamp(24px,2.4vw,32px)] leading-[1.15] font-semibold tracking-[-0.02em]">
                  {p.title}
                </h3>
                <p className="text-muted mt-2.5 mb-[18px] leading-[1.6]">{p.text}</p>
                {p.solutions && (
                  <ul className="m-0 mb-6 grid list-none gap-0.5 p-0">
                    {p.solutions.map((s) => (
                      <li
                        key={s.title}
                        className="before:bg-yellow relative flex flex-col border-b border-[#f1eee2] py-2.5 pl-[18px] before:absolute before:top-[17px] before:left-0 before:size-[7px] before:rounded-full before:content-['']"
                      >
                        <b className="text-ink text-[15px] font-semibold">{s.title}</b>
                        <span className="mt-0.5 text-[13.5px] text-[#6b7a6d]">{s.text}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {p.action && (
                  <Button href={p.action.href} variant={p.action.variant}>
                    {p.action.label}
                  </Button>
                )}
              </div>
              <div className="min-w-0">
                <MockApp app={p.app} />
              </div>
            </div>
          </RadixTabs.Content>
        ))}
      </RadixTabs.Root>
    </>
  );
};

// Numbered stages (onboard, manage, develop, offboard) with the tasks inside each
export const Journey = ({ block }: { block: JourneyBlock }) => {
  return (
    <>
      <BlockHead header={block} tone={block.tone} className="mb-10" />
      <RadixTabs.Root defaultValue="0">
        <RadixTabs.List
          className="mx-auto mb-[26px] grid max-w-[980px] grid-cols-[repeat(auto-fit,minmax(160px,1fr))] gap-2.5"
          aria-label={block.title}
        >
          {block.tabs.map((t, i) => (
            <RadixTabs.Trigger
              key={t.label}
              value={String(i)}
              className="border-line text-green data-[state=active]:bg-green data-[state=active]:border-green focus-visible:ring-green [&[data-state=active]>span]:text-yellow flex cursor-pointer flex-col items-start gap-1.5 rounded-[20px] border bg-white px-5 py-[18px] text-lg font-semibold transition duration-[250ms] ease-[ease] outline-none focus-visible:ring-2 data-[state=active]:text-white"
            >
              <span className="text-xs tracking-[0.1em] text-[#c88d14]">{t.num}</span>
              {t.label}
            </RadixTabs.Trigger>
          ))}
        </RadixTabs.List>
        {block.tabs.map((t, i) => (
          <RadixTabs.Content key={t.label} value={String(i)} className="outline-none">
            <div className="wkin-40 border-line mx-auto max-w-[980px] rounded-[26px] border bg-white px-6 py-[30px] md:px-[34px]">
              <h3 className="text-green m-0 text-2xl font-semibold">{t.title}</h3>
              <p className="text-muted mt-2 mb-0">{t.text}</p>
              <div className="mt-[18px] flex flex-wrap gap-2">
                {t.chips.map((c) => (
                  <span
                    key={c}
                    className="border-line bg-cream text-green inline-flex items-center rounded-full border px-3.5 py-2 text-sm font-medium"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </RadixTabs.Content>
        ))}
      </RadixTabs.Root>
    </>
  );
};

type Tier = TiersBlock["tiers"][number];

function Check({ dark }: { dark: boolean }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke={dark ? "#edac26" : "#55834c"}
      strokeWidth="2.5"
      aria-hidden="true"
      className="mt-px shrink-0"
    >
      <path d="m5 12 5 5 9-10" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function FeatureList({ items, dark }: { items: string[]; dark: boolean }) {
  return (
    <ul className="m-0 grid list-none gap-2.5 p-0">
      {items.map((f) => (
        <li key={f} className="flex items-start gap-2.5 text-sm leading-[1.4]">
          <Check dark={dark} />
          {f}
        </li>
      ))}
    </ul>
  );
}

function MoreFeatures({ more }: { more: NonNullable<Tier["more"]> }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="wk-more"
      >
        {more.label}
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#edac26"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M7 17 17 7M8 7h9v9" />
        </svg>
      </button>
      {open && (
        <RadixTabs.Root defaultValue="0" className="wk-entp">
          <RadixTabs.List className="wk-etabs" aria-label={more.label}>
            {more.groups.map((g, i) => (
              <RadixTabs.Trigger key={g.tab} value={String(i)}>
                {g.tab}
              </RadixTabs.Trigger>
            ))}
          </RadixTabs.List>
          {more.groups.map((g, i) => (
            <RadixTabs.Content key={g.tab} value={String(i)} className="wkin-40 outline-none">
              <FeatureList items={g.items} dark />
            </RadixTabs.Content>
          ))}
        </RadixTabs.Root>
      )}
    </>
  );
}

function Packages({ tier }: { tier: Tier }) {
  const [picked, setPicked] = useState<string[]>([]);
  const items = tier.packages ?? [];
  const builder = tier.builder;
  return (
    <>
      <div className="grid gap-1.5">
        {items.map((p) => (
          <label key={p} className="pm-pk">
            <input
              type="checkbox"
              checked={picked.includes(p)}
              onChange={() =>
                setPicked((cur) => (cur.includes(p) ? cur.filter((x) => x !== p) : [...cur, p]))
              }
            />
            <span className="pm-box" aria-hidden="true" />
            {p}
          </label>
        ))}
      </div>
      {builder && (
        <div className="bg-cream mt-[18px] grid gap-2.5 rounded-[18px] p-4" aria-live="polite">
          <b className="text-green">
            <span>{picked.length}</span> {builder.suffix}
          </b>
          {picked.length > 0 && (
            <div className="flex flex-wrap gap-[5px]">
              {picked.map((p) => (
                <span
                  key={p}
                  className="border-line text-green rounded-full border bg-white px-2.5 py-1 text-[11.5px]"
                >
                  {p}
                </span>
              ))}
            </div>
          )}
          <div className="grid gap-1.5 sm:grid-cols-2">
            <SelectMenu
              aria-label={builder.selectLabel}
              defaultValue=""
              className="border-line min-w-0 rounded-[10px] border bg-white p-[9px] text-[12.5px]"
            >
              <option value="" disabled>
                {builder.selectLabel}
              </option>
              {builder.options.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </SelectMenu>
            <input
              aria-label={builder.placeholder}
              placeholder={builder.placeholder}
              className="border-line min-w-0 rounded-[10px] border bg-white p-[9px] text-[12.5px]"
            />
          </div>
          <Button
            href={builder.action.href}
            variant={builder.action.variant}
            className="w-full justify-between"
          >
            {builder.action.label}
          </Button>
          {builder.note && <small className="text-muted text-[12px]">{builder.note}</small>}
        </div>
      )}
    </>
  );
}

// Three pricing tiers; the last one lets visitors tick the products they want
export const Tiers = ({ block }: { block: TiersBlock }) => {
  return (
    <>
      <BlockHead header={block} tone={block.tone} className="mb-12" />
      <div className="grid items-start gap-5 min-[1001px]:grid-cols-3">
        {block.tiers.map((t) => (
          <div
            key={t.name}
            className={cn(
              "rounded-[28px] border px-[30px] py-8",
              t.dark ? "bg-green border-green text-white" : "border-line bg-white",
            )}
          >
            <div className="flex items-center justify-between text-[13px] font-semibold tracking-[0.16em] text-[#c88d14]">
              {t.name}
              {t.badge && (
                <span className="bg-yellow text-green rounded-full px-2.5 py-1 text-[11.5px] tracking-normal">
                  {t.badge}
                </span>
              )}
            </div>
            <div
              className={cn(
                "mt-2.5 mb-2 text-[28px] font-semibold tracking-[-0.02em]",
                t.dark ? "text-white" : "text-green",
              )}
            >
              {t.range}
            </div>
            <p className={cn("mb-5 text-[14.5px]", t.dark ? "text-[#c9d6c3]" : "text-muted")}>
              {t.text}
            </p>
            {t.action && (
              <Button
                href={t.action.href}
                variant={t.action.variant}
                className="w-full justify-between"
              >
                {t.action.label}
              </Button>
            )}
            <div
              className={cn(
                "mt-6 mb-3 text-[13px] font-semibold",
                t.dark ? "text-yellow" : "text-green",
              )}
            >
              {t.label}
            </div>
            {t.features && <FeatureList items={t.features} dark={t.dark} />}
            {t.more && <MoreFeatures more={t.more} />}
            {t.packages && <Packages tier={t} />}
          </div>
        ))}
      </div>
      {block.note && (
        <p className="text-muted mx-auto mt-[30px] mb-0 max-w-[820px] text-center text-[13px]">
          {block.note}
        </p>
      )}
    </>
  );
};
