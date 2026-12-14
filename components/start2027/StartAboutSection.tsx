import { aboutContent } from "@/lib/content/landing";
import { siteConfig } from "@/lib/config/site";
import { Section } from "@/components/ui/Section";
import { BrandSymbol } from "@/components/visual/BrandSymbol";

export function StartAboutSection() {
  return (
    <Section id="sobre" ariaLabelledBy="start-about-heading">
      <div className="start-about-grid">
        <aside
          className="start-about-plate"
          aria-label="Identidade profissional e registro"
        >
          <div className="start-about-plate__top">
            <BrandSymbol
              className="start-about-plate__mark"
              label="Símbolo profissional de Otávio Costa Garcia"
            />
            <div>
              <p className="start-about-plate__name">{siteConfig.brand.name}</p>
              <p className="start-about-plate__crn">
                {siteConfig.brand.role} · {siteConfig.brand.crn}
              </p>
            </div>
          </div>

          <ul className="start-about-plate__facts">
            <li>12 anos desde a graduação em Nutrição</li>
            <li>8 anos em consultório com foco em composição corporal</li>
            <li>Vivência prática contínua em musculação e performance</li>
            <li>Atendimento online estruturado em todo o Brasil</li>
          </ul>
        </aside>

        <div>
          <h2 id="start-about-heading" className="section-title">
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
