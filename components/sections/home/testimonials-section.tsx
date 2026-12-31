"use client";

import Link from "@/components/ui/link";
import { useState } from "react";
import { Container } from "@/components/layout/container";
import { SectionHead } from "@/components/ui/section-head";
import { cn } from "@/lib/utils";
import type { TestimonialsContent } from "@/types/home";
import { TestimonialDeck } from "./testimonial-deck";

// Testimonials: category pills above a desk of draggable cards
export const TestimonialsSection = ({ content }: { content: TestimonialsContent }) => {
  const [tab, setTab] = useState("all");
  const items = content.sets[tab] ?? content.sets.all;
  return (
    <section aria-labelledby="testimonials-title" className="bg-white py-16 min-[701px]:py-24">
      <Container>
        <span id="testimonials-title" className="sr-only">
          {content.heading}
        </span>
        <SectionHead
          align="center"
          title={content.heading}
          lead={content.lead}
          titleWidth={800}
          leadWidth={620}
        />
        <div
          role="group"
          aria-label="Testimonial categories"
          className="mt-10 flex flex-wrap justify-center gap-2.5"
        >
          {content.tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              aria-pressed={tab === t.id}
              onClick={() => setTab(t.id)}
              className={cn(
                "border-line hover:border-green focus-visible:ring-green cursor-pointer rounded-3xl border px-[22px] py-3 text-[15px] leading-[19px] font-semibold outline-none focus-visible:ring-2",
                tab === t.id ? "bg-green !border-green text-white" : "text-green",
              )}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div key={tab} className="fx-swap mt-8">
          <TestimonialDeck key={tab} items={items} />
        </div>
        <p className="mt-8 mb-0 text-center">
          <Link
            href={content.link.href}
            className="text-sage hover:text-green text-base font-semibold underline-offset-4 hover:underline"
          >
            {content.link.label} →
          </Link>
        </p>
      </Container>
    </section>
  );
};
