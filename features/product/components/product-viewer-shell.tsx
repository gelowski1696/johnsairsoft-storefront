"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useState, useSyncExternalStore } from "react";

import { AnalyticsButton } from "@/components/analytics/analytics-button";

const ProductViewerExperience = dynamic(
  () =>
    import("./product-viewer-experience").then(
      (module) => module.ProductViewerExperience
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex min-h-[24rem] items-center justify-center rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-surface)] px-6 text-center text-sm text-[var(--color-textMuted)]">
        Loading interactive viewer...
      </div>
    )
  }
);

type ProductViewerShellProps = {
  poster: string;
  posterAlt: string;
  modelUrl?: string;
};

export function ProductViewerShell({
  poster,
  posterAlt,
  modelUrl
}: ProductViewerShellProps) {
  const [isViewerLoaded, setIsViewerLoaded] = useState(false);
  const prefersReducedMotion = useSyncExternalStore(
    (callback) => {
      const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
      const handleChange = () => {
        callback();
        if (mediaQuery.matches) {
          setIsViewerLoaded(false);
        }
      };

      mediaQuery.addEventListener("change", handleChange);

      return () => mediaQuery.removeEventListener("change", handleChange);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => true
  );

  if (prefersReducedMotion || !modelUrl) {
    return (
      <PosterFallback
        description={
          prefersReducedMotion
            ? "Reduced motion is enabled, so the poster fallback stays active."
            : "A production-ready model is not available yet, so the poster fallback stays active."
        }
        poster={poster}
        posterAlt={posterAlt}
      />
    );
  }

  if (!isViewerLoaded) {
    return (
      <div className="space-y-4">
        <PosterFallback
          description="Open the optional 3D shell only when you want extra product context."
          poster={poster}
          posterAlt={posterAlt}
        />
        <AnalyticsButton
          type="button"
          onClick={() => setIsViewerLoaded(true)}
          className="rounded-full bg-[var(--color-accent)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--color-accentHover)]"
          eventName="viewer_3d_open"
          eventPayload={{ source: "pdp_media" }}
        >
          Load 3D viewer sample
        </AnalyticsButton>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <ProductViewerExperience
        modelUrl={modelUrl}
        posterAlt={posterAlt}
      />
      <AnalyticsButton
        type="button"
        onClick={() => setIsViewerLoaded(false)}
        className="rounded-full border border-[var(--color-line)] px-4 py-2 text-sm text-[var(--color-textMuted)] transition hover:border-[var(--color-accent)]"
      >
        Return to poster
      </AnalyticsButton>
    </div>
  );
}

type PosterFallbackProps = {
  poster: string;
  posterAlt: string;
  description: string;
};

function PosterFallback({ poster, posterAlt, description }: PosterFallbackProps) {
  return (
    <div className="space-y-4">
      <div className="relative min-h-[24rem] overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-line)]">
        <Image
          src={poster}
          alt={posterAlt}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[image:var(--color-imageScrimSoft)]" />
        <div className="absolute inset-0 bg-[image:var(--color-imageScrimStrong)]" />
        <div className="panel-overlay-strong absolute bottom-5 left-5 right-5 rounded-[var(--radius-md)] border border-[color:var(--color-softLine)] p-4">
          <p className="text-[0.65rem] uppercase tracking-[0.24em] text-[var(--color-accentAlt)]">
            Poster fallback
          </p>
          <p className="mt-2 text-sm leading-7 text-[var(--color-textMuted)]">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}
