"use client";

import { useState, type ReactNode } from "react";
import { Disclosure } from "./disclosure";

export interface AccordionItem {
  value: string;
  question: string;
  answer: ReactNode;
}

// Plain question list with one answer open at a time
export const Accordion = ({
  items,
  defaultValue = "",
  className,
}: {
  items: AccordionItem[];
  defaultValue?: string;
  className?: string;
}) => {
  const [open, setOpen] = useState(defaultValue);
  return (
    <Disclosure
      value={open}
      onValueChange={setOpen}
      className={className}
      itemClassName="border-line border-b"
      triggerClassName="justify-between gap-5 py-6 text-[19px] font-semibold text-green focus-visible:ring-2 focus-visible:ring-green"
      markerClassName="acc-pm border-green border-[1.5px]"
      bodyClassName="pr-[60px] max-[700px]:pr-0 pb-[26px] text-base leading-[1.65] text-muted"
      items={items.map((it) => ({
        value: it.value,
        trigger: <span className="flex-1">{it.question}</span>,
        content: it.answer,
      }))}
    />
  );
};
