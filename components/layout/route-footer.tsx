"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

// Picks the footer for the current page; both are rendered on the server
export const RouteFooter = ({ home, inner }: { home: ReactNode; inner: ReactNode }) =>
  usePathname() === "/" ? home : inner;
