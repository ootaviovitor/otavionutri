import { bridgeLines, methodologyContent } from "@/lib/content/landing";
import { SectionBridge } from "@/components/ui/SectionBridge";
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

      {/* "Como eu penso": demonstração de raciocínio clínico, sem paciente
          e sem resultado. Textos-rascunho [A CONFIRMAR] pelo Otávio. */}
      <div className="clinical-thinking">
        <header className="clinical-thinking__header" data-reveal-item>
          <p className="clinical-thinking__eyebrow">Como eu penso</p>
          <h3 className="clinical-thinking__title">
            {methodologyContent.clinicalThinking.heading}
          </h3>
          <p className="clinical-thinking__lead">
            {methodologyContent.clinicalThinking.lead}
          </p>
        </header>

        <div className="clinical-thinking__grid">
          {methodologyContent.clinicalThinking.situations.map((item) => (
            <article
              key={item.title}
              className="clinical-card"
              data-reveal-item
            >
              <h4 className="clinical-card__title">{item.title}</h4>
              <p className="clinical-card__trigger">{item.trigger}</p>
              <p className="clinical-card__step">
                <span className="clinical-card__step-label">Eu investigo</span>
                {item.investigation}
              </p>
              <p className="clinical-card__step">
                <span className="clinical-card__step-label">
                  Antes de ajustar
                </span>
                {item.decision}
              </p>
            </article>
          ))}
        </div>
      </div>

      <SectionBridge text={bridgeLines.metodologia} />
    </Section>
  );
}
