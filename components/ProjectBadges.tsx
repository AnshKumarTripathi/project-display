import { DOMAIN_COLORS } from "@/lib/domain-colors";
import type { Project, ProjectDomain } from "@/lib/types/project";

interface ProjectDomainBadgesProps {
  domains: ProjectDomain[];
  size?: "sm" | "md";
}

export function ProjectDomainBadges({
  domains,
  size = "sm",
}: ProjectDomainBadgesProps) {
  const padding =
    size === "md" ? "px-2.5 py-1 text-xs" : "px-2 py-0.5 text-[10px]";

  return (
    <div className="flex flex-wrap justify-end gap-1">
      {domains.map((domain) => {
        const colors = DOMAIN_COLORS[domain];
        return (
          <span
            key={domain}
            className={`shrink-0 rounded-full font-medium uppercase tracking-wide ${padding} ${colors.text} bg-gradient-to-r ${colors.gradient}`}
          >
            {domain}
          </span>
        );
      })}
    </div>
  );
}

interface ProjectContextBadgesProps {
  project: Project;
  size?: "sm" | "md";
}

export function ProjectContextBadges({
  project,
  size = "sm",
}: ProjectContextBadgesProps) {
  const textSize = size === "md" ? "text-xs" : "text-[10px]";
  const padding = size === "md" ? "px-2.5 py-1" : "px-2 py-0.5";

  return (
    <div className="flex flex-wrap gap-1.5">
      {project.ownership.map((item) => (
        <span
          key={item}
          className={`rounded-md border border-border bg-background font-medium text-muted ${textSize} ${padding}`}
        >
          {item}
        </span>
      ))}
      <span
        className={`rounded-md border border-border bg-background font-medium text-muted ${textSize} ${padding}`}
      >
        {project.build}
      </span>
    </div>
  );
}
