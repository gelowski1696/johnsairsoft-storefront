"use client";

import { useEffect, useState } from "react";

import { AnalyticsForm } from "@/components/analytics/analytics-form";
import type {
  CatalogAppliedFilters,
  CatalogFilterGroup
} from "@/lib/commerce/types";

type CatalogFiltersProps = {
  pathname: string;
  title: string;
  appliedFilters: CatalogAppliedFilters;
  filterGroups: CatalogFilterGroup[];
  currentSort: string;
  query?: string;
  resetHref: string;
};

export function CatalogFilters({
  pathname,
  title,
  appliedFilters,
  filterGroups,
  currentSort,
  query,
  resetHref
}: CatalogFiltersProps) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const activeFilterCount = Object.values(appliedFilters).reduce(
    (count, values) => count + values.length,
    0
  );

  useEffect(() => {
    if (!isDrawerOpen) {
      return;
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsDrawerOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => window.removeEventListener("keydown", handleEscape);
  }, [isDrawerOpen]);

  return (
    <>
      <div className="lg:hidden">
        <button
          type="button"
          onClick={() => setIsDrawerOpen(true)}
          aria-expanded={isDrawerOpen}
          aria-controls="catalog-filter-drawer"
          className="rounded-full border border-[var(--color-line)] bg-[var(--color-surface)] px-4 py-2 text-sm text-[var(--color-text)] transition hover:border-[var(--color-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
        >
          Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ""}
        </button>
      </div>
      <div className="hidden lg:block lg:self-start">
        <div className="lg:sticky lg:top-24">
          <FilterForm
            appliedFilters={appliedFilters}
            currentSort={currentSort}
            filterGroups={filterGroups}
            pathname={pathname}
            query={query}
            resetHref={resetHref}
            title={title}
          />
        </div>
      </div>
      {isDrawerOpen ? (
        <div className="fixed inset-0 z-50 bg-black/65 px-4 py-6 lg:hidden">
          <div
            id="catalog-filter-drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby="catalog-filter-drawer-title"
            className="mx-auto flex h-full max-w-md flex-col overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-bg)]"
          >
            <div className="flex items-center justify-between border-b border-[var(--color-line)] px-5 py-4">
              <h2
                id="catalog-filter-drawer-title"
                className="font-heading text-2xl text-[var(--color-text)]"
              >
                {title}
              </h2>
              <button
                type="button"
                onClick={() => setIsDrawerOpen(false)}
                className="rounded-full border border-[var(--color-line)] px-3 py-1 text-sm text-[var(--color-textMuted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
              >
                Close
              </button>
            </div>
            <div className="overflow-y-auto p-5">
              <FilterForm
                appliedFilters={appliedFilters}
                currentSort={currentSort}
                filterGroups={filterGroups}
                pathname={pathname}
                query={query}
                resetHref={resetHref}
                title={title}
                onSubmit={() => setIsDrawerOpen(false)}
              />
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

type FilterFormProps = Omit<CatalogFiltersProps, "title"> & {
  title: string;
  onSubmit?: () => void;
};

function FilterForm({
  pathname,
  title,
  appliedFilters,
  filterGroups,
  currentSort,
  query,
  resetHref,
  onSubmit
}: FilterFormProps) {
  return (
    <AnalyticsForm
      action={pathname}
      className="space-y-5 rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-surface)] p-5"
      onSubmit={onSubmit}
      eventName="filter_apply"
      eventPayload={{ pathname }}
    >
      <div className="space-y-2">
        <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-accentAlt)]">
          Filters
        </p>
        <h2 className="font-heading text-2xl text-[var(--color-text)]">{title}</h2>
        <p className="text-sm leading-7 text-[var(--color-textMuted)]">
          Refine the result set without leaving the route or breaking query persistence.
        </p>
      </div>
      {query ? <input type="hidden" name="q" value={query} /> : null}
      <input type="hidden" name="sort" value={currentSort} />
      <div className="space-y-5">
        {filterGroups.map((group) => (
          <fieldset key={group.id} className="space-y-3">
            <legend className="font-heading text-base text-[var(--color-text)]">
              {group.label}
            </legend>
            <div className="space-y-2">
              {group.options.map((option) => {
                const checked = (appliedFilters[group.id] ?? []).includes(option.value);

                return (
                  <label
                    key={`${group.id}-${option.value}`}
                    className="flex items-center justify-between gap-3 rounded-[var(--radius-sm)] border border-[var(--color-line)] px-3 py-2 text-sm text-[var(--color-textMuted)]"
                  >
                    <span className="flex items-center gap-3">
                      <input
                        defaultChecked={checked}
                        name={group.id}
                        type="checkbox"
                        value={option.value}
                      />
                      <span>{option.label}</span>
                    </span>
                    <span>{option.count}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        ))}
      </div>
      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          className="rounded-full bg-[var(--color-accent)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--color-accentHover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
        >
          Apply filters
        </button>
        <a
          href={resetHref}
          className="rounded-full border border-[var(--color-line)] px-5 py-3 text-sm text-[var(--color-text)] transition hover:border-[var(--color-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
        >
          Clear filters
        </a>
      </div>
    </AnalyticsForm>
  );
}
