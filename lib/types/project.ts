export type ProjectDomain =
  | "Web Dev"
  | "AI"
  | "Game Dev"
  | "Maker"
  | "Mobile Development";

export type ProjectOwnership = "Personal" | "Client";

export type ProjectBuild = "Self-coded" | "AI-assisted";

export type ProjectStatus = "active" | "archived";

export type ProjectDifficulty = "Beginner" | "Intermediate" | "Advanced";

export interface ProjectLinks {
  live?: string;
  code?: string;
  video?: string;
  productHunt?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  domains: ProjectDomain[];
  ownership: ProjectOwnership[];
  build: ProjectBuild;
  difficulty: ProjectDifficulty;
  date: string;
  stack: string[];
  links: ProjectLinks;
  status: ProjectStatus;
  featured: boolean;
  thumbnail: string;
}

export type DomainFilter = "All" | ProjectDomain;

export const DOMAIN_FILTERS: DomainFilter[] = [
  "All",
  "Web Dev",
  "AI",
  "Game Dev",
  "Maker",
  "Mobile Development",
];

export function getPrimaryDomain(project: Project): ProjectDomain {
  return project.domains[0] ?? "Web Dev";
}
