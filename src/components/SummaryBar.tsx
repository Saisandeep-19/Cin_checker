
import type { Result } from "../lib/types";

export type FilterType = "all" | "valid" | "invalid";

interface SummaryBarProps {
  results: Result[];
  filter: FilterType;
  onFilterChange: (filter: FilterType) => void;
}

export default function SummaryBar({
  results,
  filter,
  onFilterChange,
}: SummaryBarProps) {
  const valid = results.filter((item) => item.isValid).length;
  const invalid = results.length - valid;

  const stats = [
    { label: "Total", value: results.length, filter: "all" as const },
    { label: "Valid", value: valid, filter: "valid" as const },
    { label: "Invalid", value: invalid, filter: "invalid" as const },
  ];

  return (
    <section
      aria-label="Filter validation results"
      className="grid grid-cols-1 gap-3 sm:grid-cols-3"
    >
      {stats.map((stat) => {
        const isActive = filter === stat.filter;

        return (
          <button
            type="button"
            key={stat.filter}
            onClick={() => onFilterChange(stat.filter)}
            aria-pressed={isActive}
            aria-label={`${stat.label}: ${stat.value} results. ${
              isActive ? "Currently selected" : "Filter results"
            }`}
            className={`min-h-24 rounded-xl border bg-white p-4 text-left shadow-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
              isActive
                ? "border-blue-500 bg-blue-50/40 ring-2 ring-blue-100"
                : "border-slate-200 hover:border-slate-300 hover:bg-slate-50"
            }`}
          >
            <p className="text-sm font-medium text-slate-500">
              {stat.label}
            </p>

            <p className="mt-1 text-2xl font-bold tabular-nums text-slate-900">
              {stat.value}
            </p>

            <span className="sr-only">
              {isActive ? "Selected filter" : "Select this filter"}
            </span>
          </button>
        );
      })}
    </section>
  );
}
