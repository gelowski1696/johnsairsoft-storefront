"use client";

import type { AnalyticsEventName } from "@/lib/analytics/events";

export function trackEvent(
  eventName: AnalyticsEventName,
  payload?: Record<string, unknown>
) {
  if (typeof window === "undefined") {
    return;
  }

  window.dispatchEvent(
    new CustomEvent("storefront:analytics", {
      detail: { eventName, payload }
    })
  );

  if (process.env.NODE_ENV !== "production") {
    console.info("[analytics]", eventName, payload ?? {});
  }
}
