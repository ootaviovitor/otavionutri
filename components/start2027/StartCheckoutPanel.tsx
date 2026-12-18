"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { trackEvent } from "@/lib/analytics/track";
import { TrackedAnchor } from "@/components/analytics/TrackedAnchor";
import { ArrowUpRightIcon, ChevronDownIcon } from "@/components/ui/Icons";

export const START2027_OPEN_CHECKOUT_EVENT = "otavio:start2027-open-checkout";

const STRIPE_DAHLIA_SCRIPT_URL = "https://js.stripe.com/dahlia/stripe.js";

interface StripeEmbeddedFormInstance {
  mount: (selectorOrElement: string | HTMLElement) => void;
  unmount?: () => void;
  destroy?: () => void;
  on: (event: "confirm", handler: (event: unknown) => void | Promise<void>) => void;
}

interface StripeCheckoutActionsResult {
  type: "success" | "error";
  actions: {
    confirm: (options: { formConfirmEvent: unknown }) => Promise<unknown>;
  };
  error?: { message?: string };
}

interface StripeCheckoutFormSdk {
  createForm: (options?: { layout?: "expanded" | "compact" }) => StripeEmbeddedFormInstance;
  loadActions: () => Promise<StripeCheckoutActionsResult>;
}

interface StripeDahliaInstance {
  initCheckoutFormSdk: (options: {
    clientSecret: string | Promise<string>;
    appearance?: Record<string, unknown>;
  }) => StripeCheckoutFormSdk;
}

type StripeConstructor = (publishableKey: string) => StripeDahliaInstance;

declare global {
  interface Window {
    Stripe?: StripeConstructor;
  }
}

function loadStripeDahlia(): Promise<StripeConstructor> {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("Checkout disponível apenas no navegador."));
  }

  if (typeof window.Stripe === "function") {
    return Promise.resolve(window.Stripe);
  }

  return new Promise((resolve, reject) => {
    const existingScript = document.querySelector<HTMLScriptElement>(
      `script[src="${STRIPE_DAHLIA_SCRIPT_URL}"]`
    );

    const timeoutId = window.setTimeout(() => {
      reject(new Error("Tempo esgotado ao carregar o formulário seguro da Stripe."));
    }, 15000);

    const handleLoad = () => {
      window.clearTimeout(timeoutId);
      if (typeof window.Stripe === "function") {
        resolve(window.Stripe);
      } else {
        reject(new Error("SDK Stripe Dahlia indisponível após carregamento."));
      }
    };

    const handleError = () => {
      window.clearTimeout(timeoutId);
      reject(new Error("Não foi possível carregar o script de pagamento da Stripe."));
    };

    if (existingScript) {
      existingScript.addEventListener("load", handleLoad, { once: true });
      existingScript.addEventListener("error", handleError, { once: true });
      return;
    }

    const script = document.createElement("script");
    script.src = STRIPE_DAHLIA_SCRIPT_URL;
    script.async = true;
    script.addEventListener("load", handleLoad, { once: true });
    script.addEventListener("error", handleError, { once: true });
    document.head.appendChild(script);
  });
}

interface StartCheckoutPanelProps {
  publishableKey: string;
  priceDisplay: string | null;
  installmentsDisplay: string | null;
  installmentsNote: string;
  enrollmentRule: string;
  startDateShort: string;
  limitedSpotsLabel: string;
  enrollmentDeadlineShort: string;
  whatsappUrl: string;
  checkoutCtaLabel: string;
  checkoutCloseLabel: string;
  checkoutExpandedHint: string;
  whatsappCtaLabel: string;
  stripeSecurityNote: string;
}

