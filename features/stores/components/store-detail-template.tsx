import { AnalyticsLink } from "@/components/analytics/analytics-link";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageContainer } from "@/components/ui/page-container";
import { StoreGallery } from "@/features/stores/components/store-gallery";
import type { StoreLocation } from "@/lib/commerce/types";

type StoreDetailTemplateProps = {
  store: StoreLocation;
};

export function StoreDetailTemplate({ store }: StoreDetailTemplateProps) {
  return (
    <PageContainer className="space-y-10 py-10">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Stores", href: "/stores" },
          { label: store.name }
        ]}
      />
      <section className="grid gap-8 rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-surface)] p-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-5">
          <p className="text-xs uppercase tracking-[0.24em] text-[var(--color-accentAlt)]">
            Store detail
          </p>
          <h1 className="font-heading text-4xl text-[var(--color-text)]">{store.name}</h1>
          <p className="text-sm leading-7 text-[var(--color-textMuted)]">{store.address}</p>
          <p className="text-sm leading-7 text-[var(--color-textMuted)]">{store.landmark}</p>
          <div className="flex flex-wrap gap-3">
            <AnalyticsLink
              href={store.mapUrl}
              className="rounded-full bg-[var(--color-accent)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--color-accentHover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
              eventName="store_directions_click"
              eventPayload={{ store: store.slug, source: "store_detail" }}
            >
              Get directions
            </AnalyticsLink>
            <AnalyticsLink
              href="/support/contact"
              className="rounded-full border border-[var(--color-line)] px-5 py-3 text-sm text-[var(--color-text)] transition hover:border-[var(--color-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
              eventName="store_pickup_click"
              eventPayload={{ store: store.slug, source: "store_detail" }}
            >
              Ask about pickup
            </AnalyticsLink>
          </div>
        </div>
        <div className="grid gap-5">
          <StoreGallery storeName={store.name} images={store.gallery} />
          <div className="rounded-[var(--radius-md)] border border-[var(--color-line)] p-5">
            <h2 className="font-heading text-lg text-[var(--color-text)]">Opening hours</h2>
            <ul className="mt-3 space-y-2 text-sm text-[var(--color-textMuted)]">
              {store.hours.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-[var(--radius-md)] border border-[var(--color-line)] p-5">
            <h2 className="font-heading text-lg text-[var(--color-text)]">Services</h2>
            <ul className="mt-3 space-y-2 text-sm text-[var(--color-textMuted)]">
              {store.services.map((service) => (
                <li key={service}>{service}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-[var(--radius-md)] border border-[var(--color-line)] p-5">
            <h2 className="font-heading text-lg text-[var(--color-text)]">Contact</h2>
            <p className="mt-3 text-sm text-[var(--color-textMuted)]">{store.phone}</p>
          </div>
        </div>
      </section>
    </PageContainer>
  );
}
