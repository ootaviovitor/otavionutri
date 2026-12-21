import { bridgeLines, contextContent } from "@/lib/content/landing";
import { SectionBridge } from "@/components/ui/SectionBridge";
import { Section, SectionHeader } from "@/components/ui/Section";

export function ContextSection() {
  return (
    <Section
      id="contexto"
      surface
      className="context-section"
      ariaLabelledBy="context-heading"
    >
      <div className="context-layout">
        <div className="context-intro">
          <SectionHeader
            id="context-heading"
            title={contextContent.heading}
            lead={contextContent.lead}
          />
        </div>

        <ol className="context-list">
          {contextContent.situations.map((item, idx) => (
            <li
              key={item.title}
              className="context-item"
              data-reveal-item
            >
              <span className="context-item__index" aria-hidden="true">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <h3 className="context-item__title">{item.title}</h3>
              <p className="context-item__desc">{item.description}</p>
            </li>
          ))}
        </ol>
      </div>

      <SectionBridge text={bridgeLines.contexto} />
    </Section>
  );
}