export function StartCheckoutPanel({
  publishableKey,
  priceDisplay,
  installmentsDisplay,
  installmentsNote,
  enrollmentRule,
  startDateShort,
  limitedSpotsLabel,
  enrollmentDeadlineShort,
  whatsappUrl,
  checkoutCtaLabel,
  checkoutCloseLabel,
  checkoutExpandedHint,
  whatsappCtaLabel,
  stripeSecurityNote,
}: StartCheckoutPanelProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "ready" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [mountNonce, setMountNonce] = useState(0);

  const panelId = useId();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const clientSecretRef = useRef<string | null>(null);

  const openCheckout = useCallback((source: "offer" | "external") => {
    if (source === "offer") {
      trackEvent({
        name: "cta_checkout_click",
        campaign: "start-2027",
        location: "offer",
      });
    }
    setIsExpanded(true);
  }, []);

  useEffect(() => {
    const handleExternalOpen = () => {
      openCheckout("external");
    };

    window.addEventListener(START2027_OPEN_CHECKOUT_EVENT, handleExternalOpen);
    return () => {
      window.removeEventListener(START2027_OPEN_CHECKOUT_EVENT, handleExternalOpen);
    };
  }, [openCheckout]);

  useEffect(() => {
    if (!isExpanded) return;

    let cancelled = false;
    let formInstance: StripeEmbeddedFormInstance | null = null;
    const containerEl = containerRef.current;

    async function mountCheckoutForm() {
      if (!containerEl) return;

      setStatus("loading");
      setErrorMessage(null);

      try {
        const stripeFactory = await loadStripeDahlia();
        if (cancelled) return;

        let clientSecret = clientSecretRef.current;
        if (!clientSecret) {
          const response = await fetch("/api/create-checkout-session", {
            method: "POST",
          });
          const payload = (await response.json().catch(() => null)) as {
            client_secret?: string;
            error?: string;
          } | null;

          if (!response.ok || !payload?.client_secret) {
            throw new Error(
              payload?.error ||
                "Não foi possível inicializar o checkout agora. Tente novamente."
            );
          }

          clientSecret = payload.client_secret;
          clientSecretRef.current = clientSecret;
        }

        if (cancelled) return;

        const stripe = stripeFactory(publishableKey);
        const appearance = {
          theme: "stripe",
          labels: "floating",
          inputs: "spaced",
          variables: {
            borderRadius: "4px",
            colorBackground: "#ffffff",
            colorDanger: "#a62c22",
            colorPrimary: "#7d511d",
            colorSuccess: "#1b653d",
            colorText: "#111114",
            fontFamily: "Inter, system-ui, sans-serif",
            fontSizeBase: "16px",
            spacingUnit: "4px",
          },
        };

        const checkout = stripe.initCheckoutFormSdk({
          clientSecret,
          appearance,
        });

        containerEl.innerHTML = "";
        const form = checkout.createForm({ layout: "expanded" });
        formInstance = form;
        form.mount(containerEl);

        const loadActionsResult = await checkout.loadActions();
        if (cancelled) return;

        if (loadActionsResult.type !== "success") {
          throw new Error(
            loadActionsResult.error?.message ||
              "Não foi possível habilitar a confirmação do pagamento."
          );
        }

        form.on("confirm", async (event) => {
          trackEvent({
            name: "checkout_confirm_attempt",
            campaign: "start-2027",
          });

          try {
            await loadActionsResult.actions.confirm({ formConfirmEvent: event });
          } catch (confirmError) {
            console.error("Payment confirmation error:", confirmError);
            if (!cancelled) {
              setErrorMessage(
                "Não foi possível concluir a confirmação. Confira seus dados ou tente novamente."
              );
            }
          }
        });

        setStatus("ready");
        trackEvent({ name: "checkout_form_ready", campaign: "start-2027" });
      } catch (err) {
        if (cancelled) return;
        const message =
          err instanceof Error
            ? err.message
            : "Não foi possível carregar o formulário de pagamento.";
        setStatus("error");
        setErrorMessage(message);
      }
    }

    mountCheckoutForm();

    return () => {
      cancelled = true;
      if (formInstance) {
        try {
          formInstance.unmount?.();
          formInstance.destroy?.();
        } catch {
          // Ignora cleanup de iframe ja desmontado
        }
      }
      if (containerEl) {
        containerEl.innerHTML = "";
      }
    };
  }, [isExpanded, mountNonce, publishableKey]);

  const handleRetry = () => {
    clientSecretRef.current = null;
    setMountNonce((n) => n + 1);
  };

  return (
    <>
      {priceDisplay ? (
        <div>
          <h3 id="start-checkout-heading" className="start-checkout-card__price">
            {priceDisplay}
          </h3>
          {installmentsDisplay ? (
            <p className="start-checkout-card__installments">
              {installmentsDisplay}
            </p>
          ) : null}
        </div>
      ) : (
        <div>
          <h3
            id="start-checkout-heading"
            className="start-checkout-card__pending-title"
          >
            Inscrição aberta · Turma {startDateShort}
          </h3>
          <p className="start-checkout-card__pending-desc">
            Clique abaixo para abrir o formulário oficial da Stripe e conferir
            o investimento e as opções de pagamento disponíveis.
          </p>
        </div>
      )}

      <span className="start-checkout-card__deadline">
        Início {startDateShort} · {limitedSpotsLabel} (até{" "}
        {enrollmentDeadlineShort})
      </span>

      <div className="start-checkout-card__actions">
        {!isExpanded ? (
          <button
            type="button"
            className="btn btn--primary"
            aria-expanded={false}
            aria-controls={panelId}
            onClick={() => openCheckout("offer")}
          >
            {checkoutCtaLabel}
            <ChevronDownIcon />
          </button>
        ) : (
          <button
            type="button"
            className="btn btn--secondary"
            aria-expanded={true}
            aria-controls={panelId}
            onClick={() => setIsExpanded(false)}
          >
            {checkoutCloseLabel}
          </button>
        )}

        <TrackedAnchor
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn--secondary"
          analyticsEvent={{
            name: "cta_whatsapp_click",
            location: "start2027_offer",
          }}
        >
          {whatsappCtaLabel}
          <ArrowUpRightIcon />
        </TrackedAnchor>
      </div>

      {isExpanded ? (
        <div
          id={panelId}
          className="start-checkout-expandable"
          aria-live="polite"
        >
          <p className="start-checkout-expandable__hint">
            {checkoutExpandedHint}
          </p>

          {status === "loading" ? (
            <div className="start-checkout-expandable__status" role="status">
              Carregando formulário seguro de pagamento...
            </div>
          ) : null}

          {errorMessage ? (
            <div className="start-checkout-expandable__error" role="alert">
              <p>{errorMessage}</p>
              <button
                type="button"
                className="btn btn--secondary"
                onClick={handleRetry}
              >
                Tentar novamente
              </button>
            </div>
          ) : null}

          <div
            id="checkout-form"
            ref={containerRef}
            className="start-checkout-form-mount"
          />
        </div>
      ) : null}

      <div className="start-checkout-card__notes">
        <p>{enrollmentRule}</p>
        <p>{installmentsNote}</p>
        <p>{stripeSecurityNote}</p>
      </div>
    </>
  );
}
