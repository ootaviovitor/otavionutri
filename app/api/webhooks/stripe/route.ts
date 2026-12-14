import { NextResponse } from "next/server";
import type Stripe from "stripe";
import {
  getStripeClient,
  getStripeWebhookSecret,
} from "@/lib/stripe/server";
import {
  isWebhookEventProcessed,
  markStart2027EnrollmentRefundedByPaymentIntent,
  recordWebhookEventProcessed,
  upsertStart2027EnrollmentFromSession,
  type EnrollmentPaymentStatus,
} from "@/lib/stripe/enrollments";

export async function POST(request: Request) {
  const stripe = getStripeClient();
  const webhookSecret = getStripeWebhookSecret();

  if (!stripe || !webhookSecret) {
    return NextResponse.json(
      { error: "Webhook Stripe não configurado neste ambiente." },
      { status: 503 }
    );
  }

  const signature = request.headers.get("stripe-signature");
  if (!signature) {
    return NextResponse.json(
      { error: "Assinatura stripe-signature ausente." },
      { status: 400 }
    );
  }

  const rawBody = await request.text();

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(rawBody, signature, webhookSecret);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Assinatura inválida.";
    console.error("Stripe webhook signature verification failed:", message);
    return NextResponse.json({ error: "Assinatura inválida." }, { status: 400 });
  }

  try {
    const alreadyProcessed = await isWebhookEventProcessed(event.id);
    if (alreadyProcessed) {
      return NextResponse.json({ received: true, duplicate: true });
    }

    let relatedSessionId: string | null = null;

    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object;
        relatedSessionId = session.id;

        if (session.metadata?.campaign === "start-2027") {
          const isPaid =
            session.payment_status === "paid" ||
            session.payment_status === "no_payment_required";
          const paymentStatus: EnrollmentPaymentStatus = isPaid
            ? "paid"
            : "pending";

          await upsertStart2027EnrollmentFromSession(session, {
            id: event.id,
            type: event.type,
            paymentStatus,
          });
        }
        break;
      }

      case "checkout.session.async_payment_succeeded": {
        const session = event.data.object;
        relatedSessionId = session.id;

        if (session.metadata?.campaign === "start-2027") {
          await upsertStart2027EnrollmentFromSession(session, {
            id: event.id,
            type: event.type,
            paymentStatus: "paid",
          });
        }
        break;
      }

      case "checkout.session.async_payment_failed": {
        const session = event.data.object;
        relatedSessionId = session.id;

        if (session.metadata?.campaign === "start-2027") {
          await upsertStart2027EnrollmentFromSession(session, {
            id: event.id,
            type: event.type,
            paymentStatus: "failed",
          });
        }
        break;
      }

      case "charge.refunded": {
        const charge = event.data.object;
        const paymentIntentId =
          typeof charge.payment_intent === "string"
            ? charge.payment_intent
            : charge.payment_intent?.id ?? null;

        if (paymentIntentId && charge.refunded) {
          await markStart2027EnrollmentRefundedByPaymentIntent(paymentIntentId, {
            id: event.id,
            type: event.type,
          });
        }
        break;
      }

      default:
        break;
    }

    await recordWebhookEventProcessed(event.id, event.type, relatedSessionId);
    return NextResponse.json({ received: true });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Erro interno ao processar webhook.";
    console.error("Stripe webhook processing error:", message);
    return NextResponse.json(
      { error: "Falha ao persistir evento Stripe." },
      { status: 500 }
    );
  }
}
