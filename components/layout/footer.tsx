import Link from "next/link";

import { utilityNavigation } from "@/components/navigation/nav-data";
import { PageContainer } from "@/components/ui/page-container";

const supportLinks = [
  { href: "/support/shipping", label: "Shipping" },
  { href: "/support/faq", label: "FAQ" },
  { href: "/support/contact", label: "Contact" }
];

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-line)] bg-[var(--color-surface)] py-12">
      <PageContainer className="grid gap-10 lg:grid-cols-[1.2fr_1fr_1fr]">
        <div className="space-y-4">
          <p className="font-heading text-2xl text-[var(--color-text)]">
            Premium tactical retail, built around fast discovery.
          </p>
          <p className="max-w-lg text-sm leading-7 text-[var(--color-textMuted)]">
            This scaffold keeps catalog searchability, checkout continuity, and store
            visibility in place while the live backend integration is completed.
          </p>
        </div>
        <div className="space-y-4">
          <h2 className="font-heading text-lg text-[var(--color-text)]">Shop</h2>
          <ul className="space-y-3 text-sm text-[var(--color-textMuted)]">
            {utilityNavigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition hover:text-[var(--color-text)]">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-4">
          <h2 className="font-heading text-lg text-[var(--color-text)]">Support</h2>
          <ul className="space-y-3 text-sm text-[var(--color-textMuted)]">
            {supportLinks.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition hover:text-[var(--color-text)]">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </PageContainer>
    </footer>
  );
}
