import type { Metadata } from "next";
import { WorkspaceView } from "@/components/dashboard/workspace-view";
import { viewMetadata, viewParams } from "@/lib/workspace-routes";

interface PageProps {
  params: Promise<{ view: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return viewParams("employer");
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { view } = await params;
  return viewMetadata("employer", view);
}

export default async function Page({ params }: PageProps) {
  const { view } = await params;
  return <WorkspaceView kind="employer" view={view} />;
}
