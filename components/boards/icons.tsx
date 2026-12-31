import type { ReactNode } from "react";

interface GlyphProps {
  size?: number;
  stroke?: string;
  fill?: string;
  children: ReactNode;
}

function Glyph({ size = 17, stroke = "currentColor", fill = "none", children }: GlyphProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={fill}
      stroke={stroke}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export const SearchGlyph = ({ size = 18 }: { size?: number }) => (
  <Glyph size={size}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </Glyph>
);
export const PinGlyph = ({ size = 18 }: { size?: number }) => (
  <Glyph size={size}>
    <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </Glyph>
);
export const ChevronGlyph = ({ size = 14 }: { size?: number }) => (
  <Glyph size={size}>
    <path d="m6 9 6 6 6-6" />
  </Glyph>
);
export const BookmarkGlyph = () => (
  <Glyph>
    <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
  </Glyph>
);
export const ShareGlyph = () => (
  <Glyph>
    <circle cx="18" cy="5" r="3" />
    <circle cx="6" cy="12" r="3" />
    <circle cx="18" cy="19" r="3" />
    <path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4" />
  </Glyph>
);
export const HeartGlyph = () => (
  <Glyph stroke="#C0462E">
    <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z" />
  </Glyph>
);
export const EyeGlyph = () => (
  <Glyph size={14}>
    <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" />
    <circle cx="12" cy="12" r="3" />
  </Glyph>
);
export const SendGlyph = () => (
  <Glyph size={14}>
    <path d="m22 2-7 20-4-9-9-4z" />
  </Glyph>
);
export const TrendGlyph = () => (
  <Glyph size={15}>
    <path d="m3 17 6-6 4 4 8-8" />
    <path d="M15 7h6v6" />
  </Glyph>
);
export const FilterGlyph = () => (
  <Glyph size={16}>
    <path d="M3 5h18l-7 8v6l-4 2v-8z" />
  </Glyph>
);
export const GridGlyph = () => (
  <Glyph size={16}>
    <rect x="3" y="3" width="7" height="7" rx="1.5" />
    <rect x="14" y="3" width="7" height="7" rx="1.5" />
    <rect x="3" y="14" width="7" height="7" rx="1.5" />
    <rect x="14" y="14" width="7" height="7" rx="1.5" />
  </Glyph>
);
export const SparkGlyph = () => (
  <Glyph size={16}>
    <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" />
  </Glyph>
);
export const BriefcaseGlyph = ({ size = 22 }: { size?: number }) => (
  <Glyph size={size}>
    <rect x="3" y="7" width="18" height="13" rx="2" />
    <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18" />
  </Glyph>
);
