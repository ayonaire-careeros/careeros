"use client";

import { useState } from "react";
import { CountUp } from "@/components/animations/count-up";
import { Container } from "@/components/layout/container";
import { SectionHead } from "@/components/ui/section-head";
import { cn } from "@/lib/utils";
import type { NumbersContent } from "@/types/home";

// Four headline figures
export const NumbersSection = ({ content }: { content: NumbersContent }) => {
  // No card is lit until the pointer or keyboard picks one
  const [active, setActive] = useState(-1);
  return (
    <section aria-labelledby="numbers-title" className="bg-white py-16 min-[701px]:py-24">
      <Container>
        <span id="numbers-title" className="sr-only">
          {content.heading}
        </span>
        <SectionHead
          title={content.heading}
          lead={content.lead}
          titleWidth={760}
          leadWidth={400}
          leadSize="md"
        />
        <ul
          onMouseLeave={() => setActive(-1)}
          className="m-0 mt-[60px] grid list-none gap-5 rounded-[36px] border border-[#EFE9D6] bg-[linear-gradient(180deg,#fff,#FBF8EE)] p-5 sm:grid-cols-2 sm:p-[30px] lg:grid-cols-4"
        >
          {content.stats.map((stat, i) => {
            const on = active === i;
            return (
              <li
                key={stat.title}
                tabIndex={0}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className={cn(
                  "focus-visible:ring-green relative flex min-h-[380px] flex-col overflow-hidden rounded-[26px] border bg-white transition-[border-color,box-shadow] duration-500 outline-none focus-visible:ring-2",
                  on
                    ? "border-[#F1DFAE] shadow-[0_30px_60px_-40px_rgba(237,172,38,.55)]"
                    : "border-[#EFEBDD]",
                )}
              >
                <div className="relative z-10 px-[26px] pt-[26px]">
                  <h3 className="text-green m-0 text-[17px] font-semibold">{stat.title}</h3>
                  <p
                    className={cn(
                      "mt-2 mb-0 text-[14.5px] leading-[1.55] transition-colors duration-500",
                      on ? "text-[#3A4A3C]" : "text-muted",
                    )}
                  >
                    {stat.text}
                  </p>
                </div>
                <div
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-[8%] bottom-[150px] z-[1] h-[150px] rounded-full bg-[radial-gradient(closest-side,rgba(237,172,38,.55),rgba(244,196,81,.28)_55%,transparent)] blur-[22px] transition-opacity duration-700",
                    on ? "opacity-100" : "opacity-0",
                  )}
                />
                <div
                  className={cn(
                    "relative z-10 -mx-px mt-auto -mb-px flex h-[190px] items-end justify-center rounded-[26px] border bg-white pb-[26px] transition-[border-color,box-shadow] duration-600",
                    on
                      ? "border-yellow shadow-[0_-10px_40px_-18px_rgba(237,172,38,.6),inset_0_1px_0_#fff]"
                      : "border-[#EFEBDD]",
                  )}
                >
                  <CountUp
                    value={stat.value}
                    className={cn(
                      "text-[clamp(54px,5.4vw,82px)] leading-none font-semibold tracking-[-0.045em] transition-colors duration-600",
                      on
                        ? "bg-[linear-gradient(180deg,#F4C451,#D99A14)] bg-clip-text text-transparent"
                        : "text-green",
                    )}
                  />
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
};
