import { methodologyContent } from "@/lib/content/landing";
import { startMethodologyContent } from "@/lib/content/start2027";
import { Section, SectionHeader } from "@/components/ui/Section";
import { PillarsDiagram } from "@/components/visual/PillarsDiagram";

export function StartMethodologySection() {
  return (
    <Section id="metodologia" ariaLabelledBy="start-methodology-heading">
      <SectionHeader
        id="start-methodology-heading"
        title={startMethodologyContent.heading}
        lead={startMethodologyContent.lead}
      />

      <div className="methodology-layout">
        <PillarsDiagram />

        <div className="methodology-details">
          <div className="pillar-list">
            {methodologyContent.pillars.map((pillar) => (
              <div key={pillar.id} className="pillar-row">
                <h3 className="pillar-row__title">{pillar.title}</h3>
                <p className="pillar-row__summary">{pillar.summary}</p>
              </div>
            ))}
          </div>

          <div className="life-context-box">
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

          <p className="methodology-note">{methodologyContent.scopeNote}</p>
        </div>
      </div>

      <div className="start-zero-band">
        <h3 className="start-zero-band__title">
          {startMethodologyContent.zeroTitle}
        </h3>
        <div className="start-zero-band__copy">
          {startMethodologyContent.zeroParagraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </Section>
  );
}
