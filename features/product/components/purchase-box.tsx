"use client";

import { useState } from "react";

import { AnalyticsButton } from "@/components/analytics/analytics-button";
import { AnalyticsLink } from "@/components/analytics/analytics-link";
import type { ProductDetail } from "@/lib/commerce/types";
import { formatPeso } from "@/lib/utils/currency";

type PurchaseBoxProps = {
  product: ProductDetail;
};

export function PurchaseBox({ product }: PurchaseBoxProps) {
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="space-y-6 rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[linear-gradient(160deg,rgba(18,22,28,0.98),rgba(12,15,20,0.92))] p-6 lg:sticky lg:top-24">
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2 text-[0.7rem] uppercase tracking-[0.2em] text-[var(--color-textMuted)]">
          <span>{product.brand}</span>
          <span aria-hidden="true">&bull;</span>
          <span>{product.sku}</span>
        </div>
        <h1 className="font-heading text-4xl text-[var(--color-text)]">
          {product.name}
        </h1>
        <p className="text-sm leading-7 text-[var(--color-textMuted)]">
          {product.description}
        </p>
      </div>

      <div className="rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[rgba(12,15,20,0.78)] p-5">
        <p className="text-sm text-[var(--color-textMuted)]">Price</p>
        <p className="mt-2 font-heading text-4xl text-[var(--color-text)]">
          {formatPeso(product.price)}
        </p>
      </div>

      <div className="grid gap-3 rounded-[var(--radius-md)] border border-[var(--color-line)] p-5">
        <h2 className="font-heading text-lg text-[var(--color-text)]">
          Stock and availability
        </h2>
        {product.purchaseNotes.map((note) => (
          <div
            key={note.label}
            className="flex items-center justify-between gap-4 border-b border-[var(--color-line)] pb-3 text-sm last:border-b-0 last:pb-0"
          >
            <span className="text-[var(--color-textMuted)]">{note.label}</span>
            <span className="text-right text-[var(--color-text)]">{note.value}</span>
          </div>
        ))}
      </div>

      <div className="grid gap-4 rounded-[var(--radius-md)] border border-[var(--color-line)] p-5">
        <h2 className="font-heading text-lg text-[var(--color-text)]">Add to cart</h2>
        <div className="flex items-center gap-3">
          <AnalyticsButton
            type="button"
            onClick={() => setQuantity((current) => Math.max(1, current - 1))}
            className="rounded-full border border-[var(--color-line)] px-4 py-2 text-sm text-[var(--color-text)] transition hover:border-[var(--color-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
            aria-label="Decrease quantity"
          >
            -
          </AnalyticsButton>
          <div
            aria-live="polite"
            className="min-w-16 rounded-full border border-[var(--color-line)] px-4 py-2 text-center text-sm text-[var(--color-text)]"
          >
            {quantity}
          </div>
          <AnalyticsButton
            type="button"
            onClick={() => setQuantity((current) => current + 1)}
            className="rounded-full border border-[var(--color-line)] px-4 py-2 text-sm text-[var(--color-text)] transition hover:border-[var(--color-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
            aria-label="Increase quantity"
          >
            +
          </AnalyticsButton>
        </div>
        <div className="flex flex-col gap-3">
          <AnalyticsLink
            href="/cart"
            className="inline-flex items-center justify-center rounded-full bg-[var(--color-accent)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--color-accentHover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
            eventName="add_to_cart"
            eventPayload={{ slug: product.slug, quantity }}
          >
            Add {quantity} to cart
          </AnalyticsLink>
          <AnalyticsLink
            href="/checkout"
            className="inline-flex items-center justify-center rounded-full border border-[var(--color-line)] px-5 py-3 text-sm text-[var(--color-text)] transition hover:border-[var(--color-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
            eventName="begin_checkout"
            eventPayload={{ slug: product.slug, source: "pdp_buy_now" }}
          >
            Buy now
          </AnalyticsLink>
        </div>
      </div>

      <div className="grid gap-3 rounded-[var(--radius-md)] border border-[var(--color-line)] p-5 text-sm leading-7 text-[var(--color-textMuted)]">
        <p>{product.shippingMessage}</p>
        <p>{product.pickupMessage}</p>
        <p>{product.supportMessage}</p>
      </div>
    </div>
  );
}
