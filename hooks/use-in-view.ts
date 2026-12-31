"use client";

import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "./use-media";

// True once the element has scrolled into view (and stays true)
export function useInView<T extends Element>(threshold = 0.25) {
  const ref = useRef<T>(null);
  const reduce = usePrefersReducedMotion();
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          observer.disconnect();
        }
      },
      { threshold },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [reduce, threshold]);

  return { ref, inView: reduce || seen };
}
