import { WorkspaceView } from "@/components/dashboard/workspace-view";
import { viewMetadata } from "@/lib/workspace-routes";

export const metadata = viewMetadata("freelancer", "dashboard");

export default function Page() {
  return <WorkspaceView kind="freelancer" view="dashboard" />;
}
