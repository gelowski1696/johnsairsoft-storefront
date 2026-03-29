"use client";

import Link from "next/link";

import { PageContainer } from "@/components/ui/page-container";

export default function CheckoutError() {
  return (
    <PageContainer className="space-y-6 py-10">
      <p className="text-xs uppercase tracking-[0.24em] text-[var(--color-accentAlt)]">
        Checkout error
      </p>
      <h1 className="font-heading text-4xl text-[var(--color-text)]">
        We could not load checkout right now.
      </h1>
      <p className="max-w-2xl text-sm leading-7 text-[var(--color-textMuted)]">
        Return to the cart, review support information, or retry once the checkout adapter is available again.
      </p>
      <div className="flex flex-wrap gap-3">
        <Link
          href="/cart"
          className="rounded-full bg-[var(--color-accent)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--color-accentHover)]"
        >
          Return to cart
        </Link>
        <Link
          href="/support/contact"
          className="rounded-full border border-[var(--color-line)] px-5 py-3 text-sm text-[var(--color-text)] transition hover:border-[var(--color-accent)]"
        >
          Contact support
        </Link>
      </div>
    </PageContainer>
  );
}
