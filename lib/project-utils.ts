import type { DomainFilter, Project } from "@/lib/types/project";

export function filterProjectsByDomain(
  projectList: Project[],
  filter: DomainFilter,
): Project[] {
  if (filter === "All") return projectList;
  return projectList.filter((project) => project.domains.includes(filter));
}
