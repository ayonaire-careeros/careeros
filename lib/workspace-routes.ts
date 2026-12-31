import type { Metadata } from "next";
import { WORKSPACE_VIEWS } from "@/constants/dashboard";
import type { WorkspaceKind } from "@/types/dashboard";

const NAME: Record<WorkspaceKind, string> = {
  employer: "Employer Workspace",
  freelancer: "Freelancer Workspace",
};

// Slugs for `generateStaticParams`: every page except the dashboard, which is the workspace root
export function viewParams(kind: WorkspaceKind): { view: string }[] {
  return WORKSPACE_VIEWS[kind].filter((v) => v.slug !== "dashboard").map((v) => ({ view: v.slug }));
}

// Title for one page of a workspace
export function viewMetadata(kind: WorkspaceKind, slug: string): Metadata {
  const view = WORKSPACE_VIEWS[kind].find((v) => v.slug === slug);
  const title = view && slug !== "dashboard" ? `${view.label} | ${NAME[kind]}` : NAME[kind];
  return { title, robots: { index: false, follow: false } };
}
