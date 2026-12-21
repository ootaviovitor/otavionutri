import { bridgeLines, zeroOrientationContent } from "@/lib/content/landing";
import { SectionBridge } from "@/components/ui/SectionBridge";
import { Section } from "@/components/ui/Section";

/**
 * Ato III — a pausa. A Orientação Zero é o único bloco full-bleed sem cards
 * da página: tipografia grande, hairlines e revelação lenta. É o contraponto
 * silencioso entre a Jornada (progresso) e o Sobre (humanidade).
 */
export function ZeroOrientationSection() {
  return (
    <Section
      id="orientacao-zero"
      className="zero-section"
      ariaLabelledBy="zero-heading"
    >
      <div className="zero-pause" data-pause="true">
        <h2
          id="zero-heading"
          className="zero-pause__title"
          data-reveal-item
        >
          {zeroOrientationContent.heading}
        </h2>

        <div className="zero-pause__body">
          <div className="zero-copy">
            {zeroOrientationContent.paragraphs.map((paragraph) => (
              <p key={paragraph} data-reveal-item>
                {paragraph}
              </p>
            ))}
          </div>

          <ol className="zero-principles">
            {zeroOrientationContent.principles.map((item, index) => (
              <li
                key={item.label}
                className="zero-principle"
                data-reveal-item
              >
                <span className="zero-principle__index" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="zero-principle__title">{item.label}</h3>
                <p className="zero-principle__detail">{item.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <SectionBridge text={bridgeLines.orientacaoZero} />
    </Section>
  );
}
