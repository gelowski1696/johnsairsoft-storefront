import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageContainer } from "@/components/ui/page-container";
import { storesIntro } from "@/content/stores/intro";
import { StoreCard } from "@/features/stores/components/store-card";
import { getStores } from "@/lib/commerce/stores";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Stores | John's Airsoft",
  description: "Store locator shell for John's Airsoft and Vincent's Hobby Shop.",
  path: "/stores"
});

export default async function StoresPage() {
  const stores = await getStores();
  const breadcrumbItems = [
    { name: "Home", href: "/" },
    { name: "Stores", href: "/stores" }
  ];

  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbItems} />
      <PageContainer className="space-y-8 py-10">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Stores" }]} />
        <section className="space-y-3">
          <p className="text-xs uppercase tracking-[0.24em] text-[var(--color-accentAlt)]">
            Store locator
          </p>
          <h1 className="font-heading text-4xl text-[var(--color-text)]">
            {storesIntro.title}
          </h1>
          <p className="max-w-2xl text-sm leading-7 text-[var(--color-textMuted)]">
            {storesIntro.description}
          </p>
        </section>
        <div className="grid gap-5 lg:grid-cols-2">
          {stores.map((store) => (
            <StoreCard key={store.slug} store={store} />
          ))}
        </div>
      </PageContainer>
    </>
  );
}
