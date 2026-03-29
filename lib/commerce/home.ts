import {
  homeCollectionHighlights,
  homeHero,
  homeQuickEntries,
  homeSupportTeasers,
  homeTrustItems
} from "@/lib/commerce/mock-data";
import { getFeaturedProducts } from "@/lib/commerce/products";
import { getStores } from "@/lib/commerce/stores";
import type { HomePageData } from "@/lib/commerce/types";

export async function getHomePageData(): Promise<HomePageData> {
  const [featuredProducts, stores] = await Promise.all([
    getFeaturedProducts(),
    getStores()
  ]);

  return {
    hero: homeHero,
    quickEntries: homeQuickEntries,
    featuredProducts,
    trustItems: homeTrustItems,
    collectionHighlights: homeCollectionHighlights,
    stores,
    supportTeasers: homeSupportTeasers
  };
}
