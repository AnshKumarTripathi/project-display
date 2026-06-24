"use client";

import Image from "next/image";
import { useState } from "react";
import { DOMAIN_COLORS } from "@/lib/domain-colors";
import type { Project } from "@/lib/types/project";

interface ProjectThumbnailProps {
  project: Project;
  className?: string;
  priority?: boolean;
  sizes?: string;
}

function getInitials(title: string): string {
  return title
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? "")
    .join("");
}

export function ProjectThumbnail({
  project,
  className = "",
  priority = false,
  sizes = "(max-width: 768px) 85vw, 320px",
}: ProjectThumbnailProps) {
  const [hasError, setHasError] = useState(false);
  const colors = DOMAIN_COLORS[project.domain];

  if (hasError || !project.thumbnail) {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br ${colors.gradient} ${className}`}
        aria-hidden
      >
        <span
          className={`font-[family-name:var(--font-fraunces)] text-4xl font-semibold ${colors.text} opacity-80`}
        >
          {getInitials(project.title)}
        </span>
        <div
          className="absolute inset-y-0 left-0 w-1"
          style={{ backgroundColor: colors.stripe }}
        />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image
        src={project.thumbnail}
        alt={`${project.title} preview`}
        fill
        className="object-cover"
        sizes={sizes}
        priority={priority}
        onError={() => setHasError(true)}
      />
      <div
        className="absolute inset-y-0 left-0 w-1"
        style={{ backgroundColor: colors.stripe }}
      />
    </div>
  );
}
