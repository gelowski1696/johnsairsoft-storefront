"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useState, useSyncExternalStore } from "react";

import { AnalyticsButton } from "@/components/analytics/analytics-button";
import type { HomeHeroMedia } from "@/lib/commerce/types";

const HeroScene = dynamic(
  () => import("./hero-scene").then((module) => module.HeroScene),
  {
    ssr: false,
    loading: () => (
      <div className="flex min-h-[28rem] items-center justify-center rounded-[var(--radius-xl)] border border-[var(--color-line)] bg-[var(--color-surface)] px-6 text-center text-sm text-[var(--color-textMuted)]">
        Loading interactive preview shell...
      </div>
    )
  }
);

type HeroMediaShellProps = {
  media: HomeHeroMedia;
};

export function HeroMediaShell({ media }: HeroMediaShellProps) {
  const [showEnhancedPreview, setShowEnhancedPreview] = useState(false);
  const prefersReducedMotion = useSyncExternalStore(
    (callback) => {
      const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
      const handleChange = () => {
        if (mediaQuery.matches) {
          setShowEnhancedPreview(false);
        }
        callback();
      };

      mediaQuery.addEventListener("change", handleChange);

      return () => {
        mediaQuery.removeEventListener("change", handleChange);
      };
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => true
  );

  const canEnhance = media.supports3d && !prefersReducedMotion;

  return (
    <section
      aria-label="Hero media"
      className="space-y-4 rounded-[var(--radius-xl)] border border-[var(--color-line)] bg-[linear-gradient(145deg,rgba(18,22,28,0.98),rgba(10,12,16,0.92))] p-4 shadow-[var(--shadow-elevated)]"
    >
      {showEnhancedPreview && canEnhance ? (
        <HeroScene
          posterAlt={media.posterAlt}
          posterImage={media.posterImage}
        />
      ) : (
        <div className="space-y-4">
          <div className="relative min-h-[28rem] overflow-hidden rounded-[calc(var(--radius-xl)-4px)] border border-[var(--color-line)]">
            <Image
              src={media.posterImage}
              alt={media.posterAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(11,13,16,0.1),rgba(11,13,16,0.62))]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(184,153,85,0.24),transparent_30%),linear-gradient(180deg,transparent,rgba(11,13,16,0.78))]" />
            <div className="absolute left-5 top-5 rounded-full border border-[var(--color-accentAlt)]/50 bg-[rgba(12,15,20,0.78)] px-3 py-1 text-[0.65rem] uppercase tracking-[0.24em] text-[var(--color-accentAlt)]">
              {media.eyebrow}
            </div>
            <div className="absolute bottom-5 left-5 right-5 grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
              <div className="space-y-2">
                <p className="text-sm text-[var(--color-textMuted)]">{media.kicker}</p>
                <p className="max-w-md text-sm leading-7 text-[var(--color-textMuted)]">
                  {media.availabilityNote}
                </p>
              </div>
              <div className="rounded-[var(--radius-md)] border border-white/10 bg-[rgba(12,15,20,0.82)] px-4 py-3 text-sm text-[var(--color-textMuted)]">
                Poster fallback active
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {canEnhance ? (
              <AnalyticsButton
                type="button"
                onClick={() => setShowEnhancedPreview(true)}
                className="rounded-full bg-[var(--color-accent)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--color-accentHover)]"
                eventName="viewer_3d_open"
                eventPayload={{ source: "home_hero" }}
              >
                {media.enhancementLabel}
              </AnalyticsButton>
            ) : null}
            <p className="text-sm text-[var(--color-textMuted)]">
              {prefersReducedMotion
                ? "Reduced motion is enabled, so the poster fallback stays active."
                : media.enhancementDescription}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
