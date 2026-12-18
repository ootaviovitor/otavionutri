"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";
import { siteConfig } from "@/lib/config/site";
import {
  CONSENT_CHANGED_EVENT,
  getAnalyticsConsent,
  type AnalyticsConsentState,
} from "@/lib/analytics/consent";
import { trackEvent } from "@/lib/analytics/track";

/**
 * Loads third-party analytics scripts and dispatches page_view events
 * strictly after explicit LGPD consent is granted.
 */
export function AnalyticsScripts() {
  const pathname = usePathname();
  const [consent, setConsent] = useState<AnalyticsConsentState>("unset");
  const lastTrackedPathRef = useRef<string | null>(null);

  useEffect(() => {
    setConsent(getAnalyticsConsent());

    const handleConsentChange = () => {
      setConsent(getAnalyticsConsent());
    };

    window.addEventListener(CONSENT_CHANGED_EVENT, handleConsentChange);
    return () => {
      window.removeEventListener(CONSENT_CHANGED_EVENT, handleConsentChange);
    };
  }, []);

  useEffect(() => {
    if (consent !== "granted") return;
    if (lastTrackedPathRef.current === pathname) return;

    lastTrackedPathRef.current = pathname;
    trackEvent({ name: "page_view", path: pathname || "/" });
  }, [consent, pathname]);

  if (consent !== "granted") {
    return null;
  }

  const { gaMeasurementId, gtmId } = siteConfig.analytics;

  return (
    <>
      {gaMeasurementId ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaMeasurementId)}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              window.gtag = window.gtag || function(){window.dataLayer.push(arguments);};
              window.gtag('js', new Date());
              window.gtag('config', ${JSON.stringify(gaMeasurementId)}, {
                anonymize_ip: true,
                send_page_view: false
              });
            `}
          </Script>
        </>
      ) : null}

      {gtmId ? (
        <Script id="gtm-init" strategy="afterInteractive">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer',${JSON.stringify(gtmId)});
          `}
        </Script>
      ) : null}
    </>
  );
}
