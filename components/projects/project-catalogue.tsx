"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import type { ProjectsPageContent } from "@/constants/data/projects-page";
import type { Project } from "@/types/project";
import { filterProjects, NO_FILTERS, type ProjectFilters } from "./filter-projects";
import { ProjectCard } from "./project-card";

interface ChipsProps {
  values: string[];
  isOn: (value: string) => boolean;
  onPick: (value: string) => void;
  label?: (value: string) => string;
}

function Chips({ values, isOn, onPick, label = (v) => v }: ChipsProps) {
  return values.map((v) => (
    <button
      key={v || "all"}
      type="button"
      className={isOn(v) ? "on" : undefined}
      aria-pressed={isOn(v)}
      onClick={() => onPick(v)}
    >
      {label(v)}
    </button>
  ));
}

// Search, filters and the project grid
export const ProjectCatalogue = ({
  projects,
  catalogue,
}: {
  projects: Project[];
  catalogue: ProjectsPageContent["catalogue"];
}) => {
  const [filters, setFilters] = useState<ProjectFilters>(NO_FILTERS);
  const set = (patch: Partial<ProjectFilters>) => setFilters((f) => ({ ...f, ...patch }));
  const toggle = (key: "specs" | "tech", value: string) =>
    setFilters((f) => ({
      ...f,
      [key]: f[key].includes(value) ? f[key].filter((v) => v !== value) : [...f[key], value],
    }));
  const shown = filterProjects(projects, filters);
  const reset = () => setFilters(NO_FILTERS);

  return (
    <div className="ip-grid">
      <aside className="ip-side" aria-label="Project filters">
        <b className="ip-st">SEARCH</b>
        <div className="ip-srch">
          <input
            type="search"
            placeholder="Find projects..."
            aria-label="Find projects"
            value={filters.query}
            onChange={(e) => set({ query: e.target.value })}
          />
        </div>
        <b className="ip-st">EXPLORE BY CATEGORY</b>
        <div className="ip-cats">
          <Chips
            values={["", ...catalogue.categories]}
            label={(v) => v || "All Projects"}
            isOn={(v) => filters.category === v}
            onPick={(category) => set({ category })}
          />
        </div>
        <b className="ip-st">FILTER BY SPECIALISATION</b>
        {catalogue.groups.map((group) => (
          <div className="ip-sg" key={group.name}>
            <small>{group.name}</small>
            <div>
              <Chips
                values={group.specs}
                isOn={(v) => filters.specs.includes(v)}
                onPick={(v) => toggle("specs", v)}
              />
            </div>
          </div>
        ))}
        <b className="ip-st">FILTER BY DIFFICULTY</b>
        <div className="ip-lvs">
          <Chips
            values={["", ...catalogue.levels]}
            label={(v) => v || "All Levels"}
            isOn={(v) => filters.level === v}
            onPick={(level) => set({ level })}
          />
        </div>
        <b className="ip-st">FILTER BY TECHNOLOGY</b>
        <div className="ip-tech">
          <Chips
            values={catalogue.tech}
            isOn={(v) => filters.tech.includes(v)}
            onPick={(v) => toggle("tech", v)}
          />
        </div>
        <button type="button" className="ip-reset" onClick={reset}>
          Reset filters
        </button>
      </aside>
      <div className="min-w-0">
        <div className="ip-rh" aria-live="polite">
          {shown.length} RESULT{shown.length === 1 ? "" : "S"}
        </div>
        {shown.length ? (
          <div className="ip-cards">
            {shown.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        ) : (
          <div className="ff-empty">
            <h3>No projects match those filters</h3>
            <p>Try another category, level or technology.</p>
            <Button onClick={reset}>Reset Filters</Button>
          </div>
        )}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-5">
          <Button href="#catalogue" onClick={reset}>
            View All Projects
          </Button>
          <p className="fl-note" style={{ margin: 0 }}>
            {catalogue.note}
          </p>
        </div>
      </div>
    </div>
  );
};
