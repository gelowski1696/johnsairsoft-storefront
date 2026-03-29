import { AnalyticsLink } from "@/components/analytics/analytics-link";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageContainer } from "@/components/ui/page-container";
import { CatalogEmptyState } from "@/features/catalog/components/catalog-empty-state";
import { CatalogFilters } from "@/features/catalog/components/catalog-filters";
import { CatalogPagination } from "@/features/catalog/components/catalog-pagination";
import { CatalogSortForm } from "@/features/catalog/components/catalog-sort-form";
import type { CollectionPageData } from "@/lib/commerce/types";
import { buildHref } from "@/lib/utils/search-params";

import { ProductCard } from "./product-card";

type CollectionTemplateProps = {
  pathname: string;
  data: CollectionPageData;
};

export function CollectionTemplate({ pathname, data }: CollectionTemplateProps) {
  const { collection, listing } = data;
  const resetHref = pathname;
  const paginationBaseParams = {
    sort: listing.sort === collection.defaultSort ? undefined : listing.sort,
    ...listing.appliedFilters
  };

  return (
    <PageContainer className="space-y-10 py-10">
      <Breadcrumbs
        items={collection.breadcrumbs.map((item) => ({
          label: item.label,
          href: item.href
        }))}
      />
      <section className="grid gap-8 rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[linear-gradient(155deg,rgba(18,22,28,0.98),rgba(12,15,20,0.9))] p-6 lg:grid-cols-[0.85fr_1.15fr] lg:p-8">
        <div className="space-y-4">
          <p className="text-xs uppercase tracking-[0.24em] text-[var(--color-accentAlt)]">
            Collection
          </p>
          <h1 className="font-heading text-4xl text-[var(--color-text)]">
            {collection.name}
          </h1>
          <p className="text-sm leading-7 text-[var(--color-textMuted)]">
            {collection.description}
          </p>
        </div>
        <div className="space-y-4">
          <p className="text-base leading-8 text-[var(--color-textMuted)]">
            {collection.intro}
          </p>
          <div className="flex flex-wrap gap-3 text-sm">
            <AnalyticsLink
              href="/search"
              className="rounded-full border border-[var(--color-line)] px-4 py-2 text-[var(--color-text)] transition hover:border-[var(--color-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
            >
              Search the catalog
            </AnalyticsLink>
            <AnalyticsLink
              href="/stores"
              className="rounded-full border border-[var(--color-line)] px-4 py-2 text-[var(--color-text)] transition hover:border-[var(--color-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
            >
              Check store options
            </AnalyticsLink>
          </div>
        </div>
      </section>
      <section className="grid gap-8 lg:grid-cols-[300px_1fr]">
        <CatalogFilters
          pathname={pathname}
          title={`${collection.name} filters`}
          appliedFilters={listing.appliedFilters}
          filterGroups={listing.filterGroups}
          currentSort={listing.sort}
          resetHref={resetHref}
        />
        <div className="space-y-6">
          <CatalogSortForm
            pathname={pathname}
            currentSort={listing.sort}
            sortOptions={listing.sortOptions}
            appliedFilters={listing.appliedFilters}
            totalItems={listing.totalItems}
            pageStart={listing.pageStart}
            pageEnd={listing.pageEnd}
          />
          {listing.totalItems === 0 ? (
            <CatalogEmptyState
              title="No products match those filters yet."
              description="Try clearing the current filters, switching sort order, or exploring a neighboring collection to recover the browsing path."
              resetHref={resetHref}
              resetLabel="Clear filters"
              suggestions={[
                { href: "/collections/parts-accessories", label: "Browse parts" },
                { href: "/collections/gear-protection", label: "Browse gear" }
              ]}
            />
          ) : (
            <>
              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {listing.products.map((product, index) => (
                  <ProductCard key={product.id} product={product} priority={index === 0} />
                ))}
              </div>
              <CatalogPagination
                pathname={pathname}
                page={listing.page}
                totalPages={listing.totalPages}
                baseParams={paginationBaseParams}
              />
            </>
          )}
          <div className="rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-surface)] p-5 text-sm leading-7 text-[var(--color-textMuted)]">
            Need something else? Continue to{" "}
            <AnalyticsLink
              href={buildHref("/search", {
                q: collection.name
              })}
              className="text-[var(--color-accentAlt)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
            >
              search all catalog results
            </AnalyticsLink>{" "}
            while keeping this collection route indexable and filterable.
          </div>
        </div>
      </section>
    </PageContainer>
  );
}
