"use client";

import { openCookiePreferences } from "@/lib/analytics/consent";

/**
 * Footer trigger to reopen LGPD analytics/cookie preferences at any time.
 */
export function CookiePreferencesButton() {
  return (
    <button
      type="button"
      className="footer-link footer-link--button"
      onClick={openCookiePreferences}
    >
      Preferências de cookies
    </button>
  );
}
