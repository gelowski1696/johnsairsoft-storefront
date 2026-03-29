import { notFound } from "next/navigation";

import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";
import { JsonLd } from "@/components/seo/json-ld";
import { ProductTemplate } from "@/features/product/components/product-template";
import { getProductBySlug, getProductPageData } from "@/lib/commerce/products";
import { buildMetadata, buildProductSchema } from "@/lib/metadata";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  return buildMetadata({
    title: `${product?.name ?? "Product"} | John's Airsoft`,
    description:
      product?.description ?? "Product detail shell for John's Airsoft.",
    image: product?.image,
    path: `/products/${slug}`
  });
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const productPageData = await getProductPageData(slug);

  if (!productPageData) {
    notFound();
  }

  const { product } = productPageData;
  const breadcrumbItems = [
    { name: "Home", href: "/" },
    { name: "Collections", href: "/collections" },
    {
      name: product.category,
      href: `/collections/${product.breadcrumbCollectionSlug}`
    },
    { name: product.name, href: `/products/${product.slug}` }
  ];

  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbItems} />
      <JsonLd
        data={buildProductSchema({
          name: product.name,
          description: product.description,
          sku: product.sku,
          brand: product.brand,
          image: product.image,
          path: `/products/${product.slug}`,
          price: product.price,
          availability: product.availability
        })}
      />
      <ProductTemplate data={productPageData} />
    </>
  );
}
