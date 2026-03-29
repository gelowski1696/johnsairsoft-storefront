import { buildCatalogListing, getCatalogProducts } from "@/lib/commerce/catalog";
import type {
  CatalogAppliedFilters,
  CatalogSort,
  SearchPageData
} from "@/lib/commerce/types";

type SearchCatalogInput = {
  query?: string;
  filters?: CatalogAppliedFilters;
  sort?: CatalogSort;
  page?: number;
};

export async function searchCatalog({
  query = "",
  filters,
  sort,
  page
}: SearchCatalogInput): Promise<SearchPageData> {
  const listing = buildCatalogListing({
    products: getCatalogProducts(),
    filterDefinitions: [
      { id: "category", label: "Category" },
      { id: "subcategory", label: "Type" },
      { id: "brand", label: "Brand" },
      { id: "availability", label: "Availability" }
    ],
    filters,
    sort,
    page,
    query,
    defaultSort: "featured"
  });

  return {
    query,
    listing,
    suggestions: [
      "Try a brand name such as VFC or Umarex",
      "Search by SKU when you know the exact item",
      "Use broad terms like pistol, optic, goggles, or green gas"
    ]
  };
}
