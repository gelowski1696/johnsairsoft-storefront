import { describe, expect, it } from "vitest";

import { getHomePageData } from "@/lib/commerce/home";

describe("home adapter", () => {
  it("returns the composed homepage sections", async () => {
    const data = await getHomePageData();

    expect(data.hero.title.length).toBeGreaterThan(0);
    expect(data.quickEntries.length).toBeGreaterThanOrEqual(6);
    expect(data.featuredProducts.length).toBeGreaterThan(0);
    expect(data.trustItems.length).toBeGreaterThan(0);
    expect(data.supportTeasers.length).toBeGreaterThan(0);
  });
});
