import Link from "next/link";

type CatalogEmptyStateProps = {
  title: string;
  description: string;
  resetHref: string;
  resetLabel: string;
  suggestions: Array<{ href: string; label: string }>;
};

export function CatalogEmptyState({
  title,
  description,
  resetHref,
  resetLabel,
  suggestions
}: CatalogEmptyStateProps) {
  return (
    <section className="rounded-[var(--radius-lg)] border border-dashed border-[var(--color-line)] bg-[var(--color-surface)] p-8 text-center">
      <p className="text-xs uppercase tracking-[0.24em] text-[var(--color-accentAlt)]">
        No results
      </p>
      <h2 className="mt-3 font-heading text-3xl text-[var(--color-text)]">{title}</h2>
      <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[var(--color-textMuted)]">
        {description}
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link
          href={resetHref}
          className="rounded-full bg-[var(--color-accent)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--color-accentHover)]"
        >
          {resetLabel}
        </Link>
        {suggestions.map((suggestion) => (
          <Link
            key={suggestion.href}
            href={suggestion.href}
            className="rounded-full border border-[var(--color-line)] px-5 py-3 text-sm text-[var(--color-text)] transition hover:border-[var(--color-accent)]"
          >
            {suggestion.label}
          </Link>
        ))}
      </div>
    </section>
  );
}
