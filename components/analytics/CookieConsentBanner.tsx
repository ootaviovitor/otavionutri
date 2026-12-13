"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { siteConfig } from "@/lib/config/site";
import {
  getAnalyticsConsent,
  OPEN_COOKIE_PREFERENCES_EVENT,
  setAnalyticsConsent,
  type AnalyticsConsentState,
} from "@/lib/analytics/consent";

/**
 * Non-blocking LGPD cookie and analytics preference banner.
 */
export function CookieConsentBanner() {
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [currentChoice, setCurrentChoice] =
    useState<AnalyticsConsentState>("unset");

  useEffect(() => {
    const stored = getAnalyticsConsent();
    setCurrentChoice(stored);
    setVisible(stored === "unset");
    setMounted(true);

    const handleOpenPreferences = () => {
      setCurrentChoice(getAnalyticsConsent());
      setVisible(true);
    };

    window.addEventListener(
      OPEN_COOKIE_PREFERENCES_EVENT,
      handleOpenPreferences
    );
    return () => {
      window.removeEventListener(
        OPEN_COOKIE_PREFERENCES_EVENT,
        handleOpenPreferences
      );
    };
  }, []);

  if (!mounted || !visible) {
    return null;
  }

  function handleDecision(status: "granted" | "denied") {
    setAnalyticsConsent(status);
    setCurrentChoice(status);
    setVisible(false);
  }

  return (
    <aside
      className="cookie-banner"
      role="region"
      aria-label="Preferências de cookies e privacidade"
    >
      <div className="cookie-banner__content">
        <p className="cookie-banner__title">Privacidade e análise de navegação</p>
        <p className="cookie-banner__text">
          Utilizamos métricas anônimas de navegação apenas com o seu consentimento
          para aprimorar a experiência da página. Nenhum dado pessoal é coletado
          sem autorização.{" "}
          <Link href={siteConfig.privacy.path} className="cookie-banner__link">
            Política de Privacidade
          </Link>
          .
        </p>
        {currentChoice !== "unset" ? (
          <p className="cookie-banner__status">
            Preferência atual:{" "}
            <strong>
              {currentChoice === "granted"
                ? "Análises ativadas"
                : "Apenas essenciais"}
            </strong>
          </p>
        ) : null}
      </div>

      <div className="cookie-banner__actions">
        <button
          type="button"
          className="btn btn--ghost cookie-banner__btn"
          onClick={() => handleDecision("denied")}
        >
          Recusar
        </button>
        <button
          type="button"
          className="btn btn--secondary cookie-banner__btn"
          onClick={() => handleDecision("granted")}
        >
          Aceitar análises
        </button>
      </div>
    </aside>
  );
}
