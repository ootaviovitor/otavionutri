import { SiteFooter } from "@/components/layout/SiteFooter";
import { NewsletterSection } from "@/components/sections/NewsletterSection";
import { StartHeader } from "@/components/start2027/StartHeader";
import { StartHeroSection } from "@/components/start2027/StartHeroSection";
import { StartContextSection } from "@/components/start2027/StartContextSection";
import { StartTracksSection } from "@/components/start2027/StartTracksSection";
import { StartRoadmapSection } from "@/components/start2027/StartRoadmapSection";
import { StartMethodologySection } from "@/components/start2027/StartMethodologySection";
import { StartOfferSection } from "@/components/start2027/StartOfferSection";
import { StartAboutSection } from "@/components/start2027/StartAboutSection";
import { StartFaqSection } from "@/components/start2027/StartFaqSection";
import { StartFinalCtaSection } from "@/components/start2027/StartFinalCtaSection";

export function Start2027Experience() {
  return (
    <>
      <a href="#conteudo-principal" className="skip-link">
        Pular para o conteúdo principal
      </a>

      <StartHeader />

      <main id="conteudo-principal">
        <StartHeroSection />
        <StartContextSection />
        <StartTracksSection />
        <StartRoadmapSection />
        <StartMethodologySection />
        <StartOfferSection />
        <StartAboutSection />
        <StartFaqSection />
        <StartFinalCtaSection />
        <NewsletterSection editorialBelowHeading />
      </main>

      <SiteFooter />
    </>
  );
}
