import { AnalyticsForm } from "@/components/analytics/analytics-form";
import type { CatalogAppliedFilters, CatalogSortOption } from "@/lib/commerce/types";

type CatalogSortFormProps = {
  pathname: string;
  currentSort: string;
  sortOptions: CatalogSortOption[];
  appliedFilters: CatalogAppliedFilters;
  query?: string;
  totalItems: number;
  pageStart: number;
  pageEnd: number;
};

export function CatalogSortForm({
  pathname,
  currentSort,
  sortOptions,
  appliedFilters,
  query,
  totalItems,
  pageStart,
  pageEnd
}: CatalogSortFormProps) {
  return (
    <div className="flex flex-col gap-4 rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-surface)] p-5 md:flex-row md:items-center md:justify-between">
      <p className="text-sm text-[var(--color-textMuted)]">
        {totalItems === 0
          ? "No results found"
          : `Showing ${pageStart}-${pageEnd} of ${totalItems} results`}
      </p>
      <AnalyticsForm
        action={pathname}
        className="flex flex-col gap-3 sm:flex-row sm:items-center"
        eventName="sort_apply"
        eventPayload={{ pathname }}
      >
        {query ? <input type="hidden" name="q" value={query} /> : null}
        {Object.entries(appliedFilters).flatMap(([filterId, values]) =>
          values.map((value) => (
            <input
              key={`${filterId}-${value}`}
              type="hidden"
              name={filterId}
              value={value}
            />
          ))
        )}
        <label className="text-sm text-[var(--color-textMuted)]" htmlFor="sort">
          Sort by
        </label>
        <select
          id="sort"
          name="sort"
          defaultValue={currentSort}
          className="h-11 rounded-full border border-[var(--color-line)] bg-[var(--color-bg)] px-4 text-sm text-[var(--color-text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
        >
          {sortOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <button
          type="submit"
          className="rounded-full border border-[var(--color-line)] px-4 py-2 text-sm text-[var(--color-text)] transition hover:border-[var(--color-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
        >
          Apply
        </button>
      </AnalyticsForm>
    </div>
  );
}
