import { describe, expect, it } from "vitest";
import { projects } from "@/constants/projects";
import { projectsPage } from "@/constants/data/projects-page";
import { filterProjects, NO_FILTERS } from "./filter-projects";

describe("filterProjects", () => {
  it("returns everything without filters", () => {
    expect(filterProjects(projects, NO_FILTERS)).toHaveLength(12);
  });

  it("narrows by category, level, tool and search text", () => {
    const data = filterProjects(projects, { ...NO_FILTERS, category: "Data" });
    expect(data.length).toBeGreaterThan(0);
    expect(data.every((p) => p.area === "Data")).toBe(true);

    const hit = filterProjects(projects, {
      ...NO_FILTERS,
      level: "Beginner",
      tech: ["Power BI"],
      query: "retail",
    });
    expect(hit.map((p) => p.slug)).toEqual(["retail-sales-bi-dashboard"]);
  });

  it("offers a level filter that matches at least one project for every level", () => {
    for (const level of projectsPage.catalogue.levels) {
      expect(filterProjects(projects, { ...NO_FILTERS, level }).length).toBeGreaterThan(0);
    }
  });
});
