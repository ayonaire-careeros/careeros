"use client";

import { useEffect, useRef } from "react";
import { getGsap } from "@/lib/gsap";

const PHOTO = ".ph,[data-ph]";
const CAROUSEL = '[data-name="Talent carousel"]';
const CLICKABLE = "a,button,[role=button],.acc-h,label,select,input,textarea";

// The design's cursor: a ring that trails the mouse and a dot that sits on it. The system
// cursor stays visible underneath.
export const Cursor = () => {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const ring = ringRef.current!;
    const dot = dotRef.current!;
    const label = labelRef.current!;
    if (
      window.matchMedia("(hover: none), (pointer: coarse), (prefers-reduced-motion: reduce)")
        .matches
    )
      return;

    const { gsap } = getGsap();
    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let cx = mx;
    let cy = my;

    const show = (on: boolean) => {
      ring.style.opacity = dot.style.opacity = on ? "1" : "0";
    };
    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.transform = `translate(${mx}px,${my}px)`;
      show(true);
    };
    const follow = () => {
      cx += (mx - cx) * 0.16;
      cy += (my - cy) * 0.16;
      ring.style.transform = `translate(${cx}px,${cy}px)`;
    };
    const onOver = (e: MouseEvent) => {
      const t = e.target;
      if (!(t instanceof Element)) return;
      ring.classList.remove("big", "lnk");
      label.textContent = "";
      const carousel = t.closest(CAROUSEL);
      const photo = t.closest(PHOTO) || (t instanceof HTMLImageElement && t.width >= 200);
      if (carousel || photo) {
        ring.classList.add("big");
        label.textContent = carousel ? "DRAG" : "VIEW";
      } else if (t.closest(CLICKABLE)) {
        ring.classList.add("lnk");
      }
      ring.classList.toggle("dark", !!t.closest("footer,.bg-green,[data-dark]"));
    };
    const onLeave = () => show(false);
    const onEnter = () => show(true);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    document.documentElement.addEventListener("mouseenter", onEnter);
    gsap.ticker.add(follow);
    return () => {
      gsap.ticker.remove(follow);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.documentElement.removeEventListener("mouseenter", onEnter);
    };
  }, []);

  return (
    <>
      <div id="cur" ref={ringRef} aria-hidden="true">
        <span ref={labelRef} />
      </div>
      <div id="curdot" ref={dotRef} aria-hidden="true" />
    </>
  );
};
