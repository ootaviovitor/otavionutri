import Stripe from "stripe";
import { siteConfig } from "@/lib/config/site";

/**
 * Versao de API Stripe >= 2026-03-25.dahlia (suporte nativo a ui_mode: "form"
 * sem necessidade de headers de preview legados) alinhada ao SDK v23.x.
 */
export const STRIPE_API_VERSION = "2026-11-18.endive" as const;

let cachedStripeClient: { key: string; client: Stripe } | null = null;

function isUnconfiguredOrPlaceholder(value: string | undefined | null): boolean {
  if (!value) return true;
  const trimmed = value.trim();
  if (!trimmed) return true;
  return (
    trimmed.endsWith("...") ||
    trimmed.includes("sua-") ||
    trimmed.includes("seu-") ||
    trimmed === "price_" ||
    trimmed === "pk_test_" ||
    trimmed === "sk_test_" ||
    trimmed === "rk_test_" ||
    trimmed === "whsec_"
  );
}

export function getStripeSecretKey(): string | null {
  const value = process.env.STRIPE_SECRET_KEY?.trim();
  if (isUnconfiguredOrPlaceholder(value)) return null;
  if (!value || (!value.startsWith("sk_") && !value.startsWith("rk_"))) {
    return null;
  }
  return value;
}

export function getStripePublishableKey(): string | null {
  const value = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY?.trim();
  if (isUnconfiguredOrPlaceholder(value)) return null;
  if (!value || !value.startsWith("pk_")) {
    return null;
  }
  return value;
}

export function getStripeStart2027PriceId(): string | null {
  const value = process.env.STRIPE_START_2027_PRICE_ID?.trim();
  if (isUnconfiguredOrPlaceholder(value)) return null;
  if (!value || !value.startsWith("price_")) {
    return null;
  }
  return value;
}

export function getStripeWebhookSecret(): string | null {
  const value = process.env.STRIPE_WEBHOOK_SECRET?.trim();
  if (isUnconfiguredOrPlaceholder(value)) return null;
  if (!value || !value.startsWith("whsec_")) {
    return null;
  }
  return value;
}

export function isStart2027CheckoutConfigured(): boolean {
  return Boolean(
    getStripeSecretKey() &&
      getStripePublishableKey() &&
      getStripeStart2027PriceId()
  );
}

export function getStripeClient(): Stripe | null {
  const secretKey = getStripeSecretKey();
  if (!secretKey) return null;

  if (cachedStripeClient && cachedStripeClient.key === secretKey) {
    return cachedStripeClient.client;
  }

  const client = new Stripe(secretKey, {
    apiVersion: STRIPE_API_VERSION,
    typescript: true,
  });

  cachedStripeClient = { key: secretKey, client };
  return client;
}

function isAllowedHost(hostname: string): boolean {
  const normalized = hostname.toLowerCase();
  return (
    normalized === "localhost" ||
    normalized === "127.0.0.1" ||
    normalized === "otavionutri.com.br" ||
    normalized === "www.otavionutri.com.br" ||
    normalized.endsWith(".vercel.app")
  );
}

export function resolveAppOrigin(request?: Request): string {
  const configuredUrl =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() || process.env.DOMAIN?.trim();

  if (configuredUrl && !isUnconfiguredOrPlaceholder(configuredUrl)) {
    try {
      return new URL(configuredUrl).origin;
    } catch {
      // Fallback para resolucao via request ou dominio padrao
    }
  }

  if (request) {
    const forwardedHost = request.headers.get("x-forwarded-host")?.split(",")[0]?.trim();
    const forwardedProto =
      request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim() || "https";

    if (forwardedHost) {
      const hostWithoutPort = forwardedHost.split(":")[0] ?? "";
      if (isAllowedHost(hostWithoutPort)) {
        const protocol =
          hostWithoutPort === "localhost" || hostWithoutPort === "127.0.0.1"
            ? "http"
            : forwardedProto === "http" || forwardedProto === "https"
              ? forwardedProto
              : "https";
        return `${protocol}://${forwardedHost}`;
      }
    }

    try {
      const parsed = new URL(request.url);
      if (isAllowedHost(parsed.hostname)) {
        return parsed.origin;
      }
    } catch {
      // Fallback abaixo
    }
  }

  return process.env.NODE_ENV === "development"
    ? "http://localhost:3000"
    : siteConfig.brand.domain;
}
