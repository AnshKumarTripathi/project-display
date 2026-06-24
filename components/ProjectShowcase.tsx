"use client";

import { useMemo, useState } from "react";
import { filterProjectsByDomain } from "@/lib/project-utils";
import type { DomainFilter, Project } from "@/lib/types/project";
import { FilterSidebar } from "./FilterSidebar";
import {
  getColumnConfig,
  MarqueeColumn,
  splitIntoColumns,
} from "./MarqueeColumn";
import { ProjectDetailPanel } from "./ProjectDetailPanel";
import { useColumnCount } from "./useColumnCount";
import { useMarqueeScrollBoost } from "./useMarqueeScrollBoost";

interface ProjectShowcaseProps {
  projects: Project[];
}

export function ProjectShowcase({ projects }: ProjectShowcaseProps) {
  const [activeFilter, setActiveFilter] = useState<DomainFilter>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const columnCount = useColumnCount();
  const speedRef = useMarqueeScrollBoost();

  const filteredProjects = useMemo(
    () => filterProjectsByDomain(projects, activeFilter),
    [projects, activeFilter],
  );

  const columns = useMemo(
    () => splitIntoColumns(filteredProjects, columnCount),
    [filteredProjects, columnCount],
  );

  return (
    <>
      <FilterSidebar
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
      />

      <main
        aria-label="Project gallery"
        className="relative min-h-dvh overflow-hidden px-3 pb-24 pt-20 pl-[7.75rem] sm:pl-40 md:pl-48 md:pr-6"
      >
        {filteredProjects.length === 0 ? (
          <p className="flex min-h-[50vh] items-center justify-center text-sm text-muted">
            No projects match this filter.
          </p>
        ) : (
          <div
            className="ml-4 grid min-h-[120vh] gap-4 overflow-visible sm:ml-6 md:ml-10 md:gap-5"
            style={{
              gridTemplateColumns: `repeat(${columnCount}, minmax(340px, 1fr))`,
            }}
          >
            {columns.map((columnProjects, index) => {
              const config = getColumnConfig(index);

              return (
                <MarqueeColumn
                  key={`column-${index}-${activeFilter}`}
                  projects={columnProjects}
                  direction={config.direction}
                  slantDegrees={config.slant}
                  durationSeconds={config.duration}
                  speedRef={speedRef}
                  onSelect={setSelectedProject}
                />
              );
            })}
          </div>
        )}
      </main>

      <ProjectDetailPanel
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
