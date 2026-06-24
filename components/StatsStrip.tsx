import { getProjectStats } from "@/lib/projects";

export function StatsStrip() {
  const stats = getProjectStats();

  const items = [
    `${stats.activeCount} active projects`,
    `${stats.domainCount} domains`,
    stats.stackRange,
  ];

  return (
    <section
      aria-label="Project statistics"
      className="border-y border-border bg-surface/60"
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-3 gap-y-2 px-6 py-4 text-sm text-muted">
        {items.map((item, index) => (
          <span key={item} className="flex items-center gap-3">
            {index > 0 && <span aria-hidden className="text-border">·</span>}
            <span>{item}</span>
          </span>
        ))}
      </div>
    </section>
  );
}
