"use client";

import { useEffect, useRef, type ReactNode } from "react";

// The design's entrance leaves the two hero buttons 30px low; each one slides up into place after
// the pointer has passed over it
export const HeroActions = ({
  className,
  children,
}: {
  className: string;
  children: ReactNode;
}) => {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const buttons = [...(root.current?.querySelectorAll<HTMLElement>(".btn") ?? [])];
    const settle = (e: Event) => {
      (e.currentTarget as HTMLElement).style.transform = "";
    };
    buttons.forEach((button) => {
      button.style.transform = "translate(0px, 30px)";
      button.addEventListener("mouseleave", settle);
    });
    return () => buttons.forEach((button) => button.removeEventListener("mouseleave", settle));
  }, []);

  return (
    <div ref={root} className={`hero-actions ${className}`}>
      {children}
    </div>
  );
};
