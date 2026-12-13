import { siteConfig } from "@/lib/config/site";
import { finalCtaContent } from "@/lib/content/landing";
import { buildWhatsAppUrl } from "@/lib/utils/whatsapp";
import { TrackedAnchor } from "@/components/analytics/TrackedAnchor";
import { Section } from "@/components/ui/Section";
import { ArrowUpRightIcon } from "@/components/ui/Icons";

export function FinalCtaSection() {
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <Section id="contato" ariaLabelledBy="final-cta-heading">
      <div className="final-cta">
        <h2 id="final-cta-heading" className="section-title">
          {finalCtaContent.heading}
        </h2>
        <p className="section-lead">{finalCtaContent.description}</p>

        <div className="hero__actions">
          <TrackedAnchor
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--primary"
            analyticsEvent={{
              name: "cta_whatsapp_click",
              location: "final_cta",
            }}
          >
            {finalCtaContent.ctaLabel}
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
