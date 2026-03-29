"use client";

import Image from "next/image";
import { useState } from "react";

import { ProductViewerShell } from "@/features/product/components/product-viewer-shell";
import type { ProductMediaItem } from "@/lib/commerce/types";

type ProductMediaGalleryProps = {
  items: ProductMediaItem[];
};

export function ProductMediaGallery({ items }: ProductMediaGalleryProps) {
  const [activeItemId, setActiveItemId] = useState(items[0]?.id);
  const activeItem =
    items.find((item) => item.id === activeItemId) ?? items[0] ?? null;

  if (!activeItem) {
    return null;
  }

  return (
    <div className="space-y-4">
      <div className="rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[linear-gradient(160deg,rgba(18,22,28,0.98),rgba(10,12,16,0.94))] p-4 shadow-[var(--shadow-elevated)]">
        {activeItem.kind === "image" ? (
          <div className="relative min-h-[26rem] overflow-hidden rounded-[calc(var(--radius-lg)-4px)] border border-[var(--color-line)]">
            <Image
              src={activeItem.src}
              alt={activeItem.alt}
              fill
              priority={activeItem.id === items[0]?.id}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.14),rgba(0,0,0,0.24))]" />
          </div>
        ) : (
          <ProductViewerShell
            poster={activeItem.poster}
            posterAlt={activeItem.posterAlt}
            modelUrl={activeItem.modelUrl}
          />
        )}
      </div>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {items.map((item) => {
          const isActive = item.id === activeItem.id;
          const backgroundImage =
            item.kind === "image" ? item.src : item.poster;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveItemId(item.id)}
              aria-pressed={isActive}
              aria-label={`Show ${item.label}`}
              className={`overflow-hidden rounded-[var(--radius-md)] border text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] ${
                isActive
                  ? "border-[var(--color-accentAlt)] bg-[rgba(184,153,85,0.08)]"
                  : "border-[var(--color-line)] bg-[var(--color-surface)] hover:border-[var(--color-accent)]"
              }`}
            >
              <div className="relative aspect-[4/3]">
                <Image
                  src={backgroundImage}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 50vw, 25vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.12),rgba(0,0,0,0.26))]" />
              </div>
              <div className="space-y-1 p-3">
                <p className="font-heading text-base text-[var(--color-text)]">
                  {item.label}
                </p>
                <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-textMuted)]">
                  {item.kind === "viewer3d" ? "Optional 3D" : "Photo"}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
