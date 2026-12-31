"use client";

import { AfterBlock } from "./after-block";
import Link from "@/components/ui/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { PlanRequest } from "./plan-request";
import type {
  AiPickerBlock,
  AiPlan,
  AiPlansBlock,
  AiTabsBlock,
  AllowancesBlock,
  ToolGridBlock,
} from "@/types/page";
import { BlockHead, PageIcon } from "./shared";

// Grid of the individual AI tools in one category
export const ToolGrid = ({ block }: { block: ToolGridBlock }) => {
  return (
    <>
      <BlockHead stacked header={block} tone={block.tone} className="mb-[26px]" />
      <ul className="m-0 grid list-none grid-cols-1 gap-3 p-0 min-[701px]:grid-cols-2 lg:grid-cols-3">
        {block.tools.map((t) => (
          <li
            key={t.label}
            data-tilt
            className="group border-line text-green hover:border-green hover:bg-green flex items-center gap-3 rounded-[18px] border bg-white px-[18px] py-4 text-[15px] font-medium transition-colors duration-200 hover:text-white"
          >
            <PageIcon
              name={t.icon}
              size={15}
              strokeWidth={2.6}
              className="text-green group-hover:text-yellow flex-none"
            />
            <span>{t.label}</span>
          </li>
        ))}
      </ul>
    </>
  );
};

function Plan({ plan, yearly }: { plan: AiPlan; yearly: boolean }) {
  const [all, setAll] = useState(false);
  const hasExtra = plan.features.some((f) => f.extra);
  const price = yearly && plan.price.yearly ? plan.price.yearly : plan.price.monthly;
  const billed = plan.billed ? (yearly ? plan.billed.yearly : plan.billed.monthly) : null;
  const button = `aip-b ${plan.cta.variant === "yellow" ? "y" : "o"}`;
  return (
    <div className="aip-c">
      {plan.tag && <span className="aip-tag">{plan.tag}</span>}
      <div className="aip-nm">{plan.name}</div>
      <div className="aip-pr">
        <b>{price}</b>
        <small>{plan.price.note}</small>
      </div>
      {billed && <p className="aip-bt">{billed}</p>}
      <p className="aip-d">{plan.desc}</p>
      {plan.uses && <p className="aip-u">{plan.uses}</p>}
      <ul className={cn("aip-ul", hasExtra && "aip-more", all && "open")}>
        {plan.features.map((f) => (
          <li key={f.text} className={f.extra ? "x" : undefined}>
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#0B5224"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M20 6 9 17l-5-5" />
            </svg>
            <span>{f.text}</span>
          </li>
        ))}
      </ul>
      {hasExtra && plan.showAll && (
        <button
          type="button"
          aria-expanded={all}
          onClick={() => setAll((v) => !v)}
          className="aip-mbtn"
        >
          {all ? "Show fewer tools" : plan.showAll}
        </button>
      )}
      {plan.footnote && <p className="aip-x">{plan.footnote}</p>}
      {plan.cta.request ? (
        <PlanRequest cta={plan.cta} className={button} />
      ) : (
        <Link href={plan.cta.href ?? "/contact"} className={button}>
          {plan.cta.label}
        </Link>
      )}
    </div>
  );
}

