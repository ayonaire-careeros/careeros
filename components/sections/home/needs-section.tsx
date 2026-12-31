"use client";

import { useState } from "react";
import { AudienceToggle } from "@/components/ui/audience-toggle";
import { Button } from "@/components/ui/button";
import { Disclosure } from "@/components/ui/disclosure";
import { Heading } from "@/components/ui/heading";
import { Container } from "@/components/layout/container";
import type { Audience, NeedsContent } from "@/types/home";

// "What do you need?" dark section: audience toggle on the left, a one-open accordion on the right
export const NeedsSection = ({ content }: { content: NeedsContent }) => {
  const [audience, setAudience] = useState<Audience>("employer");
  const [open, setOpen] = useState("01");
  const items = content[audience];

  function changeAudience(next: Audience) {
    setAudience(next);
    setOpen("01");
  }

  return (
    <section
      data-notilt
      aria-labelledby="needs-title"
      className="bg-green text-cream relative overflow-clip py-16 min-[701px]:py-24"
    >
      <div
        aria-hidden="true"
        className="fx-orb border-yellow/40 pointer-events-none absolute top-1/2 right-[-180px] size-[700px] -translate-y-1/2 rounded-full border border-dashed"
      />
      <Container className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_660px] lg:gap-20">
        <div className="lg:pt-3">
          <span id="needs-title" className="sr-only">
            {content.heading}
          </span>
          <Heading
            lines={[content.heading]}
            accent={false}
            tone="cream"
            className="text-big max-w-[500px]"
          />
          <p className="mt-6 mb-0 max-w-[460px] text-[18px] leading-[1.6] text-[#C9D6C3]">
            {content.lead}
          </p>
          <AudienceToggle
            tone="dark"
            label="Choose who you are"
            labels={["I’m Hiring", "I’m Looking for Work"]}
            value={audience}
            onChange={changeAudience}
            className="mt-8 max-w-[460px]"
          />
        </div>
        <div>
          <div key={audience} className="aud-in">
            <Disclosure
              key={audience}
              value={open}
              onValueChange={setOpen}
              items={items.map((item) => ({
                value: item.num,
                trigger: (
                  <>
                    <span className="text-yellow text-sm">{item.num}</span>
                    <span className="flex-1 text-[19px] font-medium text-white transition-transform duration-400 group-hover:translate-x-1.5">
                      {item.title}
                    </span>
                  </>
                ),
                content: (
                  <>
                    <div className="mb-4 h-px bg-white/18" />
                    <p className="text-yellow m-0 text-xs font-semibold tracking-[0.12em]">
                      {item.tag}
                    </p>
                    <p className="mt-2.5 mb-[18px] max-w-[440px] text-base leading-[1.55] text-[#E6EEE9]">
                      {item.text}
                    </p>
                    <Button href={item.href} variant="yellow">
                      {item.cta}
                    </Button>
                  </>
                ),
              }))}
              itemClassName="[&_.acc-panel]:duration-[600ms] after:bg-yellow/12 relative isolate mb-3 overflow-hidden rounded-[20px] border border-white/16 transition-[border-color,background-color,box-shadow] duration-400 after:absolute after:inset-0 after:-z-10 after:origin-bottom after:scale-y-0 after:transition-transform after:duration-500 after:ease-[cubic-bezier(.65,0,.35,1)] hover:after:scale-y-100 hover:shadow-[0_40px_70px_-40px_rgba(11,82,36,.55)] hover:border-yellow data-[state=open]:border-yellow data-[state=open]:bg-white/6"
              triggerClassName="px-6 py-5"
              markerClassName="border-white/16 text-white group-data-[state=open]:border-yellow group-data-[state=open]:bg-yellow group-data-[state=open]:text-green group-data-[state=closed]:before:hidden! group-data-[state=closed]:after:hidden!"
              bodyClassName="px-6 pb-6 sm:pl-[58px]"
            />
          </div>
          <p className="mt-4 mb-0 max-w-[660px] text-[13.5px] leading-[1.45] text-[#C9D6C3]">
            {content.footnote}
          </p>
        </div>
      </Container>
    </section>
  );
};
