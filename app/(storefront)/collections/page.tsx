import Link from "next/link";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageContainer } from "@/components/ui/page-container";
import { getCollections } from "@/lib/commerce/collections";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Collections | John's Airsoft",
  description:
    "Browse collection entry points for the storefront MVP scaffold.",
  path: "/collections"
});

export default async function CollectionsIndexPage() {
  const collections = await getCollections();

  return (
    <PageContainer className="space-y-8 py-10">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Collections" }]} />
      <div className="space-y-3">
        <p className="text-xs uppercase tracking-[0.24em] text-[var(--color-accentAlt)]">
          Collections
        </p>
        <h1 className="font-heading text-4xl text-[var(--color-text)]">
          Collection route shell
        </h1>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        {collections.map((collection) => (
          <Link
            key={collection.slug}
            href={`/collections/${collection.slug}`}
            className="rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-surface)] p-6 transition hover:border-[var(--color-accent)]"
          >
            <p className="font-heading text-2xl text-[var(--color-text)]">{collection.name}</p>
            <p className="mt-3 text-sm leading-7 text-[var(--color-textMuted)]">
              {collection.description}
            </p>
          </Link>
        ))}
      </div>
    </PageContainer>
  );
}