// Three plans with a monthly and yearly switch, plus an upsell strip
export const AiPlans = ({ block }: { block: AiPlansBlock }) => {
  const [yearly, setYearly] = useState(false);
  const hasYearly = block.plans.some((p) => p.price.yearly);
  return (
    <>
      <div className="aip-hd">
        <BlockHead stacked header={block} tone={block.tone} />
        {hasYearly && (
          <div role="group" aria-label="Billing period" className="aip-bill">
            {(
              [
                [false, "Monthly"],
                [true, "Yearly"],
              ] as const
            ).map(([val, label]) => (
              <button
                key={label}
                type="button"
                aria-pressed={yearly === val}
                onClick={() => setYearly(val)}
                className={yearly === val ? "on" : undefined}
              >
                {label}
                {val && <em>Save 20%</em>}
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="aip-g">
        {block.plans.map((p) => (
          <Plan key={p.name} plan={p} yearly={yearly} />
        ))}
      </div>
      {block.strip && (
        <div className="aip-strip">
          <div>
            <b>{block.strip.title}</b>
            <p>{block.strip.text}</p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {block.strip.actions.map((a) => (
              <Button key={a.label} href={a.href} variant={a.variant} arrow>
                {a.label}
              </Button>
            ))}
          </div>
        </div>
      )}
    </>
  );
};

// Six categories as picker cards; the chosen one shows its plans below
export const AiPicker = ({ block }: { block: AiPickerBlock }) => {
  const [active, setActive] = useState(block.picks[0]?.id ?? "");
  const current = block.picks.find((p) => p.id === active);

  // A link such as /ai-pricing#resume opens that category
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!block.picks.some((p) => p.id === id)) return;
    const timer = setTimeout(() => setActive(id), 300);
    return () => clearTimeout(timer);
  }, [block.picks]);

  const pick = (id: string) => {
    setActive(id);
    const plans = document.getElementById("plans");
    if (plans)
      window.scrollTo({
        top: plans.getBoundingClientRect().top + window.scrollY - 100,
        behavior: "smooth",
      });
    window.history.replaceState(null, "", `#${id}`);
  };

  return (
    <>
      <BlockHead
        stacked
        header={block}
        tone={block.tone}
        className="mb-[30px] max-w-[760px] [&_p]:mt-3"
      />
      <div className="grid gap-3.5 min-[1001px]:grid-cols-3">
        {block.picks.map((p) => {
          const on = p.id === active;
          return (
            <button
              key={p.id}
              type="button"
              data-tilt
              aria-pressed={on}
              onClick={() => pick(p.id)}
              className={cn(
                "group border-line hover:border-green hover:bg-green flex cursor-pointer flex-col items-start gap-1.5 rounded-[22px] border-[1.5px] bg-white p-[22px] text-left transition-colors duration-200",
                on && "border-green shadow-[inset_0_0_0_1px_#0B5224]",
              )}
            >
              <span className="mb-1.5 grid size-11 place-items-center rounded-[14px] bg-[#F4F1E4]">
                <PageIcon name={p.icon} size={26} className="text-sage" />
              </span>
              <small className="text-xs font-semibold tracking-[0.08em] text-[#8A7A4A] group-hover:text-white">
                {p.num}
              </small>
              <b className="text-green text-lg leading-tight font-semibold group-hover:text-white">
                {p.title}
              </b>
              <span className="text-muted text-sm leading-normal group-hover:text-[#C9D6C3]">
                {p.text}
              </span>
              <em className="text-green group-hover:text-yellow mt-auto pt-2 text-[13px] font-semibold not-italic">
                {p.note}
              </em>
            </button>
          );
        })}
      </div>
      {current?.plans && (
        <div id="plans" className="mt-14">
          <AiPlans block={current.plans} />
          {current.plans.footer && <AfterBlock after={current.plans.footer} />}
        </div>
      )}
    </>
  );
};

// Every tool in the suite, one category at a time
export const AiTabs = ({ block }: { block: AiTabsBlock }) => {
  const [active, setActive] = useState(block.tabs[0]?.id ?? "");
  const tab = block.tabs.find((t) => t.id === active);
  return (
    <>
      <BlockHead
        stacked
        header={block}
        tone={block.tone}
        className="mb-[30px] max-w-[760px] [&_p]:mt-3"
      />
      <div role="tablist" className="mb-8 flex flex-wrap gap-2">
        {block.tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={t.id === active}
            onClick={() => setActive(t.id)}
            className={cn(
              "cursor-pointer rounded-full border px-4 py-2.5 text-sm font-semibold",
              t.id === active
                ? "bg-green border-green text-white"
                : "border-line bg-white text-[#2F3D31]",
            )}
          >
            {t.label}
          </button>
        ))}
      </div>
      {tab && (
        <div role="tabpanel" className="border-line rounded-[26px] border bg-white p-7">
          <div className="mb-5 flex items-center justify-between">
            <b className="text-green text-[19px] font-semibold">{tab.title}</b>
            <span className="text-sage text-sm font-semibold">{tab.count}</span>
          </div>
          <div className="grid gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
            {tab.tools.map((t) => (
              <span key={t.label} className="text-ink flex items-start gap-2.5 text-[15px]">
                <PageIcon name={t.icon} size={18} className="text-sage mt-0.5 flex-none" />
                {t.label}
              </span>
            ))}
          </div>
        </div>
      )}
    </>
  );
};

// Numbered rules in a row, with a closing note
export const Allowances = ({ block }: { block: AllowancesBlock }) => {
  return (
    <>
      <BlockHead
        stacked
        header={block}
        tone={block.tone}
        className="mb-[30px] max-w-[760px] [&_p]:mt-3"
      />
      <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        {block.items.map((it) => (
          <div key={it.num} className="border-line rounded-[22px] border bg-white p-[22px]">
            <span className="text-[13px] font-semibold text-[#8a7a4a]">{it.num}</span>
            <b className="text-green mt-2.5 block text-[17px] font-semibold">{it.title}</b>
            <p className="text-muted m-0 mt-2 text-[14.5px] leading-[1.55]">{it.text}</p>
          </div>
        ))}
      </div>
      {block.note && <p className="text-muted mt-6 mb-0 text-[14.5px]">{block.note}</p>}
    </>
  );
};
