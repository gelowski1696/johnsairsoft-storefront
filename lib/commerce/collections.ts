import { buildCatalogListing, getCatalogProducts } from "@/lib/commerce/catalog";
import { collections } from "@/lib/commerce/mock-data";
import type {
  CatalogAppliedFilters,
  CatalogSort,
  Collection,
  CollectionPageData
} from "@/lib/commerce/types";

export async function getCollections(): Promise<Collection[]> {
  return collections;
}

export async function getCollectionBySlug(
  slug: string
): Promise<Collection | null> {
  return collections.find((collection) => collection.slug === slug) ?? null;
}

type GetCollectionPageDataInput = {
  filters?: CatalogAppliedFilters;
  sort?: CatalogSort;
  page?: number;
};

export async function getCollectionPageData(
  slug: string,
  { filters, sort, page }: GetCollectionPageDataInput = {}
): Promise<CollectionPageData | null> {
  const collection = await getCollectionBySlug(slug);

  if (!collection) {
    return null;
  }

  const collectionProducts = getCatalogProducts().filter((product) =>
    product.collectionSlugs.includes(slug)
  );

  return {
    collection,
    listing: buildCatalogListing({
      products: collectionProducts,
      filterDefinitions: collection.filterDefinitions,
      filters,
      sort,
      page,
      defaultSort: collection.defaultSort
    })
  };
}
