import { AnalyticsLink } from "@/components/analytics/analytics-link";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageContainer } from "@/components/ui/page-container";
import { ProductCard } from "@/features/catalog/components/product-card";
import { ProductMediaGallery } from "@/features/product/components/product-media-gallery";
import { PurchaseBox } from "@/features/product/components/purchase-box";
import type { ProductPageData } from "@/lib/commerce/types";

type ProductTemplateProps = {
  data: ProductPageData;
};

export function ProductTemplate({ data }: ProductTemplateProps) {
  const { product, relatedProducts } = data;
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Collections", href: "/collections" },
    {
      label: product.category,
      href: `/collections/${product.breadcrumbCollectionSlug}`
    },
    { label: product.name }
  ];

  return (
    <PageContainer className="space-y-10 py-10">
      <Breadcrumbs items={breadcrumbs} />
      <section className="grid gap-8 xl:grid-cols-[1.08fr_0.92fr]">
        <div className="space-y-6">
          <ProductMediaGallery items={product.mediaGallery} />
          <section className="grid gap-4 md:grid-cols-2">
            <article className="rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-surface)] p-5">
              <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-accentAlt)]">
                Media
              </p>
              <h2 className="mt-3 font-heading text-2xl text-[var(--color-text)]">
                Gallery and optional 3D
              </h2>
              <p className="mt-3 text-sm leading-7 text-[var(--color-textMuted)]">
                Poster-first media stays usable on every device, while the optional 3D tab loads only on demand and never contains purchase actions.
              </p>
              {product.supports3d ? (
                <AnalyticsLink
                  href={`/products/${product.slug}/3d-sample`}
                  className="mt-4 inline-flex rounded-full border border-[var(--color-accentAlt)] px-4 py-2 text-sm text-[var(--color-accentAlt)] transition hover:border-[var(--color-accent)] hover:text-[var(--color-text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
                  eventName="viewer_3d_open"
                  eventPayload={{ slug: product.slug, source: "pdp_3d_sample" }}
                >
                  View 3D sample page
                </AnalyticsLink>
              ) : null}
            </article>
            <article className="rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-surface)] p-5">
              <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-accentAlt)]">
                Product detail
              </p>
              <h2 className="mt-3 font-heading text-2xl text-[var(--color-text)]">
                Use-case and compatibility
              </h2>
              <ul className="mt-3 space-y-2 text-sm leading-7 text-[var(--color-textMuted)]">
                {product.compatibility.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          </section>
        </div>
        <PurchaseBox product={product} />
      </section>

      <section className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <article className="rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-surface)] p-6">
          <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-accentAlt)]">
            Key specs
          </p>
          <h2 className="mt-3 font-heading text-3xl text-[var(--color-text)]">
            Technical overview
          </h2>
          <div className="mt-5 grid gap-3">
            {product.specs.map((spec) => (
              <div
                key={spec.label}
                className="flex items-center justify-between gap-4 rounded-[var(--radius-sm)] border border-[var(--color-line)] px-4 py-3 text-sm"
              >
                <span className="text-[var(--color-textMuted)]">{spec.label}</span>
                <span className="text-right text-[var(--color-text)]">{spec.value}</span>
              </div>
            ))}
          </div>
        </article>
        <article className="rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[linear-gradient(155deg,rgba(18,22,28,0.98),rgba(12,15,20,0.9))] p-6">
          <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-accentAlt)]">
            Trust and support
          </p>
          <h2 className="mt-3 font-heading text-3xl text-[var(--color-text)]">
            Shipping, pickup, and support
          </h2>
          <div className="mt-5 grid gap-4">
            {product.trustItems.map((item) => (
              <div
                key={item.title}
                className="rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[rgba(12,15,20,0.78)] p-4"
              >
                <h3 className="font-heading text-xl text-[var(--color-text)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-7 text-[var(--color-textMuted)]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <AnalyticsLink
              href="/support/shipping"
              className="rounded-full border border-[var(--color-line)] px-4 py-2 text-sm text-[var(--color-text)] transition hover:border-[var(--color-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
            >
              Shipping info
            </AnalyticsLink>
            <AnalyticsLink
              href="/support/contact"
              className="rounded-full border border-[var(--color-line)] px-4 py-2 text-sm text-[var(--color-text)] transition hover:border-[var(--color-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
            >
              Contact support
            </AnalyticsLink>
            <AnalyticsLink
              href="/stores"
              className="rounded-full border border-[var(--color-line)] px-4 py-2 text-sm text-[var(--color-text)] transition hover:border-[var(--color-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
            >
              Find a store
            </AnalyticsLink>
          </div>
        </article>
      </section>

      <section className="space-y-6">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-accentAlt)]">
            Continue browsing
          </p>
          <h2 className="font-heading text-3xl text-[var(--color-text)]">
            Related products
          </h2>
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {relatedProducts.map((relatedProduct) => (
            <ProductCard key={relatedProduct.id} product={relatedProduct} />
          ))}
        </div>
      </section>
    </PageContainer>
  );
}
