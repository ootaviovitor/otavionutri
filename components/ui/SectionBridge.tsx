interface SectionBridgeProps {
  text: string;
}

/**
 * Linha-ponte: fecha a seção abrindo a pergunta que a próxima responde
 * (loop de curiosidade da spec de design). Textos em `bridgeLines`
 * (lib/content/landing.ts), rascunhos para aprovação do Otávio.
 */
export function SectionBridge({ text }: SectionBridgeProps) {
  return (
    <p className="section-bridge" data-reveal-item>
      <span className="section-bridge__line" aria-hidden="true" />
      <span>{text}</span>
    </p>
  );
}
