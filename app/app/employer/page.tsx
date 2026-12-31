import { WorkspaceView } from "@/components/dashboard/workspace-view";
import { viewMetadata } from "@/lib/workspace-routes";

export const metadata = viewMetadata("employer", "dashboard");

export default function Page() {
  return <WorkspaceView kind="employer" view="dashboard" />;
}
