import type { ReactNode } from "react";
import { WorkspaceLayout } from "@/components/dashboard/workspace-layout";

export default function Layout({ children }: { children: ReactNode }) {
  return <WorkspaceLayout kind="freelancer">{children}</WorkspaceLayout>;
}
