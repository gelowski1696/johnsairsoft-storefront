import { notFound } from "next/navigation";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageContainer } from "@/components/ui/page-container";
import { getBrandBySlug, getBrands } from "@/lib/commerce/brands";
import { buildMetadata } from "@/lib/metadata";

type BrandPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const brands = await getBrands();

  return brands.map((brand) => ({ slug: brand.slug }));
}

export async function generateMetadata({ params }: BrandPageProps) {
  const { slug } = await params;
  const brand = await getBrandBySlug(slug);

  return buildMetadata({
    title: `${brand?.name ?? "Brand"} | John's Airsoft`,
    description:
      brand?.description ?? "Brand route shell for John's Airsoft.",
    path: `/brands/${slug}`
  });
}

export default async function BrandPage({ params }: BrandPageProps) {
  const { slug } = await params;
  const brand = await getBrandBySlug(slug);

  if (!brand) {
    notFound();
  }

  return (
    <PageContainer className="space-y-8 py-10">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Brands", href: "/brands" },
          { label: brand.name }
        ]}
      />
      <section className="rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-surface)] p-8">
        <p className="text-xs uppercase tracking-[0.24em] text-[var(--color-accentAlt)]">
          Brand detail shell
        </p>
        <h1 className="mt-3 font-heading text-4xl text-[var(--color-text)]">
          {brand.name}
        </h1>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-[var(--color-textMuted)]">
          {brand.heroCopy}
        </p>
      </section>
    </PageContainer>
  );
}
