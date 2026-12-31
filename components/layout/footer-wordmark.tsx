"use client";

import { useEffect, useRef } from "react";
import { getGsap } from "@/lib/gsap";
import { onEnter } from "@/lib/on-enter";
import { usePrefersReducedMotion } from "@/hooks/use-media";

// Giant footer wordmark
export const FooterWordmark = ({ text }: { text: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = usePrefersReducedMotion();

  // Fit the text to the container width
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => {
      el.style.fontSize = "100px";
      const range = document.createRange();
      range.selectNodeContents(el);
      const textWidth = range.getBoundingClientRect().width;
      const boxWidth = el.getBoundingClientRect().width;
      if (textWidth > 0 && boxWidth > 0)
        el.style.fontSize = `${((100 * boxWidth) / textWidth) * 0.995}px`;
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(el);
    void document.fonts?.ready.then(fit);
    return () => observer.disconnect();
  }, [text]);

  // Letters rise in
  useEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;
    const { gsap } = getGsap();
    let stop = () => {};
    const ctx = gsap.context(() => {
      const tween = gsap.from(el.querySelectorAll("span"), {
        paused: true,
        yPercent: 100,
        opacity: 0,
        stagger: 0.04,
        duration: 1.2,
        ease: "expo.out",
      });
      stop = onEnter([el], { at: 0.95 }, () => tween.play());
    }, el);
    return () => {
      stop();
      ctx.revert();
    };
  }, [reduce]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      // a size transition would be measured half way, so there is none here
      className="text-yellow mt-5 flex overflow-hidden text-[clamp(70px,15.5vw,230px)] leading-[0.82] font-semibold tracking-[-0.06em] whitespace-nowrap transition-none! select-none *:transition-none!"
    >
      {Array.from(text).map((ch, i) => (
        <span key={i} className="inline-block">
          {ch === " " ? "\u00A0" : ch}
        </span>
      ))}
    </div>
  );
};
