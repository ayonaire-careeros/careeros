import { describe, expect, it } from "vitest";
import { projects } from "./projects";

describe("projects data", () => {
  it("has 12 unique slugs", () => {
    expect(new Set(projects.map((p) => p.slug)).size).toBe(12);
  });

  it.each(projects.map((p) => [p.slug, p] as const))("%s has what the page needs", (_slug, p) => {
    expect(p.tabs).toHaveLength(3);
    expect(p.plan.steps.length).toBeGreaterThan(0);
    expect(p.overview.length).toBeGreaterThan(0);
    expect(p.title).not.toMatch(/\.$/);
  });
});
