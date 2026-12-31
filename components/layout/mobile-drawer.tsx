"use client";

import Link from "@/components/ui/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "@/components/ui/icon";
import { drawerLinks, drawerSections, getStartedLink } from "@/constants/navigation";
import { cn } from "@/lib/utils";

// Full-screen mobile menu: accordion sections, then plain links
export const MobileDrawer = ({ open, onNavigate }: { open: boolean; onNavigate: () => void }) => {
  const [expanded, setExpanded] = useState<string[]>([]);
  const toggle = (title: string) =>
    setExpanded((list) =>
      list.includes(title) ? list.filter((t) => t !== title) : [...list, title],
    );

  return (
    <div
      id="mobile-drawer"
      aria-hidden={!open}
      inert={!open}
      className={cn(
        "ease-brand fixed inset-0 z-[78] overflow-auto bg-white px-6 pt-[110px] pb-10 transition-[transform,translate,scale,rotate,visibility] duration-700 min-[1061px]:hidden",
        open ? "visible translate-y-0" : "invisible -translate-y-full",
      )}
    >
      {drawerSections.map((section, i) => {
        const isOpen = expanded.includes(section.title);
        const panelId = `drawer-section-${i}`;
        return (
          <div key={section.title} className="border-line border-b">
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => toggle(section.title)}
              className="text-green flex w-full cursor-pointer items-center justify-between py-[18px] text-left text-[22px] font-semibold"
            >
              {section.title}
              <ChevronDown
                size={18}
                className={cn(
                  "ease-brand transition-transform duration-500",
                  isOpen && "rotate-180",
                )}
              />
            </button>
            {/* 0fr to 1fr animates to the links' natural height, in Safari too */}
            <div
              id={panelId}
              inert={!isOpen}
              className={cn(
                "ease-brand grid transition-[grid-template-rows,opacity] duration-500",
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
              )}
            >
              <div className="min-h-0 overflow-hidden">
                <div className="pb-4">
                  {section.links.map((l) => (
                    <Link
                      key={l.href + l.label}
                      href={l.href}
                      onClick={onNavigate}
                      className="block py-2 text-base text-[#2E3B30]"
                    >
                      {l.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      })}
      {drawerLinks.map((l) => (
        <Link
          key={l.href}
          href={l.href}
          onClick={onNavigate}
          className="border-line text-green block border-b py-[18px] text-[22px] font-semibold"
        >
          {l.label}
        </Link>
      ))}
      <div className="mt-7">
        <Button href={getStartedLink.href} onClick={onNavigate}>
          {getStartedLink.label}
        </Button>
      </div>
    </div>
  );
};
