import { notFound } from "next/navigation";

import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";
import { JsonLd } from "@/components/seo/json-ld";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageContainer } from "@/components/ui/page-container";
import { faqItems } from "@/content/support/faqs";
import { supportPages } from "@/content/support/pages";
import { buildFaqSchema, buildMetadata } from "@/lib/metadata";

type SupportPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return supportPages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: SupportPageProps) {
  const { slug } = await params;
  const page = supportPages.find((entry) => entry.slug === slug);

  return buildMetadata({
    title: `${page?.title ?? "Support"} | John's Airsoft`,
    description:
      page?.description ?? "Support page shell for John's Airsoft.",
    path: `/support/${slug}`
  });
}

export default async function SupportDetailPage({ params }: SupportPageProps) {
  const { slug } = await params;
  const page = supportPages.find((entry) => entry.slug === slug);

  if (!page) {
    notFound();
  }

  const breadcrumbItems = [
    { name: "Home", href: "/" },
    { name: "Support", href: "/support" },
    { name: page.title, href: `/support/${page.slug}` }
  ];
  const isFaqPage = page.slug === "faq";

  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbItems} />
      {isFaqPage ? <JsonLd data={buildFaqSchema(faqItems)} /> : null}
      <PageContainer className="space-y-8 py-10">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Support", href: "/support" },
            { label: page.title }
          ]}
        />
        <section className="rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-surface)] p-8">
          <p className="text-xs uppercase tracking-[0.24em] text-[var(--color-accentAlt)]">
            Support detail shell
          </p>
          <h1 className="mt-3 font-heading text-4xl text-[var(--color-text)]">{page.title}</h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--color-textMuted)]">
            {page.description}
          </p>
        </section>
        {isFaqPage ? (
          <section className="grid gap-4">
            {faqItems.map((item) => (
              <article
                key={item.question}
                className="rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-surface)] p-6"
              >
                <h2 className="font-heading text-2xl text-[var(--color-text)]">
                  {item.question}
                </h2>
                <p className="mt-3 text-sm leading-7 text-[var(--color-textMuted)]">
                  {item.answer}
                </p>
              </article>
            ))}
          </section>
        ) : null}
      </PageContainer>
    </>
  );
}
