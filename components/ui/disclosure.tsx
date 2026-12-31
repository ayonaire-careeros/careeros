"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import { getGsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

export interface DisclosureItem {
  value: string;
  trigger: ReactNode;
  content: ReactNode;
}

interface DisclosureProps {
  items: DisclosureItem[];
  // Controlled open item
  value: string;
  onValueChange: (value: string) => void;
  className?: string;
  itemClassName?: string;
  triggerClassName?: string;
  // Classes for the plus/close circle
  markerClassName?: string;
  bodyClassName?: string;
}

// Single-open accordion. Closed panels stay on the page so their height can slide.
export const Disclosure = ({
  items,
  value,
  onValueChange,
  className,
  itemClassName,
  triggerClassName,
  markerClassName,
  bodyClassName,
}: DisclosureProps) => {
  const id = useId();
  const first = useRef(true);

  // the page gets taller or shorter once the panel has finished sliding
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const timer = window.setTimeout(() => getGsap().ScrollTrigger.refresh(), 550);
    return () => window.clearTimeout(timer);
  }, [value]);

  return (
    <div className={className}>
      {items.map((item) => {
        const open = item.value === value;
        const state = open ? "open" : "closed";
        return (
          <div key={item.value} data-state={state} className={itemClassName}>
            <h3 className="m-0">
              <button
                type="button"
                id={`${id}-q${item.value}`}
                data-state={state}
                aria-expanded={open}
                aria-controls={`${id}-a${item.value}`}
                onClick={() => onValueChange(open ? "" : item.value)}
                className={cn(
                  "group flex w-full cursor-pointer items-center gap-[18px] text-left outline-none",
                  triggerClassName,
                )}
              >
                {item.trigger}
                <span
                  aria-hidden="true"
                  className={cn(
                    markerClassName?.startsWith("acc-pm")
                      ? "relative size-9 flex-none rounded-full"
                      : "pm",
                    markerClassName,
                  )}
                />
              </button>
            </h3>
            <div
              id={`${id}-a${item.value}`}
              role="region"
              aria-labelledby={`${id}-q${item.value}`}
              data-state={state}
              inert={!open}
              className="acc-panel"
            >
              <div>
                <div className={bodyClassName}>{item.content}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
