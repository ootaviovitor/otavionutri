"use client";

import { useState } from "react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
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

export function LandingExperience() {
  const [preConsultOpen, setPreConsultOpen] = useState(false);

  return (
    <>
      <RevealObserver />
      <a href="#conteudo-principal" className="skip-link">
        Pular para o conteúdo principal
      </a>

      <SiteHeader />

      <main id="conteudo-principal">
        <HeroSection onOpenPreConsultation={() => setPreConsultOpen(true)} />
        <ContextSection />
        <ValuePropositionSection />
        <MethodologySection />
        <DigitalExperienceSection />
        <JourneySection />
        <ZeroOrientationSection />
        <AboutSection />
        <PreConsultationSection
          onOpenPreConsultation={() => setPreConsultOpen(true)}
        />
        <FaqSection />
        <FinalCtaSection />
        <NewsletterSection />
      </main>

      <SiteFooter />

      <PreConsultationModal
        open={preConsultOpen}
        onClose={() => setPreConsultOpen(false)}
      />
    </>
  );
}
