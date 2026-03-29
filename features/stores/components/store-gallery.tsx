import Image from "next/image";

import type { StoreImage } from "@/lib/commerce/types";

type StoreGalleryProps = {
  storeName: string;
  images: StoreImage[];
};

export function StoreGallery({ storeName, images }: StoreGalleryProps) {
  const [primary, ...secondary] = images;

  if (!primary) {
    return null;
  }

  return (
    <section
      aria-label={`${storeName} gallery`}
      className="surface-gradient grid gap-4 rounded-[var(--radius-lg)] border border-[var(--color-line)] p-4"
    >
      <div className="relative min-h-[18rem] overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-line)]">
        <Image
          src={primary.src}
          alt={primary.alt}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />
      </div>
      {secondary.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2">
          {secondary.map((image) => (
            <div
              key={image.src}
              className="relative min-h-[11rem] overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-line)]"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      ) : null}
    </section>
  );
}
