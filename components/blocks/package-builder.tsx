"use client";

import { useState } from "react";
import { useToast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";
import { leadsApi } from "@/lib/api/endpoints/leads";
import type { PackageBuilderBlock } from "@/types/page";
import { SelectMenu } from "@/components/ui/select-menu";

// Pick an organisation type, size and solutions, then request a custom quote
export const PackageBuilder = ({ block, slug }: { block: PackageBuilderBlock; slug: string }) => {
  const { toast } = useToast();
  const [type, setType] = useState(
    block.types.find((t) => t.selected)?.label ?? block.types[0]?.label ?? "",
  );
  const [size, setSize] = useState(
    block.sizes.find((s) => s.selected)?.label ?? block.sizes[0]?.label ?? "",
  );
  const [picked, setPicked] = useState<string[]>(
    block.solutions.filter((s) => s.checked).map((s) => s.label),
  );
  const [sending, setSending] = useState(false);

  const toggle = (label: string) =>
    setPicked((p) => (p.includes(label) ? p.filter((x) => x !== label) : [...p, label]));

  async function request() {
    setSending(true);
    const res = await leadsApi.submitInquiry(slug, {
      organisation: type,
      size,
      solutions: picked.join(", "),
    });
    setSending(false);
    toast(res.ok ? "Request sent. We’ll confirm pricing for your package." : res.message);
  }

  return (
    <div className="grid grid-cols-1 items-start gap-10 *:min-w-0 min-[901px]:grid-cols-[1.4fr_1fr]">
      <div>
        <p className="text-sage before:bg-yellow m-0 mt-[7px] mb-[18px] flex items-center gap-2.5 text-[12.5px] font-semibold tracking-[0.14em] uppercase before:h-0.5 before:w-[22px] before:rounded-full before:content-['']">
          {block.eyebrow}
        </p>
        <h2 className="text-green text-title m-0">{block.title}</h2>
        <p className="text-lead text-muted mt-3 mb-0 max-w-[640px]">{block.lead}</p>

        <fieldset className="m-0 mt-6 border-0 p-0">
          <legend className="text-green mb-2.5 text-[13.5px] font-semibold">
            {block.typeLabel}
          </legend>
          <div className="flex flex-wrap gap-2">
            {block.types.map((t) => (
              <button
                key={t.label}
                type="button"
                aria-pressed={type === t.label}
                onClick={() => setType(t.label)}
                className={cn(
                  "cursor-pointer rounded-full border-[1.5px] px-[18px] py-[11px] text-[14.5px] font-semibold transition-colors",
                  type === t.label
                    ? "bg-green border-green text-white"
                    : "border-line bg-white text-[#2f3d31]",
                )}
              >
                {t.label}
              </button>
            ))}
          </div>
        </fieldset>

        <div className="mt-6 max-w-[280px]">
          <label htmlFor="pkg-size" className="text-green mb-2.5 block text-[13.5px] font-semibold">
            {block.sizeLabel}
          </label>
          <SelectMenu
            id="pkg-size"
            value={size}
            onChange={(e) => setSize(e.target.value)}
            className="border-line text-green rounded-2xl border bg-white px-5 py-3"
          >
            {block.sizes.map((s) => (
              <option key={s.label}>{s.label}</option>
            ))}
          </SelectMenu>
        </div>

        <fieldset className="m-0 mt-6 border-0 p-0">
          <legend className="text-green mb-2.5 text-[13.5px] font-semibold">
            {block.solutionsLabel}
          </legend>
          <div className="grid gap-2 min-[561px]:grid-cols-2">
            {block.solutions.map((s) => {
              const on = picked.includes(s.label);
              return (
                <label
                  key={s.label}
                  className={cn(
                    "flex cursor-pointer items-center gap-2.5 rounded-[14px] border bg-white px-3.5 py-3 text-[14.5px] text-[#2f3d31]",
                    on ? "border-green" : "border-line",
                  )}
                >
                  <input
                    type="checkbox"
                    checked={on}
                    onChange={() => toggle(s.label)}
                    className="sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className={cn(
                      "grid size-[22px] flex-none place-items-center rounded-[7px] border-[1.5px]",
                      on ? "bg-green border-green text-white" : "border-line",
                    )}
                  >
                    {on && (
                      <svg
                        width="13"
                        height="13"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                    )}
                  </span>
                  {s.label}
                </label>
              );
            })}
          </div>
        </fieldset>
      </div>

      <div className="bg-green text-cream h-fit rounded-3xl p-[26px] min-[901px]:sticky min-[901px]:top-[110px]">
        <small className="text-yellow text-xs font-semibold tracking-[0.1em] uppercase">
          {block.summary.title}
        </small>
        <b className="mt-2 block text-[22px] leading-[1.25]">
          {type} · {size} job seekers
        </b>
        <span className="mt-1.5 block text-sm text-[#C9D6C3]" aria-live="polite">
          {picked.length} solutions selected
        </span>
        <ul className="m-0 mt-4 grid list-none gap-2 p-0 text-sm">
          {picked.map((p) => (
            <li key={p} className="before:text-yellow before:mr-2 before:content-['✓']">
              {p}
            </li>
          ))}
        </ul>
        <button type="button" className="aip-b y" onClick={request} disabled={sending}>
          {block.summary.submit}
        </button>
        <p className="mt-3 mb-0 text-[12.5px] text-[#C9D6C3]">{block.summary.note}</p>
      </div>
    </div>
  );
};
