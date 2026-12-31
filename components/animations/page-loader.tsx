"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { getGsap } from "@/lib/gsap";
import { LogoMark } from "@/components/ui/logo-mark";

// Green intro screen with spinning logo and a percentage counter. Only when a visit starts on Home.
export const PageLoader = () => {
  const pathname = usePathname();
  const [onHome] = useState(pathname === "/");
  const root = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    const num = counter.current;
    if (!el || !num) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.display = "none";
      return;
    }

    // never leave the visitor behind the loader, even if the browser holds back animation frames
    const safety = window.setTimeout(() => {
      el.style.display = "none";
    }, 6000);

    let p = 0;
    const timer = window.setInterval(() => {
      p = Math.min(100, p + Math.ceil(Math.random() * 9));
      num.textContent = String(p);
      if (p >= 100) {
        window.clearInterval(timer);
        finish();
      }
    }, 45);

    const { gsap } = getGsap();
    let tl: gsap.core.Timeline | undefined;
    function finish() {
      tl = gsap
        .timeline()
        .to(inner.current, { y: -40, opacity: 0, duration: 0.5, ease: "power2.in" })
        .to(el, { clipPath: "inset(0 0 100% 0)", duration: 1, ease: "expo.inOut" }, "-=0.1")
        .set(el, { display: "none" });
    }

    return () => {
      window.clearInterval(timer);
      window.clearTimeout(safety);
      tl?.kill();
    };
  }, []);

  if (!onHome) return null;

  return (
    <div ref={root} className="fx-loader" role="status" aria-label="Loading">
      <div ref={inner} className="flex flex-col items-center gap-[18px]">
        <LogoMark variant="light" width={64} className="fx-loader-logo" />
        <div className="flex gap-3 overflow-hidden text-[34px] font-medium tracking-[-0.02em]">
          <span className="fx-loader-word">cavaliers</span>
          <span className="fx-loader-word text-yellow [animation-delay:.12s]">os</span>
        </div>
      </div>
      <div
        className="text-cream/15 fixed right-12 bottom-9 text-[120px] leading-none font-semibold tracking-[-0.05em]"
        aria-hidden="true"
      >
        <b ref={counter} className="font-semibold">
          0
        </b>
        <i className="text-[40px] not-italic">%</i>
      </div>
    </div>
  );
};
