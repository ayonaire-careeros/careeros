import { problemItems } from "@/constants/data/problem-items";
import type { ProblemItem } from "@/types/home";

// Every problem in the Home finder
async function getProblems(): Promise<ProblemItem[]> {
  return problemItems;
}

export const problemsApi = { getProblems };
