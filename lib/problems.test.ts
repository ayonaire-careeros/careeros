import { describe, expect, it } from "vitest";
import type { ProblemItem } from "@/types/home";
import { allowedGroups, defaultFilter, filterProblems } from "./problems";

const item = (group: ProblemItem["group"], search: string, num = "01"): ProblemItem => ({
  group,
  search,
  num,
  quote: "q",
  tag: "t",
  text: "x",
  href: "/x",
  cta: "Go",
});

const items = [
  item("attract", "job advertising applications", "01"),
  item("hire", "recruitment shortlist", "02"),
  item("discover", "find a job", "03"),
  item("build", "cv interview coaching", "04"),
];

describe("allowedGroups", () => {
  it("limits each audience to its own categories", () => {
    expect(allowedGroups("employer", false)).toEqual(["attract", "hire", "employ", "manage"]);
    expect(allowedGroups("candidate", false)).toEqual(["discover", "build"]);
  });

  it("opens all six categories when show all is on", () => {
    expect(allowedGroups("candidate", true)).toHaveLength(6);
  });
});

describe("defaultFilter", () => {
  it("starts employers on Attract and professionals on Discover", () => {
    expect(defaultFilter("employer")).toBe("attract");
    expect(defaultFilter("candidate")).toBe("discover");
  });
});

describe("filterProblems", () => {
  const base = { audience: "employer", filter: "all", showAll: false, search: "" } as const;

  it("hides categories that belong to the other audience", () => {
    expect(filterProblems(items, base).map((i) => i.num)).toEqual(["01", "02"]);
  });

  it("filters by a single category", () => {
    expect(filterProblems(items, { ...base, filter: "hire" }).map((i) => i.num)).toEqual(["02"]);
  });

  it("returns nothing for a category the audience cannot see", () => {
    expect(filterProblems(items, { ...base, filter: "build" })).toEqual([]);
  });

  it("includes every category when show all is on", () => {
    expect(filterProblems(items, { ...base, showAll: true })).toHaveLength(4);
  });

  it("matches the search text case-insensitively and ignores surrounding spaces", () => {
    expect(filterProblems(items, { ...base, search: "  SHORTLIST " }).map((i) => i.num)).toEqual([
      "02",
    ]);
  });

  it("returns an empty list when nothing matches", () => {
    expect(filterProblems(items, { ...base, search: "zzz" })).toEqual([]);
  });
});
