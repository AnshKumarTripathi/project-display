"use client";

import { useState } from "react";
import type { LayoutMode } from "@/lib/layout-mode";
import type { Project } from "@/lib/types/project";
import { FooterFloating } from "./FooterFloating";
import { NavbarFloating } from "./NavbarFloating";
import { ProjectShowcase } from "./ProjectShowcase";

interface HomeShellProps {
  projects: Project[];
}

export function HomeShell({ projects }: HomeShellProps) {
  const [layoutMode, setLayoutMode] = useState<LayoutMode>("motion");
  const isSimple = layoutMode === "simple";

  return (
    <div
      className={
        isSimple
          ? "relative min-h-dvh bg-background"
          : "relative h-dvh overflow-hidden bg-background"
      }
    >
      <NavbarFloating layoutMode={layoutMode} onLayoutModeChange={setLayoutMode} />
      <ProjectShowcase projects={projects} layoutMode={layoutMode} />
      <FooterFloating projects={projects} />
    </div>
  );
}
