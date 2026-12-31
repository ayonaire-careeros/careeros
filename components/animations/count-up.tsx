"use client";

import { useEffect, useRef } from "react";
import { getGsap } from "@/lib/gsap";
import { onEnter } from "@/lib/on-enter";
import { usePrefersReducedMotion } from "@/hooks/use-media";
import { parseCountValue } from "@/lib/count-up";

interface CountUpProps {
  // Final text, for example "1,200+" or "$4.5M"
  value: string;
  className?: string;
}

// Counts up to `value` when scrolled into view
export const CountUp = ({ value, className }: CountUpProps) => {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    const parsed = parseCountValue(value);
    if (!el || reduce || !parsed) return;
    const { gsap } = getGsap();
    const state = { v: 0 };
    let stop = () => {};
    const ctx = gsap.context(() => {
      const tween = gsap.to(state, {
        paused: true,
        v: parsed.target,
        duration: 2,
        ease: "power3.out",
        onUpdate: () => {
          el.textContent =
            parsed.prefix +
            state.v.toLocaleString(undefined, {
              minimumFractionDigits: parsed.decimals,
              maximumFractionDigits: parsed.decimals,
            }) +
            parsed.suffix;
        },
      });
      stop = onEnter([el], { at: 0.9 }, () => tween.play());
    }, el);
    return () => {
      stop();
      ctx.revert();
      el.textContent = value;
    };
  }, [value, reduce]);

  return (
    <span ref={ref} className={className}>
      {value}
    </span>
  );
};
