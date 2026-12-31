"use client";

import { Slot } from "@radix-ui/react-slot";
import { useRef, type ReactNode } from "react";
import { useSplitReveal } from "@/hooks/use-split-reveal";

// Plays the word-by-word slide-up on its single child (a heading already split into words)
export const SplitReveal = ({
  children,
  immediate = false,
}: {
  children: ReactNode;
  immediate?: boolean;
}) => {
  const ref = useRef<HTMLElement>(null);
  useSplitReveal(ref, { immediate });
  return <Slot ref={ref}>{children}</Slot>;
};
