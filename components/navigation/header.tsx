import { AnalyticsForm } from "@/components/analytics/analytics-form";
import { AnalyticsLink } from "@/components/analytics/analytics-link";
import { SiteLogo } from "@/components/branding/site-logo";
import {
  primaryNavigation,
  utilityNavigation
} from "@/components/navigation/nav-data";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { PageContainer } from "@/components/ui/page-container";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-[color:var(--color-line)] bg-[color:var(--color-headerBg)] backdrop-blur">
      <PageContainer className="flex flex-col gap-4 py-4">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
          <div className="space-y-2 xl:min-w-[18rem]">
            <AnalyticsLink
              href="/"
              className="inline-flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
            >
              <SiteLogo className="h-auto w-[11rem]" priority />
              <span className="sr-only">John&apos;s Airsoft home</span>
            </AnalyticsLink>
            <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-textMuted)]">
              John&apos;s Airsoft / Vincent&apos;s Hobby Shop
            </p>
          </div>
          <div className="flex flex-col gap-3 xl:min-w-[28rem] xl:items-end">
            <div className="flex flex-wrap items-center justify-between gap-3 lg:justify-end">
              <ThemeToggle />
              <div className="hidden flex-wrap items-center justify-end gap-x-4 gap-y-2 lg:flex">
                {utilityNavigation.map((item) => (
                  <AnalyticsLink
                    key={item.href}
                    href={item.href}
                    className="text-sm text-[var(--color-textMuted)] transition hover:text-[var(--color-text)]"
                  >
                    {item.label}
                  </AnalyticsLink>
                ))}
              </div>
            </div>
            <AnalyticsForm
              action="/search"
              className="flex w-full items-center gap-2 sm:max-w-[28rem] xl:max-w-[26rem]"
              eventName="search_submit"
              eventPayload={{ source: "header_search" }}
              role="search"
            >
              <label htmlFor="site-search" className="sr-only">
                Search products, SKU, brand, and category
              </label>
              <input
                id="site-search"
                name="q"
                placeholder="Search products, SKU, brand, or category"
                className="h-11 w-full rounded-full border border-[var(--color-line)] bg-[var(--color-surface)] px-4 text-sm text-[var(--color-text)] outline-none transition placeholder:text-[var(--color-textMuted)] focus:border-[var(--color-accent)] focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
                type="search"
              />
              <button
                type="submit"
                className="inline-flex h-11 shrink-0 items-center justify-center rounded-full bg-[var(--color-accent)] px-5 text-sm font-semibold text-white transition hover:bg-[var(--color-accentHover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
              >
                Search
              </button>
            </AnalyticsForm>
          </div>
        </div>
        <nav
          aria-label="Primary"
          className="scrollbar-none min-w-0 overflow-x-auto xl:overflow-visible"
        >
          <ul className="flex min-w-max items-center gap-3 pb-1 text-sm xl:min-w-0 xl:flex-wrap xl:gap-x-3 xl:gap-y-2">
            {primaryNavigation.map((item) => (
              <li key={item.href}>
                <AnalyticsLink
                  href={item.href}
                  className="inline-flex whitespace-nowrap rounded-full border border-[var(--color-line)] px-3.5 py-2 text-[var(--color-textMuted)] transition hover:border-[var(--color-accent)] hover:text-[var(--color-text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
                >
                  {item.label}
                </AnalyticsLink>
              </li>
            ))}
          </ul>
        </nav>
      </PageContainer>
    </header>
  );
}
