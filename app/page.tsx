import { siteConfig } from "@/lib/config/site";
import { LandingExperience } from "@/components/LandingExperience";

export default function HomePage() {
  const socialUrls = siteConfig.social
    .map((item) => item.href)
    .filter((href): href is string => Boolean(href));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteConfig.brand.domain}/#person`,
        name: siteConfig.brand.name,
        jobTitle: `${siteConfig.brand.role} (${siteConfig.brand.crn})`,
        url: siteConfig.brand.domain,
        ...(socialUrls.length > 0 ? { sameAs: socialUrls } : {}),
        knowsAbout: [
          "Nutrição Esportiva",
          "Nutrição Clínica",
          "Hipertrofia",
          "Redução de gordura corporal",
          "Recomposição corporal",
        ],
      },
      {
        "@type": "ProfessionalService",
        "@id": `${siteConfig.brand.domain}/#service`,
        name: `${siteConfig.brand.name} · Acompanhamento Nutricional de 90 Dias`,
        description:
          "Acompanhamento nutricional individualizado de 90 dias para hipertrofia, redução de gordura e recomposição corporal. Atendimento online com consulta inicial, planejamento alimentar em até 24h, portal do paciente e check-ins quinzenais.",
        url: siteConfig.brand.domain,
        serviceType: "Nutrição Clínica e Esportiva Online",
        areaServed: "BR",
        provider: {
          "@id": `${siteConfig.brand.domain}/#person`,
        },
        ...(socialUrls.length > 0 ? { sameAs: socialUrls } : {}),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <LandingExperience />
    </>
  );
}
