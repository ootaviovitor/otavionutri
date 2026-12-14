import { start2027Config } from "@/lib/config/start2027";
import { startHeroContent } from "@/lib/content/start2027";
import { buildWhatsAppUrl } from "@/lib/utils/whatsapp";
import { TrackedAnchor } from "@/components/analytics/TrackedAnchor";
import { ArrowUpRightIcon } from "@/components/ui/Icons";
import { BrandSymbol } from "@/components/visual/BrandSymbol";

export function StartHeroSection() {
  const whatsappUrl = buildWhatsAppUrl(
    start2027Config.contact.whatsappQuestionMessage
  );

  return (
    <section className="start-hero" aria-labelledby="start-hero-heading">
      <BrandSymbol className="start-hero__watermark" decorative />
      <div className="container start-hero__grid">
        <div>
          <h1 id="start-hero-heading" className="start-hero__title">
            {startHeroContent.headline}
          </h1>
          <p className="start-hero__subtitle">{startHeroContent.subheadline}</p>

          <div className="start-hero__actions">
            <a href="#inscricao" className="btn btn--primary">
              {startHeroContent.primaryCta}
            </a>

            <TrackedAnchor
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--secondary"
              analyticsEvent={{
                name: "cta_whatsapp_click",
                location: "start2027_hero",
              }}
            >
              {startHeroContent.secondaryCta}
              <ArrowUpRightIcon />
            </TrackedAnchor>
          </div>

          <p className="start-hero__meta">{startHeroContent.credentialsLine}</p>
        </div>

        <aside
          className="start-dossier"
          aria-labelledby="start-dossier-heading"
        >
          <div className="start-dossier__header">
            <h2 id="start-dossier-heading" className="start-dossier__title">
              {startHeroContent.dossierTitle}
            </h2>
            <span className="start-dossier__badge">
              {start2027Config.project.limitedSpotsLabel}
            </span>
          </div>

          <dl className="start-dossier__list">
            {startHeroContent.dossierRows.map((row) => (
              <div key={row.label} className="start-dossier__row">
                <dt>{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  );
}
