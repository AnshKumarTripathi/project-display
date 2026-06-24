export type ProjectDomain = "Web Dev" | "AI" | "Game Dev" | "Maker";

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
  domain: ProjectDomain;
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
];
