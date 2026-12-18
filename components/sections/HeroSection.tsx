import { heroContent } from "@/lib/content/landing";
import { buildWhatsAppUrl } from "@/lib/utils/whatsapp";
import { trackEvent } from "@/lib/analytics/track";
import { ArrowUpRightIcon } from "@/components/ui/Icons";
import { BrandSymbol } from "@/components/visual/BrandSymbol";

interface HeroSectionProps {
  onOpenPreConsultation: () => void;
}

export function HeroSection({ onOpenPreConsultation }: HeroSectionProps) {
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <section className="hero" aria-labelledby="hero-heading">
      <BrandSymbol className="hero__watermark" decorative />
      <div className="container hero__grid">
        <div className="hero__copy">
          <h1 id="hero-heading" className="hero__title">
            {heroContent.headline}
          </h1>
          <p className="hero__subtitle">{heroContent.subheadline}</p>

          <div className="hero__actions">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary"
              onClick={() =>
                trackEvent({ name: "cta_whatsapp_click", location: "hero" })
              }
            >
              {heroContent.primaryCta}
              <ArrowUpRightIcon />
            </a>
            <button
              type="button"
              className="btn btn--secondary"
              onClick={() => {
                trackEvent({
                  name: "cta_pre_consultation_click",
                  location: "hero",
                });
                onOpenPreConsultation();
              }}
            >
              {heroContent.secondaryCta}
            </button>
          </div>

          <div className="hero__meta">
            <span>{heroContent.credentialsLine}</span>
            <span>Hipertrofia · Redução de gordura · Recomposição corporal</span>
          </div>
        </div>

        <div className="hero__visual">
          <div className="media-slot media-slot--hero">
            <BrandSymbol
              className="media-slot__mark"
              label="Símbolo profissional de Otávio Costa Garcia"
            />
            <div className="media-slot__caption">
              <span className="media-slot__title">
                Acompanhamento Nutricional de 90 Dias
              </span>
              <span className="media-slot__note">
                Consulta inicial por videochamada, plano em até 24h e ajustes
                quinzenais.
              </span>
            </div>
          </div>
        </div>
      </div>

      <a
        href="#contexto"
        className="hero__cue"
        data-gate-forward
        aria-label="Descer para o contexto do acompanhamento"
      >
        <span className="hero__cue-label">Contexto</span>
        <span className="hero__cue-line" aria-hidden="true" />
      </a>
    </section>
  );
}
