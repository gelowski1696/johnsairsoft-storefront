import { AnalyticsLink } from "@/components/analytics/analytics-link";
import { PageContainer } from "@/components/ui/page-container";
import type { CheckoutPageData } from "@/lib/commerce/types";
import { formatPeso } from "@/lib/utils/currency";

type CheckoutShellProps = {
  data: CheckoutPageData;
};

export function CheckoutShell({ data }: CheckoutShellProps) {
  const { summary, supportItems } = data;

  if (summary.lineItems.length === 0) {
    return (
      <PageContainer className="space-y-8 py-10">
        <div className="space-y-3">
          <p className="text-xs uppercase tracking-[0.24em] text-[var(--color-accentAlt)]">
            Checkout
          </p>
          <h1 className="font-heading text-4xl text-[var(--color-text)]">
            Your cart needs items before checkout
          </h1>
          <p className="max-w-2xl text-sm leading-7 text-[var(--color-textMuted)]">
            Checkout should fail soft: keep recovery links obvious and direct people back to the cart or catalog without ambiguity.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <AnalyticsLink
            href="/cart"
            className="rounded-full bg-[var(--color-accent)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--color-accentHover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
          >
            Return to cart
          </AnalyticsLink>
          <AnalyticsLink
            href="/collections/airsoft-replicas"
            className="rounded-full border border-[var(--color-line)] px-5 py-3 text-sm text-[var(--color-text)] transition hover:border-[var(--color-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
          >
            Browse products
          </AnalyticsLink>
        </div>
      </PageContainer>
    );
  }

  return (
    <PageContainer className="space-y-8 py-10">
      <div className="space-y-3">
        <p className="text-xs uppercase tracking-[0.24em] text-[var(--color-accentAlt)]">
          Checkout
        </p>
        <h1 className="font-heading text-4xl text-[var(--color-text)]">
          Checkout shell
        </h1>
        <p className="max-w-2xl text-sm leading-7 text-[var(--color-textMuted)]">
          Address, shipping or pickup, payment, and the order summary stay separate and readable while live store endpoints are still mocked behind the adapter boundary.
        </p>
      </div>
      <div className="grid gap-8 xl:grid-cols-[1fr_0.88fr]">
        <section className="grid gap-5">
          <article className="rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-surface)] p-6">
            <h2 className="font-heading text-2xl text-[var(--color-text)]">Address details</h2>
            <p className="mt-2 text-sm leading-7 text-[var(--color-textMuted)]">
              Capture delivery details clearly and keep the field model ready for WooCommerce checkout payloads later.
            </p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {summary.addressFields.map((field) => (
                <li
                  key={field}
                  className="rounded-[var(--radius-sm)] border border-[var(--color-line)] px-4 py-3 text-sm text-[var(--color-textMuted)]"
                >
                  {field}
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-surface)] p-6">
            <h2 className="font-heading text-2xl text-[var(--color-text)]">Shipping or pickup</h2>
            <p className="mt-2 text-sm leading-7 text-[var(--color-textMuted)]">
              Delivery and pickup choices should stay legible and trust-building before payment begins.
            </p>
            <div className="mt-4 grid gap-4 lg:grid-cols-2">
              <div className="space-y-3 rounded-[var(--radius-sm)] border border-[var(--color-line)] p-4">
                <h3 className="font-heading text-lg text-[var(--color-text)]">Shipping options</h3>
                <ul className="space-y-2 text-sm text-[var(--color-textMuted)]">
                  {summary.shippingOptions.map((option) => (
                    <li key={option}>{option}</li>
                  ))}
                </ul>
              </div>
              <div className="space-y-3 rounded-[var(--radius-sm)] border border-[var(--color-line)] p-4">
                <h3 className="font-heading text-lg text-[var(--color-text)]">Pickup options</h3>
                <ul className="space-y-2 text-sm text-[var(--color-textMuted)]">
                  {summary.pickupOptions.map((option) => (
                    <li key={option}>{option}</li>
                  ))}
                </ul>
              </div>
            </div>
          </article>

          <article className="rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-surface)] p-6">
            <h2 className="font-heading text-2xl text-[var(--color-text)]">Payment</h2>
            <p className="mt-2 text-sm leading-7 text-[var(--color-textMuted)]">
              Payment messaging stays configurable and outside any richer media experiences.
            </p>
            <ul className="mt-4 grid gap-3">
              {summary.paymentOptions.map((option) => (
                <li
                  key={option}
                  className="rounded-[var(--radius-sm)] border border-[var(--color-line)] px-4 py-3 text-sm text-[var(--color-textMuted)]"
                >
                  {option}
                </li>
              ))}
            </ul>
          </article>
        </section>

        <aside className="space-y-4">
          <section className="space-y-4 rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[linear-gradient(155deg,rgba(18,22,28,0.98),rgba(12,15,20,0.9))] p-6">
            <h2 className="font-heading text-2xl text-[var(--color-text)]">Order summary</h2>
            <div className="space-y-3 text-sm text-[var(--color-textMuted)]">
              {summary.lineItems.map((line) => (
                <div
                  key={line.id}
                  className="flex justify-between gap-4 border-b border-[var(--color-line)] pb-3 last:border-b-0 last:pb-0"
                >
                  <span>
                    {line.product.name} x {line.quantity}
                  </span>
                  <span className="text-[var(--color-text)]">
                    {formatPeso(line.product.price * line.quantity)}
                  </span>
                </div>
              ))}
            </div>
            <div className="border-t border-[var(--color-line)] pt-4 text-sm text-[var(--color-textMuted)]">
              <p>
                Subtotal:{" "}
                <span className="text-[var(--color-text)]">
                  {formatPeso(summary.subtotal)}
                </span>
              </p>
              <p className="mt-2">{summary.shippingEstimate}</p>
              <p className="mt-2">{summary.estimatedTotalLabel}</p>
            </div>
            <AnalyticsLink
              href="/support/contact"
              className="inline-flex text-sm text-[var(--color-accentAlt)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
            >
              Need checkout help?
            </AnalyticsLink>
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
