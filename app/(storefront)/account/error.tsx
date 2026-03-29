"use client";

import Link from "next/link";

import { PageContainer } from "@/components/ui/page-container";

export default function AccountError() {
  return (
    <PageContainer className="space-y-6 py-10">
      <p className="text-xs uppercase tracking-[0.24em] text-[var(--color-accentAlt)]">
        Account error
      </p>
      <h1 className="font-heading text-4xl text-[var(--color-text)]">
        We could not load the account shell.
      </h1>
      <p className="max-w-2xl text-sm leading-7 text-[var(--color-textMuted)]">
        This shell should fail gracefully and keep support, cart, and checkout routes reachable.
      </p>
      <div className="flex flex-wrap gap-3">
        <Link
          href="/support/contact"
          className="rounded-full bg-[var(--color-accent)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--color-accentHover)]"
        >
          Contact support
        </Link>
        <Link
          href="/cart"
          className="rounded-full border border-[var(--color-line)] px-5 py-3 text-sm text-[var(--color-text)] transition hover:border-[var(--color-accent)]"
        >
          View cart
        </Link>
      </div>
    </PageContainer>
  );
}
