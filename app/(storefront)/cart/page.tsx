import { CartShell } from "@/features/cart/components/cart-shell";
import { getCartPageData } from "@/lib/commerce/cart";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Cart | John's Airsoft",
  description: "Cart shell for the storefront MVP scaffold.",
  path: "/cart",
  robots: {
    index: false,
    follow: false
  }
});

export default async function CartPage() {
  const data = await getCartPageData();

  return <CartShell data={data} />;
}
