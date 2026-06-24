"use client";

import { useEffect, useRef, type RefObject } from "react";
import type { Project } from "@/lib/types/project";
import { ProjectCard } from "./ProjectCard";

interface MarqueeColumnProps {
  projects: Project[];
  direction: "up" | "down";
  slantDegrees: number;
  durationSeconds?: number;
  speedRef: RefObject<number>;
  onSelect: (project: Project) => void;
}

export function MarqueeColumn({
  projects,
  direction,
  slantDegrees,
  durationSeconds = 50,
  speedRef,
  onSelect,
}: MarqueeColumnProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const halfHeightRef = useRef(0);
  const isPausedRef = useRef(false);
  const isReadyRef = useRef(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let frameId = 0;
    let lastTime = performance.now();

    function measureLoopHeight() {
      const totalHeight = track?.scrollHeight ?? 0;
      const newHalf = totalHeight / 2;
      if (newHalf <= 0) return;

      halfHeightRef.current = newHalf;

      if (!isReadyRef.current) {
        offsetRef.current = direction === "down" ? -newHalf : 0;
        isReadyRef.current = true;
        return;
      }

      wrapOffset();
    }

    measureLoopHeight();

    const resizeObserver = new ResizeObserver(measureLoopHeight);
    resizeObserver.observe(track);

    function wrapOffset() {
      const half = halfHeightRef.current;
      if (half <= 0) return;

      if (direction === "up") {
        while (offsetRef.current <= -half) offsetRef.current += half;
        while (offsetRef.current > 0) offsetRef.current -= half;
        return;
      }

      while (offsetRef.current >= 0) offsetRef.current -= half;
      while (offsetRef.current < -half) offsetRef.current += half;
    }

    function tick(now: number) {
      const deltaSeconds = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (
        !isPausedRef.current &&
        isReadyRef.current &&
        halfHeightRef.current > 0
      ) {
        const pixelsPerSecond = halfHeightRef.current / durationSeconds;
        const motion =
          pixelsPerSecond * (speedRef.current ?? 1) * deltaSeconds;

        offsetRef.current += direction === "up" ? -motion : motion;
        wrapOffset();
      }

      if (track) {
        track.style.transform = `translate3d(0, ${offsetRef.current}px, 0)`;
      }

      frameId = window.requestAnimationFrame(tick);
    }

    frameId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      isReadyRef.current = false;
    };
  }, [direction, durationSeconds, projects, speedRef]);

  if (projects.length === 0) return null;

  const duplicatedProjects = [...projects, ...projects];

  return (
    <div
      className="marquee-column relative min-h-[130vh] overflow-visible"
      style={{ transform: `rotate(${slantDegrees}deg)` }}
      onMouseEnter={() => {
        isPausedRef.current = true;
      }}
      onMouseLeave={() => {
        isPausedRef.current = false;
      }}
    >
      <div
        ref={trackRef}
        className="marquee-track-vertical flex flex-col gap-5 py-6 will-change-transform"
      >
        {duplicatedProjects.map((project, index) => (
          <ProjectCard
            key={`${project.id}-${index}`}
            project={project}
            onSelect={onSelect}
            variant="column"
            priority={index === 0}
          />
        ))}
      </div>
    </div>
  );
}

function splitIntoColumns(projects: Project[], columnCount: number): Project[][] {
  const columns: Project[][] = Array.from({ length: columnCount }, () => []);

  projects.forEach((project, index) => {
    columns[index % columnCount].push(project);
  });

  return columns;
}

export const COLUMN_CONFIG = [
  { slant: -4, direction: "up" as const, duration: 44 },
  { slant: -4, direction: "down" as const, duration: 50 },
  { slant: -4, direction: "up" as const, duration: 46 },
  { slant: -4, direction: "down" as const, duration: 52 },
];

export function getColumnConfig(index: number) {
  return COLUMN_CONFIG[index % COLUMN_CONFIG.length];
}

export { splitIntoColumns };
