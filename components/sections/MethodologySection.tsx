import { methodologyContent } from "@/lib/content/landing";
import { Section, SectionHeader } from "@/components/ui/Section";
import { PillarsDiagram } from "@/components/visual/PillarsDiagram";

export function MethodologySection() {
  return (
    <Section id="metodologia" surface ariaLabelledBy="methodology-heading">
      <SectionHeader
        id="methodology-heading"
        title={methodologyContent.heading}
        lead={methodologyContent.lead}
      />

      <div className="methodology-layout">
        <PillarsDiagram />

        <div className="methodology-details">
          <div className="pillar-list">
            {methodologyContent.pillars.map((pillar) => (
              <div
                key={pillar.id}
                className="pillar-row"
                data-pillar={pillar.id}
                data-reveal-item
              >
                <h3 className="pillar-row__title">{pillar.title}</h3>
                <p className="pillar-row__summary">{pillar.summary}</p>
              </div>
            ))}
          </div>

          <div className="life-context-box" data-reveal-item>
            <h3 className="life-context-box__title">
              {methodologyContent.lifeContextTitle}
            </h3>
            <div className="life-context-tags">
              {methodologyContent.lifeContextItems.map((item) => (
                <span key={item} className="life-tag">
                  {item}
                </span>
              ))}
            </div>
          </div>

          <p className="methodology-note" data-reveal-item>
            {methodologyContent.scopeNote}
          </p>
        </div>
      </div>
    </Section>
  );
}
