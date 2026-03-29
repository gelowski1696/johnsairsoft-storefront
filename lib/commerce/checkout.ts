import {
  commerceSupportItems,
  mockCheckout
} from "@/lib/commerce/mock-data";
import type {
  CheckoutPageData,
  CheckoutSummary
} from "@/lib/commerce/types";

export async function getCheckoutSummary(): Promise<CheckoutSummary> {
  return mockCheckout;
}

export async function getCheckoutPageData(): Promise<CheckoutPageData> {
  return {
    summary: mockCheckout,
    supportItems: commerceSupportItems
  };
}
