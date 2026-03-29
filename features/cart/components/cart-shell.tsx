import { AnalyticsLink } from "@/components/analytics/analytics-link";
import { PageContainer } from "@/components/ui/page-container";
import type { CartPageData } from "@/lib/commerce/types";
import { formatPeso } from "@/lib/utils/currency";

type CartShellProps = {
  data: CartPageData;
};

export function CartShell({ data }: CartShellProps) {
  const { cart, supportItems } = data;

  if (cart.lines.length === 0) {
    return (
      <PageContainer className="space-y-8 py-10">
        <div className="space-y-3">
          <p className="text-xs uppercase tracking-[0.24em] text-[var(--color-accentAlt)]">
            Cart
          </p>
          <h1 className="font-heading text-4xl text-[var(--color-text)]">
            Your cart is empty
          </h1>
          <p className="max-w-2xl text-sm leading-7 text-[var(--color-textMuted)]">
            Keep the recovery path clear: return to catalog discovery, review store pickup options, or reach support if you were expecting items to carry over.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <AnalyticsLink
            href="/collections/airsoft-replicas"
            className="rounded-full bg-[var(--color-accent)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--color-accentHover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
          >
            Browse replicas
          </AnalyticsLink>
          <AnalyticsLink
            href="/search"
            className="rounded-full border border-[var(--color-line)] px-5 py-3 text-sm text-[var(--color-text)] transition hover:border-[var(--color-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
          >
            Search the catalog
          </AnalyticsLink>
        </div>
      </PageContainer>
    );
  }

  return (
    <PageContainer className="space-y-8 py-10">
      <div className="space-y-3">
        <p className="text-xs uppercase tracking-[0.24em] text-[var(--color-accentAlt)]">
          Cart
        </p>
        <h1 className="font-heading text-4xl text-[var(--color-text)]">Review your cart</h1>
        <p className="max-w-2xl text-sm leading-7 text-[var(--color-textMuted)]">
          The cart summary stays dense, mobile-first, and clear about pickup, shipping, and support before shoppers continue into checkout.
        </p>
      </div>
      <div className="grid gap-8 xl:grid-cols-[1.1fr_0.9fr]">
        <section className="space-y-4" aria-label="Cart items">
          {cart.lines.map((line) => (
            <article
              key={line.id}
              className="grid gap-4 rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[linear-gradient(155deg,rgba(18,22,28,0.98),rgba(12,15,20,0.9))] p-5 md:grid-cols-[1fr_auto] md:items-center"
            >
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2 text-[0.7rem] uppercase tracking-[0.18em] text-[var(--color-textMuted)]">
                  <span>{line.product.brand}</span>
                  <span aria-hidden="true">&bull;</span>
                  <span>{line.product.sku}</span>
                </div>
                <h2 className="font-heading text-xl text-[var(--color-text)]">
                  {line.product.name}
                </h2>
                <p className="text-sm text-[var(--color-textMuted)]">
                  Qty {line.quantity} | {line.product.stockLabel}
                </p>
              </div>
              <div className="space-y-2 text-right">
                <p className="font-heading text-xl text-[var(--color-text)]">
                  {formatPeso(line.product.price * line.quantity)}
                </p>
                <p className="text-sm text-[var(--color-textMuted)]">
                  {formatPeso(line.product.price)} each
                </p>
              </div>
            </article>
          ))}
        </section>
        <aside className="space-y-4">
          <section className="space-y-4 rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[linear-gradient(155deg,rgba(18,22,28,0.98),rgba(12,15,20,0.9))] p-6">
            <h2 className="font-heading text-2xl text-[var(--color-text)]">Cart summary</h2>
            <div className="space-y-3 text-sm text-[var(--color-textMuted)]">
              <div className="flex justify-between gap-4">
                <span>Items</span>
                <span className="text-[var(--color-text)]">{cart.totalQuantity}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span>Subtotal</span>
                <span className="text-[var(--color-text)]">{formatPeso(cart.subtotal)}</span>
              </div>
              <p>{cart.shippingLabel}</p>
              <p>{cart.pickupLabel}</p>
              <p>{cart.estimatedTotalLabel}</p>
            </div>
            <div className="flex flex-col gap-3">
              <AnalyticsLink
                href="/checkout"
                className="inline-flex w-full items-center justify-center rounded-full bg-[var(--color-accent)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--color-accentHover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
                eventName="begin_checkout"
                eventPayload={{ source: "cart_summary" }}
              >
                Continue to checkout
              </AnalyticsLink>
              <AnalyticsLink
                href="/collections/airsoft-replicas"
                className="inline-flex w-full items-center justify-center rounded-full border border-[var(--color-line)] px-5 py-3 text-sm text-[var(--color-text)] transition hover:border-[var(--color-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
              >
                Continue shopping
              </AnalyticsLink>
            </div>
          </section>

          <section className="grid gap-4">
            {supportItems.map((item) => (
              <article
                key={item.title}
                className="rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-surface)] p-5"
              >
                <h3 className="font-heading text-xl text-[var(--color-text)]">{item.title}</h3>
                <p className="mt-2 text-sm leading-7 text-[var(--color-textMuted)]">
                  {item.description}
                </p>
                <AnalyticsLink
                  href={item.href}
                  className="mt-4 inline-flex text-sm text-[var(--color-accentAlt)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
                >
                  {item.hrefLabel}
                </AnalyticsLink>
              </article>
            ))}
          </section>
        </aside>
      </div>
    </PageContainer>
  );
}
