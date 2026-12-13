import { siteConfig } from "@/lib/config/site";
import { LandingExperience } from "@/components/LandingExperience";

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.brand.name,
    jobTitle: `${siteConfig.brand.role} (${siteConfig.brand.crn})`,
    url: siteConfig.brand.domain,
    knowsAbout: [
      "Nutrição Esportiva",
      "Nutrição Clínica",
      "Hipertrofia",
      "Redução de gordura corporal",
      "Recomposição corporal",
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <LandingExperience />
    </>
  );
}
