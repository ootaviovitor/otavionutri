import { startRoadmapContent } from "@/lib/content/start2027";
import { Section, SectionHeader } from "@/components/ui/Section";

export function StartRoadmapSection() {
  return (
    <Section id="fases" surface ariaLabelledBy="start-roadmap-heading">
      <SectionHeader
        id="start-roadmap-heading"
        title={startRoadmapContent.heading}
        lead={startRoadmapContent.lead}
      />

      <div className="start-phases">
        {startRoadmapContent.phases.map((item) => (
          <article key={item.phase} className="start-phase">
            <h3 className="start-phase__title">
              {item.phase} · {item.title}
            </h3>
            <div className="start-phase__meta">
              <span className="start-phase__num">{item.days}</span>
              <span className="start-phase__period">{item.period}</span>
            </div>
            <p className="start-phase__detail">{item.detail}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
