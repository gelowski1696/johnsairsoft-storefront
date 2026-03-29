import { AnalyticsForm } from "@/components/analytics/analytics-form";
import { PageContainer } from "@/components/ui/page-container";
import { CatalogEmptyState } from "@/features/catalog/components/catalog-empty-state";
import { CatalogFilters } from "@/features/catalog/components/catalog-filters";
import { CatalogPagination } from "@/features/catalog/components/catalog-pagination";
import { CatalogSortForm } from "@/features/catalog/components/catalog-sort-form";
import { ProductCard } from "@/features/catalog/components/product-card";
import type { SearchPageData } from "@/lib/commerce/types";
import { buildHref } from "@/lib/utils/search-params";

type SearchShellProps = {
  pathname: string;
  data: SearchPageData;
};

export function SearchShell({ pathname, data }: SearchShellProps) {
  const resetHref = buildHref(pathname, {
    q: data.query || undefined
  });

  return (
    <PageContainer className="space-y-8 py-10">
      <div className="space-y-3">
        <p className="text-xs uppercase tracking-[0.24em] text-[var(--color-accentAlt)]">
          Search
        </p>
        <h1 className="font-heading text-4xl text-[var(--color-text)]">
          {data.query ? `Results for "${data.query}"` : "Search the catalog"}
        </h1>
        <p className="max-w-2xl text-sm leading-7 text-[var(--color-textMuted)]">
          Search supports product names, SKU, brands, categories, and common enthusiast terms while staying ready for a future live WooCommerce adapter.
        </p>
      </div>
      <AnalyticsForm
        action={pathname}
        className="flex flex-col gap-3 rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[linear-gradient(155deg,rgba(18,22,28,0.98),rgba(12,15,20,0.9))] p-5 md:flex-row"
        eventName="search_submit"
        eventPayload={{ source: "search_page" }}
      >
        {Object.entries(data.listing.appliedFilters).flatMap(([filterId, values]) =>
          values.map((value) => (
            <input key={`${filterId}-${value}`} name={filterId} type="hidden" value={value} />
          ))
        )}
        <input type="hidden" name="sort" value={data.listing.sort} />
        <label htmlFor="search-page-query" className="sr-only">
          Search the catalog
        </label>
        <input
          id="search-page-query"
          name="q"
          type="search"
          defaultValue={data.query}
          placeholder="Search by product, SKU, brand, category, or enthusiast term"
          className="h-12 w-full rounded-full border border-[var(--color-line)] bg-[var(--color-bg)] px-4 text-sm text-[var(--color-text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
        />
        <button
          type="submit"
          className="rounded-full bg-[var(--color-accent)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--color-accentHover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
        >
          Search
        </button>
      </AnalyticsForm>
      <section className="grid gap-8 lg:grid-cols-[300px_1fr]">
        <CatalogFilters
          pathname={pathname}
          title="Search filters"
          appliedFilters={data.listing.appliedFilters}
          filterGroups={data.listing.filterGroups}
          currentSort={data.listing.sort}
          query={data.query}
          resetHref={resetHref}
        />
        <div className="space-y-6">
          <CatalogSortForm
            pathname={pathname}
            currentSort={data.listing.sort}
            sortOptions={data.listing.sortOptions}
            appliedFilters={data.listing.appliedFilters}
            query={data.query}
            totalItems={data.listing.totalItems}
            pageStart={data.listing.pageStart}
            pageEnd={data.listing.pageEnd}
          />
          {data.listing.totalItems === 0 ? (
            <CatalogEmptyState
              title={data.query ? `No results for "${data.query}" yet.` : "Start with a broader search term."}
              description={data.query
                ? "Try a broader keyword, clear the current filters, or use one of the recovery paths below."
                : "Search by product name, SKU, brand, or common airsoft terms like pistol, optic, goggles, or green gas."}
              resetHref={resetHref}
              resetLabel={data.query ? "Clear filters" : "Browse replicas"}
              suggestions={[
                { href: "/collections/airsoft-replicas", label: "Browse replicas" },
                { href: "/collections/parts-accessories", label: "Browse accessories" }
              ]}
            />
          ) : (
            <>
              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {data.listing.products.map((product, index) => (
                  <ProductCard key={product.id} product={product} priority={index === 0} />
                ))}
              </div>
              <CatalogPagination
                pathname={pathname}
                page={data.listing.page}
                totalPages={data.listing.totalPages}
                baseParams={{
                  q: data.query || undefined,
                  sort: data.listing.sort,
                  ...data.listing.appliedFilters
                }}
              />
            </>
          )}
          <div className="rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-surface)] p-5">
            <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-accentAlt)]">
              Search recovery
            </p>
            <ul className="mt-3 space-y-2 text-sm leading-7 text-[var(--color-textMuted)]">
              {data.suggestions.map((suggestion) => (
                <li key={suggestion}>{suggestion}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </PageContainer>
  );
}
