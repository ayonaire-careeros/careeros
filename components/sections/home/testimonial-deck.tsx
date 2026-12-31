"use client";

import Image from "next/image";
import { useCallback, useLayoutEffect, useRef, useState, type PointerEvent } from "react";
import { useMediaQuery } from "@/hooks/use-media";
import { cn } from "@/lib/utils";
import type { Testimonial } from "@/types/home";

interface Pose {
  x: number;
  y: number;
  r: number;
  z: number;
}

interface Size {
  w: number;
  h: number;
}

// Stable pseudo-random number in [-0.5, 0.5] for a card and a shuffle round
function noise(i: number, seed: number) {
  const v = Math.sin(i * 12.9898 + seed * 78.233) * 43758.5453;
  return v - Math.floor(v) - 0.5;
}

const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));

// Cards spread over the whole desk in rows, each a little off its spot and tilted
function scatter(cards: Size[], desk: Size, seed: number): Pose[] {
  const count = cards.length;
  const cols = Math.min(count, count > 6 ? 5 : 3);
  const rows = Math.ceil(count / cols);
  return cards.map((card, i) => {
    const cx = (((i % cols) + 0.5) / cols) * desk.w;
    const cy = 70 + ((Math.floor(i / cols) + 0.5) / rows) * (desk.h - 90);
    return {
      x: clamp(cx - card.w / 2 + noise(i, seed) * 90, 18, desk.w - card.w - 18),
      y: clamp(cy - card.h / 2 + noise(i + 40, seed) * 60, 64, desk.h - card.h - 18),
      r: noise(i + 80, seed) * 18,
      z: i + 1,
    };
  });
}

// One neat pile in the middle
function pile(cards: Size[], desk: Size): Pose[] {
  return cards.map((card, i) => {
    const side = i % 2 ? 1 : -1;
    return {
      x: desk.w / 2 - card.w / 2 + side * i * 3,
      y: desk.h / 2 - card.h / 2 + 20 - i * 3,
      r: side * (2 + i * 0.6),
      z: i + 1,
    };
  });
}

const toneClass = {
  sage: "bg-sage text-white",
  white: "bg-white border border-line",
  gold: "bg-yellow",
} as const;

