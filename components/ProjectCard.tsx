"use client";

import type { Project } from "@/lib/types/project";
import {
  ProjectContextBadges,
  ProjectDomainBadges,
} from "./ProjectBadges";
import { ProjectThumbnail } from "./ProjectThumbnail";

interface ProjectCardProps {
  project: Project;
  onSelect?: (project: Project) => void;
  variant?: "marquee" | "compact" | "column" | "grid";
  priority?: boolean;
}

export function ProjectCard({
  project,
  onSelect,
  variant = "marquee",
  priority = false,
}: ProjectCardProps) {
  const isCompact = variant === "compact";
  const isColumn = variant === "column";
  const isGrid = variant === "grid";

  const widthClass = isGrid
    ? "w-full"
    : isColumn
      ? "mx-auto w-full min-w-[340px] max-w-[490px]"
      : isCompact
        ? "w-[280px]"
        : "w-[min(85vw,320px)] md:w-[320px]";

  return (
    <button
      type="button"
      onClick={() => onSelect?.(project)}
      className={`group flex shrink-0 flex-col overflow-hidden rounded-xl border border-border bg-surface text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${widthClass}`}
      aria-label={`View details for ${project.title}`}
    >
      <ProjectThumbnail
        project={project}
        className="aspect-[16/10] w-full"
        priority={priority}
        sizes={
          isGrid
            ? "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
            : isColumn
              ? "490px"
              : isCompact
                ? "280px"
                : "(max-width: 768px) 85vw, 320px"
        }
      />
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-[family-name:var(--font-fraunces)] text-lg font-semibold leading-snug text-foreground">
            {project.title}
          </h3>
          <ProjectDomainBadges domains={project.domains} />
        </div>
        <ProjectContextBadges project={project} />
        <p className="line-clamp-2 text-sm leading-relaxed text-muted">
          {project.description}
        </p>
        <div className="mt-auto flex flex-wrap gap-1.5 pt-1">
          {project.stack.slice(0, 3).map((item) => (
            <span
              key={item}
              className="rounded-md bg-background px-2 py-0.5 text-xs text-muted"
            >
              {item}
            </span>
          ))}
          {project.stack.length > 3 && (
            <span className="rounded-md bg-background px-2 py-0.5 text-xs text-muted">
              +{project.stack.length - 3}
            </span>
          )}
        </div>
      </div>
    </button>
  );
}
