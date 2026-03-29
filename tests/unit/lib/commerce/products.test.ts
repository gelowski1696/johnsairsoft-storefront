import { describe, expect, it } from "vitest";

import {
  getProductBySlug,
  getProductPageData,
  getRelatedProducts
} from "@/lib/commerce/products";

describe("products adapter", () => {
  it("returns a PDP data shape with gallery and related items", async () => {
    const data = await getProductPageData("umarex-glock-17-gen5-gbb");

    expect(data).not.toBeNull();
    expect(data?.product.mediaGallery.length).toBeGreaterThan(1);
    expect(data?.relatedProducts.length).toBeGreaterThan(0);
  });

  it("returns related products from shared catalog context", async () => {
    const product = await getProductBySlug("umarex-glock-17-gen5-gbb");

    expect(product).not.toBeNull();

    const relatedProducts = await getRelatedProducts(product!);

    expect(relatedProducts.every((candidate) => candidate.slug !== product?.slug)).toBe(true);
  });
});
