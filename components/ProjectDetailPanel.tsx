"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { DOMAIN_COLORS } from "@/lib/domain-colors";
import type { Project } from "@/lib/types/project";
import { ProjectThumbnail } from "./ProjectThumbnail";

interface ProjectDetailPanelProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectDetailPanel({ project, onClose }: ProjectDetailPanelProps) {
  const panelRef = useRef<HTMLElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;

    closeButtonRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const colors = DOMAIN_COLORS[project.domain];
  const linkEntries = [
    { key: "live", label: "Live demo", href: project.links.live },
    { key: "code", label: "Source code", href: project.links.code },
    { key: "video", label: "Watch video", href: project.links.video },
  ].filter((entry) => Boolean(entry.href));

  return (
    <>
      <button
        type="button"
        className="panel-backdrop-enter fixed inset-0 z-[100] bg-foreground/25 backdrop-blur-sm"
        aria-label="Close project details"
        onClick={onClose}
      />
      <aside
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-panel-title"
        className="panel-enter fixed inset-x-0 bottom-0 z-[110] flex max-h-[90vh] flex-col overflow-hidden rounded-t-2xl border border-border bg-surface shadow-2xl md:inset-x-auto md:inset-y-0 md:right-0 md:max-h-none md:w-full md:max-w-xl md:rounded-none md:rounded-l-2xl"
      >
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <span
            className={`rounded-full px-2.5 py-1 text-xs font-medium ${colors.text} bg-gradient-to-r ${colors.gradient}`}
          >
            {project.domain}
          </span>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted transition-colors hover:bg-background hover:text-foreground"
            aria-label="Close panel"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          <ProjectThumbnail
            project={project}
            className="aspect-[16/10] w-full"
            sizes="(max-width: 768px) 100vw, 512px"
          />
          <div className="space-y-5 p-5">
            <div>
              <h2
                id="project-panel-title"
                className="font-[family-name:var(--font-fraunces)] text-2xl font-semibold text-foreground"
              >
                {project.title}
              </h2>
              <p className="mt-2 text-sm text-muted">
                {project.category} · {project.difficulty} ·{" "}
                {new Date(project.date).toLocaleDateString("en-US", {
                  month: "long",
                  year: "numeric",
                })}
              </p>
            </div>

            <p className="text-sm leading-relaxed text-foreground/90">
              {project.description}
            </p>

            <div>
              <h3 className="mb-2 text-xs font-medium uppercase tracking-wider text-muted">
                Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-border bg-background px-2.5 py-1 text-xs text-foreground"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {linkEntries.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {linkEntries.map((entry) => (
                  <a
                    key={entry.key}
                    href={entry.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={
                      entry.key === "live"
                        ? "rounded-full bg-accent px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[var(--accent-hover)]"
                        : "rounded-full border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-background"
                    }
                  >
                    {entry.label}
                  </a>
                ))}
              </div>
            )}

            <Link
              href={`/projects/${project.id}`}
              className="inline-flex text-sm font-medium text-accent hover:underline"
            >
              Open full project page →
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
}
