"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { getGsap } from "@/lib/gsap";
import { onEnter } from "@/lib/on-enter";
import { isCard } from "@/lib/is-card";
import { usePrefersReducedMotion } from "@/hooks/use-media";

// Sections that run their own motion, so cards inside them are left alone
const OWN_MOTION =
  "[data-reveal], [data-no-rise], [data-grow], .fx-marquee, .fx-float, [role=dialog]";

const visible = (el: HTMLElement) => el.offsetParent !== null;

// Outermost cards in a section
function findCards(section: Element) {
  const found: HTMLElement[] = [];
  section.querySelectorAll<HTMLElement>("div, article, li, a, figure").forEach((el) => {
    if (found.some((card) => card.contains(el)) || el.closest(OWN_MOTION)) return;
    if (!visible(el) || !isCard(el)) return;
    const style = getComputedStyle(el);
    // Stacked and dragged cards are positioned by transforms, which a tween would undo
    if (style.position === "absolute" || style.transform !== "none") return;
    found.push(el);
  });
  return found;
}

// The design's scroll animations: hero intro, rising cards, fading copy, image reveals,
// parallax, growing call-to-action panels and the tilting marquee
export const ScrollEffects = () => {
  const pathname = usePathname();
  const reduce = usePrefersReducedMotion();

  useEffect(() => {
    const main = document.querySelector("main");
    if (!main || reduce) return;
    const { gsap, ScrollTrigger } = getGsap();
    // Hover transitions would fight the tween, so they are off until it finishes
    const rest = { clearProps: "transition,transform,translate,rotate,scale,opacity,clipPath" };
    const calm = (targets: gsap.TweenTarget) => gsap.set(targets, { transition: "none" });
    const done = (targets: gsap.TweenTarget) => () => gsap.set(targets, rest);

    // one-off entrances wait for their element to come into view
    const stops: (() => void)[] = [];
    const playAt = (el: Element, at: number, tween: gsap.core.Tween, offset = 0) =>
      stops.push(onEnter([el], { at, offset }, () => tween.play()));

    const ctx = gsap.context(() => {
      const sections = Array.from(main.querySelectorAll("section"));
      const hero = sections[0];

      // Hero: copy, buttons, picture and floating cards arrive one after another
      if (hero) {
        // wait for the loader when it is on screen
        const loader = document.querySelector<HTMLElement>(".fx-loader");
        const delay = loader && loader.style.display !== "none" ? 1.7 : 0.35;
        const copy = Array.from(hero.querySelectorAll<HTMLElement>("h1 ~ p, h1 ~ div")).filter(
          visible,
        );
        if (copy.length) {
          calm(copy);
          gsap.from(copy, {
            y: 30,
            opacity: 0,
            duration: 1,
            ease: "expo.out",
            stagger: 0.08,
            delay: delay + 0.2,
            onComplete: done(copy),
          });
        }
        hero.querySelectorAll<HTMLImageElement>("img").forEach((img) => {
          const frame = img.parentElement;
          if (!frame || img.width < 240 || !visible(frame)) return;
          gsap.from(frame, {
            clipPath: "inset(100% 0 0 0 round 32px)",
            duration: 1.4,
            ease: "expo.inOut",
            delay,
            onComplete: done(frame),
          });
          gsap.from(img, {
            scale: 1.4,
            duration: 1.8,
            ease: "expo.out",
            delay: delay + 0.2,
            onComplete: done(img),
          });
        });
        const floats = hero.querySelectorAll(".fx-float");
        if (floats.length) {
          gsap.from(floats, {
            opacity: 0,
            scale: 0.6,
            duration: 0.9,
            ease: "back.out(1.8)",
            stagger: 0.12,
            delay: delay + 0.5,
            onComplete: () => gsap.set(floats, { clearProps: "opacity,scale" }),
          });
        }
      }

      const below = sections.slice(1);

      // Progress bars and chart columns grow out of nothing
      const grow = (selector: string, axis: "scaleX" | "scaleY", origin: string) =>
        main.querySelectorAll<HTMLElement>(selector).forEach((bar, i) => {
          if (!visible(bar)) return;
          calm(bar);
          const tween = gsap.from(bar, {
            paused: true,
            [axis]: 0,
            transformOrigin: origin,
            duration: 1,
            ease: "expo.out",
            delay: (i % 8) * 0.05,
            onComplete: done(bar),
          });
          playAt(bar.parentElement ?? bar, 0.9, tween);
        });
      grow(".mock-col > i", "scaleY", "50% 100%");
      grow(".mock-track > i", "scaleX", "0 50%");

      // Step connectors draw as the steps scroll past
      main.querySelectorAll("[data-draw]").forEach((line) => {
        gsap.from(line, {
          scaleX: 0,
          transformOrigin: "0 50%",
          ease: "none",
          scrollTrigger: {
            trigger: line.parentElement,
            start: "top 75%",
            end: "bottom 55%",
            scrub: true,
          },
        });
      });

      // The hero picture and its cards move at their own speed while the page scrolls away
      const stage = main.querySelector<HTMLElement>("[data-hero-visual]");
      if (stage && hero) {
        const scrub = { trigger: hero, start: "top top", end: "bottom top", scrub: true };
        gsap.to(stage, { y: -80, ease: "none", scrollTrigger: scrub });
        const photo = stage.querySelector("img");
        if (photo) gsap.to(photo, { yPercent: 10, ease: "none", scrollTrigger: scrub });
      }

      // Eyebrows and lead paragraphs fade up
      below.forEach((section) => {
        const copy = Array.from(
          section.querySelectorAll<HTMLElement>("h2 ~ p, p:has(+ h2)"),
        ).filter((el) => visible(el) && !el.closest(OWN_MOTION));
        if (!copy.length) return;
        calm(copy);
        const tween = gsap.from(copy, {
          paused: true,
          y: 28,
          opacity: 0,
          duration: 1,
          ease: "expo.out",
          stagger: 0.08,
          onComplete: done(copy),
        });
        playAt(copy[0], 0.9, tween, 28);
      });

      // Cards rise and tip forward into place, in batches
      const cards = below.flatMap(findCards);
      if (cards.length) {
        calm(cards);
        // they stay flat while they wait: a 3D start would give every card its own layer
        gsap.set(cards, { opacity: 0, y: 80 });
        stops.push(
          onEnter(cards, { at: 0.92, offset: 80 }, (batch) =>
            ctx.add(() => {
              gsap.fromTo(
                batch,
                { opacity: 0, y: 80, rotateX: -8, transformPerspective: 900 },
                {
                  opacity: 1,
                  y: 0,
                  rotateX: 0,
                  duration: 1.1,
                  ease: "expo.out",
                  stagger: 0.09,
                  onComplete: done(batch),
                },
              );
            }),
          ),
        );
      }

      // Pictures open from the centre, then drift slower than the page
      below.forEach((section) => {
        section.querySelectorAll<HTMLImageElement>("img").forEach((img) => {
          const frame = img.parentElement;
          if (!frame || img.closest(OWN_MOTION) || !visible(frame) || frame.offsetWidth < 240)
            return;
          if (getComputedStyle(frame).overflow !== "hidden") return;
          const open = gsap.from(frame, {
            paused: true,
            clipPath: "inset(18% 18% 18% 18% round 28px)",
            duration: 1.4,
            ease: "expo.out",
            onComplete: done(frame),
          });
          playAt(frame, 0.88, open);
          gsap.fromTo(
            img,
            { yPercent: -6, scale: 1.14 },
            {
              yPercent: 6,
              scale: 1.14,
              ease: "none",
              scrollTrigger: {
                trigger: frame,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          );
        });
      });

      // Large green panels grow as they scroll in
      // (Home starts smaller and fainter than the other pages)
      const home = pathname === "/";
      main.querySelectorAll("[data-grow]").forEach((panel) => {
        gsap.from(panel, {
          scale: home ? 0.88 : 0.92,
          borderRadius: 80,
          ...(home ? { opacity: 0.4 } : {}),
          ease: "none",
          scrollTrigger: {
            trigger: panel,
            start: "top bottom",
            end: home ? "top 45%" : "top 50%",
            scrub: true,
          },
        });
      });
    }, main);

    // A warm light follows the pointer over the hero, and the floating cards shift with it
    const lit = main.querySelector<HTMLElement>("[data-hero]");
    const fine = window.matchMedia("(pointer: fine)").matches;
    const onHeroMove = (e: MouseEvent) => {
      if (!lit) return;
      const r = lit.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      const glow = lit.querySelector<HTMLElement>(".fx-glow");
      if (glow) Object.assign(glow.style, { left: `${x * 100}%`, top: `${y * 100}%` });
      lit.querySelectorAll<HTMLElement>("[data-hero-visual] > *").forEach((el, i) => {
        const depth = (i + 1) * 9;
        el.style.translate = `${(x - 0.5) * depth}px ${(y - 0.5) * depth}px`;
      });
    };
    if (fine) lit?.addEventListener("mousemove", onHeroMove);

    // Application stages light up one after another, on a loop
    let step = 0;
    const pipeline = window.setInterval(() => {
      main.querySelectorAll("[data-pipe]").forEach((pipe) => {
        const stages = pipe.querySelectorAll("[data-stage]");
        stages.forEach((el, i) => el.classList.toggle("is-on", i <= step % stages.length));
      });
      step++;
    }, 900);

    // The marquee leans with the scroll speed
    const rows = main.querySelectorAll(".fx-marquee");
    const tilts = Array.from(rows, (row) => gsap.quickTo(row, "skewX", { duration: 0.4 }));
    const lean = rows.length
      ? ScrollTrigger.create({
          start: 0,
          end: "max",
          onUpdate: (self) => {
            const skew = -gsap.utils.clamp(-14, 14, self.getVelocity() / 250);
            tilts.forEach((tilt) => tilt(skew));
          },
        })
      : null;

    // Lazy images and tabs change the page height, which moves every trigger point
    let timer = 0;
    const sizes = new ResizeObserver(() => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => ScrollTrigger.refresh(true), 200);
    });
    sizes.observe(main);
    // Web fonts and late images shift trigger points; without this a block can stay hidden
    const refresh = () => ScrollTrigger.refresh();
    void document.fonts.ready.then(refresh);
    window.addEventListener("load", refresh);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("load", refresh);
      window.clearInterval(pipeline);
      lit?.removeEventListener("mousemove", onHeroMove);
      sizes.disconnect();
      lean?.kill();
      stops.forEach((stop) => stop());
      ctx.revert();
    };
  }, [pathname, reduce]);

  return null;
};
