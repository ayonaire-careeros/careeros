import { glyphPaths, type GlyphName } from "@/constants/glyphs";

// Small stroke illustration icon
export const Glyph = ({
  name,
  size = 22,
  className,
  strokeWidth = 1.8,
}: {
  name: GlyphName;
  size?: number;
  className?: string;
  strokeWidth?: number;
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d={glyphPaths[name]} />
    </svg>
  );
};
