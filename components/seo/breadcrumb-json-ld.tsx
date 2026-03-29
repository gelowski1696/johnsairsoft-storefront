import { buildBreadcrumbSchema } from "@/lib/metadata";

type BreadcrumbJsonLdProps = {
  items: Array<{ name: string; href: string }>;
};

export function BreadcrumbJsonLd({ items }: BreadcrumbJsonLdProps) {
  const schema = buildBreadcrumbSchema(items);

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
