import { aboutContent } from "@/lib/content/landing";
import { Section } from "@/components/ui/Section";
import { BrandSymbol } from "@/components/visual/BrandSymbol";

export function AboutSection() {
  return (
    <Section id="sobre" surface ariaLabelledBy="about-heading">
      <div className="about-grid">
        <div
          className="media-slot media-slot--portrait about-portrait"
          data-reveal-item
        >
          <BrandSymbol
            className="media-slot__mark"
            label="Identidade visual de Otávio Costa Garcia"
          />
          <div className="media-slot__caption">
            <span className="media-slot__title">{aboutContent.heading}</span>
            <span className="media-slot__note">
              {aboutContent.portraitSlotLabel}
            </span>
          </div>
        </div>

        <div>
          <h2
            id="about-heading"
            className="section-title"
            data-reveal-item
          >
            {aboutContent.heading}
          </h2>
          <p className="about-subtitle">{aboutContent.subtitle}</p>

          <div className="about-bio" data-reveal-item>
            {aboutContent.bioParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <dl className="credentials-list">
            {aboutContent.credentials.map((item, index) => (
              <div
                key={`${item.label}-${index}`}
                className="credential-row"
                data-reveal-item
              >
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}
