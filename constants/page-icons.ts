import type { IconShape } from "@/constants/icons";

// Stroke icons used by templated pages (24px grid), as typed shape data
export const pageIconShapes: Record<string, IconShape[]> = {
  talent1: [
    { tag: "rect", x: "4", y: "4", width: "16", height: "16", rx: "2" },
    { tag: "rect", x: "9", y: "9", width: "6", height: "6" },
    { tag: "path", d: "M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3" },
  ],
  talentLevel: [{ tag: "path", d: "M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z" }],
  talent2: [
    { tag: "path", d: "m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9Z" },
  ],
  talent3: [
    { tag: "path", d: "M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" },
    { tag: "circle", cx: "12", cy: "12", r: "3" },
  ],
  talent4: [
    {
      tag: "path",
      d: "M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 1V5a2 2 0 0 0-3-1Z",
    },
    { tag: "path", d: "M15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 1" },
  ],
  talent5: [
    { tag: "ellipse", cx: "12", cy: "5", rx: "9", ry: "3" },
    { tag: "path", d: "M3 5v14a9 3 0 0 0 18 0V5" },
    { tag: "path", d: "M3 12a9 3 0 0 0 18 0" },
  ],
  talent6: [
    { tag: "path", d: "M3 3v18h18" },
    { tag: "path", d: "m7 15 4-4 3 3 5-6" },
  ],
  i016f3d: [
    { tag: "circle", cx: "12", cy: "8", r: "6" },
    { tag: "path", d: "M15.5 13 17 22l-5-3-5 3 1.5-9" },
  ],
  i0177c0: [
    { tag: "rect", x: "9", y: "2", width: "6", height: "6", rx: "1" },
    { tag: "rect", x: "2", y: "16", width: "6", height: "6", rx: "1" },
    { tag: "rect", x: "16", y: "16", width: "6", height: "6", rx: "1" },
    { tag: "path", d: "M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3M12 12V8" },
  ],
  i07e3e0: [
    { tag: "path", d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" },
    { tag: "path", d: "M14 2v6h6" },
    { tag: "path", d: "m9 15 2 2 4-4" },
  ],
  i1056fc: [
    { tag: "path", d: "M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" },
    { tag: "path", d: "M10.3 21a1.94 1.94 0 0 0 3.4 0" },
  ],
  i127047: [
    {
      tag: "path",
      d: "M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z",
    },
    {
      tag: "path",
      d: "m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z",
    },
    { tag: "path", d: "M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" },
    { tag: "path", d: "M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" },
  ],
  i149ad4: [
    { tag: "path", d: "M3 3v18h18" },
    { tag: "path", d: "m7 15 4-4 3 3 5-6" },
  ],
  i19e80c: [
    { tag: "path", d: "M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1" },
    { tag: "path", d: "M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1" },
  ],
  i1efa86: [
    { tag: "circle", cx: "12", cy: "12", r: "10" },
    { tag: "polygon", points: "16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" },
  ],
  i24bf81: [
    { tag: "rect", x: "4", y: "11", width: "16", height: "10", rx: "2" },
    { tag: "path", d: "M8 11V7a4 4 0 0 1 8 0v4" },
  ],
  i24cfea: [
    { tag: "path", d: "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z" },
    { tag: "path", d: "M14 3v5h5M9 13h6M9 17h4" },
  ],
  i2554ca: [
    { tag: "rect", x: "3", y: "3", width: "18", height: "18", rx: "2" },
    { tag: "path", d: "M3 9h18M9 21V9" },
  ],
  i2e693a: [
    {
      tag: "path",
      d: "m15 4-1 1M18 7l1-1M21 4l-3 3M3 21l9-9M12.2 6.2 11 5M17.8 11.8 19 13M15 9l-6 6",
    },
    { tag: "path", d: "M17 3v2M21 7h-2" },
  ],
  i2f6721: [{ tag: "path", d: "M20 6 9 17l-5-5" }],
  i3a58c9: [
    { tag: "circle", cx: "6", cy: "19", r: "3" },
    { tag: "path", d: "M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15" },
    { tag: "circle", cx: "18", cy: "5", r: "3" },
  ],
  i44f264: [
    { tag: "path", d: "m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9Z" },
  ],
  i471246: [
    { tag: "path", d: "M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" },
    { tag: "circle", cx: "12", cy: "12", r: "3" },
  ],
  i48cd29: [
    { tag: "rect", x: "3", y: "5", width: "18", height: "16", rx: "2" },
    { tag: "path", d: "M3 10h18M8 3v4M16 3v4" },
  ],
  i496252: [
    { tag: "rect", x: "3", y: "5", width: "18", height: "14", rx: "2" },
    { tag: "path", d: "m3 7 9 6 9-6" },
  ],
  i4e18c9: [
    { tag: "rect", x: "3", y: "4", width: "18", height: "18", rx: "2" },
    { tag: "path", d: "M16 2v4M8 2v4M3 10h18M9 16l2 2 4-4" },
  ],
  i506ad5: [{ tag: "path", d: "m5 8 6 6M4 14l6-6 2-3M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6" }],
  i57bd25: [
    { tag: "rect", x: "8", y: "6", width: "8", height: "14", rx: "4" },
    { tag: "path", d: "m19 7-3 2M5 7l3 2M19 19l-3-2M5 19l3-2M20 13h-4M4 13h4M10 4l1 2M14 4l-1 2" },
  ],
  i5a4c79: [
    { tag: "path", d: "M12 20h9" },
    { tag: "path", d: "M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" },
  ],
  i5acc57: [
    { tag: "path", d: "m22 8-6 4 6 4V8Z" },
    { tag: "rect", x: "2", y: "6", width: "14", height: "12", rx: "2" },
  ],
  i5b37d4: [
    { tag: "polyline", points: "22 7 13.5 15.5 8.5 10.5 2 17" },
    { tag: "polyline", points: "16 7 22 7 22 13" },
  ],
  i61f0c3: [
    { tag: "rect", x: "4", y: "2", width: "16", height: "20", rx: "2" },
    {
      tag: "path",
      d: "M9 22v-4h6v4M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01",
    },
  ],
  i63371a: [
    { tag: "path", d: "M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" },
    { tag: "path", d: "M3 3v5h5" },
    { tag: "path", d: "M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" },
    { tag: "path", d: "M16 16h5v5" },
  ],
  i66f7a7: [
    { tag: "circle", cx: "12", cy: "12", r: "9" },
    { tag: "path", d: "M12 7v5l3 2" },
  ],
  i720570: [
    { tag: "ellipse", cx: "12", cy: "5", rx: "9", ry: "3" },
    { tag: "path", d: "M3 5v14a9 3 0 0 0 18 0V5" },
    { tag: "path", d: "M3 12a9 3 0 0 0 18 0" },
  ],
  i7595b6: [
    { tag: "circle", cx: "12", cy: "12", r: "9" },
    { tag: "circle", cx: "12", cy: "12", r: "5" },
    { tag: "circle", cx: "12", cy: "12", r: "1" },
  ],
  i79c6c0: [
    { tag: "path", d: "m3 11 18-5v12L3 14v-3z" },
    { tag: "path", d: "M11.6 16.8a3 3 0 1 1-5.8-1.6" },
  ],
  i7ad64d: [
    { tag: "path", d: "m12 3 9 5-9 5-9-5Z" },
    { tag: "path", d: "m3 13 9 5 9-5" },
  ],
  i7b79ad: [
    { tag: "path", d: "M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6Z" },
    { tag: "path", d: "m9 12 2 2 4-4" },
  ],
  i7ed6a3: [
    { tag: "circle", cx: "9", cy: "8", r: "4" },
    { tag: "path", d: "M2 21a7 7 0 0 1 14 0" },
    { tag: "path", d: "m16 11 2 2 4-4" },
  ],
  i7f7c37: [
    { tag: "path", d: "M17.5 19a4.5 4.5 0 1 0-1.4-8.8A6 6 0 1 0 6 17.5" },
    { tag: "path", d: "M6 17.5h11.5" },
  ],
  i893406: [
    { tag: "circle", cx: "9", cy: "8", r: "3.5" },
    { tag: "path", d: "M2.5 20a6.5 6.5 0 0 1 13 0" },
    { tag: "path", d: "M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6" },
  ],
  i91feca: [{ tag: "path", d: "M13 2 4 14h7l-1 8 9-12h-7Z" }],
  i94e7e0: [
    { tag: "rect", x: "5", y: "2", width: "14", height: "20", rx: "2" },
    { tag: "path", d: "M12 18h.01" },
  ],
  i953445: [
    { tag: "rect", x: "9", y: "3", width: "6", height: "11", rx: "3" },
    { tag: "path", d: "M5 11a7 7 0 0 0 14 0M12 18v3" },
  ],
  i98fa9b: [
    { tag: "path", d: "M12 21s-7-6.3-7-12a7 7 0 0 1 14 0c0 5.7-7 12-7 12Z" },
    { tag: "circle", cx: "12", cy: "9", r: "2.5" },
  ],
  i99789d: [
    { tag: "circle", cx: "11", cy: "11", r: "7" },
    { tag: "path", d: "m20 20-3.5-3.5" },
  ],
  i9a792d: [{ tag: "path", d: "m8 8-5 4 5 4M16 8l5 4-5 4M14 4l-4 16" }],
  i9dbad7: [
    {
      tag: "path",
      d: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2",
    },
  ],
  ia1aaca: [
    { tag: "rect", x: "3", y: "7", width: "18", height: "13", rx: "2" },
    { tag: "path", d: "M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18" },
  ],
  ia59cf3: [
    { tag: "path", d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" },
    { tag: "polyline", points: "7 10 12 15 17 10" },
    { tag: "line", x1: "12", y1: "15", x2: "12", y2: "3" },
  ],
  ia769e1: [
    { tag: "rect", x: "2", y: "2", width: "20", height: "8", rx: "2" },
    { tag: "rect", x: "2", y: "14", width: "20", height: "8", rx: "2" },
    { tag: "path", d: "M6 6h.01M6 18h.01" },
  ],
  ib0acdb: [
    { tag: "path", d: "M12 2H2v10l9.29 9.29a1 1 0 0 0 1.41 0l8.6-8.6a1 1 0 0 0 0-1.41Z" },
    { tag: "path", d: "M7 7h.01" },
  ],
  ib10c48: [{ tag: "path", d: "M3 5h18l-7 8v6l-4 2v-8Z" }],
  ibb9987: [
    { tag: "rect", x: "2", y: "6", width: "20", height: "12", rx: "2" },
    { tag: "circle", cx: "12", cy: "12", r: "2.5" },
    { tag: "path", d: "M6 12h.01M18 12h.01" },
  ],
  ic2e545: [{ tag: "path", d: "M4 21V4M4 4h13l-2 4 2 4H4" }],
  ic6f087: [
    {
      tag: "path",
      d: "M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 1V5a2 2 0 0 0-3-1Z",
    },
    { tag: "path", d: "M15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 1" },
  ],
  ic8c78e: [
    { tag: "path", d: "m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" },
    { tag: "path", d: "m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" },
    { tag: "path", d: "M7 21h10M12 3v18M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2" },
  ],
  icd4dbc: [
    { tag: "path", d: "m2 9 10-5 10 5-10 5Z" },
    { tag: "path", d: "M6 11v5c3 2.5 9 2.5 12 0v-5" },
  ],
  icfb6f0: [
    { tag: "circle", cx: "13.5", cy: "6.5", r: "1" },
    { tag: "circle", cx: "17.5", cy: "10.5", r: "1" },
    { tag: "circle", cx: "8.5", cy: "7.5", r: "1" },
    { tag: "circle", cx: "6.5", cy: "12.5", r: "1" },
    {
      tag: "path",
      d: "M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.65-.75 1.65-1.69 0-.44-.18-.84-.44-1.13-.29-.29-.44-.65-.44-1.13a1.64 1.64 0 0 1 1.67-1.67h2c3.05 0 5.56-2.5 5.56-5.56C22 6.04 17.5 2 12 2Z",
    },
  ],
  id58439: [
    { tag: "rect", x: "4", y: "4", width: "16", height: "16", rx: "2" },
    { tag: "rect", x: "9", y: "9", width: "6", height: "6" },
    { tag: "path", d: "M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3" },
  ],
  id79c73: [
    { tag: "path", d: "m12 14 4-4" },
    { tag: "path", d: "M3.34 19a10 10 0 1 1 17.32 0" },
  ],
  id89e2e: [
    {
      tag: "path",
      d: "M20.8 5.6a5.5 5.5 0 0 0-7.8 0L12 6.6l-1-1a5.5 5.5 0 0 0-7.8 7.8L12 22l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z",
    },
  ],
  ide41bc: [
    { tag: "path", d: "m11 17 2 2a1 1 0 1 0 3-3" },
    {
      tag: "path",
      d: "m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4",
    },
    { tag: "path", d: "m21 3 1 11h-2" },
    { tag: "path", d: "M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3" },
    { tag: "path", d: "M3 4h8" },
  ],
  idfb441: [{ tag: "path", d: "m3 17 2 2 4-4M3 7l2 2 4-4M13 6h8M13 12h8M13 18h8" }],
  idfd41e: [
    {
      tag: "path",
      d: "M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1",
    },
    { tag: "circle", cx: "12", cy: "12", r: "3" },
  ],
  ie41bf0: [{ tag: "path", d: "M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z" }],
  ie80c45: [
    { tag: "line", x1: "6", y1: "3", x2: "6", y2: "15" },
    { tag: "circle", cx: "18", cy: "6", r: "3" },
    { tag: "circle", cx: "6", cy: "18", r: "3" },
    { tag: "path", d: "M18 9a9 9 0 0 1-9 9" },
  ],
  iea9c0c: [
    { tag: "rect", x: "3", y: "3", width: "18", height: "18", rx: "2" },
    { tag: "circle", cx: "9", cy: "9", r: "2" },
    { tag: "path", d: "m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21" },
  ],
  iec8e52: [
    { tag: "path", d: "M3 9 5 3h14l2 6" },
    { tag: "path", d: "M3 9h18v2a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0Z" },
    { tag: "path", d: "M5 13v8h14v-8" },
  ],
  iecd9a7: [
    { tag: "circle", cx: "12", cy: "12", r: "9" },
    { tag: "path", d: "M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" },
  ],
  iedaa71: [
    {
      tag: "path",
      d: "M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2",
    },
    { tag: "path", d: "M18 14h-8M15 18h-5M10 6h8v4h-8V6Z" },
  ],
  iedfb2b: [
    { tag: "path", d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" },
    { tag: "circle", cx: "9", cy: "7", r: "4" },
    { tag: "polyline", points: "16 11 18 13 22 9" },
  ],
  if674cd: [
    {
      tag: "path",
      d: "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",
    },
    { tag: "path", d: "M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27" },
  ],
};
