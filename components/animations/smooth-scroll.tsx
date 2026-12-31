"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { getGsap } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/hooks/use-media";

let instance: Lenis | null = null;

// Lets other components (modal, back-to-top, anchor links) pause or drive the smooth scroller
export function getLenis(): Lenis | null {
  return instance;
}

// Lenis smooth scroll, kept in step with ScrollTrigger through gsap.ticker
export const SmoothScroll = () => {
  const reduce = usePrefersReducedMotion();

  useEffect(() => {
    // touch screens scroll smoothly already, so leave the phone its own scrolling
    if (reduce || window.matchMedia("(pointer: coarse)").matches) return;
    const { gsap, ScrollTrigger } = getGsap();
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true, anchors: { offset: -90 } });
    instance = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      instance = null;
    };
  }, [reduce]);

  return null;
};
