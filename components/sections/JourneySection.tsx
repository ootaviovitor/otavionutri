import { bridgeLines, journeyContent } from "@/lib/content/landing";
import { SectionBridge } from "@/components/ui/SectionBridge";
import { Section, SectionHeader } from "@/components/ui/Section";

export function JourneySection() {
  return (
    <Section id="jornada" surface ariaLabelledBy="journey-heading">
      <SectionHeader
        id="journey-heading"
        title={journeyContent.heading}
        lead={journeyContent.lead}
      />

      <ol className="journey-grid">
        {journeyContent.steps.map((item) => (
          <li key={item.step} className="journey-card" data-reveal-item>
            <div className="journey-card__top">
              <span className="journey-card__num">{item.step}</span>
              <span className="journey-card__phase">{item.phase}</span>
            </div>
            <h3 className="journey-card__title">{item.title}</h3>
            <p className="journey-card__detail">{item.detail}</p>
          </li>
        ))}
      </ol>

      <SectionBridge text={bridgeLines.jornada} />
    </Section>
  );
}
