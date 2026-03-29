"use client";

import Link, { type LinkProps } from "next/link";
import type { ReactNode } from "react";

import type { AnalyticsEventName } from "@/lib/analytics/events";
import { trackEvent } from "@/lib/analytics/track";

type AnalyticsLinkProps = LinkProps & {
  children: ReactNode;
  className?: string;
  eventName?: AnalyticsEventName;
  eventPayload?: Record<string, unknown>;
  ariaLabel?: string;
};

export function AnalyticsLink({
  children,
  className,
  eventName,
  eventPayload,
  ariaLabel,
  ...linkProps
}: AnalyticsLinkProps) {
  return (
    <Link
      {...linkProps}
      aria-label={ariaLabel}
      className={className}
      onClick={() => {
        if (eventName) {
          trackEvent(eventName, eventPayload);
        }
      }}
    >
      {children}
    </Link>
  );
}
