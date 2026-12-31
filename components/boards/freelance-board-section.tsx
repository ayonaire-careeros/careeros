import { boardsApi } from "@/lib/api/endpoints/boards";
import type { FreelanceBoardBlock } from "@/types/page";
import { FreelanceBoard } from "./freelance-board";

// Reads the sample projects through the service and hands them to the client board
export const FreelanceBoardSection = async ({ block }: { block: FreelanceBoardBlock }) => {
  const jobs = await boardsApi.listFreelanceJobs();
  return <FreelanceBoard block={block} jobs={jobs} />;
};
