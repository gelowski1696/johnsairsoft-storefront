import { AnalyticsLink } from "@/components/analytics/analytics-link";
import { PageContainer } from "@/components/ui/page-container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProductCard } from "@/features/catalog/components/product-card";
import { HomeHero } from "@/features/home/components/home-hero";
import { QuickEntryGrid } from "@/features/home/components/quick-entry-grid";
import { SupportTeasers } from "@/features/home/components/support-teasers";
import { TrustStrip } from "@/features/home/components/trust-strip";
import { StoreCard } from "@/features/stores/components/store-card";
import { getHomePageData } from "@/lib/commerce/home";
import { homeHero } from "@/lib/commerce/mock-data";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "John's Airsoft | Premium tactical retail",
  description:
    "A premium, mobile-first storefront shell focused on discovery, trust, and fast paths into the catalog.",
  image: homeHero.media.posterImage,
  path: "/"
});

export default async function HomePage() {
  const homePageData = await getHomePageData();

  return (
    <div className="space-y-16 py-10">
      <PageContainer>
        <HomeHero hero={homePageData.hero} />
      </PageContainer>

      <PageContainer className="space-y-6">
        <SectionHeading
          eyebrow="Start here"
          title="Major shopping paths"
          description="Keep the fastest catalog entry points visible from the first screen, without forcing shoppers through a heavy mega-nav first."
        />
        <QuickEntryGrid entries={homePageData.quickEntries} />
      </PageContainer>

      <PageContainer className="space-y-6">
        <SectionHeading
          eyebrow="Featured"
          title="Flagship products"
          description="Mocked featured items flow through the commerce adapter boundary, so the homepage can be built before live APIs are connected."
        />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {homePageData.featuredProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} priority={index === 0} />
          ))}
        </div>
      </PageContainer>

      <PageContainer className="space-y-6">
        <SectionHeading
          eyebrow="Trust"
          title="Confidence before checkout"
          description="The homepage now carries trust messaging as a dedicated strip instead of leaving reassurance buried in support pages."
        />
        <TrustStrip items={homePageData.trustItems} />
      </PageContainer>

      <PageContainer className="space-y-6">
        <SectionHeading
          eyebrow="Collections"
          title="Collection highlights"
          description="Editorial collection callouts can grow from this structure later, while the MVP keeps the category path simple and indexable."
        />
        <div className="grid gap-4 md:grid-cols-2">
          {homePageData.collectionHighlights.map((collection) => (
            <AnalyticsLink
              key={collection.slug}
              href={`/collections/${collection.slug}`}
              className="rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[linear-gradient(150deg,rgba(18,22,28,0.96),rgba(12,15,20,0.84))] p-6 transition duration-[var(--motion-base)] hover:border-[var(--color-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
            >
              <p className="font-heading text-2xl text-[var(--color-text)]">{collection.name}</p>
              <p className="mt-3 text-sm leading-7 text-[var(--color-textMuted)]">
                {collection.description}
              </p>
            </AnalyticsLink>
          ))}
        </div>
      </PageContainer>

      <PageContainer className="space-y-6">
        <SectionHeading
          eyebrow="Stores"
          title="Store locator preview"
          description="Physical branch trust stays prominent in the MVP instead of being treated as an afterthought."
          action={
            <AnalyticsLink
              href="/stores"
              className="text-sm text-[var(--color-accentAlt)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
            >
              View all stores
            </AnalyticsLink>
          }
        />
        <div className="grid gap-5 lg:grid-cols-2">
          {homePageData.stores.map((store) => (
            <StoreCard key={store.slug} store={store} />
          ))}
        </div>
      </PageContainer>

      <PageContainer className="space-y-6">
        <SectionHeading
          eyebrow="Support"
          title="FAQ and reassurance"
          description="Support, policies, and first-time guidance stay one tap away without pulling people out of the storefront."
        />
        <SupportTeasers items={homePageData.supportTeasers} />
      </PageContainer>
    </div>
  );
}
