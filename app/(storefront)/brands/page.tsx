import Link from "next/link";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageContainer } from "@/components/ui/page-container";
import { getBrands } from "@/lib/commerce/brands";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Brands | John's Airsoft",
  description: "Brand route shell for future brand-led merchandising and browsing.",
  path: "/brands"
});

export default async function BrandsIndexPage() {
  const brands = await getBrands();

  return (
    <PageContainer className="space-y-8 py-10">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Brands" }]} />
      <div className="space-y-3">
        <p className="text-xs uppercase tracking-[0.24em] text-[var(--color-accentAlt)]">
          Brands
        </p>
        <h1 className="font-heading text-4xl text-[var(--color-text)]">Brand shells</h1>
        <p className="max-w-2xl text-sm leading-7 text-[var(--color-textMuted)]">
          Reserved for phase-two brand merchandising while keeping a stable route family in place now.
        </p>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        {brands.map((brand) => (
          <Link
            key={brand.slug}
            href={`/brands/${brand.slug}`}
            className="rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-surface)] p-6 transition hover:border-[var(--color-accent)]"
          >
            <p className="font-heading text-2xl text-[var(--color-text)]">{brand.name}</p>
            <p className="mt-3 text-sm leading-7 text-[var(--color-textMuted)]">
              {brand.description}
            </p>
          </Link>
        ))}
      </div>
    </PageContainer>
  );
}
