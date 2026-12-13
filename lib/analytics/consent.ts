"use client";

import { siteConfig } from "@/lib/config/site";

export type AnalyticsConsentState = "unset" | "granted" | "denied";

interface StoredConsent {
  status: "granted" | "denied";
  policyVersion: string;
  updatedAt: string;
}

const CONSENT_STORAGE_KEY = "otavio_nutri_analytics_consent";
export const CONSENT_CHANGED_EVENT = "otavio:analytics-consent-changed";
export const OPEN_COOKIE_PREFERENCES_EVENT = "otavio:open-cookie-preferences";

/**
 * Reads the persisted LGPD analytics consent state from localStorage.
 */
export function getAnalyticsConsent(): AnalyticsConsentState {
  if (typeof window === "undefined") return "unset";

  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return "unset";

    const parsed = JSON.parse(raw) as Partial<StoredConsent>;
    if (
      parsed.status === "granted" ||
      parsed.status === "denied"
    ) {
      return parsed.status;
    }
    return "unset";
  } catch {
    return "unset";
  }
}

/**
 * Persists the user's analytics consent choice and notifies listeners.
 */
export function setAnalyticsConsent(status: "granted" | "denied"): void {
  if (typeof window === "undefined") return;

  const payload: StoredConsent = {
    status,
    policyVersion: siteConfig.privacy.version,
    updatedAt: new Date().toISOString(),
  };

  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage failures in restricted browsing contexts.
  }

  window.dispatchEvent(
    new CustomEvent(CONSENT_CHANGED_EVENT, { detail: { status } })
  );
}

/**
 * Requests opening the cookie consent preferences banner from anywhere in the UI.
 */
export function openCookiePreferences(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(OPEN_COOKIE_PREFERENCES_EVENT));
}
