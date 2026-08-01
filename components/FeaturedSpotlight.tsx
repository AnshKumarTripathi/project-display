"use client";

import Link from "next/link";
import type { Project } from "@/lib/types/project";
import { ProjectContextBadges } from "./ProjectBadges";
import { ProjectThumbnail } from "./ProjectThumbnail";

interface FeaturedSpotlightProps {
  projects: Project[];
  onSelect: (project: Project) => void;
}

export function FeaturedSpotlight({ projects, onSelect }: FeaturedSpotlightProps) {
  if (projects.length === 0) return null;

  return (
    <section aria-label="Featured projects" className="mx-auto w-full max-w-6xl px-6">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted">
            Flagship work
          </p>
          <h2 className="font-[family-name:var(--font-fraunces)] text-2xl font-semibold text-foreground md:text-3xl">
            Featured projects
          </h2>
        </div>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <article
            key={project.id}
            className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-sm transition-shadow hover:shadow-md"
          >
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="flex flex-1 flex-col text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <ProjectThumbnail
                project={project}
                className="aspect-[16/10] w-full"
                priority={index === 0}
                sizes="(max-width: 768px) 100vw, 400px"
              />
              <div className="flex flex-1 flex-col gap-3 p-5">
                <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
                  <span>{project.domains.join(" · ")}</span>
                  <span aria-hidden>·</span>
                  <span>{project.difficulty}</span>
                </div>
                <ProjectContextBadges project={project} />
                <h3 className="font-[family-name:var(--font-fraunces)] text-xl font-semibold text-foreground">
                  {project.title}
                </h3>
                <p className="line-clamp-3 text-sm leading-relaxed text-muted">
                  {project.description}
                </p>
              </div>
            </button>
            <div className="flex flex-wrap gap-2 border-t border-border px-5 py-4">
              {project.links.live && (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-accent px-4 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[var(--accent-hover)]"
                  onClick={(event) => event.stopPropagation()}
                >
                  Live demo
                </a>
              )}
              <Link
                href={`/projects/${project.id}`}
                className="rounded-full border border-border px-4 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-background"
              >
                Details
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
