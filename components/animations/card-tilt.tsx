"use client";

import { useEffect } from "react";

// The design's 3D tilt: any card under the pointer lifts and leans towards it
const CARDS =
  ".card,.tcard,.aip-c,.aip-pk,.aip-hw,.aip-tt,.pf-s,.pf-p,.pf-w,.pf-r,.fl-cat,.fl-way," +
  ".fl-st,.stat,.jb-plan,.wk-tier,.ip-plan,.wk-jc,.fc-card,.fw-card,.ws-c,.svc,.hp-c,.sb-c," +
  ".stc,.cc-p,.jb-co,.jb-ex,.ip-n,.rg-goal,.box,[data-tilt]";
const SKIP =
  "a[data-name^='Button'],.btn,button,.hp-btn,header,nav,footer,[data-notilt],[role=dialog]";
const NOT_CARDS =
  /^(BUTTON|INPUT|SELECT|TEXTAREA|IMG|SVG|PATH|LABEL|SECTION|BODY|HTML|MAIN|FORM|TABLE|TR|TD|UL|LI|SPAN|B|I|P|H1|H2|H3|H4|SMALL|EM|STRONG)$/;

interface Tilt {
  el: HTMLElement;
  transform: string;
  transition: string;
  max: number;
  rx: number;
  ry: number;
  y: number;
  toX: number;
  toY: number;
  toLift: number;
  live: boolean;
}

export const CardTilt = () => {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const known = new WeakMap<Element, boolean>();
    let hovered: HTMLElement | null = null;
    let tilt: Tilt | null = null;
    let frame = 0;

    // A rounded, filled box of card size counts as a card, whatever it is called
    const isCard = (el: HTMLElement) => {
      const cached = known.get(el);
      if (cached !== undefined) return cached;
      let result = false;
      if (!NOT_CARDS.test(el.tagName) && !el.closest(SKIP)) {
        const s = getComputedStyle(el);
        const w = el.offsetWidth;
        const h = el.offsetHeight;
        const sized = w >= 130 && w <= 1320 && h >= 80 && h <= 760;
        const rounded = (parseFloat(s.borderTopLeftRadius) || 0) >= 12;
        const still = !s.animationName || s.animationName === "none";
        if (sized && rounded && still && !s.display.includes("inline")) {
          const filled =
            (s.backgroundColor !== "transparent" && !/,\s*0\)$/.test(s.backgroundColor)) ||
            s.backgroundImage !== "none";
          const edged = parseFloat(s.borderTopWidth) > 0 || s.boxShadow !== "none";
          result = (filled || edged) && !el.querySelector("input,textarea,select,section");
        }
      }
      known.set(el, result);
      return result;
    };

    const find = (target: EventTarget | null) => {
      if (!(target instanceof Element)) return null;
      const named = target.closest<HTMLElement>(CARDS);
      if (named && !named.closest(SKIP)) return named;
      let node: Element | null = target;
      for (let depth = 0; node && depth < 8; node = node.parentElement, depth++) {
        if (node instanceof HTMLElement && isCard(node)) return node;
      }
      return null;
    };

    const restore = (t: Tilt) => {
      t.el.style.transform = t.transform;
      t.el.style.transition = t.transition;
      t.el.style.willChange = "";
    };

    const tick = () => {
      frame = 0;
      const t = tilt;
      if (!t) return;
      t.rx += (t.toX - t.rx) * 0.14;
      t.ry += (t.toY - t.ry) * 0.14;
      t.y += (t.toLift - t.y) * 0.14;
      t.el.style.transform = `perspective(1000px) rotateX(${t.rx.toFixed(2)}deg) rotateY(${t.ry.toFixed(2)}deg) translateY(${t.y.toFixed(2)}px)`;
      if (!t.live && Math.abs(t.rx) < 0.05 && Math.abs(t.ry) < 0.05 && Math.abs(t.y) < 0.05) {
        restore(t);
        tilt = null;
        return;
      }
      frame = requestAnimationFrame(tick);
    };
    const run = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const start = (el: HTMLElement) => {
      const s = getComputedStyle(el);
      if (s.position === "static") el.style.position = "relative";
      // Colours keep their transition, movement is driven frame by frame
      const durations = s.transitionDuration.split(",");
      const easings = s.transitionTimingFunction.split(/,(?![^(]*\))/);
      const delays = s.transitionDelay.split(",");
      const kept: string[] = [];
      s.transitionProperty.split(",").forEach((raw, i) => {
        const property = raw.trim();
        const list =
          property === "all"
            ? ["background-color", "border-color", "color", "box-shadow", "opacity"]
            : ["transform", "translate", "rotate"].includes(property)
              ? []
              : [property];
        for (const p of list) {
          kept.push(
            `${p} ${durations[i % durations.length]} ${easings[i % easings.length]} ${delays[i % delays.length]}`,
          );
        }
      });
      tilt = {
        el,
        transform: el.style.transform,
        transition: el.style.transition,
        max: Math.max(2.5, Math.min(12, 15 - el.offsetWidth / 80)),
        rx: 0,
        ry: 0,
        y: 0,
        toX: 0,
        toY: 0,
        toLift: -8,
        live: true,
      };
      el.style.transition = kept.length ? kept.join(",") : "none";
      el.style.willChange = "transform";
      run();
    };

    const end = () => {
      if (!tilt) return;
      tilt.live = false;
      tilt.toX = 0;
      tilt.toY = 0;
      tilt.toLift = 0;
      run();
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const el = find(e.target);
      if (el !== hovered) {
        if (hovered) end();
        hovered = el;
        if (el) {
          if (tilt && tilt.el !== el) {
            restore(tilt);
            tilt = null;
          }
          start(el);
        }
      }
      if (!el || !tilt) return;
      const r = el.getBoundingClientRect();
      tilt.toY = ((e.clientX - r.left) / r.width - 0.5) * 2 * tilt.max;
      tilt.toX = -((e.clientY - r.top) / r.height - 0.5) * 2 * tilt.max;
      run();
    };
    const onLeave = () => {
      hovered = null;
      end();
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      if (tilt) restore(tilt);
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
    };
  }, []);

  return null;
};
