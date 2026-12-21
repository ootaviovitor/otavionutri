import { aboutContent, bridgeLines } from "@/lib/content/landing";
import { Section } from "@/components/ui/Section";
import { SectionBridge } from "@/components/ui/SectionBridge";
import { BrandSymbol } from "@/components/visual/BrandSymbol";

/**
 * Sobre claro, de respiro (decisão do Otávio em 20/12/2026): única seção
 * clara da página, marcando a virada "agora você conhece quem conduz".
 * Tokens da seção clara na spec de design / globals.css (.section--light).
 */
export function AboutSection() {
  return (
    <Section
      id="sobre"
      className="section--light about-section"
      ariaLabelledBy="about-heading"
    >
      <div className="about-grid">
        {/*
          TODO-FOTO: placeholder no formato final do retrato (4/5). Quando a
          foto do Otávio estiver pronta, substituir este bloco por <Image>
          (next/image) preenchendo o slot, com borda areia fina e sem card
          escuro em volta. Direção do manual: luz quente controlada.
        */}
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
          <p className="about-eyebrow" data-reveal-item>
            Quem conduz
          </p>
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

          {/* Trajetória datada: autoridade sem promessa de resultado */}
          <ol className="about-timeline">
            {aboutContent.timeline.map((item) => (
              <li
                key={item.marker}
                className="about-timeline__item"
                data-reveal-item
              >
                <span className="about-timeline__marker">{item.marker}</span>
                <div>
                  <h3 className="about-timeline__title">{item.title}</h3>
                  <p className="about-timeline__detail">{item.detail}</p>
                </div>
              </li>
            ))}
          </ol>

          <dl className="credentials-list">
            {aboutContent.credentials.map((item) => (
              <div
                key={item.id}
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

      <SectionBridge text={bridgeLines.sobre} />
    </Section>
  );
}
