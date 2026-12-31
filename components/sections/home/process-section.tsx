"use client";

import { useState } from "react";
import { useInView } from "@/hooks/use-in-view";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";
import { Glyph } from "@/components/ui/glyph";
import { Heading } from "@/components/ui/heading";
import type { GlyphName } from "@/constants/glyphs";
import { cn } from "@/lib/utils";
import type { ProcessContent } from "@/types/home";

const STEP_GLYPHS: GlyphName[] = ["brief", "search", "shortlist", "chat", "userCheck"];

// How hiring works: five numbered steps joined by a progress line that fills as the section scrolls
// in
export const ProcessSection = ({ content }: { content: ProcessContent }) => {
  const { ref, inView } = useInView<HTMLDivElement>(0.3);
  const [hot, setHot] = useState<number | null>(null);
  return (
    <section
      aria-labelledby="process-title"
      className="relative overflow-clip bg-white py-16 sm:py-[110px] sm:pb-[104px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[200px] -right-[180px] size-[620px] rounded-full bg-[radial-gradient(circle,rgba(237,172,38,.13),transparent_65%)]"
      />
      <Container>
        <div className="relative grid items-end gap-8 lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-20">
          <div>
            <p className="text-sage before:bg-yellow m-0 inline-flex items-center gap-2.5 text-[13px] font-semibold tracking-[0.14em] before:h-0.5 before:w-7 before:content-['']">
              {content.eyebrow}
            </p>
            <span id="process-title" className="sr-only">
              {content.heading}
            </span>
            <div className="mt-[18px] max-w-[660px]">
              <Heading
                lines={[content.heading]}
                accent={false}
                className="text-section !leading-[1.02]"
              />
            </div>
          </div>
          <div className="flex flex-col items-start gap-6">
            <p className="text-muted m-0 text-[18px] leading-[1.6]">{content.lead}</p>
            <Button href={content.startCta.href} variant="green" className="btn-swap">
              {content.startCta.label}
            </Button>
          </div>
        </div>

        <div ref={ref} className="relative mt-12 lg:mt-[76px]">
          <div aria-hidden="true" className="relative mb-[22px] hidden h-16 lg:block">
            <div className="absolute top-[31px] right-[calc((100%-64px)/5-48px)] left-12 h-0.5 overflow-hidden rounded-sm bg-[#EEE9D6]">
              <div
                className="h-full origin-left bg-[linear-gradient(90deg,#0B5224,#EDAC26)] transition-transform duration-[1800ms] ease-[cubic-bezier(.2,.7,.2,1)]"
                style={{ transform: inView ? "scaleX(1)" : "scaleX(0)" }}
              />
            </div>
            {content.steps.map((_, i) => (
              <span
                key={i}
                className="group absolute top-0 grid size-16 place-items-center"
                style={{ left: `calc((100% - 64px) / 4 * ${i})`, transitionDelay: `${i * 0.3}s` }}
              >
                <span
                  className={cn(
                    "bg-yellow/18 absolute inset-0 rounded-full transition-[transform,translate,scale,rotate,opacity] duration-500",
                    inView ? "scale-100 opacity-100" : "scale-[.6] opacity-0",
                  )}
                  style={{ transitionDelay: `${i * 0.3}s` }}
                />
                <i
                  className={cn(
                    "relative grid size-[52px] place-items-center rounded-full border-[1.5px] text-base font-semibold not-italic transition-[background-color,border-color,color,transform,translate,scale,rotate] duration-400",
                    hot === i
                      ? "border-yellow bg-yellow scale-[1.06] text-[#0B2A14]"
                      : inView
                        ? "border-green bg-green text-white"
                        : "text-green border-[#D9D3BE] bg-white",
                  )}
                  style={{ transitionDelay: hot === null ? `${i * 0.3}s` : "0s" }}
                >
                  {String(i + 1).padStart(2, "0")}
                </i>
              </span>
            ))}
          </div>
          <ol className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-5">
            {content.steps.map((step, i) => (
              <li
                data-notilt
                key={step.title}
                onMouseEnter={() => setHot(i)}
                onMouseLeave={() => setHot(null)}
                className="group bg-cream hover:bg-green hover:border-green relative flex flex-col rounded-3xl border border-[#EEE9D6] px-6 pt-[26px] pb-7 transition-[background-color,border-color,box-shadow] duration-400 hover:shadow-[0_30px_50px_-30px_rgba(11,82,36,.75)]"
              >
                <div className="flex items-center justify-between">
                  <span className="text-green group-hover:bg-yellow group-hover:border-yellow grid size-12 place-items-center rounded-[15px] border border-[#EEE9D6] bg-white transition duration-500 group-hover:-rotate-[8deg] group-hover:text-[#0B2A14]">
                    <Glyph name={STEP_GLYPHS[i]} />
                  </span>
                  <span className="group-hover:text-yellow text-[13px] font-semibold tracking-[0.08em] text-[#B4A98A] transition-colors lg:hidden">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="text-green m-0 mt-[26px] text-[20px] leading-[1.25] font-semibold tracking-[-0.01em] transition-colors group-hover:text-white">
                  {step.title}
                </h3>
                <p className="text-muted m-0 mt-2.5 text-[15px] leading-[1.6] transition-colors group-hover:text-[#C9D6C3]">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
        <div className="mt-14 flex justify-center">
          <Button href={content.ctaHref} variant="yellow" className="btn-swap">
            {content.cta}
          </Button>
        </div>
      </Container>
    </section>
  );
};
