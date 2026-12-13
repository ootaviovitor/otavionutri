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

    const handleTypebotMessage = (event: MessageEvent) => {
      if (!event.origin.includes("typebot.co")) return;

      const data = event.data;
      if (
        typeof data === "object" &&
        data !== null &&
        ("typebotEnded" in data ||
          ("name" in data && data.name === "typebot-ended"))
      ) {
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
