"use client";

import { useEffect, useRef } from "react";

// Yellow bar across the top that fills as the page scrolls
export const ScrollProgress = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // the page height is measured when it changes, never while scrolling
    let max = 0;
    const update = () => {
      el.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    };
    const measure = () => {
      max = document.documentElement.scrollHeight - window.innerHeight;
      update();
    };
    const sizes = new ResizeObserver(measure);
    sizes.observe(document.body);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      sizes.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", measure);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="from-yellow pointer-events-none fixed top-0 left-0 z-90 h-[3px] w-full origin-left scale-x-0 bg-linear-to-r to-[#f6cf6f]"
    />
  );
};
