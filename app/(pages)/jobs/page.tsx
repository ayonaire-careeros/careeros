import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { JobBoard } from "@/components/boards/job-board";
import { boardsApi } from "@/lib/api/endpoints/boards";

export const metadata: Metadata = pageMetadata({
  title: "Job Board",
  description:
    "Find open roles from reviewed companies across Africa and global markets, with salary bands shown whenever employers share them.",
  path: "/jobs",
});

export default async function JobsPage() {
  const jobs = await boardsApi.listJobs();
  return (
    <div data-template="job-board" data-board>
      <JobBoard jobs={jobs} />
    </div>
  );
}
