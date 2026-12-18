import { preConsultationContent } from "@/lib/content/landing";
import { trackEvent } from "@/lib/analytics/track";
import { Section } from "@/components/ui/Section";

interface PreConsultationSectionProps {
  onOpenPreConsultation: () => void;
}

export function PreConsultationSection({
  onOpenPreConsultation,
}: PreConsultationSectionProps) {
  return (
    <Section id="pre-consulta" ariaLabelledBy="preconsult-heading">
      <div className="preconsult-box" data-reveal-item>
        <div>
          <h2 id="preconsult-heading" className="section-title">
            {preConsultationContent.heading}
          </h2>
          <p className="section-lead">{preConsultationContent.description}</p>
        </div>

        <button
          type="button"
          className="btn btn--primary"
          onClick={() => {
            trackEvent({
              name: "cta_pre_consultation_click",
              location: "section",
            });
            onOpenPreConsultation();
          }}
        >
          {preConsultationContent.ctaLabel}
        </button>
      </div>
    </Section>
  );
}
