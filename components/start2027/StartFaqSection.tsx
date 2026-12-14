import { startFaqContent } from "@/lib/content/start2027";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Accordion } from "@/components/ui/Accordion";

export function StartFaqSection() {
  return (
    <Section id="duvidas" surface ariaLabelledBy="start-faq-heading">
      <SectionHeader
        id="start-faq-heading"
        title={startFaqContent.heading}
        lead={startFaqContent.lead}
      />
      <Accordion items={startFaqContent.items} />
    </Section>
  );
}
