import { describe, expect, it } from "vitest";
import { companies } from "./companies";
import { finderJobs } from "./finder-jobs";
import { finderTalent } from "./finder-talent";
import { freelanceJobs } from "./freelance-jobs";
import { jobs } from "./jobs";

const unique = (ids: string[]) => new Set(ids).size === ids.length;

describe("board data", () => {
  it("has unique ids in every set", () => {
    for (const set of [jobs, companies, freelanceJobs, finderTalent, finderJobs]) {
      expect(unique(set.map((r) => r.id))).toBe(true);
    }
  });

  it("links every job to a company, and every company role to a job", () => {
    const companyIds = new Set(companies.map((c) => c.id));
    const jobIds = new Set(jobs.map((j) => j.id));
    for (const j of jobs) expect(companyIds.has(j.companyId)).toBe(true);
    for (const c of companies) for (const r of c.roles) expect(jobIds.has(r.id)).toBe(true);
  });

  it("never points at the retired photo", () => {
    expect(JSON.stringify([jobs, companies, freelanceJobs, finderTalent])).not.toContain("p4.jpg");
  });
});
