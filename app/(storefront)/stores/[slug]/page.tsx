import { notFound } from "next/navigation";

import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";
import { JsonLd } from "@/components/seo/json-ld";
import { StoreDetailTemplate } from "@/features/stores/components/store-detail-template";
import { getStoreBySlug, getStores } from "@/lib/commerce/stores";
import { buildLocalBusinessSchema, buildMetadata } from "@/lib/metadata";

type StorePageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const stores = await getStores();

  return stores.map((store) => ({ slug: store.slug }));
}

export async function generateMetadata({ params }: StorePageProps) {
  const { slug } = await params;
  const store = await getStoreBySlug(slug);

  return buildMetadata({
    title: `${store?.name ?? "Store"} | John's Airsoft`,
    description:
      store?.address ?? "Store detail shell for John's Airsoft.",
    path: `/stores/${slug}`
  });
}

export default async function StorePage({ params }: StorePageProps) {
  const { slug } = await params;
  const store = await getStoreBySlug(slug);

  if (!store) {
    notFound();
  }

  const breadcrumbItems = [
    { name: "Home", href: "/" },
    { name: "Stores", href: "/stores" },
    { name: store.name, href: `/stores/${store.slug}` }
  ];

  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbItems} />
      <JsonLd
        data={buildLocalBusinessSchema({
          name: store.name,
          address: store.address,
          phone: store.phone,
          hours: store.hours,
          path: `/stores/${store.slug}`
        })}
      />
      <StoreDetailTemplate store={store} />
    </>
  );
}
