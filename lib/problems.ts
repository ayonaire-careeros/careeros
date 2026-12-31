import type { Audience, ProblemGroup, ProblemItem } from "@/types/home";

export type ProblemFilter = ProblemGroup | "all";

// Which categories each audience sees by default
export const AUDIENCE_GROUPS: Record<Audience, ProblemGroup[]> = {
  employer: ["attract", "hire", "employ", "manage"],
  candidate: ["discover", "build"],
};

export const ALL_GROUPS: ProblemGroup[] = [
  "attract",
  "discover",
  "hire",
  "employ",
  "manage",
  "build",
];

export interface ProblemQuery {
  audience: Audience;
  filter: ProblemFilter;
  showAll: boolean;
  search: string;
}

// Categories a visitor can pick right now. "Show all" opens every category
export function allowedGroups(audience: Audience, showAll: boolean): ProblemGroup[] {
  return showAll ? ALL_GROUPS : AUDIENCE_GROUPS[audience];
}

// The category the list starts on when the audience changes
export function defaultFilter(audience: Audience): ProblemGroup {
  return audience === "candidate" ? "discover" : "attract";
}

// Problems that pass the category, audience and search filters, in their original order
export function filterProblems(items: ProblemItem[], query: ProblemQuery): ProblemItem[] {
  const allowed = allowedGroups(query.audience, query.showAll);
  const needle = query.search.trim().toLowerCase();
  return items.filter(
    (item) =>
      allowed.includes(item.group) &&
      (query.filter === "all" || item.group === query.filter) &&
      (!needle || item.search.includes(needle)),
  );
}
