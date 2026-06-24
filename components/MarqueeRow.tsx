"use client";

import type { Project } from "@/lib/types/project";
import { ProjectCard } from "./ProjectCard";

interface MarqueeRowProps {
  projects: Project[];
  direction: "left" | "right";
  durationSeconds?: number;
  onSelect: (project: Project) => void;
  variant?: "marquee" | "compact";
}

export function MarqueeRow({
  projects,
  direction,
  durationSeconds = 40,
  onSelect,
  variant = "marquee",
}: MarqueeRowProps) {
  if (projects.length === 0) {
    return (
      <p className="py-8 text-center text-sm text-muted">
        No projects match this filter.
      </p>
    );
  }

  const duplicatedProjects = [...projects, ...projects];
  const directionClass =
    direction === "left" ? "marquee-track-left" : "marquee-track-right";

  return (
    <div className="marquee-row relative overflow-hidden py-2">
      <div
        className={`marquee-track ${directionClass} gap-4 px-2`}
        style={{ animationDuration: `${durationSeconds}s` }}
      >
        {duplicatedProjects.map((project, index) => (
          <ProjectCard
            key={`${project.id}-${index}`}
            project={project}
            onSelect={onSelect}
            variant={variant}
          />
        ))}
      </div>
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-background to-transparent"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-background to-transparent"
        aria-hidden
      />
    </div>
  );
}
