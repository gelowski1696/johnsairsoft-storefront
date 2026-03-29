import type { HomeTrustItem } from "@/lib/commerce/types";

type TrustStripProps = {
  items: HomeTrustItem[];
};

export function TrustStrip({ items }: TrustStripProps) {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {items.map((item) => (
        <div
          key={item.label}
          className="rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-surface)] p-5"
        >
          <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-accentAlt)]">
            {item.value}
          </p>
          <p className="mt-3 font-heading text-2xl text-[var(--color-text)]">{item.label}</p>
          <p className="mt-3 text-sm leading-7 text-[var(--color-textMuted)]">
            {item.detail}
          </p>
        </div>
      ))}
    </div>
  );
}
