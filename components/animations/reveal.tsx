"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { useReveal } from "@/hooks/use-reveal";

interface RevealProps {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  // Reveal the children one after another instead of the wrapper
  stagger?: boolean;
  // a grid whose short last row should be centred
  balance?: "grid" | "bento";
}

// Wrapper that fades its content up when scrolled into view
export const Reveal = (props: RevealProps) => {
  const { children, as: Tag = "div", className, stagger = false, balance } = props;
  const ref = useRef<HTMLElement>(null);
  useReveal(ref, { stagger });
  return (
    <Tag ref={ref} className={className} data-balance={balance}>
      {children}
    </Tag>
  );
};
