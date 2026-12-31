"use client";

import { useEffect, type RefObject } from "react";
import { getGsap } from "@/lib/gsap";
import { onEnter } from "@/lib/on-enter";
import { usePrefersReducedMotion } from "./use-media";

interface RevealOptions {
  // Animate the element's children (staggered) instead of the element itself
  stagger?: boolean;
  // How far down the screen it has to get, 0 to 1
  start?: number;
}

// Fade-up reveal when the element scrolls into view
export function useReveal<T extends HTMLElement>(
  ref: RefObject<T | null>,
  { stagger = false, start }: RevealOptions = {},
) {
  const reduce = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;
    // Tells the page-wide scroll effects to leave this block alone
    el.dataset.reveal = "";
    const { gsap } = getGsap();
    let stop = () => {};
    const ctx = gsap.context(() => {
      const targets = stagger ? Array.from(el.children) : [el];
      // A CSS transition on a target (hover effects) would fight the tween and leave it invisible
      gsap.set(targets, { transition: "none" });
      const tween = gsap.from(targets, {
        paused: true,
        y: stagger ? 50 : 44,
        opacity: 0,
        duration: stagger ? 1 : 1.1,
        ease: "expo.out",
        stagger: stagger ? 0.08 : 0,
        // Hand the element back to its stylesheet so hover effects work afterwards
        onComplete: () => {
          gsap.set(targets, { clearProps: "transition,transform,translate,rotate,scale,opacity" });
        },
      });
      const line = { at: start ?? (stagger ? 0.85 : 0.88), offset: stagger ? 0 : 44 };
      stop = onEnter([el], line, () => tween.play());
    }, el);
    return () => {
      stop();
      ctx.revert();
    };
  }, [ref, reduce, stagger, start]);
}
