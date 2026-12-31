import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@/styles/dashboard.css";

export const metadata: Metadata = { robots: { index: false, follow: false } };

// The signed-in workspaces have their own frame, so there is no marketing header or footer here
export default function AppLayout({ children }: { children: ReactNode }) {
  return children;
}
