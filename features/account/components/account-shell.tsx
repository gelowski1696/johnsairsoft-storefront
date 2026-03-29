import Link from "next/link";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageContainer } from "@/components/ui/page-container";
import type { AccountLandingData } from "@/lib/commerce/types";

type AccountShellProps = {
  data: AccountLandingData;
};

export function AccountShell({ data }: AccountShellProps) {
  return (
    <PageContainer className="space-y-8 py-10">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Account" }]} />
      <section className="rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[linear-gradient(155deg,rgba(18,22,28,0.98),rgba(12,15,20,0.9))] p-8">
        <p className="text-xs uppercase tracking-[0.24em] text-[var(--color-accentAlt)]">
          Account shell
        </p>
        <h1 className="mt-3 font-heading text-4xl text-[var(--color-text)]">
          {data.welcomeTitle}
        </h1>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-[var(--color-textMuted)]">
          {data.welcomeDescription}
        </p>
      </section>

      <section className="grid gap-5 lg:grid-cols-3">
        {data.shortcuts.map((shortcut) => (
          <article
            key={shortcut.title}
            className="rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-surface)] p-6"
          >
            <h2 className="font-heading text-2xl text-[var(--color-text)]">
              {shortcut.title}
            </h2>
            <p className="mt-3 text-sm leading-7 text-[var(--color-textMuted)]">
              {shortcut.description}
            </p>
            <Link
              href={shortcut.href}
              className="mt-5 inline-flex text-sm text-[var(--color-accentAlt)]"
            >
              Open shortcut
            </Link>
          </article>
        ))}
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        {data.supportItems.map((item) => (
          <article
            key={item.title}
            className="rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-surface)] p-5"
          >
            <h2 className="font-heading text-xl text-[var(--color-text)]">{item.title}</h2>
            <p className="mt-2 text-sm leading-7 text-[var(--color-textMuted)]">
              {item.description}
            </p>
            <Link
              href={item.href}
              className="mt-4 inline-flex text-sm text-[var(--color-accentAlt)]"
            >
              {item.hrefLabel}
            </Link>
          </article>
        ))}
      </section>
    </PageContainer>
  );
}
