"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { LogoMark } from "@/components/ui/logo-mark";
import { cn } from "@/lib/utils";

// Green curtain between pages: it covers the old page, then lifts off the new one
export const PageVeil = () => {
  const router = useRouter();
  const pathname = usePathname();
  const [state, setState] = useState<"idle" | "out" | "in">("idle");
  const [shownPath, setShownPath] = useState(pathname);
  const timer = useRef(0);

  // The new page has rendered: lift the curtain
  if (pathname !== shownPath) {
    setShownPath(pathname);
    if (state === "out") setState("in");
  }

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const link = e.target instanceof Element ? e.target.closest("a[href]") : null;
      if (!(link instanceof HTMLAnchorElement) || link.target === "_blank") return;
      if (link.hasAttribute("download") || link.origin !== window.location.origin) return;
      // Same page: nothing to cover
      if (link.pathname === window.location.pathname) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      e.preventDefault();
      setState("out");
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(
        () => router.push(link.pathname + link.search + link.hash),
        520,
      );
    };
    // Capture runs before next/link, which then sees the click as handled
    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.clearTimeout(timer.current);
    };
  }, [router]);

  return (
    <div
      aria-hidden="true"
      className={cn("fx-veil", state !== "idle" && `is-${state}`)}
      onAnimationEnd={() => setState("idle")}
    >
      <LogoMark variant="light" width={56} />
    </div>
  );
};
