import { bridgeLines, valuePropositionContent } from "@/lib/content/landing";
import { Section, SectionHeader } from "@/components/ui/Section";
import { SectionBridge } from "@/components/ui/SectionBridge";

export function ValuePropositionSection() {
  return (
    <Section id="proposta" ariaLabelledBy="value-heading">
      <SectionHeader
        id="value-heading"
        title={valuePropositionContent.heading}
        lead={valuePropositionContent.lead}
      />

      {/* Números de processo: especificidade que transmite autoridade
          sem prometer resultado (permitido pelo Código de Ética). */}
      <dl className="process-numbers" data-reveal-item>
        {valuePropositionContent.processNumbers.map((item) => (
          <div key={item.label} className="process-numbers__item">
            <dd className="process-numbers__value">{item.value}</dd>
            <dt className="process-numbers__label">{item.label}</dt>
          </div>
        ))}
      </dl>

      {/* Lista enxuta no lugar da grade de cards (não repetir o formato
          da seção de dores). */}
      <ul className="value-list">
        {valuePropositionContent.pillars.map((pillar) => (
          <li key={pillar.title} className="value-list__item" data-reveal-item>
            <h3 className="value-list__title">{pillar.title}</h3>
            <p className="value-list__desc">{pillar.description}</p>
          </li>
        ))}
      </ul>

      <SectionBridge text={bridgeLines.proposta} />
    </Section>
  );
}
