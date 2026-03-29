import { catalogProducts } from "@/lib/commerce/mock-data";
import type {
  CatalogAppliedFilters,
  CatalogFilterDefinition,
  CatalogFilterGroup,
  CatalogListing,
  CatalogSort,
  CatalogSortOption,
  ProductSummary
} from "@/lib/commerce/types";

const defaultPageSize = 6;

export const catalogSortOptions: CatalogSortOption[] = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to high" },
  { value: "price-desc", label: "Price: High to low" },
  { value: "name-asc", label: "Name: A to Z" }
];

type BuildCatalogListingInput = {
  products: ProductSummary[];
  filterDefinitions: CatalogFilterDefinition[];
  filters?: CatalogAppliedFilters;
  sort?: CatalogSort;
  page?: number;
  pageSize?: number;
  query?: string;
  defaultSort?: CatalogSort;
};

export function getCatalogProducts(): ProductSummary[] {
  return catalogProducts;
}

export function normalizeCatalogFilters(
  filters: CatalogAppliedFilters | undefined
): CatalogAppliedFilters {
  if (!filters) {
    return {};
  }

  return Object.fromEntries(
    Object.entries(filters)
      .map(([key, values]) => [key, Array.from(new Set(values.filter(Boolean)))])
      .filter(([, values]) => values.length > 0)
  );
}

export function normalizeCatalogSort(
  sort: string | undefined,
  defaultSort: CatalogSort = "featured"
): CatalogSort {
  return catalogSortOptions.some((option) => option.value === sort)
    ? (sort as CatalogSort)
    : defaultSort;
}

export function buildCatalogListing({
  products,
  filterDefinitions,
  filters,
  sort,
  page = 1,
  pageSize = defaultPageSize,
  query,
  defaultSort = "featured"
}: BuildCatalogListingInput): CatalogListing {
  const appliedFilters = normalizeCatalogFilters(filters);
  const normalizedSort = normalizeCatalogSort(sort, defaultSort);
  const queryMatchedProducts = applyTextQuery(products, query);
  const filteredProducts = applyFilters(queryMatchedProducts, appliedFilters);
  const sortedProducts = sortProducts(filteredProducts, normalizedSort);
  const totalItems = sortedProducts.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const safePage = Math.min(Math.max(page, 1), totalPages);
  const pageStart = totalItems === 0 ? 0 : (safePage - 1) * pageSize + 1;
  const pageEnd = totalItems === 0 ? 0 : Math.min(pageStart + pageSize - 1, totalItems);
  const paginatedProducts =
    totalItems === 0 ? [] : sortedProducts.slice(pageStart - 1, pageEnd);

  return {
    products: paginatedProducts,
    totalItems,
    page: safePage,
    pageSize,
    totalPages,
    hasNextPage: safePage < totalPages,
    hasPreviousPage: safePage > 1,
    pageStart,
    pageEnd,
    sort: normalizedSort,
    sortOptions: catalogSortOptions,
    filterGroups: buildFilterGroups(queryMatchedProducts, filterDefinitions),
    appliedFilters
  };
}

function applyTextQuery(products: ProductSummary[], query?: string): ProductSummary[] {
  const normalizedQuery = query?.trim().toLowerCase();

  if (!normalizedQuery) {
    return products;
  }

  return products.filter((product) =>
    [
      product.name,
      product.sku,
      product.brand,
      product.category,
      product.subcategory,
      ...product.searchTerms
    ]
      .join(" ")
      .toLowerCase()
      .includes(normalizedQuery)
  );
}

function applyFilters(
  products: ProductSummary[],
  appliedFilters: CatalogAppliedFilters
): ProductSummary[] {
  return products.filter((product) =>
    Object.entries(appliedFilters).every(([filterId, values]) => {
      const productValue = getProductFilterValue(product, filterId);

      return values.length === 0 || values.includes(productValue);
    })
  );
}

function sortProducts(
  products: ProductSummary[],
  sort: CatalogSort
): ProductSummary[] {
  const sortedProducts = [...products];

  sortedProducts.sort((left, right) => {
    switch (sort) {
      case "newest":
        return left.sortRank - right.sortRank;
      case "price-asc":
        return left.price - right.price;
      case "price-desc":
        return right.price - left.price;
      case "name-asc":
        return left.name.localeCompare(right.name);
      case "featured":
      default:
        return left.sortRank - right.sortRank;
    }
  });

  return sortedProducts;
}

function buildFilterGroups(
  products: ProductSummary[],
  filterDefinitions: CatalogFilterDefinition[]
): CatalogFilterGroup[] {
  return filterDefinitions
    .map((definition) => {
      const counts = new Map<string, number>();

      for (const product of products) {
        const value = getProductFilterValue(product, definition.id);
        counts.set(value, (counts.get(value) ?? 0) + 1);
      }

      return {
        ...definition,
        options: Array.from(counts.entries())
          .sort(([left], [right]) => left.localeCompare(right))
          .map(([value, count]) => ({
            value,
            label: value,
            count
          }))
      };
    })
    .filter((group) => group.options.length > 0);
}

function getProductFilterValue(product: ProductSummary, filterId: string): string {
  switch (filterId) {
    case "brand":
      return product.brand;
    case "category":
      return product.category;
    case "subcategory":
      return product.subcategory;
    case "availability":
      return product.availability;
    default:
      return "";
  }
}
