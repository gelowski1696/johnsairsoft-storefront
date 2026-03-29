"use client";

import Link from "next/link";

import { PageContainer } from "@/components/ui/page-container";

export default function CartError() {
  return (
    <PageContainer className="space-y-6 py-10">
      <p className="text-xs uppercase tracking-[0.24em] text-[var(--color-accentAlt)]">
        Cart error
      </p>
      <h1 className="font-heading text-4xl text-[var(--color-text)]">
        We could not load the cart shell.
      </h1>
      <p className="max-w-2xl text-sm leading-7 text-[var(--color-textMuted)]">
        Keep the recovery path obvious: try the cart again, return to the catalog, or use support if this persists.
      </p>
      <div className="flex flex-wrap gap-3">
        <Link
          href="/cart"
          className="rounded-full bg-[var(--color-accent)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--color-accentHover)]"
        >
          Retry cart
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
