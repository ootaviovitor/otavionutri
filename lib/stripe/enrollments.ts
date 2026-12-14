import type Stripe from "stripe";
import { supabaseRest } from "@/lib/supabase/server";

export type EnrollmentPaymentStatus =
  | "pending"
  | "paid"
  | "failed"
  | "expired"
  | "refunded";

interface WebhookEventRow {
  stripe_event_id: string;
}

interface EnrollmentRow {
  id: string;
  stripe_checkout_session_id: string;
  payment_status: EnrollmentPaymentStatus;
}

export async function isWebhookEventProcessed(eventId: string): Promise<boolean> {
  const result = await supabaseRest<WebhookEventRow[]>(
    `start2027_webhook_events?stripe_event_id=eq.${encodeURIComponent(eventId)}&select=stripe_event_id&limit=1`,
    { method: "GET" }
  );

  if (result.error) {
    throw new Error(result.error);
  }

  return Array.isArray(result.data) && result.data.length > 0;
}

export async function recordWebhookEventProcessed(
  eventId: string,
  eventType: string,
  checkoutSessionId: string | null
): Promise<void> {
  const result = await supabaseRest("start2027_webhook_events?on_conflict=stripe_event_id", {
    method: "POST",
    prefer: "resolution=ignore-duplicates",
    body: JSON.stringify({
      stripe_event_id: eventId,
      event_type: eventType,
      checkout_session_id: checkoutSessionId,
    }),
  });

  if (result.error) {
    throw new Error(result.error);
  }
}

export async function upsertStart2027EnrollmentFromSession(
  session: Stripe.Checkout.Session,
  eventMeta: { id: string; type: string; paymentStatus: EnrollmentPaymentStatus }
): Promise<void> {
  const rawEmail =
    session.customer_details?.email || session.customer_email || null;
  const normalizedEmail = rawEmail ? rawEmail.trim().toLowerCase() : null;
  const customerName = session.customer_details?.name?.trim() || null;

  const paymentIntentId =
    typeof session.payment_intent === "string"
      ? session.payment_intent
      : session.payment_intent?.id ?? null;

  const customerId =
    typeof session.customer === "string"
      ? session.customer
      : session.customer?.id ?? null;

  const nowIso = new Date().toISOString();

  const payload: Record<string, unknown> = {
    campaign: session.metadata?.campaign || "start-2027",
    stripe_checkout_session_id: session.id,
    stripe_payment_intent_id: paymentIntentId,
    stripe_customer_id: customerId,
    customer_email: normalizedEmail,
    customer_name: customerName,
    amount_total: session.amount_total ?? null,
    currency: session.currency ?? null,
    payment_status: eventMeta.paymentStatus,
    stripe_session_status: session.status ?? null,
    stripe_payment_status: session.payment_status ?? null,
    payment_method_types: session.payment_method_types ?? null,
    marketing_opt_in: session.consent?.promotions === "opt_in",
    terms_accepted: session.consent?.terms_of_service === "accepted",
    last_stripe_event_id: eventMeta.id,
    last_stripe_event_type: eventMeta.type,
    metadata: session.metadata ?? {},
  };

  if (eventMeta.paymentStatus === "paid") {
    payload.paid_at = nowIso;
  }

  const result = await supabaseRest<EnrollmentRow[]>(
    "start2027_enrollments?on_conflict=stripe_checkout_session_id",
    {
      method: "POST",
      prefer: "resolution=merge-duplicates,return=representation",
      body: JSON.stringify(payload),
    }
  );

  if (result.error) {
    throw new Error(result.error);
  }
}

export async function markStart2027EnrollmentRefundedByPaymentIntent(
  paymentIntentId: string,
  eventMeta: { id: string; type: string }
): Promise<void> {
  const result = await supabaseRest(
    `start2027_enrollments?stripe_payment_intent_id=eq.${encodeURIComponent(paymentIntentId)}`,
    {
      method: "PATCH",
      body: JSON.stringify({
        payment_status: "refunded",
        refunded_at: new Date().toISOString(),
        last_stripe_event_id: eventMeta.id,
        last_stripe_event_type: eventMeta.type,
      }),
    }
  );

  if (result.error) {
    throw new Error(result.error);
  }
}
