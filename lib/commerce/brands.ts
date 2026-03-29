import { brands } from "@/lib/commerce/mock-data";
import type { Brand } from "@/lib/commerce/types";

export async function getBrands(): Promise<Brand[]> {
  return brands;
}

export async function getBrandBySlug(slug: string): Promise<Brand | null> {
  return brands.find((brand) => brand.slug === slug) ?? null;
}
