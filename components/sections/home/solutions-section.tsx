import Link from "@/components/ui/link";
import { Heading } from "@/components/ui/heading";
import { Container } from "@/components/layout/container";
import { ArrowUpRight } from "@/components/ui/icon";
import { Glyph } from "@/components/ui/glyph";
import { cn } from "@/lib/utils";
import type { SolutionsContent } from "@/types/home";
import { SolutionSlider } from "./solution-slider";

// Solutions: two pinned card sliders (employers, then professionals) and the "two ways to start"
// card
export const SolutionsSection = ({ content }: { content: SolutionsContent }) => {
  const { closing } = content;
  return (
    <section aria-labelledby="solutions-title" className="bg-white pb-16 min-[701px]:pb-24">
      <Container className="pt-16 text-center sm:pt-0">
        <span id="solutions-title" className="sr-only">
          {content.heading}
        </span>
        <div className="mx-auto max-w-[900px]">
          <Heading lines={[content.heading]} accent={false} className="text-section" />
        </div>
        <p className="text-muted mx-auto mt-5 mb-0 max-w-[620px] text-[18px] leading-[1.6]">
          {content.lead}
        </p>
      </Container>

      <SolutionSlider track={content.tracks[0]} kind="employer" />
      <SolutionSlider track={content.tracks[1]} kind="talent" />

      <Container>
        <div
          id="start-paths"
          className="relative isolate mt-6 grid items-center gap-10 overflow-hidden rounded-[36px] bg-[#F3EAD0] p-8 sm:p-14 sm:pb-10 lg:grid-cols-[1fr_520px] lg:gap-12"
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[radial-gradient(60%_90%_at_0%_0%,#FBF3D9_0%,rgba(251,243,217,0)_60%),radial-gradient(55%_80%_at_100%_100%,rgba(237,172,38,.45)_0%,rgba(237,172,38,0)_60%)]"
          />
          <svg
            aria-hidden="true"
            viewBox="0 0 560 560"
            className="fx-orb pointer-events-none absolute -top-[180px] -right-[160px] -z-10 size-[560px] opacity-55"
            fill="none"
            stroke="#EDAC26"
            strokeDasharray="4 8"
          >
            <circle cx="280" cy="280" r="270" />
            <circle cx="280" cy="280" r="200" />
            <circle cx="280" cy="280" r="130" />
          </svg>
          <div>
            <span className="bg-green/8 text-green inline-flex items-center gap-2 rounded-[20px] px-3.5 py-[7px] text-xs font-semibold tracking-[0.14em]">
              <i className="bg-yellow inline-block size-[7px] rounded-full shadow-[0_0_0_4px_rgba(237,172,38,.25)]" />
              {closing.eyebrow}
            </span>
            <h3 className="text-green m-0 mt-5 max-w-[560px] text-[clamp(34px,3.2vw,46px)] leading-[1.04] font-semibold tracking-[-0.035em]">
              <span className="text-sage">
                {closing.title[0]} {closing.title[1]}
              </span>{" "}
              <em className="bg-[linear-gradient(transparent_62%,rgba(237,172,38,.55)_62%)] px-1 not-italic">
                {closing.title[2]}
              </em>
            </h3>
            <p className="mt-4 mb-0 max-w-[480px] text-[17px] leading-[1.6] text-[#4E5E50]">
              {closing.lead}
            </p>
            <p className="mt-7 mb-0 text-[13px] text-[#6B7A6C]">{closing.note}</p>
          </div>
          <div className="flex flex-col gap-3.5">
            {closing.paths.map((p) => (
              <Link
                key={p.href}
                href={p.href}
                className={cn(
                  "group flex items-center gap-[18px] rounded-3xl p-[22px] transition-shadow duration-500",
                  p.tone === "green"
                    ? "bg-green text-cream shadow-[0_24px_50px_-28px_rgba(11,82,36,.8)]"
                    : "text-green bg-white shadow-[0_20px_44px_-30px_rgba(11,82,36,.45)]",
                )}
              >
                <span
                  className={cn(
                    "flex size-[54px] flex-none items-center justify-center rounded-2xl",
                    p.tone === "green" ? "bg-yellow/14 text-yellow" : "bg-green text-yellow",
                  )}
                >
                  <Glyph name={p.tone === "green" ? "users" : "trend"} size={24} />
                </span>
                <span className="min-w-0">
                  <span
                    className={cn(
                      "block text-xs font-semibold tracking-[0.12em]",
                      p.tone === "green" ? "text-yellow" : "text-sage",
                    )}
                  >
                    {p.kicker}
                  </span>
                  <span className="mt-1 block text-[19px] leading-[1.25] font-semibold">
                    {p.title}
                  </span>
                  <span className="mt-[3px] block text-sm leading-[1.45] opacity-80">{p.text}</span>
                </span>
                <span
                  className={cn(
                    "ml-auto flex size-[46px] flex-none items-center justify-center rounded-full transition-transform duration-500 group-hover:rotate-45",
                    p.tone === "green" ? "bg-yellow text-green" : "bg-green text-white",
                  )}
                >
                  <ArrowUpRight />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};
