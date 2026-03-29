"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";

import type { AnalyticsEventName } from "@/lib/analytics/events";
import { trackEvent } from "@/lib/analytics/track";

type AnalyticsButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  eventName?: AnalyticsEventName;
  eventPayload?: Record<string, unknown>;
};

export function AnalyticsButton({
  children,
  eventName,
  eventPayload,
  onClick,
  ...buttonProps
}: AnalyticsButtonProps) {
  return (
    <button
      {...buttonProps}
      onClick={(event) => {
        if (eventName) {
          trackEvent(eventName, eventPayload);
        }
        onClick?.(event);
      }}
    >
      {children}
    </button>
  );
}
