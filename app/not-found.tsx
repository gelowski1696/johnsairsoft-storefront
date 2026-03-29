import Link from "next/link";

import { PageContainer } from "@/components/ui/page-container";

export default function NotFound() {
  return (
    <PageContainer className="space-y-6 py-20 text-center">
      <p className="text-xs uppercase tracking-[0.24em] text-[var(--color-accentAlt)]">
        Not found
      </p>
      <h1 className="font-heading text-5xl text-[var(--color-text)]">
        That route is not in the storefront shell yet.
      </h1>
      <p className="mx-auto max-w-2xl text-sm leading-7 text-[var(--color-textMuted)]">
        Use the homepage, collections, stores, or support sections to continue browsing the MVP scaffold.
      </p>
      <div>
        <Link
          href="/"
          className="rounded-full bg-[var(--color-accent)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--color-accentHover)]"
        >
          Return home
        </Link>
      </div>
    </PageContainer>
  );
}
