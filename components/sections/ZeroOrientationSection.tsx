import { zeroOrientationContent } from "@/lib/content/landing";
import { Section, SectionHeader } from "@/components/ui/Section";

export function ZeroOrientationSection() {
  return (
    <Section id="orientacao-zero" ariaLabelledBy="zero-heading">
      <SectionHeader id="zero-heading" title={zeroOrientationContent.heading} />

      <div className="zero-grid">
        <div className="zero-copy">
          {zeroOrientationContent.paragraphs.map((paragraph) => (
            <p key={paragraph} data-reveal-item>
              {paragraph}
            </p>
          ))}
        </div>

        <div className="zero-principles">
          {zeroOrientationContent.principles.map((item) => (
            <article
              key={item.label}
              className="zero-principle"
              data-reveal-item
            >
              <h3 className="zero-principle__title">{item.label}</h3>
              <p className="zero-principle__detail">{item.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}
