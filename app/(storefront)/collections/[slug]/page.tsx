import { notFound } from "next/navigation";

import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";
import { CollectionTemplate } from "@/features/catalog/components/collection-template";
import { normalizeCatalogSort } from "@/lib/commerce/catalog";
import {
  getCollectionBySlug,
  getCollectionPageData,
  getCollections
} from "@/lib/commerce/collections";
import { buildMetadata } from "@/lib/metadata";
import {
  getPositiveIntParam,
  getSearchParamArray,
  getSearchParamString
} from "@/lib/utils/search-params";

type CollectionPageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateStaticParams() {
  const collections = await getCollections();

  return collections.map((collection) => ({ slug: collection.slug }));
}

export async function generateMetadata({ params }: CollectionPageProps) {
  const { slug } = await params;
  const collection = await getCollectionBySlug(slug);

  if (!collection) {
    return buildMetadata({
      title: "Collection not found | John's Airsoft",
      description: "Collection shell not found.",
      path: `/collections/${slug}`
    });
  }

  return buildMetadata({
    title: `${collection.name} | John's Airsoft`,
    description: collection.description,
    path: `/collections/${collection.slug}`
  });
}

export default async function CollectionPage({
  params,
  searchParams
}: CollectionPageProps) {
  const { slug } = await params;
  const resolvedSearchParams = await searchParams;
  const collectionData = await getCollectionPageData(slug, {
    page: getPositiveIntParam(resolvedSearchParams.page),
    sort: normalizeCatalogSort(
      getSearchParamString(resolvedSearchParams.sort) || undefined
    ),
    filters: {
      subcategory: getSearchParamArray(resolvedSearchParams.subcategory),
      brand: getSearchParamArray(resolvedSearchParams.brand),
      availability: getSearchParamArray(resolvedSearchParams.availability)
    }
  });

  if (!collectionData) {
    notFound();
  }

  return (
    <>
      <BreadcrumbJsonLd
        items={collectionData.collection.breadcrumbs.map((item) => ({
          name: item.label,
          href: item.href
        }))}
      />
      <CollectionTemplate
        pathname={`/collections/${collectionData.collection.slug}`}
        data={collectionData}
      />
    </>
  );
}
