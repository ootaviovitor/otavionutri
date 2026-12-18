import { startContextContent } from "@/lib/content/start2027";
import { Section, SectionHeader } from "@/components/ui/Section";

export function StartContextSection() {
  return (
    <Section id="projeto" surface ariaLabelledBy="start-context-heading">
      <SectionHeader
        id="start-context-heading"
        title={startContextContent.heading}
        lead={startContextContent.lead}
      />

      <div className="start-context-grid">
        {startContextContent.situations.map((item) => (
          <article key={item.title} className="start-context-item">
            <h3 className="start-context-item__title">{item.title}</h3>
            <p className="start-context-item__desc">{item.description}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
