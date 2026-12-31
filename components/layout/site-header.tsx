"use client";

import Link from "@/components/ui/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { getLenis } from "@/components/animations/smooth-scroll";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "@/components/ui/icon";
import { LogoMark } from "@/components/ui/logo-mark";
import { getStartedLink, loginLink, navEntries } from "@/constants/navigation";
import { cn } from "@/lib/utils";
import { EmployersMega, ProfessionalsMega, ResourcesMega, SolutionsMega } from "./mega-menus";
import { MobileDrawer } from "./mobile-drawer";

type MenuKey = "sol" | "emp" | "pro" | "res";

const megaById: Record<
  MenuKey,
  (props: { isCurrent: (href: string) => boolean; home?: boolean }) => React.ReactElement
> = {
  sol: SolutionsMega,
  emp: EmployersMega,
  pro: ProfessionalsMega,
  res: ResourcesMega,
};

// Fixed pill navigation
export const SiteHeader = () => {
  const pathname = usePathname();
  const [open, setOpen] = useState<MenuKey | null>(null);
  const [drawer, setDrawer] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const lastY = useRef(0);
  const closeTimer = useRef<number | undefined>(undefined);
  const openRef = useRef<MenuKey | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    openRef.current = open;
  }, [open]);

  const isCurrent = useCallback((href: string) => pathname === href, [pathname]);

  // Scroll behaviour: hide on the way down (past 200px, unless a menu is open), show on the way up
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      // The home page keeps the bar a little longer before hiding it
      const limit = window.location.pathname === "/" ? 400 : 200;
      setHidden(y > lastY.current && y > limit && !openRef.current);
      setScrolled(y > 40);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape closes everything; a pointer press outside the header closes the mega menu
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        setDrawer(false);
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (rootRef.current && e.target instanceof Node && !rootRef.current.contains(e.target))
        setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, []);

  // Lock page scroll while the drawer is open
  useEffect(() => {
    document.body.style.overflow = drawer ? "hidden" : "";
    const lenis = getLenis();
    if (drawer) lenis?.stop();
    else lenis?.start();
    return () => {
      document.body.style.overflow = "";
      lenis?.start();
    };
  }, [drawer]);

  const cancelClose = () => window.clearTimeout(closeTimer.current);
  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = window.setTimeout(() => setOpen(null), 220);
  };
  const openMenu = (key: MenuKey) => {
    cancelClose();
    setOpen(key);
  };
  const hoverCapable = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const closeAll = () => {
    setOpen(null);
    setDrawer(false);
  };

  return (
    <div ref={rootRef}>
      <header
        className={cn(
          "border-line ease-brand fixed left-1/2 z-[80] flex h-[68px] w-[min(var(--w),calc(100%-32px))] -translate-x-1/2 items-center rounded-[34px] border bg-white/90 pr-2.5 pl-[22px] backdrop-blur-xl transition-[transform,translate,scale,rotate,box-shadow] duration-500",
          scrolled
            ? "shadow-[0_14px_36px_-16px_rgba(11,82,36,0.45)]"
            : "shadow-[0_10px_30px_-18px_rgba(11,82,36,0.35)]",
          pathname === "/" ? "top-7" : "top-5",
          hidden && "-translate-y-[150%]",
        )}
      >
        <Link
          href="/"
          aria-label="Cavaliers OS home"
          onClick={closeAll}
          className="text-green flex flex-none items-center gap-2.5 text-[21px] font-medium tracking-[-0.02em]"
        >
          <LogoMark width={40} />
          <span>cavaliers os</span>
        </Link>

        <nav
          aria-label="Main"
          className="ml-14 flex gap-[26px] text-[15px] font-medium text-[#2E3B30] max-[1180px]:ml-[30px] max-[1180px]:gap-[18px] max-[1180px]:text-[14.5px] max-[1060px]:hidden"
        >
          {navEntries.map((entry) =>
            "menu" in entry ? (
              <button
                key={entry.label}
                type="button"
                aria-expanded={open === entry.menu}
                aria-controls={`mega-${entry.menu}`}
                onMouseEnter={() => hoverCapable() && openMenu(entry.menu)}
                onMouseLeave={scheduleClose}
                onClick={() => (open === entry.menu ? setOpen(null) : openMenu(entry.menu))}
                className="nav-link relative flex h-[68px] cursor-pointer items-center gap-[5px]"
              >
                {entry.label}
                <ChevronDown
                  className={cn(
                    "transition-transform duration-300",
                    open === entry.menu && "rotate-180",
                  )}
                />
              </button>
            ) : (
              <Link
                key={entry.label}
                href={entry.href}
                aria-current={isCurrent(entry.href) ? "page" : undefined}
                onMouseEnter={() => setOpen(null)}
                className="nav-link relative flex h-[68px] items-center"
              >
                {entry.label}
              </Link>
            ),
          )}
        </nav>

        <div className="ml-auto flex items-center gap-[18px]">
          <div className="flex items-center gap-[18px] max-[1060px]:hidden">
            <Link href={loginLink.href} className="text-green text-[15px] font-semibold">
              {loginLink.label}
            </Link>
            <Button href={getStartedLink.href} size="sm">
              {getStartedLink.label}
            </Button>
          </div>
          <button
            type="button"
            aria-label={drawer ? "Close menu" : "Open menu"}
            aria-expanded={drawer}
            aria-controls="mobile-drawer"
            onClick={() => setDrawer((v) => !v)}
            className="bg-green hidden size-12 cursor-pointer flex-col items-center justify-center gap-[5px] rounded-full max-[1060px]:flex"
          >
            <span
              className={cn(
                "h-0.5 w-[18px] rounded-sm bg-white transition-transform duration-500",
                drawer && "translate-y-[7px] rotate-45",
              )}
            />
            <span
              className={cn(
                "h-0.5 w-[18px] rounded-sm bg-white transition-opacity duration-300",
                drawer && "opacity-0",
              )}
            />
            <span
              className={cn(
                "h-0.5 w-[18px] rounded-sm bg-white transition-transform duration-500",
                drawer && "-translate-y-[7px] -rotate-45",
              )}
            />
          </button>
        </div>
      </header>

      <div aria-hidden="true" className={cn("fx-dim", open && "is-on")} />

      {/* Mega menus sit under the header; closed ones are invisible and not focusable */}
      <div className="pointer-events-none fixed top-24 left-1/2 z-[79] w-[min(var(--w),calc(100%-32px))] -translate-x-1/2 max-[1060px]:hidden">
        {(Object.keys(megaById) as MenuKey[]).map((key) => {
          const Panel = megaById[key];
          const on = open === key;
          return (
            <div
              key={key}
              id={`mega-${key}`}
              onMouseEnter={cancelClose}
              onMouseLeave={scheduleClose}
              inert={!on}
              className={cn(
                "border-line ease-brand pointer-events-auto absolute inset-x-0 top-0 rounded-[28px] border bg-white p-[18px] shadow-[0_40px_80px_-30px_rgba(11,82,36,0.35)] transition-[opacity,transform,translate,scale,rotate,visibility] duration-500",
                on
                  ? "visible translate-y-0 scale-100 opacity-100"
                  : "invisible -translate-y-3 scale-[0.985] opacity-0",
              )}
            >
              <Panel key={String(on)} isCurrent={isCurrent} home={pathname === "/"} />
            </div>
          );
        })}
      </div>

      <MobileDrawer open={drawer} onNavigate={closeAll} />
    </div>
  );
};
