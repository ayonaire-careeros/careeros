"use client";

import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent, Ref, SelectHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface SelectMenuProps extends SelectHTMLAttributes<HTMLSelectElement> {
  // Rounded pill used in filter bars
  filter?: boolean;
  ref?: Ref<HTMLSelectElement>;
}

interface Choice {
  value: string;
  label: string;
}

const tick = (width: number, size: number, d: string) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={width}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d={d} />
  </svg>
);

// The design's own dropdown, drawn over a real select so forms keep working
export const SelectMenu = ({ filter, ref, className, children, ...props }: SelectMenuProps) => {
  const box = useRef<HTMLDivElement>(null);
  const select = useRef<HTMLSelectElement | null>(null);
  const [choices, setChoices] = useState<Choice[]>([]);
  const [index, setIndex] = useState(0);
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const [up, setUp] = useState(false);

  const setRefs = (node: HTMLSelectElement | null) => {
    select.current = node;
    if (typeof ref === "function") ref(node);
    else if (ref) ref.current = node;
  };

  // Follow the select, whoever changes it
  useEffect(() => {
    const el = select.current;
    if (!el) return;
    const next = Array.from(el.options, (o) => ({ value: o.value, label: o.text }));
    setChoices((old) => (JSON.stringify(old) === JSON.stringify(next) ? old : next));
    setIndex(el.selectedIndex);
  }, [children, props.value]);

  useEffect(() => {
    if (!open) return;
    const outside = (e: MouseEvent) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("click", outside);
    return () => document.removeEventListener("click", outside);
  }, [open]);

  useEffect(() => {
    if (open) box.current?.querySelector(".act")?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  const show = () => {
    const rect = box.current?.getBoundingClientRect();
    setUp(!!rect && window.innerHeight - rect.bottom < 260 && rect.top > 260);
    setActive(index);
    setOpen(true);
  };

  const pick = (i: number) => {
    const el = select.current;
    if (!el) return;
    // React only hears the change when it goes through the native setter
    Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, "value")?.set?.call(
      el,
      choices[i].value,
    );
    el.dispatchEvent(new Event("change", { bubbles: true }));
    setIndex(i);
    setOpen(false);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) return show();
      const step = e.key === "ArrowDown" ? 1 : -1;
      setActive((a) => (a + step + choices.length) % choices.length);
    } else if ((e.key === "Enter" || e.key === " ") && open) {
      e.preventDefault();
      pick(active);
    } else if (e.key === "Escape" || e.key === "Tab") {
      setOpen(false);
    }
  };

  const current = choices[index];

  return (
    <div ref={box} className={cn("dd", filter && "dd-f", open && "on", up && "up")}>
      <select
        ref={setRefs}
        tabIndex={-1}
        className={className}
        {...props}
        aria-label={props["aria-label"] ?? props.name ?? "Choose an option"}
      >
        {children}
      </select>
      <button
        type="button"
        className={cn("dd-b", !current?.value && "ph")}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={props["aria-label"]}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKeyDown}
      >
        <span className="dd-v">{current?.label}</span>
        {tick(2.4, 14, "m6 9 6 6 6-6")}
      </button>
      <ul className="dd-m" role="listbox" onMouseDown={(e) => e.preventDefault()}>
        {choices.map((c, i) => (
          <li
            key={c.value + i}
            role="option"
            aria-selected={i === index}
            className={cn(i === index && "sel", i === active && "act", !c.value && "none")}
            onClick={() => pick(i)}
            onMouseMove={() => setActive(i)}
          >
            <span>{c.label}</span>
            {tick(2.6, 14, "M20 6 9 17l-5-5")}
          </li>
        ))}
      </ul>
    </div>
  );
};
