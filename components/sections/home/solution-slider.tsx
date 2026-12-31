"use client";

import { useEffect, useRef, useState } from "react";
import Link from "@/components/ui/link";
import { getGsap } from "@/lib/gsap";
import { usePrefersReducedMotion, useMediaQuery } from "@/hooks/use-media";
import { getLenis } from "@/components/animations/smooth-scroll";
import { ArrowUpRight } from "@/components/ui/icon";
import { cn } from "@/lib/utils";
import type { SolutionTrack } from "@/types/home";

type Tone = "green" | "white" | "yellow";

const tones: Record<
  Tone,
  {
    card: string;
    num: string;
    arrow: string;
    label: string;
    head: string;
    body: string;
    check: string;
    cta: string;
  }
> = {
  green: {
    card: "bg-green text-cream border-green hover:border-yellow",
    num: "bg-white/12 text-yellow",
    arrow: "bg-yellow text-green",
    label: "text-yellow",
    head: "text-cream",
    body: "text-cream opacity-[.82]",
    check: "text-yellow",
    cta: "text-yellow",
  },
  white: {
    card: "bg-white text-green border-line hover:border-green",
    num: "bg-cream text-green",
    arrow: "bg-green text-white",
    label: "text-sage",
    head: "text-green",
    body: "text-green opacity-[.82]",
    check: "text-green",
    cta: "text-green",
  },
  yellow: {
    card: "bg-yellow text-green border-yellow hover:border-green",
    num: "bg-white/45 text-green",
    arrow: "bg-green text-yellow",
    label: "text-green",
    head: "text-green",
    body: "text-green opacity-[.82]",
    check: "text-green",
    cta: "text-green",
  },
};

const cycles: Record<"employer" | "talent", Tone[]> = {
  employer: ["green", "white", "yellow"],
  talent: ["yellow", "green", "white"],
};

function Check({ className }: { className?: string }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("flex-none", className)}
      aria-hidden="true"
    >
      <path d="m5 12 5 5 9-10" />
    </svg>
  );
}

