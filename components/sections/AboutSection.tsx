import Image from "next/image";
import { aboutContent } from "@/lib/content/landing";
import { Section } from "@/components/ui/Section";

export function AboutSection() {
  return (
    <Section id="sobre" surface ariaLabelledBy="about-heading">
      <div className="about-grid">
        <div className="media-slot media-slot--portrait">
          <Image
            src="/images/simbolo-nutri.png"
            alt="Identidade visual de Otávio Costa Garcia"
            width={2001}
            height={1601}
            className="media-slot__mark"
            sizes="(min-width: 58rem) 240px, 56vw"
          />
          <div className="media-slot__caption">
            <span className="media-slot__title">{aboutContent.heading}</span>
            <span className="media-slot__note">
              {aboutContent.portraitSlotLabel}
            </span>
          </div>
        </div>

        <div>
          <h2 id="about-heading" className="section-title">
            {aboutContent.heading}
          </h2>
          <p className="about-subtitle">{aboutContent.subtitle}</p>

          <div className="about-bio">
            {aboutContent.bioParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <dl className="credentials-list">
            {aboutContent.credentials.map((item) => (
              <div key={item.label} className="credential-row">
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
