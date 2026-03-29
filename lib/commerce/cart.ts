import { mockCart, mockCartPageData } from "@/lib/commerce/mock-data";
import type { Cart, CartPageData } from "@/lib/commerce/types";

export async function getCart(): Promise<Cart> {
  return mockCart;
}

export async function getCartPageData(): Promise<CartPageData> {
  return mockCartPageData;
}
