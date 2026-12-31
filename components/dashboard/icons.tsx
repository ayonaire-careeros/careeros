// Line icons for the dashboards, drawn on a 24px grid
export type DashIconName =
  | "lock"
  | "search"
  | "bookmark"
  | "check"
  | "spark"
  | "chat"
  | "money"
  | "doc"
  | "brief"
  | "users"
  | "clock"
  | "pin"
  | "star"
  | "arrow"
  | "right"
  | "shield"
  | "flag"
  | "layers"
  | "eye"
  | "filter"
  | "up"
  | "x"
  | "play"
  | "cal"
  | "target"
  | "globe"
  | "heart"
  | "menu"
  | "chevron"
  | "zap";

type Shape = readonly [tag: "path" | "rect" | "circle", attrs: Record<string, string>];

const SHAPES: Record<DashIconName, readonly Shape[]> = {
  lock: [
    ["rect", { x: "4", y: "11", width: "16", height: "10", rx: "2" }],
    ["path", { d: "M8 11V7a4 4 0 0 1 8 0v4" }],
  ],
  search: [
    ["circle", { cx: "11", cy: "11", r: "7" }],
    ["path", { d: "m20 20-3.5-3.5" }],
  ],
  bookmark: [["path", { d: "M6 3h12v18l-6-4-6 4Z" }]],
  check: [["path", { d: "M20 6 9 17l-5-5" }]],
  spark: [
    [
      "path",
      {
        d: "M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1",
      },
    ],
    ["circle", { cx: "12", cy: "12", r: "3" }],
  ],
  chat: [["path", { d: "M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z" }]],
  money: [
    ["rect", { x: "2", y: "6", width: "20", height: "12", rx: "2" }],
    ["circle", { cx: "12", cy: "12", r: "2.5" }],
    ["path", { d: "M6 12h.01M18 12h.01" }],
  ],
  doc: [
    ["path", { d: "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z" }],
    ["path", { d: "M14 3v5h5M9 13h6M9 17h4" }],
  ],
  brief: [
    ["rect", { x: "3", y: "7", width: "18", height: "13", rx: "2" }],
    ["path", { d: "M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18" }],
  ],
  users: [
    ["circle", { cx: "9", cy: "8", r: "3.5" }],
    ["path", { d: "M2.5 20a6.5 6.5 0 0 1 13 0" }],
    ["path", { d: "M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6" }],
  ],
  clock: [
    ["circle", { cx: "12", cy: "12", r: "9" }],
    ["path", { d: "M12 7v5l3 2" }],
  ],
  pin: [
    ["path", { d: "M12 21s-7-6.3-7-12a7 7 0 0 1 14 0c0 5.7-7 12-7 12Z" }],
    ["circle", { cx: "12", cy: "9", r: "2.5" }],
  ],
  star: [["path", { d: "m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9Z" }]],
  arrow: [["path", { d: "M7 17 17 7M8 7h9v9" }]],
  right: [["path", { d: "M5 12h14M13 6l6 6-6 6" }]],
  shield: [
    ["path", { d: "M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6Z" }],
    ["path", { d: "m9 12 2 2 4-4" }],
  ],
  flag: [["path", { d: "M4 21V4M4 4h13l-2 4 2 4H4" }]],
  layers: [
    ["path", { d: "m12 3 9 5-9 5-9-5Z" }],
    ["path", { d: "m3 13 9 5 9-5" }],
  ],
  eye: [
    ["path", { d: "M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" }],
    ["circle", { cx: "12", cy: "12", r: "3" }],
  ],
  filter: [["path", { d: "M3 5h18l-7 8v6l-4 2v-8Z" }]],
  up: [["path", { d: "M12 19V5M6 11l6-6 6 6" }]],
  x: [["path", { d: "M18 6 6 18M6 6l12 12" }]],
  play: [["path", { d: "m7 4 13 8-13 8Z" }]],
  cal: [
    ["rect", { x: "3", y: "5", width: "18", height: "16", rx: "2" }],
    ["path", { d: "M3 10h18M8 3v4M16 3v4" }],
  ],
  target: [
    ["circle", { cx: "12", cy: "12", r: "9" }],
    ["circle", { cx: "12", cy: "12", r: "5" }],
    ["circle", { cx: "12", cy: "12", r: "1" }],
  ],
  globe: [
    ["circle", { cx: "12", cy: "12", r: "9" }],
    ["path", { d: "M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" }],
  ],
  heart: [
    [
      "path",
      {
        d: "M20.8 5.6a5.5 5.5 0 0 0-7.8 0L12 6.6l-1-1a5.5 5.5 0 0 0-7.8 7.8L12 22l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z",
      },
    ],
  ],
  menu: [["path", { d: "M4 7h16M4 12h16M4 17h16" }]],
  chevron: [["path", { d: "m6 9 6 6 6-6" }]],
  zap: [["path", { d: "M13 2 4 14h7l-1 8 9-12h-7Z" }]],
};

interface DashIconProps {
  name: DashIconName;
  size?: number;
  // Stroke colour; defaults to the surrounding text colour
  stroke?: string;
  className?: string;
}

export const DashIcon = ({
  name,
  size = 19,
  stroke = "currentColor",
  className,
}: DashIconProps) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={stroke}
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {SHAPES[name].map(([tag, attrs], i) => {
        const Tag = tag;
        return <Tag key={i} {...attrs} />;
      })}
    </svg>
  );
};
