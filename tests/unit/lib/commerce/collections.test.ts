import { describe, expect, it } from "vitest";

import {
  getCollectionBySlug,
  getCollectionPageData,
  getCollections
} from "@/lib/commerce/collections";

describe("collections adapter", () => {
  it("returns seeded collection data", async () => {
    const collections = await getCollections();

    expect(collections.length).toBeGreaterThan(0);
    expect(collections[0]?.filterDefinitions.length).toBeGreaterThan(0);
  });

  it("returns null for an unknown collection", async () => {
    await expect(getCollectionBySlug("unknown")).resolves.toBeNull();
  });

  it("returns a paginated listing for a collection", async () => {
    const data = await getCollectionPageData("airsoft-replicas", {
      filters: {
        subcategory: ["GBB Pistols"]
      },
      sort: "price-asc"
    });

    expect(data).not.toBeNull();
    expect(data?.listing.products.every((product) => product.subcategory === "GBB Pistols")).toBe(true);
    expect(data?.listing.sort).toBe("price-asc");
  });
});
