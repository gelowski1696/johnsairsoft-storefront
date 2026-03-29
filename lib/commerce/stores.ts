import { stores } from "@/lib/commerce/mock-data";
import type { StoreLocation } from "@/lib/commerce/types";

export async function getStores(): Promise<StoreLocation[]> {
  return stores;
}

export async function getStoreBySlug(
  slug: string
): Promise<StoreLocation | null> {
  return stores.find((store) => store.slug === slug) ?? null;
}
