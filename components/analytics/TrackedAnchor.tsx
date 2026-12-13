"use client";

import type { AnchorHTMLAttributes, ReactNode } from "react";
import { trackEvent, type AnalyticsEvent } from "@/lib/analytics/track";

interface TrackedAnchorProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  analyticsEvent: AnalyticsEvent;
  children: ReactNode;
}

/**
 * Anchor element that dispatches a typed analytics event on click while
 * allowing parent sections to remain Server Components.
 */
export function TrackedAnchor({
  analyticsEvent,
  onClick,
  children,
  ...rest
}: TrackedAnchorProps) {
  return (
    <a
      {...rest}
      onClick={(event) => {
        trackEvent(analyticsEvent);
        onClick?.(event);
      }}
    >
      {children}
    </a>
  );
}
