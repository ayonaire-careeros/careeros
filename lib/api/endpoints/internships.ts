import { internships } from "@/constants/data/internships";
import type { Internship } from "@/types/directory";

async function listInternships(): Promise<Internship[]> {
  return internships;
}

export const internshipsApi = { listInternships };
