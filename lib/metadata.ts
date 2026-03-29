import type { Metadata } from "next";

type MetadataInput = {
  title: string;
  description: string;
  image?: string;
  path?: string;
  robots?: Metadata["robots"];
};

export const siteName = process.env.NEXT_PUBLIC_SITE_NAME ?? "John's Airsoft";
export const baseUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
);

export function buildMetadata({
  title,
  description,
  image,
  path = "/",
  robots
}: MetadataInput): Metadata {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const url = new URL(normalizedPath, baseUrl);
  const imageUrl = image ? new URL(image, baseUrl) : undefined;

  return {
    metadataBase: baseUrl,
    title,
    description,
    alternates: {
      canonical: url
    },
    openGraph: {
      title,
      description,
      url,
      siteName,
      type: "website",
      images: imageUrl ? [{ url: imageUrl }] : undefined
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: imageUrl ? [imageUrl] : undefined
    },
    robots
  };
}

export type BreadcrumbItem = {
  name: string;
  href: string;
};

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: new URL(item.href, baseUrl).toString()
    }))
  };
}

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: `${siteName} / Vincent's Hobby Shop`,
    url: baseUrl.toString(),
    email: process.env.NEXT_PUBLIC_SUPPORT_EMAIL ?? "support@johnsairsoft.test",
    sameAs: [new URL("/stores", baseUrl).toString()]
  };
}

type ProductSchemaInput = {
  name: string;
  description: string;
  sku: string;
  brand: string;
  image: string;
  path: string;
  price: number;
  availability: string;
  currency?: string;
};

export function buildProductSchema({
  name,
  description,
  sku,
  brand,
  image,
  path,
  price,
  availability,
  currency = process.env.NEXT_PUBLIC_CURRENCY ?? "PHP"
}: ProductSchemaInput) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name,
    description,
    sku,
    brand: {
      "@type": "Brand",
      name: brand
    },
    image: [new URL(image, baseUrl).toString()],
    url: new URL(path, baseUrl).toString(),
    offers: {
      "@type": "Offer",
      priceCurrency: currency,
      price,
      availability: mapAvailabilityToSchema(availability),
      url: new URL(path, baseUrl).toString()
    }
  };
}

type LocalBusinessInput = {
  name: string;
  address: string;
  phone: string;
  hours: string[];
  path: string;
};

export function buildLocalBusinessSchema({
  name,
  address,
  phone,
  hours,
  path
}: LocalBusinessInput) {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name,
    url: new URL(path, baseUrl).toString(),
    address: {
      "@type": "PostalAddress",
      streetAddress: address
    },
    telephone: phone,
    openingHours: hours
  };
}

export function buildFaqSchema(
  items: ReadonlyArray<{ question: string; answer: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer
      }
    }))
  };
}

function mapAvailabilityToSchema(availability: string): string {
  const normalizedAvailability = availability.toLowerCase();

  if (normalizedAvailability.includes("pre-order")) {
    return "https://schema.org/PreOrder";
  }

  if (normalizedAvailability.includes("limited")) {
    return "https://schema.org/LimitedAvailability";
  }

  if (normalizedAvailability.includes("in stock")) {
    return "https://schema.org/InStock";
  }

  return "https://schema.org/InStock";
}
