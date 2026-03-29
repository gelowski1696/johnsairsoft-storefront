import { AnalyticsLink } from "@/components/analytics/analytics-link";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageContainer } from "@/components/ui/page-container";
import { ProductViewerExperience } from "@/features/product/components/product-viewer-experience";
import type { ProductDetail } from "@/lib/commerce/types";

type Product3dSampleProps = {
  product: ProductDetail;
};

export function Product3dSample({ product }: Product3dSampleProps) {
  const viewerItems = product.mediaGallery.filter(
    (item) => item.kind === "viewer3d"
  );
  const sampleModel = viewerItems[0];

  return (
    <PageContainer className="space-y-8 py-10">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Products", href: `/products/${product.slug}` },
          { label: "3D sample" }
        ]}
      />

      <section className="grid gap-8 rounded-[var(--radius-xl)] border border-[var(--color-line)] bg-[linear-gradient(155deg,rgba(18,22,28,0.98),rgba(10,12,16,0.94))] p-6 xl:grid-cols-[1.08fr_0.92fr]">
        <div className="space-y-5">
          <div className="space-y-3">
            <p className="text-xs uppercase tracking-[0.24em] text-[var(--color-accentAlt)]">
              3D sample
            </p>
            <h1 className="font-heading text-4xl text-[var(--color-text)]">
              {product.name} interactive sample
            </h1>
            <p className="max-w-2xl text-sm leading-7 text-[var(--color-textMuted)]">
              This sample page previews how a designated product can present an
              interactive 3D-ready experience with drag-based 360 viewing,
              without hiding price, stock, or add-to-cart behind the viewer.
            </p>
          </div>
          {sampleModel ? (
            <ProductViewerExperience
              posterAlt={sampleModel.posterAlt}
              modelUrl={sampleModel.modelUrl ?? ""}
            />
          ) : (
            <div className="rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[rgba(12,15,20,0.72)] px-6 py-10 text-center text-sm leading-7 text-[var(--color-textMuted)]">
              This product does not have a configured local 3D asset yet.
            </div>
          )}
        </div>

        <aside className="space-y-4">
          <article className="rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[rgba(12,15,20,0.72)] p-5">
            <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-accentAlt)]">
              Sample goals
            </p>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-[var(--color-textMuted)]">
              <li>Use a poster-first entry so the page stays useful without WebGL.</li>
              <li>Allow controlled 360 drag inspection without moving commerce actions into the viewer.</li>
              <li>Keep local GLB swaps isolated to the product media layer and asset map.</li>
            </ul>
          </article>

          {viewerItems.length > 1 ? (
            <article className="rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[rgba(12,15,20,0.72)] p-5">
              <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-accentAlt)]">
                Configured 3D assets
              </p>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-[var(--color-textMuted)]">
                {viewerItems.map((item) => (
                  <li key={item.id}>{item.label} is available from the PDP media gallery.</li>
                ))}
              </ul>
            </article>
          ) : null}

          <article className="rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-surface)] p-5">
            <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-accentAlt)]">
              Commerce guardrails
            </p>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-[var(--color-textMuted)]">
              <li>Price and availability remain on the product detail page.</li>
              <li>Purchase actions stay outside the sample experience.</li>
              <li>Reduced-motion and poster fallback can still be honored later.</li>
            </ul>
          </article>

          <div className="flex flex-wrap gap-3">
            <AnalyticsLink
              href={`/products/${product.slug}`}
              className="rounded-full bg-[var(--color-accent)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--color-accentHover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
            >
              Back to product
            </AnalyticsLink>
            <AnalyticsLink
              href="/collections/airsoft-replicas"
              className="rounded-full border border-[var(--color-line)] px-5 py-3 text-sm text-[var(--color-text)] transition hover:border-[var(--color-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
            >
              Browse replicas
            </AnalyticsLink>
          </div>
        </aside>
      </section>
    </PageContainer>
  );
}
