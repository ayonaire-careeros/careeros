import type { ReactNode } from "react";
import { dashboardApi } from "@/lib/api/endpoints/dashboard";
import type { WorkspaceKind } from "@/types/dashboard";
import { HashRedirect } from "./hash-redirect";
import { WorkspaceProvider } from "./workspace-provider";
import { WorkspaceShell } from "./workspace-shell";

// Layout shared by every page of one workspace: loads the records, then draws the shell around the
// page
export const WorkspaceLayout = async ({
  kind,
  children,
}: {
  kind: WorkspaceKind;
  children: ReactNode;
}) => {
  const data = await dashboardApi.getWorkspace(kind);
  return (
    <WorkspaceProvider data={data}>
      <HashRedirect kind={kind} />
      <WorkspaceShell>{children}</WorkspaceShell>
    </WorkspaceProvider>
  );
};
