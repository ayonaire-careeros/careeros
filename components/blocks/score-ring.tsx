"use client";

import { useEffect, useRef } from "react";
import { getGsap } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/hooks/use-media";

// Round score dial that fills from zero while the number counts up
export const ScoreRing = ({ value }: { value: number }) => {
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLElement>(null);
  const reduce = usePrefersReducedMotion();

  useEffect(() => {
    const el = ring.current;
    const text = label.current;
    if (reduce || !el || !text) return;
    const { gsap } = getGsap();
    const score = { v: 0 };
    const draw = () => {
      el.style.setProperty("--p", String(score.v));
      text.textContent = `${Math.round(score.v)}%`;
    };
    draw();
    const tween = gsap.to(score, {
      v: value,
      duration: 1.8,
      delay: 0.8,
      ease: "power3.out",
      onUpdate: draw,
      scrollTrigger: { trigger: el, start: "top 95%", once: true },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
      el.style.setProperty("--p", String(value));
      text.textContent = `${value}%`;
    };
  }, [value, reduce]);

  return (
    <div
      ref={ring}
      className="flex size-24 flex-none items-center justify-center rounded-full bg-[conic-gradient(var(--color-yellow)_calc(var(--p)*1%),var(--color-cream)_0)]"
      style={{ "--p": value } as React.CSSProperties}
    >
      <b
        ref={label}
        className="text-green flex size-[74px] items-center justify-center rounded-full bg-white text-[22px] font-semibold"
      >
        {value}%
      </b>
    </div>
  );
};
