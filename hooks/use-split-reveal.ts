"use client";

import { useEffect, type RefObject } from "react";
import { getGsap } from "@/lib/gsap";
import { onEnter } from "@/lib/on-enter";
import { usePrefersReducedMotion } from "./use-media";

interface SplitRevealOptions {
  // Hero headings play on load (after a short delay) instead of on scroll
  immediate?: boolean;
}

// Words slide up from behind a mask
export function useSplitReveal<T extends HTMLElement>(
  ref: RefObject<T | null>,
  { immediate = false }: SplitRevealOptions = {},
) {
  const reduce = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;
    const words = el.querySelectorAll(".w > i");
    if (!words.length) return;
    const { gsap } = getGsap();
    let stop = () => {};
    const ctx = gsap.context(() => {
      const tween = gsap.from(words, {
        paused: !immediate,
        yPercent: 110,
        rotate: 4,
        duration: 1.1,
        ease: "expo.out",
        stagger: 0.035,
        delay: immediate ? 0.35 : 0,
      });
      if (!immediate) stop = onEnter([el], { at: 0.88 }, () => tween.play());
    }, el);
    return () => {
      stop();
      ctx.revert();
    };
  }, [ref, reduce, immediate]);
}
