"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { siteConfig } from "@/lib/config/site";
import { newsletterContent } from "@/lib/content/landing";
import { formatBrazilPhoneMask } from "@/lib/utils/phone";
import { trackEvent } from "@/lib/analytics/track";
import { Section } from "@/components/ui/Section";

type FormStatus =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "success"; message: string; unsubscribeUrl?: string }
  | { kind: "error"; message: string };

interface NewsletterSectionProps {
  editorialBelowHeading?: boolean;
}

export function NewsletterSection({
  editorialBelowHeading = false,
}: NewsletterSectionProps = {}) {
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [emailConsent, setEmailConsent] = useState(false);
  const [whatsappConsent, setWhatsappConsent] = useState(false);
  const [websiteTrap, setWebsiteTrap] = useState("");
  const [status, setStatus] = useState<FormStatus>({ kind: "idle" });

  const hasWhatsappDigits = whatsapp.replace(/\D/g, "").length >= 10;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!email.trim()) {
      setStatus({
        kind: "error",
        message: "Informe um endereço de e-mail válido para continuar.",
      });
      return;
    }

    if (!emailConsent) {
      setStatus({
        kind: "error",
        message:
          "É necessário aceitar o recebimento de comunicações por e-mail.",
      });
      return;
    }

    if (whatsapp.trim() && !hasWhatsappDigits) {
      setStatus({
        kind: "error",
        message:
          "O número de WhatsApp informado parece incompleto. Use DDD + número.",
      });
      return;
    }

    if (hasWhatsappDigits && !whatsappConsent) {
      setStatus({
        kind: "error",
        message:
          "Para informar o WhatsApp, marque também o consentimento específico para o canal WhatsApp ou deixe o campo em branco.",
      });
      return;
    }

    setStatus({ kind: "submitting" });

    try {
      const response = await fetch("/api/newsletter/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          whatsapp: whatsapp.trim() || null,
          emailConsent,
          whatsappConsent: hasWhatsappDigits ? whatsappConsent : false,
          website: websiteTrap,
        }),
      });

      const data = (await response.json()) as {
        message?: string;
        error?: string;
        unsubscribeUrl?: string;
      };

      if (!response.ok) {
        setStatus({
          kind: "error",
          message:
            data.error ?? "Não foi possível concluir a inscrição agora.",
        });
        return;
      }

      trackEvent({
        name: "newsletter_subscribe",
        email_channel: true,
        whatsapp_channel: Boolean(hasWhatsappDigits && whatsappConsent),
      });

      setStatus({
        kind: "success",
        message:
          data.message ??
          "Inscrição confirmada. Você receberá as atualizações no canal autorizado.",
        unsubscribeUrl: data.unsubscribeUrl,
      });
      setEmail("");
      setWhatsapp("");
      setEmailConsent(false);
      setWhatsappConsent(false);
    } catch {
      setStatus({
        kind: "error",
        message: "Erro de conexão ao enviar sua inscrição. Tente novamente.",
      });
    }
  }

  return (
    <Section id="newsletter" surface ariaLabelledBy="newsletter-heading">
      <div className="newsletter-wrap">
        <div>
          {!editorialBelowHeading && siteConfig.newsletter.editorialName ? (
            <p className="newsletter-eyebrow">
              {siteConfig.newsletter.editorialName}
            </p>
          ) : null}
          <h2 id="newsletter-heading" className="section-title">
            {newsletterContent.heading}
          </h2>
          <p className="section-lead">
            {editorialBelowHeading && siteConfig.newsletter.editorialName ? (
              <>
                <strong>{siteConfig.newsletter.editorialName}</strong> —{" "}
              </>
            ) : null}
            {newsletterContent.description}
          </p>
        </div>

        <form className="newsletter-form" onSubmit={handleSubmit} noValidate>
          {/* Campo honeypot invisível para proteção anti-spam */}
          <div
            style={{
              position: "absolute",
              left: "-9999px",
              width: "1px",
              height: "1px",
              overflow: "hidden",
            }}
            aria-hidden="true"
          >
            <label htmlFor="newsletter-website">Site</label>
            <input
              id="newsletter-website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={websiteTrap}
              onChange={(e) => setWebsiteTrap(e.target.value)}
            />
          </div>

          <div className="field-row">
            <div className="field">
              <label htmlFor="newsletter-email" className="field__label">
                {newsletterContent.emailLabel} *
              </label>
              <input
                id="newsletter-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder={newsletterContent.emailPlaceholder}
                className="field__input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="field">
              <label htmlFor="newsletter-whatsapp" className="field__label">
                {newsletterContent.whatsappLabel}
              </label>
              <input
                id="newsletter-whatsapp"
                name="whatsapp"
                type="tel"
                autoComplete="tel-national"
                placeholder={newsletterContent.whatsappPlaceholder}
                className="field__input"
                value={whatsapp}
                onChange={(e) => {
                  const formatted = formatBrazilPhoneMask(e.target.value);
                  setWhatsapp(formatted);
                  if (!formatted.trim()) {
                    setWhatsappConsent(false);
                  }
                }}
              />
            </div>
          </div>

          <div className="consent-group">
            <label className="checkbox-row">
              <input
                type="checkbox"
                checked={emailConsent}
                onChange={(e) => setEmailConsent(e.target.checked)}
                required
              />
              <span>{newsletterContent.emailConsentText}</span>
            </label>

            <label
              className={`checkbox-row ${
                !hasWhatsappDigits ? "checkbox-row--disabled" : ""
              }`}
            >
              <input
                type="checkbox"
                checked={whatsappConsent}
                disabled={!hasWhatsappDigits}
                onChange={(e) => setWhatsappConsent(e.target.checked)}
              />
              <span>{newsletterContent.whatsappConsentText}</span>
            </label>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", alignItems: "center" }}>
            <button
              type="submit"
              className="btn btn--secondary"
              disabled={status.kind === "submitting"}
            >
              {status.kind === "submitting"
                ? "Enviando..."
                : newsletterContent.submitLabel}
            </button>
            <p className="newsletter-legal">
              Leia a{" "}
              <Link href={siteConfig.privacy.path}>Política de Privacidade</Link>{" "}
              ou solicite{" "}
              <Link href={siteConfig.privacy.unsubscribePath}>descadastro</Link> a
              qualquer momento.
            </p>
          </div>

          <div aria-live="polite">
            {status.kind === "error" ? (
              <p className="form-feedback form-feedback--error" role="alert">
                {status.message}
              </p>
            ) : null}

            {status.kind === "success" ? (
              <p className="form-feedback form-feedback--success">
                {status.message}{" "}
                {status.unsubscribeUrl ? (
                  <>
                    Se desejar gerenciar ou cancelar sua inscrição, use{" "}
                    <Link href={status.unsubscribeUrl}>este link de descadastro</Link>
                    .
                  </>
                ) : null}
              </p>
            ) : null}
          </div>
        </form>
      </div>
    </Section>
  );
}
