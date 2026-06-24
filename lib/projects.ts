import "server-only";

import projectsData from "@/data/projects.json";
import { resolveProjectThumbnail } from "@/lib/resolve-thumbnail";
import type { Project, ProjectDomain } from "@/lib/types/project";

const projects: Project[] = (projectsData as Project[]).map((project) => ({
  ...project,
  thumbnail: resolveProjectThumbnail(project.id),
}));

export function getAllProjects(): Project[] {
  return projects;
}

export function getActiveProjects(): Project[] {
  return projects.filter((project) => project.status === "active");
}

export function getArchivedProjects(): Project[] {
  return projects.filter((project) => project.status === "archived");
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((project) => project.featured);
}

export function getProjectBySlug(id: string): Project | undefined {
  return projects.find((project) => project.id === id);
}

export function getProjectStats() {
  const active = getActiveProjects();
  const domains = new Set<ProjectDomain>(
    active.map((project) => project.domain),
  );
  const stackItems = new Set(
    active.flatMap((project) => project.stack.map((item) => item.toLowerCase())),
  );

  const hasReact = [...stackItems].some((item) => item.includes("react"));
  const hasAssembly = [...stackItems].some((item) =>
    item.includes("assembly"),
  );

  let stackRange = "Multi-stack";
  if (hasReact && hasAssembly) stackRange = "React to Assembly";
  else if (hasReact) stackRange = "React to Python";
  else stackRange = "Web to Systems";

  return {
    activeCount: active.length,
    domainCount: domains.size,
    stackRange,
    totalCount: projects.length,
  };
}

export function getAllProjectSlugs(): string[] {
  return projects.map((project) => project.id);
}
