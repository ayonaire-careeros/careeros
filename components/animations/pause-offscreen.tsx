"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Looping animations rest while their section is out of view, which keeps phone scrolling light
export const PauseOffscreen = () => {
  const pathname = usePathname();

  useEffect(() => {
    const watch = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.classList.toggle("is-away", !e.isIntersecting)),
      { rootMargin: "200px 0px" },
    );
    // only sections with a loop are watched: pausing one restyles everything inside it
    const loops = (el: Element) =>
      el
        .getAnimations({ subtree: true })
        .some((a) => a.effect?.getTiming().iterations === Infinity);
    document.querySelectorAll("main section, footer").forEach((el) => {
      if (loops(el)) watch.observe(el);
    });
    return () => watch.disconnect();
  }, [pathname]);

  return null;
};
