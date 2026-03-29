import { mockAccountLandingData } from "@/lib/commerce/mock-data";
import type { AccountLandingData } from "@/lib/commerce/types";

export async function getAccountLandingData(): Promise<AccountLandingData> {
  return mockAccountLandingData;
}
