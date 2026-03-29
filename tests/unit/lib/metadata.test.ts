import { describe, expect, it } from "vitest";

import {
  baseUrl,
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildLocalBusinessSchema,
  buildMetadata,
  buildProductSchema
} from "@/lib/metadata";

describe("buildMetadata", () => {
  it("creates canonical metadata from a route path", () => {
    const metadata = buildMetadata({
      title: "Products | John's Airsoft",
      description: "Product listing",
      path: "/collections/airsoft-replicas"
    });

    expect(metadata.title).toBe("Products | John's Airsoft");
    expect(metadata.alternates?.canonical?.toString()).toContain(
      "/collections/airsoft-replicas"
    );
  });

  it("supports images and robots directives", () => {
    const metadata = buildMetadata({
      title: "Cart | John's Airsoft",
      description: "Cart route",
      image: "/assets/2026/03/arrivals.webp",
      path: "/cart",
      robots: {
        index: false,
        follow: false
      }
    });
    const openGraphImages = Array.isArray(metadata.openGraph?.images)
      ? metadata.openGraph.images
      : metadata.openGraph?.images
        ? [metadata.openGraph.images]
        : [];
    const firstImage = openGraphImages[0];
    const firstImageUrl =
      typeof firstImage === "string" || firstImage instanceof URL
        ? firstImage.toString()
        : firstImage?.url?.toString();

    expect(firstImageUrl).toBe("http://localhost:3000/assets/2026/03/arrivals.webp");
    expect(metadata.robots).toEqual({
      index: false,
      follow: false
    });
  });
});

describe("buildBreadcrumbSchema", () => {
  it("creates breadcrumb schema positions", () => {
    const schema = buildBreadcrumbSchema([
      { name: "Home", href: "/" },
      { name: "Stores", href: "/stores" }
    ]);

    expect(schema.itemListElement).toHaveLength(2);
    expect(schema.itemListElement[1].position).toBe(2);
  });
});

describe("schema helpers", () => {
  it("creates product schema with absolute URLs", () => {
    const schema = buildProductSchema({
      name: "Umarex Glock 17 Gen5 GBB",
      description: "Flagship sidearm",
      sku: "UMX-G17G5-BLK",
      brand: "Umarex",
      image: "/assets/2026/01/lancer-lt-36bv14-gen-4-nebula-2-etu-blk-1.webp",
      path: "/products/umarex-glock-17-gen5-gbb",
      price: 10950,
      availability: "In stock"
    });

    expect(schema.image[0]).toBe(
      "http://localhost:3000/assets/2026/01/lancer-lt-36bv14-gen-4-nebula-2-etu-blk-1.webp"
    );
    expect(schema.offers.url).toBe(
      new URL("/products/umarex-glock-17-gen5-gbb", baseUrl).toString()
    );
  });

  it("creates local business and faq schemas", () => {
    const storeSchema = buildLocalBusinessSchema({
      name: "Manila Flagship",
      address: "123 Tactical Ave, Manila, Metro Manila",
      phone: "+63 2 8123 4567",
      hours: ["Mon-Sat: 10:00-19:00"],
      path: "/stores/manila-flagship"
    });
    const faqSchema = buildFaqSchema([
      {
        question: "Do you offer store pickup?",
        answer: "Yes, selected branches support pickup coordination."
      }
    ]);

    expect(storeSchema.address.streetAddress).toContain("Manila");
    expect(faqSchema.mainEntity[0].acceptedAnswer.text).toContain("pickup");
  });
});
