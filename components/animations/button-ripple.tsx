"use client";

import { useEffect } from "react";

// Home buttons fill from the point where the pointer is, so the CSS needs that point
export const ButtonRipple = () => {
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const button = e.target instanceof Element ? e.target.closest<HTMLElement>(".btn") : null;
      if (!button) return;
      const box = button.getBoundingClientRect();
      button.style.setProperty("--bx", `${e.clientX - box.left}px`);
      button.style.setProperty("--by", `${e.clientY - box.top}px`);
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => document.removeEventListener("pointermove", onMove);
  }, []);
  return null;
};
