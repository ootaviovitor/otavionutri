"use client";

import { siteConfig } from "@/lib/config/site";
import { getAnalyticsConsent } from "@/lib/analytics/consent";

export type WhatsAppCtaLocation =
  | "hero"
  | "header"
  | "header_mobile"
  | "sticky_mobile"
  | "final_cta"
  | "footer"
  | "start2027_hero"
  | "start2027_offer"
  | "start2027_final_cta";

export type PreConsultationCtaLocation = "hero" | "section";

export type AnalyticsEvent =
  | { name: "page_view"; path: string }
  | { name: "cta_whatsapp_click"; location: WhatsAppCtaLocation }
  | {
      name: "cta_checkout_click";
      campaign: "start-2027";
      location: "offer" | "final_cta";
    }
  | { name: "checkout_form_ready"; campaign: "start-2027" }
  | { name: "checkout_confirm_attempt"; campaign: "start-2027" }
  | { name: "cta_pre_consultation_click"; location: PreConsultationCtaLocation }
  | { name: "typebot_open" }
  | { name: "typebot_complete" }
  | {
      name: "newsletter_subscribe";
      email_channel: boolean;
      whatsapp_channel: boolean;
    }
  | { name: "outbound_social_click"; network: "instagram" }
  | { name: "cta_phone_click"; location: "footer" | "contact" }
  // Home — narrativa de movimento "O Fio da Consulta"
  | { name: "gate_complete" }
  | { name: "gate_return" }
  | { name: "section_reach"; section: string }
  | { name: "scroll_depth"; percent: 25 | 50 | 75 | 100 }
  | { name: "thread_complete" }
  | { name: "portal_tab_change"; tab: string }
  | { name: "journey_reach"; step: string }
  | { name: "faq_open"; item: string };

export const ANALYTICS_EVENT_NAME = "otavio:analytics";

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Dispatches an analytics event only when LGPD analytics consent is granted.
 * Never attaches PII (e.g. email, phone, free-text inputs).
 */
export function trackEvent(event: AnalyticsEvent): void {
  if (typeof window === "undefined") return;
  if (getAnalyticsConsent() !== "granted") return;

  const { name, ...params } = event;

  // Bootstrap gtag queue when GA4 is configured so events triggered right after
  // consent grant are never dropped while gtag.js finishes loading.
  if (siteConfig.analytics.gaMeasurementId && typeof window.gtag !== "function") {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtagProxy() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer?.push(arguments as unknown as Record<string, unknown>);
    };
  }

  if (typeof window.gtag === "function") {
    window.gtag("event", name, params);
  }

  if (siteConfig.analytics.gtmId && Array.isArray(window.dataLayer)) {
    window.dataLayer.push({ event: name, ...params });
  }

  window.dispatchEvent(
    new CustomEvent(ANALYTICS_EVENT_NAME, {
      detail: { name, params },
    })
  );
}
