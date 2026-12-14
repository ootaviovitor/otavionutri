import { NextResponse } from "next/server";
import type Stripe from "stripe";
import {
  getStripeClient,
  getStripeStart2027PriceId,
  resolveAppOrigin,
} from "@/lib/stripe/server";

export async function POST(request: Request) {
  const stripe = getStripeClient();
  const priceId = getStripeStart2027PriceId() ?? "price_...";

  if (!stripe || priceId === "price_...") {
    return NextResponse.json(
      {
        error:
          "O checkout online está em fase final de ativação. Utilize o WhatsApp para confirmar sua vaga.",
      },
      { status: 503 }
    );
  }

  const origin = resolveAppOrigin(request);
  const mode = "payment" as const;

  const sessionParams: Stripe.Checkout.SessionCreateParams = {
    ui_mode: "form",
    mode,
    billing_address_collection: "auto",
    phone_number_collection: { enabled: false },
    automatic_tax: { enabled: false },
    submit_type: "auto",
    name_collection: {
      individual: { enabled: true },
    },
    saved_payment_method_options: {
      payment_method_save: "enabled",
    },
    // Necessario em mode: "payment" para permitir salvar o metodo de pagamento do cliente
    customer_creation: "always",
    integration_identifier: "custom_embedded_web_0001",
    return_url: `${origin}/start-2027/obrigado?session_id={CHECKOUT_SESSION_ID}`,
    line_items: [{ price: priceId, quantity: 1 }],
    metadata: {
      campaign: "start-2027",
      product: "projeto-start-2027-45d",
    },
  };

  try {
    const session = await stripe.checkout.sessions.create(sessionParams);

    if (!session.client_secret) {
      return NextResponse.json(
        { error: "Não foi possível inicializar a sessão de pagamento." },
        { status: 502 }
      );
    }

    return NextResponse.json({ client_secret: session.client_secret });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Erro ao criar sessão na Stripe.";
    console.error("Stripe checkout session creation error:", message);

    return NextResponse.json(
      {
        error:
          "Não foi possível abrir o formulário de pagamento agora. Tente novamente em instantes ou fale pelo WhatsApp.",
      },
      { status: 500 }
    );
  }
}
