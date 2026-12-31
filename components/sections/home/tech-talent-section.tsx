"use client";

import Link from "@/components/ui/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";
import { Heading } from "@/components/ui/heading";
import { ArrowUpRight } from "@/components/ui/icon";
import { cn } from "@/lib/utils";
import type { TechContent } from "@/types/home";

// Specialist tech talent: heading and call to action on the left, four expandable role families on
// the right
export const TechTalentSection = ({ content }: { content: TechContent }) => {
  const [open, setOpen] = useState(0);
  return (
    <section aria-labelledby="tech-title" className="bg-cream py-16 sm:pt-24 sm:pb-[86px]">
      <Container className="grid gap-12 lg:grid-cols-[minmax(0,520px)_minmax(0,1fr)] lg:justify-between lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start lg:pt-4">
          <span id="tech-title" className="sr-only">
            {content.heading}
          </span>
          <Heading lines={[content.heading]} accent={false} className="text-section" />
          <p className="text-muted mt-5 mb-0 max-w-[520px] text-[18px] leading-[1.6]">
            {content.lead}
          </p>
          <Button href={content.cta.href} variant="green" className="mt-8">
            {content.cta.label}
          </Button>
        </div>
        <ul className="border-yellow m-0 list-none border-t-2 p-0">
          {content.rows.map((row, i) => {
            const isOpen = open === i;
            return (
              <li
                data-notilt
                key={row.num}
                className="border-line relative border-b"
                onMouseEnter={() => {
                  if (window.matchMedia("(hover: hover)").matches) setOpen(i);
                }}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`tech-panel-${row.num}`}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="group focus-visible:ring-green flex w-full cursor-pointer items-start gap-6 py-7 text-left outline-none focus-visible:ring-2"
                >
                  <span
                    className={cn(
                      "w-8 flex-none pt-3 text-sm transition-colors sm:mr-6",
                      isOpen ? "text-yellow font-semibold" : "text-sage",
                    )}
                  >
                    {row.num}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="text-green block text-[clamp(26px,2.6vw,34px)] leading-tight font-semibold tracking-[-0.02em] transition-transform duration-500 group-hover:translate-x-2">
                      {row.title}
                    </span>
                    <span className="mt-2 block text-[17px] leading-[1.5] text-[#3D4A3F]">
                      {row.quote}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "pm text-green mt-1.5",
                      isOpen && "!bg-green !border-green !text-yellow rotate-45",
                    )}
                  />
                </button>
                <div
                  id={`tech-panel-${row.num}`}
                  role="region"
                  aria-label={row.title}
                  className="acc-panel"
                  data-state={isOpen ? "open" : "closed"}
                >
                  <div>
                    <div className="-mt-3 pr-4 pb-7 pl-14 sm:pr-[54px] sm:pl-20">
                      <p className="text-muted m-0 text-[15px] leading-[1.6]">{row.text}</p>
                      <div className="mt-4 flex flex-wrap gap-2.5">
                        {row.tags.map((tag) => (
                          <span
                            key={tag}
                            className="border-line text-green rounded-full border bg-white px-3.5 py-1.5 text-[13px] font-medium"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <Link
                        href="/talent-search"
                        tabIndex={isOpen ? 0 : -1}
                        className="text-green mt-5 inline-flex items-center gap-2 text-sm font-semibold hover:underline"
                      >
                        {row.cta}
                        <ArrowUpRight size={14} />
                      </Link>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
};
