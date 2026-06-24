"use client";

import { DOMAIN_FILTERS, type DomainFilter } from "@/lib/types/project";

interface FilterSidebarProps {
  activeFilter: DomainFilter;
  onFilterChange: (filter: DomainFilter) => void;
}

export function FilterSidebar({
  activeFilter,
  onFilterChange,
}: FilterSidebarProps) {
  return (
    <aside
      className="pointer-events-none fixed left-3 top-1/2 z-30 -translate-y-1/2 md:left-5"
      aria-label="Project filters"
    >
      <div
        role="tablist"
        aria-label="Filter projects by domain"
        className="glass-panel pointer-events-auto flex flex-col gap-1 rounded-2xl p-2"
      >
        {DOMAIN_FILTERS.map((filter) => {
          const isActive = activeFilter === filter;

          return (
            <button
              key={filter}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onFilterChange(filter)}
              className={`rounded-xl px-3 py-2 text-left text-xs font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:text-sm ${
                isActive
                  ? "bg-accent text-white shadow-sm"
                  : "text-muted hover:bg-white/50 hover:text-foreground"
              }`}
            >
              {filter}
            </button>
          );
        })}
      </div>
    </aside>
  );
}
