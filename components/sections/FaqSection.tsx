import { bridgeLines, faqContent } from "@/lib/content/landing";
import { SectionBridge } from "@/components/ui/SectionBridge";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Accordion } from "@/components/ui/Accordion";

export function FaqSection() {
  return (
    <Section id="duvidas" surface ariaLabelledBy="faq-heading">
      <SectionHeader
        id="faq-heading"
        title={faqContent.heading}
        lead={faqContent.lead}
      />

      <div data-reveal-item>
        <Accordion items={faqContent.items} animated />
      </div>

      <SectionBridge text={bridgeLines.faq} />
    </Section>
  );
}
