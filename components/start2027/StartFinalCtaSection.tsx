import { siteConfig } from "@/lib/config/site";
import { start2027Config } from "@/lib/config/start2027";
import {
  startFinalCtaContent,
  startOfferContent,
} from "@/lib/content/start2027";
import { isStart2027CheckoutConfigured } from "@/lib/stripe/server";
import { buildWhatsAppUrl } from "@/lib/utils/whatsapp";
import { TrackedAnchor } from "@/components/analytics/TrackedAnchor";
import { StartFinalCheckoutButton } from "@/components/start2027/StartFinalCheckoutButton";
import { Section } from "@/components/ui/Section";
import { ArrowUpRightIcon } from "@/components/ui/Icons";

export function StartFinalCtaSection() {
  const { contact } = start2027Config;
  const whatsappUrl = buildWhatsAppUrl(contact.whatsappQuestionMessage);
  const isCheckoutReady = isStart2027CheckoutConfigured();

  return (
    <Section id="garantir-vaga" ariaLabelledBy="start-final-cta-heading">
      <div className="final-cta">
        <h2 id="start-final-cta-heading" className="section-title">
          {startFinalCtaContent.heading}
        </h2>
        <p className="section-lead">{startFinalCtaContent.description}</p>

        <div className="hero__actions">
          {isCheckoutReady ? (
            <StartFinalCheckoutButton
              label={startOfferContent.checkoutCtaLabel}
            />
          ) : (
            <a href="#inscricao" className="btn btn--primary">
              Ver detalhes da inscrição
            </a>
          )}

          <TrackedAnchor
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--secondary"
            analyticsEvent={{
              name: "cta_whatsapp_click",
              location: "start2027_final_cta",
            }}
          >
            {startOfferContent.whatsappCtaLabel}
            <ArrowUpRightIcon />
          </TrackedAnchor>
        </div>

        <p className="final-cta__availability">
          {siteConfig.contact.availabilityNote}
        </p>
      </div>
    </Section>
  );
}
