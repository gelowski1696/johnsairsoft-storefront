import { AccountShell } from "@/features/account/components/account-shell";
import { getAccountLandingData } from "@/lib/commerce/account";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Account | John's Airsoft",
  description: "Account route shell reserved for a later MVP phase.",
  path: "/account",
  robots: {
    index: false,
    follow: false
  }
});

export default async function AccountPage() {
  const data = await getAccountLandingData();

  return <AccountShell data={data} />;
}
