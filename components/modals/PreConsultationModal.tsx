"use client";

import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/lib/config/site";
import { preConsultationContent } from "@/lib/content/landing";
import { trackEvent } from "@/lib/analytics/track";
import { Modal } from "@/components/ui/Modal";
import { ArrowUpRightIcon } from "@/components/ui/Icons";

interface PreConsultationModalProps {
  open: boolean;
  onClose: () => void;
}

export function PreConsultationModal({
  open,
  onClose,
}: PreConsultationModalProps) {
  const [flowCompleted, setFlowCompleted] = useState(false);
  const completedTrackedRef = useRef(false);

  useEffect(() => {
    if (!open) {
      setFlowCompleted(false);
      completedTrackedRef.current = false;
      return;
    }

    trackEvent({ name: "typebot_open" });

    let allowedOrigin: string | null = null;
    try {
      allowedOrigin = new URL(siteConfig.typebot.url).origin;
    } catch {
      allowedOrigin = null;
    }

    /**
     * Observação técnica (Critério 6 / Spec 3.2):
     * O embed direto via <iframe> hospedado em typebot.co preserva performance
     * (zero JS de terceiros no carregamento inicial), porém só emite eventos de
     * conclusão (typebotEnded / typebot-ended) caso o fluxo envie postMessage
     * para window.parent. Por isso, o rodapé do modal oferece sempre saída
     * explícita ("Fechar" / Escape) independente do callback.
     */
    const handleTypebotMessage = (event: MessageEvent) => {
      if (!allowedOrigin || event.origin !== allowedOrigin) return;

      const data = event.data;
      const isEndedMessage =
        data === "typebot-ended" ||
        (typeof data === "object" &&
          data !== null &&
          (("typebotEnded" in data &&
            Boolean((data as { typebotEnded?: unknown }).typebotEnded)) ||
            ("name" in data &&
              (data as { name?: unknown }).name === "typebot-ended")));

      if (isEndedMessage) {
        setFlowCompleted(true);
        if (!completedTrackedRef.current) {
          completedTrackedRef.current = true;
          trackEvent({ name: "typebot_complete" });
        }
      }
    };

    window.addEventListener("message", handleTypebotMessage);
    return () => window.removeEventListener("message", handleTypebotMessage);
  }, [open]);

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={siteConfig.typebot.title}
      footer={
        <>
          <span>
            {flowCompleted
              ? "Pré-consulta concluída. Você pode fechar esta janela."
              : preConsultationContent.modalHelperNote}
          </span>
          <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
            <a
              href={siteConfig.typebot.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--ghost"
            >
              Abrir em nova aba
              <ArrowUpRightIcon />
            </a>
            <button type="button" className="btn btn--secondary" onClick={onClose}>
              {flowCompleted ? "Concluir e voltar" : "Fechar"}
            </button>
          </div>
        </>
      }
    >
      {open ? (
        <iframe
          src={siteConfig.typebot.url}
          title="Pré-consulta gratuita com Typebot"
          className="typebot-frame"
          allow="clipboard-write"
        />
      ) : null}
    </Modal>
  );
}
