import { describe, expect, it } from "vitest";
import { freelancersApi } from "./freelancers";

describe("freelancers service", () => {
  it("lists unique ids and finds each profile", async () => {
    const ids = await freelancersApi.listFreelancerIds();
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect((await freelancersApi.getFreelancerProfile(id))?.id).toBe(id);
    expect(await freelancersApi.getFreelancerProfile("nobody")).toBeUndefined();
  });

  it("returns three other freelancers, same category first", async () => {
    const p = (await freelancersApi.getFreelancerProfile("tunde-adeyemi"))!;
    const similar = await freelancersApi.getSimilarFreelancers(p);
    expect(similar).toHaveLength(3);
    expect(similar.every((s) => s.id !== p.id)).toBe(true);
    const sameFirst = similar.findIndex((s) => s.category !== p.category);
    expect(
      similar
        .slice(sameFirst === -1 ? similar.length : sameFirst)
        .every((s) => s.category !== p.category),
    ).toBe(true);
  });
});
