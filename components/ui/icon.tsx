import { iconShapes, type IconShape, type IconName } from "@/constants/icons";

interface IconProps {
  name: IconName;
  size?: number;
  className?: string;
  strokeWidth?: number;
}

interface ShapeIconProps {
  shapes: IconShape[];
  size?: number;
  className?: string;
  strokeWidth?: number;
}

// Stroke icon drawn from typed shape data
export const ShapeIcon = ({ shapes, size = 20, className, strokeWidth = 1.9 }: ShapeIconProps) => {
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
      aria-hidden="true"
      className={className}
    >
      {shapes.map((s, i) => {
        if (s.tag === "path") return <path key={i} d={s.d} />;
        if (s.tag === "circle") return <circle key={i} cx={s.cx} cy={s.cy} r={s.r} />;
        if (s.tag === "line") return <line key={i} x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} />;
        if (s.tag === "polyline") return <polyline key={i} points={s.points} />;
        if (s.tag === "polygon") return <polygon key={i} points={s.points} />;
        if (s.tag === "ellipse") return <ellipse key={i} cx={s.cx} cy={s.cy} rx={s.rx} ry={s.ry} />;
        return <rect key={i} x={s.x} y={s.y} width={s.width} height={s.height} rx={s.rx} />;
      })}
    </svg>
  );
};

// Named icon from the shared set
export const Icon = ({ name, ...rest }: Omit<IconProps, "name"> & { name: IconName }) => {
  return <ShapeIcon shapes={iconShapes[name] ?? []} {...rest} />;
};

// Diagonal arrow used inside the round button circle
export const ArrowUpRight = ({ size = 16, className }: { size?: number; className?: string }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
};

export const ChevronDown = ({ size = 14, className }: { size?: number; className?: string }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
};
