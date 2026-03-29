import { describe, expect, it } from "vitest";

import { searchCatalog } from "@/lib/commerce/search";

describe("search adapter", () => {
  it("matches products by sku and brand terms", async () => {
    const result = await searchCatalog({
      query: "UMX-G17G5-BLK"
    });

    expect(result.listing.totalItems).toBeGreaterThan(0);
    expect(result.listing.products[0]?.brand).toBe("Umarex");
  });

  it("supports category filtering on search results", async () => {
    const result = await searchCatalog({
      query: "",
      filters: {
        category: ["Gear & Protection"]
      }
    });

    expect(result.listing.products.every((product) => product.category === "Gear & Protection")).toBe(true);
  });
});
