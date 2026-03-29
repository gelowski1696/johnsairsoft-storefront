import { AnalyticsLink } from "@/components/analytics/analytics-link";
import type { HomeSupportTeaser } from "@/lib/commerce/types";

type SupportTeasersProps = {
  items: HomeSupportTeaser[];
};

export function SupportTeasers({ items }: SupportTeasersProps) {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {items.map((item) => (
        <AnalyticsLink
          key={item.slug}
          href={item.href}
          className="rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-surface)] p-6 transition duration-[var(--motion-base)] hover:border-[var(--color-accent)]"
        >
          <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-accentAlt)]">
            Support
          </p>
          <p className="mt-4 font-heading text-2xl text-[var(--color-text)]">{item.title}</p>
          <p className="mt-3 text-sm leading-7 text-[var(--color-textMuted)]">
            {item.description}
          </p>
        </AnalyticsLink>
      ))}
    </div>
  );
}
