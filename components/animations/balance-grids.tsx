"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const GRIDS = "[data-balance],.fl-steps,.wk-nodes,.ff-tools,.wk-feat";

// As in the design, a short last row is centred instead of left hanging
function balance() {
  document.querySelectorAll<HTMLElement>(GRIDS).forEach((grid) => {
    const kids = Array.from(grid.children) as HTMLElement[];
    if (grid.dataset.balanced) {
      grid.style.gridTemplateColumns = "";
      kids.forEach((kid) => (kid.style.gridColumn = ""));
      delete grid.dataset.balanced;
    }
    if (getComputedStyle(grid).display !== "grid" || kids.length < 3) return;
    const shown = kids.filter((k) => k.offsetParent && getComputedStyle(k).position !== "absolute");
    const tops = shown.map((k) => k.offsetTop);
    const rows = [...new Set(tops)].sort((a, b) => a - b);
    if (rows.length < 2) return;
    const first = shown.filter((_, i) => tops[i] === rows[0]);
    const last = shown.filter((_, i) => tops[i] === rows[rows.length - 1]);
    if (last.length >= first.length) return;
    const columns = getComputedStyle(grid).gridTemplateColumns.split(" ").length;
    if (grid.dataset.balance === "bento") {
      const span = last.length === 1 ? "1 / -1" : `span ${Math.floor(columns / last.length)}`;
      last.forEach((kid) => (kid.style.gridColumn = span));
    } else {
      const plain = shown.every((k) =>
        ["auto", "span 1"].includes(getComputedStyle(k).gridColumnEnd),
      );
      if (!plain || columns < 2) return;
      grid.style.gridTemplateColumns = `repeat(${columns * 2}, minmax(0, 1fr))`;
      shown.forEach((kid) => (kid.style.gridColumn = "span 2"));
      const start = columns - last.length + 1;
      last.forEach((kid, i) => (kid.style.gridColumn = `${start + i * 2} / span 2`));
    }
    grid.dataset.balanced = "true";
  });
}

export const BalanceGrids = () => {
  const path = usePathname();
  useEffect(() => {
    let timer = window.setTimeout(balance, 0);
    const later = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(balance, 150);
    };
    window.addEventListener("resize", later);
    // tabs and filters swap the cards inside a grid
    const observer = new MutationObserver((changes) => {
      if (changes.some((c) => c.addedNodes.length)) later();
    });
    observer.observe(document.body, { childList: true, subtree: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("resize", later);
      observer.disconnect();
    };
  }, [path]);
  return null;
};
