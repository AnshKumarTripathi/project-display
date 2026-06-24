"use client";

import { DOMAIN_FILTERS, type DomainFilter } from "@/lib/types/project";

interface FilterPillsProps {
  activeFilter: DomainFilter;
  onFilterChange: (filter: DomainFilter) => void;
}

export function FilterPills({ activeFilter, onFilterChange }: FilterPillsProps) {
  return (
    <div
      role="tablist"
      aria-label="Filter projects by domain"
      className="flex flex-wrap justify-center gap-2"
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
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
              isActive
                ? "bg-accent text-white"
                : "border border-border bg-surface text-muted hover:border-foreground/20 hover:text-foreground"
            }`}
          >
            {filter}
          </button>
        );
      })}
    </div>
  );
}
