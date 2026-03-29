import { describe, expect, it } from "vitest";

import { getAccountLandingData } from "@/lib/commerce/account";
import { getCartPageData } from "@/lib/commerce/cart";
import { getCheckoutPageData } from "@/lib/commerce/checkout";

describe("cart and checkout adapters", () => {
  it("returns a cart page payload with support content", async () => {
    const data = await getCartPageData();

    expect(data.cart.lines.length).toBeGreaterThan(0);
    expect(data.cart.totalQuantity).toBeGreaterThan(0);
    expect(data.supportItems.length).toBeGreaterThan(0);
  });

  it("returns a checkout shell payload with section data", async () => {
    const data = await getCheckoutPageData();

    expect(data.summary.addressFields.length).toBeGreaterThan(0);
    expect(data.summary.shippingOptions.length).toBeGreaterThan(0);
    expect(data.summary.paymentOptions.length).toBeGreaterThan(0);
  });
});

describe("account adapter", () => {
  it("returns account landing shortcuts and support items", async () => {
    const data = await getAccountLandingData();

    expect(data.shortcuts.length).toBeGreaterThan(0);
    expect(data.supportItems.length).toBeGreaterThan(0);
  });
});
