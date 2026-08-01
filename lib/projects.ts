import "server-only";

import projectsData from "@/data/projects.json";
import { resolveProjectThumbnail } from "@/lib/resolve-thumbnail";
import { siteConfig } from "@/lib/site-config";
import type {
  Project,
  ProjectDomain,
  ProjectLinks,
} from "@/lib/types/project";

const DEFAULT_LATEST_LIMIT = 3;
const MAX_LATEST_LIMIT = 20;

const projects: Project[] = (projectsData as Project[]).map((project) => ({
  ...project,
  thumbnail: resolveProjectThumbnail(project.id),
}));

/** Slim project shape for cross-site consumers (portfolio, etc.). */
export interface PublicProject {
  id: string;
  title: string;
  description: string;
  category: string;
  domains: ProjectDomain[];
  date: string;
  stack: string[];
  featured: boolean;
  thumbnail: string;
  url: string;
  links: ProjectLinks;
}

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

export function getLatestProjects(limit = DEFAULT_LATEST_LIMIT): Project[] {
  const safeLimit = Math.min(
    Math.max(1, Math.floor(limit)),
    MAX_LATEST_LIMIT,
  );

  return [...getActiveProjects()]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, safeLimit);
}

export function toPublicProject(
  project: Project,
  baseUrl: string = siteConfig.url,
): PublicProject {
  const base = baseUrl.replace(/\/$/, "");
  const thumbnail = project.thumbnail
    ? project.thumbnail.startsWith("http")
      ? project.thumbnail
      : `${base}${project.thumbnail}`
    : "";

  return {
    id: project.id,
    title: project.title,
    description: project.description,
    category: project.category,
    domains: project.domains,
    date: project.date,
    stack: project.stack,
    featured: project.featured,
    thumbnail,
    url: `${base}/projects/${project.id}`,
    links: project.links,
  };
}

export function getProjectBySlug(id: string): Project | undefined {
  return projects.find((project) => project.id === id);
}

export function getProjectStats() {
  const active = getActiveProjects();
  const domains = new Set<ProjectDomain>(
    active.flatMap((project) => project.domains),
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