// One row of solution cards
export const SolutionSlider = ({
  track,
  kind,
}: {
  track: SolutionTrack;
  kind: "employer" | "talent";
}) => {
  const reduce = usePrefersReducedMotion();
  const wide = useMediaQuery("(min-width: 1024px)", false);
  const pinned = wide && !reduce;
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<{ start: number; end: number } | null>(null);
  const [index, setIndex] = useState(0);
  const count = track.cards.length;

  useEffect(() => {
    if (!pinned) return;
    const pin = pinRef.current;
    const row = trackRef.current;
    if (!pin || !row) return;
    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      const distance = () => Math.max(0, row.scrollWidth - pin.clientWidth + 100);
      // The design gives a little more scrolling than the cards travel
      const length = () => distance() * 1.1 + 72;
      gsap.to(row, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: pin,
          start: "top 8%",
          end: () => `+=${length()}`,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            triggerRef.current = { start: self.start, end: self.end };
            setIndex(Math.min(count - 1, Math.round(self.progress * (count - 1))));
          },
          onRefresh: (self) => {
            triggerRef.current = { start: self.start, end: self.end };
          },
        },
      });
    }, pin);
    return () => ctx.revert();
  }, [pinned, count]);

  function go(to: number) {
    const next = Math.max(0, Math.min(count - 1, to));
    if (pinned && triggerRef.current) {
      const { start, end } = triggerRef.current;
      const top = start + ((end - start) * next) / (count - 1);
      const lenis = getLenis();
      if (lenis) lenis.scrollTo(top, { duration: 1.1 });
      else window.scrollTo({ top, behavior: "smooth" });
    } else if (scroller.current) {
      const card = scroller.current.querySelector<HTMLElement>("[data-card]");
      const step = card ? card.offsetWidth + 24 : 320;
      scroller.current.scrollTo({ left: next * step, behavior: "smooth" });
      setIndex(next);
    }
  }

  // As in the design, the counter and arrows join from the fourth card
  const late = pinned && index < 3;
  const controls = cn(
    "transition-[opacity,visibility] duration-500",
    late && "invisible opacity-0",
  );
  const cycle = cycles[kind];
  const progress = count > 1 ? (index / (count - 1)) * 100 : 100;

  return (
    <div ref={pinRef} className="bg-white pt-[42px] pb-10">
      <div className="mx-auto flex w-[min(var(--w),calc(100%-48px))] flex-wrap items-center gap-5">
        <p className="text-green m-0 text-sm font-semibold tracking-[0.14em]">{track.label}</p>
        <span aria-hidden="true" className="bg-line h-px flex-1" />
        <p className="text-muted m-0 text-[13px] whitespace-nowrap">
          <span className={controls}>
            <span className="text-green font-semibold">{String(index + 1).padStart(2, "0")}</span>{" "}
            /{" "}
          </span>
          {track.count}
        </p>
        <div className={cn("flex gap-2", controls)}>
          <button
            type="button"
            aria-label={`Previous ${kind} solution`}
            onClick={() => go(index - 1)}
            disabled={index === 0}
            className="border-green text-green hover:bg-green disabled:hover:text-green flex size-10 cursor-pointer items-center justify-center rounded-full border-[1.5px] transition hover:text-white disabled:cursor-default disabled:opacity-35 disabled:hover:bg-transparent"
          >
            <ArrowUpRight className="-rotate-[135deg]" />
          </button>
          <button
            type="button"
            aria-label={`Next ${kind} solution`}
            onClick={() => go(index + 1)}
            disabled={index === count - 1}
            className="bg-green hover:bg-green-hover flex size-10 cursor-pointer items-center justify-center rounded-full text-white transition disabled:cursor-default disabled:opacity-35"
          >
            <ArrowUpRight className="rotate-45" />
          </button>
        </div>
      </div>

      <div
        ref={scroller}
        data-name="Talent carousel"
        className={cn(
          "mt-6 pb-2",
          pinned
            ? "overflow-hidden pl-[max(24px,calc((100%-var(--w))/2))]"
            : "snap-x snap-mandatory [scrollbar-width:none] overflow-x-auto px-6 [&::-webkit-scrollbar]:hidden",
        )}
      >
        <ul ref={trackRef} className="m-0 flex w-max list-none gap-6 p-0">
          {track.cards.map((card, i) => {
            const t = tones[cycle[i % cycle.length]];
            return (
              <li
                data-notilt
                key={card.num}
                data-card
                className={cn(
                  "group/card hover:border-green relative flex min-h-[480px] w-[min(86vw,394px)] flex-none snap-start flex-col overflow-hidden rounded-[28px] border p-7 transition-[border-color] duration-500",
                  t.card,
                )}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={cn(
                      "rounded-full px-3 py-1.5 text-[13px] font-semibold tracking-[0.06em]",
                      t.num,
                    )}
                  >
                    {card.num}
                  </span>
                  <span
                    className={cn(
                      "flex size-10 items-center justify-center rounded-full transition-transform duration-600 group-hover/card:scale-[1.08] group-hover/card:rotate-45",
                      t.arrow,
                    )}
                  >
                    <ArrowUpRight size={16} />
                  </span>
                </div>
                <p className={cn("m-0 mt-6 text-[13px] font-semibold", t.label)}>{card.title}</p>
                <h3
                  className={cn(
                    "m-0 mt-2 text-[25px] leading-[1.12] font-semibold tracking-[-0.03em] transition-transform duration-600 group-hover/card:-translate-y-1",
                    t.head,
                  )}
                >
                  {card.tagline}
                </h3>
                <p className={cn("mt-3.5 mb-0 text-[15px] leading-[1.55]", t.body)}>{card.text}</p>
                <ul className="m-0 mt-auto mb-6 flex list-none flex-col gap-2.5 p-0 pt-6">
                  {card.features.map((f) => (
                    <li key={f} className="flex items-center gap-2.5 text-[14px]">
                      <Check className={t.check} />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="#start"
                  className={cn(
                    "text-sm font-semibold outline-none after:absolute after:inset-0 focus-visible:underline",
                    t.cta,
                  )}
                >
                  {card.cta} →
                </Link>
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-0 bottom-0 h-[5px] origin-left scale-x-0 transition-transform duration-600 ease-[cubic-bezier(.65,0,.35,1)] group-hover/card:scale-x-100",
                    cycle[i % cycle.length] === "yellow" ? "bg-green" : "bg-yellow",
                  )}
                />
              </li>
            );
          })}
        </ul>
      </div>
      <div className="mx-auto mt-5 w-[min(var(--w),calc(100%-48px))]" aria-hidden="true">
        <div className="bg-line h-[3px] rounded-full">
          <div
            className="bg-yellow h-full rounded-full transition-[width] duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
};
