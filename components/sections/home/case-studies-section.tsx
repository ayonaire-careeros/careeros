"use client";

import Image from "next/image";
import Link from "@/components/ui/link";
import { useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-media";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";
import { ArrowUpRight } from "@/components/ui/icon";
import { Heading } from "@/components/ui/heading";
import { cn } from "@/lib/utils";
import type { CasesContent } from "@/types/home";

const SLIDE_MS = 7000;

// Featured case studies: crossfading photo, sliding copy, round arrows and a 7 second autoplay bar
export const CaseStudiesSection = ({ content }: { content: CasesContent }) => {
  const reduce = usePrefersReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = content.slides.length;
  const go = (n: number) => setIndex((n + count) % count);

  return (
    <section aria-labelledby="cases-title" className="bg-cream py-16 min-[701px]:py-24">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-[700px] pt-[18px]">
            <span id="cases-title" className="sr-only">
              {content.heading}
            </span>
            <Heading lines={[content.heading]} accent={false} className="text-section" />
          </div>
          <div className="flex items-center gap-4">
            <span
              aria-live="polite"
              className="text-muted mr-3 text-sm font-semibold tracking-[0.03em]"
            >
              FEATURED CASE STUDY · {index + 1} OF {count}
            </span>
            <button
              type="button"
              aria-label="Previous case study"
              onClick={() => go(index - 1)}
              className="border-green text-green hover:bg-green flex size-[52px] cursor-pointer items-center justify-center rounded-full border-[1.5px] transition hover:scale-110 hover:text-white"
            >
              <ArrowUpRight className="-rotate-[135deg]" size={18} />
            </button>
            <button
              type="button"
              aria-label="Next case study"
              onClick={() => go(index + 1)}
              className="bg-green flex size-[52px] cursor-pointer items-center justify-center rounded-full text-white transition hover:scale-110"
            >
              <ArrowUpRight className="rotate-45" size={18} />
            </button>
          </div>
        </div>

        <div
          data-notilt
          className="relative mt-[52px] overflow-hidden rounded-[28px] bg-white shadow-[0_40px_70px_-50px_rgba(11,82,36,.5)] md:min-h-[640px]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#cfdcc9] md:absolute md:inset-y-0 md:left-0 md:aspect-auto md:w-[560px]">
            {content.images.map((img, i) => (
              <Image
                key={img.src}
                src={img.src}
                alt={i === index ? img.alt : ""}
                aria-hidden={i !== index}
                fill
                sizes="(min-width: 768px) 560px, 100vw"
                className={cn(
                  "object-cover transition-opacity duration-[800ms]",
                  i === index ? "opacity-100" : "opacity-0",
                )}
              />
            ))}
          </div>
          <div className="grid items-center md:ml-[560px] md:min-h-[640px]">
            {content.slides.map((slide, i) => {
              const on = i === index;
              return (
                <article
                  key={slide.badge}
                  aria-hidden={!on}
                  inert={!on}
                  className={cn(
                    "col-start-1 row-start-1 p-6 transition-[opacity,transform,translate,scale,rotate,visibility] duration-[900ms] ease-[cubic-bezier(.2,.8,.2,1)] sm:p-12",
                    on
                      ? "visible translate-y-0 opacity-100 delay-200"
                      : "invisible translate-y-7 opacity-0",
                  )}
                >
                  <span className="bg-cream text-green inline-block rounded-[14px] px-3.5 py-2 text-xs font-semibold tracking-[0.1em]">
                    {slide.badge}
                  </span>
                  <p className="text-green m-0 mt-[22px] text-[clamp(24px,2.3vw,32px)] leading-[1.14] font-semibold tracking-[-0.03em]">
                    {slide.quote}
                  </p>
                  <p className="text-muted mt-4 mb-[18px] text-base leading-[1.6]">{slide.text}</p>
                  <b className="text-green block text-base">{slide.name}</b>
                  <span className="text-muted block text-sm">{slide.role}</span>
                  <Link
                    href={content.readLink.href}
                    tabIndex={on ? 0 : -1}
                    className="text-sage hover:text-green mt-3.5 inline-block text-base font-semibold underline-offset-4 transition hover:-translate-y-0.5 hover:underline"
                  >
                    {content.readLink.label}
                  </Link>
                  <dl className="m-0 mt-5 grid grid-cols-2">
                    {slide.metrics.map((m) => (
                      <div key={m.label} className="border-line border-t py-4">
                        <dt className="sr-only">{m.label}</dt>
                        <dd className="m-0">
                          <span className="text-green block text-[clamp(24px,2.3vw,32px)] font-semibold tracking-[-0.03em]">
                            {m.value}
                          </span>
                          <span className="text-muted mt-1 block text-sm">{m.label}</span>
                        </dd>
                      </div>
                    ))}
                  </dl>
                </article>
              );
            })}
          </div>
          {!reduce && (
            <div className="bg-green/8 absolute inset-x-0 bottom-0 h-[3px]" aria-hidden="true">
              <span
                key={index}
                onAnimationEnd={() => go(index + 1)}
                className="bg-yellow block h-full origin-left animate-[fx-fill_linear_both]"
                style={{
                  animationDuration: `${SLIDE_MS}ms`,
                  animationPlayState: paused ? "paused" : "running",
                }}
              />
            </div>
          )}
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <span className="text-muted text-[13px]">{content.note}</span>
          <Button href={content.link.href} variant="outline">
            {content.link.label}
          </Button>
        </div>
      </Container>
    </section>
  );
};
