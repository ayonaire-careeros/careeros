import { companies } from "@/constants/data/companies";
import { finderJobs } from "@/constants/data/finder-jobs";
import { finderTalent } from "@/constants/data/finder-talent";
import { freelanceJobs } from "@/constants/data/freelance-jobs";
import { jobs } from "@/constants/data/jobs";
import type { Company, FinderJob, FinderTalent, FreelanceJob, Job } from "@/types/board";

async function listJobs(): Promise<Job[]> {
  return jobs;
}

async function listCompanies(): Promise<Company[]> {
  return companies;
}

async function listFreelanceJobs(): Promise<FreelanceJob[]> {
  return freelanceJobs;
}

async function listFinderTalent(): Promise<FinderTalent[]> {
  return finderTalent;
}

async function listFinderJobs(): Promise<FinderJob[]> {
  return finderJobs;
}

export const boardsApi = {
  listJobs,
  listCompanies,
  listFreelanceJobs,
  listFinderTalent,
  listFinderJobs,
};
