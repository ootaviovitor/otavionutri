import { valuePropositionContent } from "@/lib/content/landing";
import { Section, SectionHeader } from "@/components/ui/Section";

export function ValuePropositionSection() {
  return (
    <Section id="proposta" ariaLabelledBy="value-heading">
      <SectionHeader
        id="value-heading"
        title={valuePropositionContent.heading}
        lead={valuePropositionContent.lead}
      />

      <div className="value-grid">
        {valuePropositionContent.pillars.map((pillar) => (
          <article key={pillar.title} className="value-card" data-reveal-item>
            <h3 className="value-card__title">{pillar.title}</h3>
            <p className="value-card__desc">{pillar.description}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
