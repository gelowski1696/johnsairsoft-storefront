import Link from "next/link";

import { buildHref } from "@/lib/utils/search-params";

type CatalogPaginationProps = {
  pathname: string;
  page: number;
  totalPages: number;
  baseParams: Record<string, string | string[] | undefined>;
};

export function CatalogPagination({
  pathname,
  page,
  totalPages,
  baseParams
}: CatalogPaginationProps) {
  if (totalPages <= 1) {
    return null;
  }

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <nav
      aria-label="Pagination"
      className="flex flex-wrap items-center justify-center gap-2"
    >
      <Link
        href={buildHref(pathname, {
          ...baseParams,
          page: page > 1 ? page - 1 : undefined
        })}
        aria-disabled={page === 1}
        className={`rounded-full border px-4 py-2 text-sm transition ${
          page === 1
            ? "pointer-events-none border-[var(--color-line)] text-[var(--color-textMuted)]/50"
            : "border-[var(--color-line)] text-[var(--color-text)] hover:border-[var(--color-accent)]"
        }`}
      >
        Previous
      </Link>
      {pages.map((pageNumber) => (
        <Link
          key={pageNumber}
          href={buildHref(pathname, {
            ...baseParams,
            page: pageNumber === 1 ? undefined : pageNumber
          })}
            aria-current={pageNumber === page ? "page" : undefined}
            className={`rounded-full border px-4 py-2 text-sm transition ${
              pageNumber === page
              ? "border-[var(--color-accentAlt)] bg-[var(--color-accentAltBg)] text-[var(--color-text)]"
              : "border-[var(--color-line)] text-[var(--color-textMuted)] hover:border-[var(--color-accent)] hover:text-[var(--color-text)]"
            }`}
          >
          {pageNumber}
        </Link>
      ))}
      <Link
        href={buildHref(pathname, {
          ...baseParams,
          page: page < totalPages ? page + 1 : totalPages
        })}
        aria-disabled={page === totalPages}
        className={`rounded-full border px-4 py-2 text-sm transition ${
          page === totalPages
            ? "pointer-events-none border-[var(--color-line)] text-[var(--color-textMuted)]/50"
            : "border-[var(--color-line)] text-[var(--color-text)] hover:border-[var(--color-accent)]"
        }`}
      >
        Next
      </Link>
    </nav>
  );
}