function Card({ item }: { item: Testimonial }) {
  const sage = item.tone === "sage";
  const gold = item.tone === "gold";
  return (
    <figure
      className={cn(
        "m-0 flex h-full flex-col rounded-[28px] px-[30px] pt-7 pb-[26px] shadow-[0_18px_40px_-24px_rgba(11,82,36,.45)]",
        toneClass[item.tone],
      )}
    >
      <p
        className={cn(
          "m-0 text-xs font-semibold tracking-[0.12em]",
          sage ? "text-cream" : gold ? "text-green" : "text-sage",
        )}
      >
        {item.tag}
      </p>
      <span
        aria-hidden="true"
        className={cn(
          "mt-0.5 text-[60px] leading-[0.9] font-semibold",
          gold ? "text-green" : "text-yellow",
        )}
      >
        “
      </span>
      <blockquote
        className={cn(
          "m-0 text-[22px] leading-[1.2] font-semibold tracking-[-0.02em]",
          sage ? "text-white" : "text-green",
        )}
      >
        {item.headline}
      </blockquote>
      <p
        className={cn(
          "m-0 mt-3 text-[14.5px] leading-[1.6]",
          sage ? "text-[#EEF3EC]" : gold ? "text-[#2E4A20]" : "text-muted",
        )}
      >
        {item.text}
      </p>
      <figcaption className="mt-auto flex items-center gap-3 pt-[18px]">
        <Image
          src={item.image}
          alt=""
          width={44}
          height={44}
          className="size-11 rounded-full object-cover"
        />
        <span>
          <b className={cn("block text-[15px]", sage ? "text-white" : "text-green")}>{item.name}</b>
          <span
            className={cn(
              "text-[13px]",
              sage ? "text-[#DCE6D7]" : gold ? "text-[#2E4A20]" : "text-muted",
            )}
          >
            {item.role}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}

const DESK_BUTTON =
  "text-green border-green hover:bg-green cursor-pointer rounded-full border-[1.5px] bg-white px-4 py-[8px] text-sm leading-[19px] font-semibold transition-colors hover:text-white";

// A desk of testimonial cards you can drag, throw, shuffle or stack (wide screens)
export const TestimonialDeck = ({ items }: { items: Testimonial[] }) => {
  const desk = useRef<HTMLDivElement>(null);
  const [poses, setPoses] = useState<Pose[]>([]);
  const [dragging, setDragging] = useState<number | null>(null);
  // one set of cards in the page: the list, swapped for the desk on a wide screen
  const wide = useMediaQuery("(min-width: 768px)", false);
  const seed = useRef(1);
  const drag = useRef<{
    index: number;
    px: number;
    py: number;
    base: Pose;
    vx: number;
    vy: number;
    lx: number;
    ly: number;
  } | null>(null);
  const raf = useRef(0);
  const top = useRef(items.length + 1);

  const measure = useCallback(() => {
    const el = desk.current;
    if (!el || !el.clientWidth) return null;
    const cards = Array.from(el.querySelectorAll<HTMLElement>("li"), (li) => ({
      w: li.offsetWidth,
      h: li.offsetHeight,
    }));
    return { cards, size: { w: el.clientWidth, h: el.clientHeight } };
  }, []);

  const shuffle = useCallback(() => {
    const m = measure();
    if (!m) return;
    seed.current += 1;
    setPoses(scatter(m.cards, m.size, seed.current));
  }, [measure]);

  const stack = useCallback(() => {
    const m = measure();
    if (m) setPoses(pile(m.cards, m.size));
  }, [measure]);

  // Cards need their real size before they can be laid out; redo it when the desk changes width
  useLayoutEffect(() => {
    const el = desk.current;
    if (!el) return;
    const lay = () => {
      const m = measure();
      if (m) setPoses(scatter(m.cards, m.size, seed.current));
    };
    lay();
    const watcher = new ResizeObserver(lay);
    watcher.observe(el);
    return () => {
      watcher.disconnect();
      cancelAnimationFrame(raf.current);
    };
  }, [measure, wide]);

  function down(e: PointerEvent<HTMLLIElement>, index: number) {
    cancelAnimationFrame(raf.current);
    setDragging(index);
    e.currentTarget.setPointerCapture(e.pointerId);
    const base = { ...poses[index], z: top.current++ };
    setPoses((p) => p.map((pose, i) => (i === index ? base : pose)));
    drag.current = {
      index,
      px: e.clientX,
      py: e.clientY,
      base,
      vx: 0,
      vy: 0,
      lx: e.clientX,
      ly: e.clientY,
    };
  }

  function move(e: PointerEvent<HTMLLIElement>) {
    const d = drag.current;
    if (!d) return;
    d.vx = e.clientX - d.lx;
    d.vy = e.clientY - d.ly;
    d.lx = e.clientX;
    d.ly = e.clientY;
    const x = d.base.x + (e.clientX - d.px);
    const y = d.base.y + (e.clientY - d.py);
    setPoses((p) => p.map((pose, i) => (i === d.index ? { ...pose, x, y } : pose)));
  }

  function up() {
    const d = drag.current;
    drag.current = null;
    setDragging(null);
    const m = measure();
    if (!d || !m) return;
    let { vx, vy } = d;
    const card = m.cards[d.index];
    // A thrown card slides on and bounces off the edges of the desk
    const step = () => {
      vx *= 0.94;
      vy *= 0.94;
      if (Math.abs(vx) + Math.abs(vy) < 0.6) return;
      setPoses((p) =>
        p.map((pose, i) => {
          if (i !== d.index) return pose;
          const x = clamp(pose.x + vx, -card.w * 0.35, m.size.w - card.w * 0.65);
          const y = clamp(pose.y + vy, 40, m.size.h - card.h * 0.6);
          if (x !== pose.x + vx) vx *= -0.6;
          if (y !== pose.y + vy) vy *= -0.6;
          return { ...pose, x, y };
        }),
      );
      raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
  }

  return (
    <div>
      <ul className="m-0 grid list-none gap-5 p-0 md:hidden">
        {(wide ? [] : items).map((item) => (
          <li key={item.headline}>
            <Card item={item} />
          </li>
        ))}
      </ul>

      <div
        ref={desk}
        data-notilt
        className="bg-cream relative hidden h-[680px] overflow-hidden rounded-[32px] border border-[#EEE9D6] bg-[radial-gradient(circle,rgba(11,82,36,.13)_1.2px,transparent_1.3px)] [background-size:26px_26px] shadow-[inset_0_2px_30px_rgba(11,82,36,.05)] md:block"
      >
        <div className="pointer-events-none absolute inset-x-5 top-[18px] z-[2000] flex items-center justify-between">
          <span className="text-green border-line rounded-full border bg-white/85 px-3.5 py-2 text-[13.5px] leading-[18px] font-medium backdrop-blur-md">
            Drag, throw or pinch the cards
          </span>
          <span className="pointer-events-auto flex gap-2">
            <button type="button" onClick={shuffle} className={DESK_BUTTON}>
              Shuffle
            </button>
            <button type="button" onClick={stack} className={DESK_BUTTON}>
              Stack
            </button>
          </span>
        </div>
        <ul className="m-0 list-none p-0">
          {(wide ? items : []).map((item, i) => {
            const pose = poses[i];
            return (
              <li
                key={item.headline}
                onPointerDown={(e) => down(e, i)}
                onPointerMove={move}
                onPointerUp={up}
                onPointerCancel={up}
                className="absolute top-0 left-0 w-[min(380px,70%)] cursor-grab touch-none select-none active:cursor-grabbing"
                style={{
                  zIndex: pose?.z,
                  transform: pose
                    ? `translate3d(${pose.x}px, ${pose.y}px, 0) rotate(${pose.r}deg)`
                    : "translate3d(0, 70px, 0)",
                  transition: dragging === i || !pose ? "none" : "transform .6s var(--ease)",
                }}
              >
                <Card item={item} />
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};
