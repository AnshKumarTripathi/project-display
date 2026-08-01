import type { Project } from "@/lib/types/project";

interface FooterFloatingProps {
  projects: Project[];
}

export function FooterFloating({ projects }: FooterFloatingProps) {
  const domains = [
    ...new Set(projects.flatMap((project) => project.domains)),
  ];
  const tickerLabel = domains.join("  ·  ");

  return (
    <footer className="pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center px-4">
      <div className="glass-panel pointer-events-auto flex w-full max-w-2xl items-center gap-4 rounded-2xl px-4 py-2.5 md:gap-5 md:px-5">
        <p className="shrink-0 text-xs font-medium text-foreground/75">
          {projects.length}
          <span className="ml-1 font-normal text-muted">projects</span>
        </p>

        <span className="hidden h-4 w-px shrink-0 bg-border/80 sm:block" aria-hidden />

        <div className="relative min-w-0 flex-1 overflow-hidden">
          <div
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-6 bg-gradient-to-r from-[var(--glass-bg)] to-transparent"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-6 bg-gradient-to-l from-[var(--glass-bg)] to-transparent"
            aria-hidden
          />
          <div className="footer-shimmer-track flex w-max gap-12 whitespace-nowrap text-xs text-muted">
            <span>{tickerLabel}</span>
            <span aria-hidden>{tickerLabel}</span>
          </div>
        </div>

        <p className="shrink-0 text-[11px] text-muted/80">
          © {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}
