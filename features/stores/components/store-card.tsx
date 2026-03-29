import Image from "next/image";

import { AnalyticsLink } from "@/components/analytics/analytics-link";
import type { StoreLocation } from "@/lib/commerce/types";

type StoreCardProps = {
  store: StoreLocation;
};

export function StoreCard({ store }: StoreCardProps) {
  return (
    <article className="overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-surface)]">
      <div className="relative min-h-[14rem] border-b border-[var(--color-line)]">
        <Image
          src={store.heroImage.src}
          alt={store.heroImage.alt}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />
      </div>
      <div className="p-6">
        <div className="space-y-3">
          <h2 className="font-heading text-2xl text-[var(--color-text)]">{store.name}</h2>
          <p className="text-sm leading-7 text-[var(--color-textMuted)]">{store.address}</p>
          <p className="text-sm text-[var(--color-textMuted)]">{store.landmark}</p>
        </div>
        <div className="mt-5 flex flex-wrap gap-3">
          <AnalyticsLink
            href={`/stores/${store.slug}`}
            className="rounded-full bg-[var(--color-accent)] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[var(--color-accentHover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
          >
            View store
          </AnalyticsLink>
          <AnalyticsLink
            href={store.mapUrl}
            className="rounded-full border border-[var(--color-line)] px-4 py-2 text-sm text-[var(--color-text)] transition hover:border-[var(--color-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
            eventName="store_directions_click"
            eventPayload={{ store: store.slug, source: "store_card" }}
          >
            Directions
          </AnalyticsLink>
        </div>
      </div>
    </article>
  );
}
