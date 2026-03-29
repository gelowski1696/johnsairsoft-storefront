import { featuredProducts, productDetails } from "@/lib/commerce/mock-data";
import type {
  ProductDetail,
  ProductPageData,
  ProductSummary
} from "@/lib/commerce/types";

export async function getFeaturedProducts(): Promise<ProductSummary[]> {
  return featuredProducts;
}

export async function getProductBySlug(
  slug: string
): Promise<ProductDetail | null> {
  return productDetails.find((product) => product.slug === slug) ?? null;
}

export async function getRelatedProducts(
  product: ProductDetail,
  limit = 3
): Promise<ProductSummary[]> {
  return productDetails
    .filter(
      (candidate) =>
        candidate.slug !== product.slug &&
        (candidate.category === product.category ||
          candidate.collectionSlugs.some((slug) =>
            product.collectionSlugs.includes(slug)
          ))
    )
    .slice(0, limit);
}

export async function getProductPageData(
  slug: string
): Promise<ProductPageData | null> {
  const product = await getProductBySlug(slug);

  if (!product) {
    return null;
  }

  const relatedProducts = await getRelatedProducts(product);

  return {
    product,
    relatedProducts
  };
}
