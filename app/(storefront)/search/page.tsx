import { SearchShell } from "@/features/search/components/search-shell";
import { normalizeCatalogSort } from "@/lib/commerce/catalog";
import { searchCatalog } from "@/lib/commerce/search";
import { buildMetadata } from "@/lib/metadata";
import {
  getPositiveIntParam,
  getSearchParamArray,
  getSearchParamString
} from "@/lib/utils/search-params";

type SearchPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export const metadata = buildMetadata({
  title: "Search | John's Airsoft",
  description: "Search route shell for products, brands, categories, and SKU lookups.",
  path: "/search",
  robots: {
    index: false,
    follow: true
  }
});

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const resolvedSearchParams = await searchParams;
  const q = getSearchParamString(resolvedSearchParams.q);
  const data = await searchCatalog({
    query: q,
    page: getPositiveIntParam(resolvedSearchParams.page),
    sort: normalizeCatalogSort(
      getSearchParamString(resolvedSearchParams.sort) || undefined
    ),
    filters: {
      category: getSearchParamArray(resolvedSearchParams.category),
      subcategory: getSearchParamArray(resolvedSearchParams.subcategory),
      brand: getSearchParamArray(resolvedSearchParams.brand),
      availability: getSearchParamArray(resolvedSearchParams.availability)
    }
  });

  return <SearchShell pathname="/search" data={data} />;
}
