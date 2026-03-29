"use client";

import type { FormHTMLAttributes, ReactNode } from "react";

import type { AnalyticsEventName } from "@/lib/analytics/events";
import { trackEvent } from "@/lib/analytics/track";

type AnalyticsFormProps = FormHTMLAttributes<HTMLFormElement> & {
  children: ReactNode;
  eventName?: AnalyticsEventName;
  eventPayload?: Record<string, unknown>;
};

export function AnalyticsForm({
  children,
  eventName,
  eventPayload,
  onSubmit,
  ...formProps
}: AnalyticsFormProps) {
  return (
    <form
      {...formProps}
      onSubmit={(event) => {
        if (eventName) {
          trackEvent(eventName, eventPayload);
        }
        onSubmit?.(event);
      }}
    >
      {children}
    </form>
  );
}
