import Image from "next/image";

import { AnalyticsLink } from "@/components/analytics/analytics-link";
import type { ProductSummary } from "@/lib/commerce/types";
import { formatPeso } from "@/lib/utils/currency";

type ProductCardProps = {
  product: ProductSummary;
  priority?: boolean;
};

export function ProductCard({ product, priority = false }: ProductCardProps) {
  return (
    <article className="overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[linear-gradient(160deg,rgba(18,22,28,0.98),rgba(12,15,20,0.92))] shadow-[var(--shadow-card)] transition duration-[var(--motion-base)] hover:-translate-y-0.5 hover:border-[var(--color-accent)]">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={product.image}
          alt={`${product.name} product image`}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.16),rgba(0,0,0,0.28))]" />
      </div>
      <div className="space-y-4 p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-[0.7rem] uppercase tracking-[0.18em] text-[var(--color-textMuted)]">
              <span>{product.brand}</span>
              <span aria-hidden="true">&bull;</span>
              <span>{product.sku}</span>
            </div>
            <h3 className="font-heading text-lg leading-6 text-[var(--color-text)]">
              <AnalyticsLink
                href={`/products/${product.slug}`}
                className="hover:text-[var(--color-accentAlt)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
                eventName="product_select"
                eventPayload={{ slug: product.slug, source: "product_card" }}
              >
                {product.name}
              </AnalyticsLink>
            </h3>
            <p className="text-sm text-[var(--color-textMuted)]">{product.subcategory}</p>
          </div>
          {product.badge ? (
            <span className="rounded-full border border-[var(--color-accentAlt)] px-3 py-1 text-xs font-medium text-[var(--color-accentAlt)]">
              {product.badge}
            </span>
          ) : null}
        </div>
        <p className="text-sm leading-7 text-[var(--color-textMuted)]">
          {product.shortDescription}
        </p>
        <div className="flex items-end justify-between gap-4">
          <div className="space-y-1">
            <p className="inline-flex rounded-full border border-[var(--color-line)] px-3 py-1 text-xs text-[var(--color-textMuted)]">
              {product.stockLabel}
            </p>
            <p className="font-heading text-xl text-[var(--color-text)]">
              {formatPeso(product.price)}
            </p>
          </div>
          <div className="flex flex-wrap justify-end gap-2">
            {product.supports3d ? (
              <AnalyticsLink
                href={`/products/${product.slug}/3d-sample`}
                className="rounded-full border border-[var(--color-accentAlt)] px-4 py-2 text-sm text-[var(--color-accentAlt)] transition hover:border-[var(--color-accent)] hover:text-[var(--color-text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
                eventName="viewer_3d_open"
                eventPayload={{ slug: product.slug, source: "product_card_3d_sample" }}
              >
                3D sample
              </AnalyticsLink>
            ) : null}
            <AnalyticsLink
              href={`/products/${product.slug}`}
              className="rounded-full border border-[var(--color-line)] px-4 py-2 text-sm text-[var(--color-text)] transition hover:border-[var(--color-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
              eventName="product_select"
              eventPayload={{ slug: product.slug, source: "product_card_cta" }}
            >
              View
            </AnalyticsLink>
          </div>
        </div>
      </div>
    </article>
  );
}
