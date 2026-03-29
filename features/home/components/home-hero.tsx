import { AnalyticsLink } from "@/components/analytics/analytics-link";
import { HeroMediaShell } from "@/features/home/components/hero-media-shell";
import type { HomeHero } from "@/lib/commerce/types";

type HomeHeroProps = {
  hero: HomeHero;
};

export function HomeHero({ hero }: HomeHeroProps) {
  return (
    <section className="grid gap-8 rounded-[var(--radius-xl)] border border-[var(--color-line)] bg-[linear-gradient(145deg,rgba(18,22,28,0.96),rgba(10,12,16,0.88))] p-6 shadow-[var(--shadow-elevated)] lg:grid-cols-[0.94fr_1.06fr] lg:p-8 xl:p-10">
      <div className="flex flex-col justify-between gap-8">
        <div className="space-y-6">
          <p className="text-xs uppercase tracking-[0.28em] text-[var(--color-accentAlt)]">
            {hero.eyebrow}
          </p>
          <div className="space-y-4">
            <h1 className="max-w-2xl font-heading text-4xl leading-tight text-[var(--color-text)] sm:text-5xl lg:text-6xl">
              {hero.title}
            </h1>
            <p className="max-w-xl text-base leading-8 text-[var(--color-textMuted)]">
              {hero.description}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <AnalyticsLink
              href={hero.primaryAction.href}
              className="rounded-full bg-[var(--color-accent)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--color-accentHover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
            >
              {hero.primaryAction.label}
            </AnalyticsLink>
            <AnalyticsLink
              href={hero.secondaryAction.href}
              className="rounded-full border border-[var(--color-line)] px-5 py-3 text-sm text-[var(--color-text)] transition hover:border-[var(--color-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
            >
              {hero.secondaryAction.label}
            </AnalyticsLink>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {hero.stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[rgba(12,15,20,0.82)] p-4"
            >
              <p className="font-heading text-2xl text-[var(--color-text)]">{stat.value}</p>
              <p className="mt-2 text-sm leading-6 text-[var(--color-textMuted)]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
      <HeroMediaShell media={hero.media} />
    </section>
  );
}
