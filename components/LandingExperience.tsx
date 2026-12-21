"use client";

import { useState } from "react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { StickyMobileCta } from "@/components/layout/StickyMobileCta";
import { HeroSection } from "@/components/sections/HeroSection";
import { ContextSection } from "@/components/sections/ContextSection";
import { ValuePropositionSection } from "@/components/sections/ValuePropositionSection";
import { MethodologySection } from "@/components/sections/MethodologySection";
import { DigitalExperienceSection } from "@/components/sections/DigitalExperienceSection";
import { JourneySection } from "@/components/sections/JourneySection";
import { ZeroOrientationSection } from "@/components/sections/ZeroOrientationSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { PreConsultationSection } from "@/components/sections/PreConsultationSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { NewsletterSection } from "@/components/sections/NewsletterSection";
import { PreConsultationModal } from "@/components/modals/PreConsultationModal";
import { RevealObserver } from "@/components/ui/RevealObserver";
import { ActMarker } from "@/components/ui/ActMarker";
import { OpeningGate } from "@/components/motion/OpeningGate";
import { ScrollStoryEffects } from "@/components/motion/ScrollStoryEffects";
import { ThreadRail } from "@/components/motion/ThreadRail";
import { actChapters } from "@/lib/content/landing";

export function LandingExperience() {
  const [preConsultOpen, setPreConsultOpen] = useState(false);

  return (
    <>
      <RevealObserver />
      <ScrollStoryEffects />
      <div data-page="landing">
        <a href="#conteudo-principal" className="skip-link">
          Pular para o conteúdo principal
        </a>

        <SiteHeader />

        <main id="conteudo-principal">
          <div className="act" data-act="1">
            <OpeningGate />
            <div className="opening-stage">
              <HeroSection
                onOpenPreConsultation={() => setPreConsultOpen(true)}
              />
              <ContextSection />
            </div>
          </div>

          <div className="act" data-act="2">
            <ActMarker
              numeral={actChapters.metodo.numeral}
              label={actChapters.metodo.label}
            />
            <ValuePropositionSection />
            <MethodologySection />
            <DigitalExperienceSection />
          </div>

          <div className="act" data-act="3">
            <ActMarker
              numeral={actChapters.percurso.numeral}
              label={actChapters.percurso.label}
            />
            <JourneySection />
            <ZeroOrientationSection />
            <AboutSection />
          </div>

          <div className="act" data-act="4">
            <ActMarker
              numeral={actChapters.decisao.numeral}
              label={actChapters.decisao.label}
            />
            <PreConsultationSection
              onOpenPreConsultation={() => setPreConsultOpen(true)}
            />
            <FaqSection />
            <FinalCtaSection />
            <NewsletterSection />
          </div>
        </main>

        <SiteFooter />
        <ThreadRail />
        <StickyMobileCta />
      </div>

      <PreConsultationModal
        open={preConsultOpen}
        onClose={() => setPreConsultOpen(false)}
      />
    </>
  );
}
