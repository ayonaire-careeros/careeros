import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// tailwind-merge must know our custom font sizes (see @theme in globals.css)
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [
        { text: ["display", "title", "section", "hero", "big", "cta", "lead", "eyebrow"] },
      ],
    },
  },
});

// Joins class names and resolves Tailwind conflicts (last one wins)
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
