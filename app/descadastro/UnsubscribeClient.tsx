"use client";

import { useState } from "react";
import Link from "next/link";
import { siteConfig } from "@/lib/config/site";
import { buildWhatsAppUrl } from "@/lib/utils/whatsapp";

interface UnsubscribeClientProps {
  token: string | null;
  initialChannel: "all" | "email" | "whatsapp";
}

export function UnsubscribeClient({
  token,
  initialChannel,
}: UnsubscribeClientProps) {
  const [channel, setChannel] = useState<"all" | "email" | "whatsapp">(
    initialChannel
  );
  const [loading, setLoading] = useState(false);
  const [doneMessage, setDoneMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const whatsappHelpUrl = buildWhatsAppUrl(
    "Olá! Gostaria de solicitar o descadastro da newsletter."
  );

  async function handleConfirm() {
    if (!token) return;
    setLoading(true);
    setErrorMessage(null);

    try {
      const response = await fetch("/api/newsletter/unsubscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, channel }),
      });

      const data = (await response.json()) as {
        message?: string;
        error?: string;
      };

      if (!response.ok) {
        setErrorMessage(
          data.error ?? "Não foi possível concluir o descadastro."
        );
      } else {
        setDoneMessage(
          data.message ?? "Seu descadastro foi concluído com sucesso."
        );
      }
    } catch {
      setErrorMessage("Erro de conexão ao processar a solicitação.");
    } finally {
      setLoading(false);
    }
  }

  if (!token) {
    return (
      <div style={{ marginTop: "1.5rem", display: "grid", gap: "1rem" }}>
        <p>
          Para realizar o descadastro automático, utilize o link exclusivo
          recebido na confirmação de inscrição ou nas mensagens da newsletter.
        </p>
        <p>
          Se preferir, você também pode solicitar a remoção imediata diretamente
          pelo{" "}
          <a href={whatsappHelpUrl} target="_blank" rel="noopener noreferrer">
            WhatsApp ({siteConfig.contact.whatsappDisplay})
          </a>
          .
        </p>
        <p style={{ marginTop: "1rem" }}>
          <Link href="/" className="btn btn--secondary">
            Voltar para a página inicial
          </Link>
        </p>
      </div>
    );
  }

  return (
    <div style={{ marginTop: "1.5rem", display: "grid", gap: "1.25rem" }}>
      <div className="consent-group" role="radiogroup" aria-label="Escolha o canal">
        <label className="checkbox-row">
          <input
            type="radio"
            name="unsub-channel"
            checked={channel === "all"}
            onChange={() => setChannel("all")}
          />
          <span>Cancelar inscrição completa (e-mail e WhatsApp)</span>
        </label>
        <label className="checkbox-row">
          <input
            type="radio"
            name="unsub-channel"
            checked={channel === "whatsapp"}
            onChange={() => setChannel("whatsapp")}
          />
          <span>Remover apenas comunicações por WhatsApp</span>
        </label>
      </div>

      <div>
        <button
          type="button"
          className="btn btn--primary"
          disabled={loading || Boolean(doneMessage)}
          onClick={handleConfirm}
        >
          {loading ? "Processando..." : "Confirmar descadastro"}
        </button>
      </div>

      {errorMessage ? (
        <p className="form-feedback form-feedback--error" role="alert">
          {errorMessage}
        </p>
      ) : null}

      {doneMessage ? (
        <p className="form-feedback form-feedback--success" role="status">
          {doneMessage}
        </p>
      ) : null}

      <p>
        <Link href="/" className="btn btn--ghost">
          Voltar para a página inicial
        </Link>
      </p>
    </div>
  );
}
