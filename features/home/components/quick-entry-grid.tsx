import Link from "next/link";

import type { HomeQuickEntry } from "@/lib/commerce/types";

type QuickEntryGridProps = {
  entries: HomeQuickEntry[];
};

export function QuickEntryGrid({ entries }: QuickEntryGridProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {entries.map((entry) => (
        <Link
          key={`${entry.href}-${entry.label}`}
          href={entry.href}
          className="group rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[linear-gradient(160deg,rgba(18,22,28,0.96),rgba(12,15,20,0.84))] p-5 transition duration-[var(--motion-base)] hover:-translate-y-0.5 hover:border-[var(--color-accent)]"
        >
          <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-accentAlt)]">
            {entry.eyebrow}
          </p>
          <div className="mt-10 space-y-3">
            <p className="font-heading text-2xl text-[var(--color-text)]">{entry.label}</p>
            <p className="text-sm leading-7 text-[var(--color-textMuted)]">
              {entry.description}
            </p>
          </div>
        </Link>
      ))}
    </div>
  );
}
