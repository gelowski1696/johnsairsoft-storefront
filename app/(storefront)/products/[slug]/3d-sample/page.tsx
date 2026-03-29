import { notFound } from "next/navigation";

import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";
import { Product3dSample } from "@/features/product/components/product-3d-sample";
import { getProductBySlug } from "@/lib/commerce/products";
import { buildMetadata } from "@/lib/metadata";

type Product3dSamplePageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params
}: Product3dSamplePageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  return buildMetadata({
    title: `${product?.name ?? "Product"} 3D sample | John's Airsoft`,
    description:
      product?.supports3d
        ? `Interactive 3D sample page for ${product.name}.`
        : "3D sample page.",
    image: product?.modelPoster ?? product?.image,
    path: `/products/${slug}/3d-sample`,
    robots: {
      index: false,
      follow: true
    }
  });
}

export default async function Product3dSamplePage({
  params
}: Product3dSamplePageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  const hasViewerMedia = product?.mediaGallery.some(
    (item) => item.kind === "viewer3d" && Boolean(item.modelUrl)
  );

  if (!product || !product.supports3d || !hasViewerMedia) {
    notFound();
  }

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", href: "/" },
          { name: product.name, href: `/products/${product.slug}` },
          { name: "3D sample", href: `/products/${product.slug}/3d-sample` }
        ]}
      />
      <Product3dSample product={product} />
    </>
  );
}
