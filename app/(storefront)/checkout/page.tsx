import { CheckoutShell } from "@/features/checkout/components/checkout-shell";
import { getCheckoutPageData } from "@/lib/commerce/checkout";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Checkout | John's Airsoft",
  description: "Checkout shell for the storefront MVP scaffold.",
  path: "/checkout",
  robots: {
    index: false,
    follow: false
  }
});

export default async function CheckoutPage() {
  const data = await getCheckoutPageData();

  return <CheckoutShell data={data} />;
}
