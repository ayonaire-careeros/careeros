"use client";

import { useEffect, useRef } from "react";
import { getLenis } from "./smooth-scroll";

// Round green button that appears after 900px of scroll
export const BackToTop = () => {
  const ref = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => el.classList.toggle("is-on", window.scrollY > 900);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const goTop = () => {
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(0, { duration: 1.6 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button ref={ref} type="button" onClick={goTop} aria-label="Back to top" className="fx-totop">
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#fff"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="m5 15 7-7 7 7" />
      </svg>
    </button>
  );
};
