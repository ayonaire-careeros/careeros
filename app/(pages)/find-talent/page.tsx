import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { TalentFinder } from "@/components/boards/talent-finder";
import { boardsApi } from "@/lib/api/endpoints/boards";

export const metadata: Metadata = pageMetadata({
  title: "Find Talent",
  description:
    "Browse vetted freelancers by skill, rate and availability, or select one of your jobs to see freelancers ranked by fit score.",
  path: "/find-talent",
});

export default async function FindTalentPage() {
  const [talent, jobs] = await Promise.all([
    boardsApi.listFinderTalent(),
    boardsApi.listFinderJobs(),
  ]);
  return (
    <div data-template="talent-finder" data-board>
      <TalentFinder talent={talent} jobs={jobs} />
    </div>
  );
}
