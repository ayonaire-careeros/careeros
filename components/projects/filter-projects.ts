import type { Project } from "@/types/project";

export interface ProjectFilters {
  query: string;
  category: string;
  level: string;
  specs: string[];
  tech: string[];
}

export const NO_FILTERS: ProjectFilters = {
  query: "",
  category: "",
  level: "",
  specs: [],
  tech: [],
};

// Empty values mean "any"
export function filterProjects(projects: Project[], f: ProjectFilters): Project[] {
  const query = f.query.trim().toLowerCase();
  return projects.filter(
    (p) =>
      (!f.category || p.area === f.category) &&
      (!f.level || p.level.toLowerCase() === f.level.toLowerCase()) &&
      (!f.specs.length || f.specs.includes(p.spec)) &&
      (!f.tech.length || f.tech.some((t) => p.tools.includes(t))) &&
      (!query ||
        [p.title, p.summary, p.lead, p.industry, ...p.tools]
          .join(" ")
          .toLowerCase()
          .includes(query)),
  );
}
