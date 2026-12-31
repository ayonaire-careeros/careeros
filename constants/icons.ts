// Stroke icons used by the header and footer, as typed shape data (no raw SVG strings)
export type IconShape =
  | { tag: "path"; d: string }
  | { tag: "circle"; cx: string; cy: string; r: string }
  | { tag: "rect"; x: string; y: string; width: string; height: string; rx?: string }
  | { tag: "line"; x1: string; y1: string; x2: string; y2: string }
  | { tag: "polyline"; points: string }
  | { tag: "polygon"; points: string }
  | { tag: "ellipse"; cx: string; cy: string; rx: string; ry: string };

export const iconShapes: Record<string, IconShape[]> = {
  icon0: [
    {
      tag: "path",
      d: "M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1Z",
    },
    {
      tag: "path",
      d: "M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13",
    },
  ],
  icon1: [
    {
      tag: "circle",
      cx: "11",
      cy: "11",
      r: "7",
    },
    {
      tag: "path",
      d: "m20 20-3.5-3.5",
    },
  ],
  icon2: [
    {
      tag: "circle",
      cx: "9",
      cy: "8",
      r: "4",
    },
    {
      tag: "path",
      d: "M2 21a7 7 0 0 1 14 0",
    },
    {
      tag: "path",
      d: "m16 11 2 2 4-4",
    },
  ],
  icon3: [
    {
      tag: "circle",
      cx: "12",
      cy: "12",
      r: "9",
    },
    {
      tag: "path",
      d: "M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18",
    },
  ],
  icon4: [
    {
      tag: "rect",
      x: "3",
      y: "3",
      width: "7",
      height: "7",
      rx: "1.5",
    },
    {
      tag: "rect",
      x: "14",
      y: "3",
      width: "7",
      height: "7",
      rx: "1.5",
    },
    {
      tag: "rect",
      x: "3",
      y: "14",
      width: "7",
      height: "7",
      rx: "1.5",
    },
    {
      tag: "rect",
      x: "14",
      y: "14",
      width: "7",
      height: "7",
      rx: "1.5",
    },
  ],
  icon5: [
    {
      tag: "path",
      d: "M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.2 2.2 0 0 0-2.9-.1Z",
    },
    {
      tag: "path",
      d: "M12 15 9 12a22 22 0 0 1 2-4A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22.4 22.4 0 0 1-4 2Z",
    },
  ],
  icon6: [
    {
      tag: "path",
      d: "M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1",
    },
    {
      tag: "circle",
      cx: "12",
      cy: "12",
      r: "3",
    },
  ],
  icon7: [
    {
      tag: "circle",
      cx: "9",
      cy: "8",
      r: "3.5",
    },
    {
      tag: "path",
      d: "M2.5 20a6.5 6.5 0 0 1 13 0",
    },
    {
      tag: "path",
      d: "M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6",
    },
  ],
  icon8: [
    {
      tag: "path",
      d: "m2 9 10-5 10 5-10 5Z",
    },
    {
      tag: "path",
      d: "M6 11v5c3 2.5 9 2.5 12 0v-5",
    },
  ],
  icon9: [
    {
      tag: "rect",
      x: "3",
      y: "5",
      width: "18",
      height: "14",
      rx: "2",
    },
    {
      tag: "path",
      d: "m3 7 9 6 9-6",
    },
  ],
  icon10: [
    {
      tag: "path",
      d: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2",
    },
  ],
  icon11: [
    {
      tag: "path",
      d: "M12 21s-7-6.3-7-12a7 7 0 0 1 14 0c0 5.7-7 12-7 12Z",
    },
    {
      tag: "circle",
      cx: "12",
      cy: "9",
      r: "2.5",
    },
  ],
};

export type IconName = keyof typeof iconShapes;
