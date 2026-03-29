import { AnalyticsLink } from "@/components/analytics/analytics-link";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageContainer } from "@/components/ui/page-container";
import { supportPages } from "@/content/support/pages";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Support | John's Airsoft",
  description: "Support route shell for FAQs, shipping, and contact flows.",
  path: "/support"
});

export default function SupportPage() {
  const breadcrumbItems = [
    { name: "Home", href: "/" },
    { name: "Support", href: "/support" }
  ];

  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbItems} />
      <PageContainer className="space-y-8 py-10">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Support" }]} />
        <div className="space-y-3">
          <p className="text-xs uppercase tracking-[0.24em] text-[var(--color-accentAlt)]">
            Support
          </p>
          <h1 className="font-heading text-4xl text-[var(--color-text)]">Support shells</h1>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {supportPages.map((page) => (
            <AnalyticsLink
              key={page.slug}
              href={`/support/${page.slug}`}
              className="rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-surface)] p-6 transition hover:border-[var(--color-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
            >
              <p className="font-heading text-2xl text-[var(--color-text)]">{page.title}</p>
              <p className="mt-3 text-sm leading-7 text-[var(--color-textMuted)]">
                {page.description}
              </p>
            </AnalyticsLink>
          ))}
        </div>
      </PageContainer>
    </>
  );
}
