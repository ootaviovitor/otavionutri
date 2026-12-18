import { NextResponse } from "next/server";
import { siteConfig } from "@/lib/config/site";
import { newsletterContent } from "@/lib/content/landing";
import { normalizePhoneToE164 } from "@/lib/utils/phone";
import { hashIpForLgpd, supabaseRest } from "@/lib/supabase/server";

interface SubscribePayload {
  email?: unknown;
  whatsapp?: unknown;
  emailConsent?: unknown;
  whatsappConsent?: unknown;
  website?: unknown;
}

interface SubscriberRow {
  id: string;
  unsubscribe_token: string;
}

const EMAIL_REGEX = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;

export async function POST(request: Request) {
  let body: SubscribePayload;
  try {
    body = (await request.json()) as SubscribePayload;
  } catch {
    return NextResponse.json(
      { error: "Formato de requisição inválido." },
      { status: 400 }
    );
  }

  // Honeypot anti-spam
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({
      message: "Inscrição registrada.",
    });
  }

  const rawEmail = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (!rawEmail || !EMAIL_REGEX.test(rawEmail)) {
    return NextResponse.json(
      { error: "Informe um endereço de e-mail válido." },
      { status: 400 }
    );
  }

  if (body.emailConsent !== true) {
    return NextResponse.json(
      { error: "O consentimento para envio por e-mail é obrigatório." },
      { status: 400 }
    );
  }

  const rawWhatsapp = typeof body.whatsapp === "string" ? body.whatsapp.trim() : "";
  const normalizedPhone = rawWhatsapp ? normalizePhoneToE164(rawWhatsapp) : null;

  if (rawWhatsapp && !normalizedPhone) {
    return NextResponse.json(
      { error: "Número de WhatsApp inválido. Informe DDD e número." },
      { status: 400 }
    );
  }

  const whatsappConsent = body.whatsappConsent === true;
  if (normalizedPhone && !whatsappConsent) {
    return NextResponse.json(
      {
        error:
          "Para cadastrar seu WhatsApp, confirme também o consentimento específico deste canal.",
      },
      { status: 400 }
    );
  }

  const nowIso = new Date().toISOString();
  const effectiveWhatsapp = whatsappConsent && normalizedPhone ? normalizedPhone : null;

  const upsertResult = await supabaseRest<SubscriberRow[]>(
    "newsletter_subscribers?on_conflict=email",
    {
      method: "POST",
      prefer: "resolution=merge-duplicates,return=representation",
      body: JSON.stringify({
        email: rawEmail,
        whatsapp: effectiveWhatsapp,
        email_consent: true,
        email_consented_at: nowIso,
        whatsapp_consent: Boolean(effectiveWhatsapp),
        whatsapp_consented_at: effectiveWhatsapp ? nowIso : null,
        privacy_policy_version: siteConfig.privacy.version,
        consent_source: "landing_page_newsletter",
        status: "active",
        confirmed_at: nowIso,
        unsubscribed_at: null,
        sync_status: siteConfig.newsletter.providerConfigured
          ? "pending"
          : "not_configured",
      }),
    }
  );

  if (upsertResult.error || !upsertResult.data || upsertResult.data.length === 0) {
    return NextResponse.json(
      {
        error:
          upsertResult.status === 503
            ? "Cadastro temporariamente indisponível enquanto o ambiente do banco é finalizado."
            : "Não foi possível salvar sua inscrição agora. Tente novamente.",
      },
      { status: upsertResult.status === 503 ? 503 : 500 }
    );
  }

  const subscriber = upsertResult.data[0];
  const forwardedFor = request.headers.get("x-forwarded-for");
  const clientIp = forwardedFor
    ? forwardedFor.split(",")[0]?.trim() ?? null
    : request.headers.get("x-real-ip");
  const ipHash = hashIpForLgpd(clientIp);
  const userAgent = request.headers.get("user-agent")?.slice(0, 512) ?? null;

  const logs: Array<Record<string, unknown>> = [
    {
      subscriber_id: subscriber.id,
      action: "subscribe",
      channel: "email",
      privacy_policy_version: siteConfig.privacy.version,
      consent_text: newsletterContent.emailConsentText,
      ip_hash: ipHash,
      user_agent: userAgent,
    },
  ];

  if (effectiveWhatsapp) {
    logs.push({
      subscriber_id: subscriber.id,
      action: "grant_channel",
      channel: "whatsapp",
      privacy_policy_version: siteConfig.privacy.version,
      consent_text: newsletterContent.whatsappConsentText,
      ip_hash: ipHash,
      user_agent: userAgent,
    });
  }

  await supabaseRest("newsletter_consent_logs", {
    method: "POST",
    body: JSON.stringify(logs),
  });

  return NextResponse.json(
    {
      message: `Inscrição confirmada${
        siteConfig.newsletter.editorialName
          ? ` na ${siteConfig.newsletter.editorialName}`
          : ""
      }! Obrigado por acompanhar os conteúdos de Otávio Costa Garcia.`,
      unsubscribeUrl: `${siteConfig.privacy.unsubscribePath}?token=${subscriber.unsubscribe_token}`,
    },
    { status: 201 }
  );
}
