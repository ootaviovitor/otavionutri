import type { Metadata } from "next";
import { siteConfig } from "@/lib/config/site";
import { start2027Config } from "@/lib/config/start2027";
import { Start2027Experience } from "@/components/start2027/Start2027Experience";

const pageTitle = "Projeto Start 2027 · Acompanhamento em Grupo de 45 Dias";
const fullSocialTitle = `${pageTitle} · ${siteConfig.brand.name}`;
const pageDescription =
  "Acompanhamento nutricional profissional em grupo por 45 dias, de 04 de janeiro a 17 de fevereiro de 2027. Direcionamento estruturado para emagrecimento e ganho de massa magra, Portal Digital por fases e grupo exclusivo no WhatsApp. CRN-11 5161.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  keywords: [
    "Projeto Start 2027",
    "acompanhamento nutricional em grupo",
    "emagrecimento",
    "ganho de massa magra",
    "nutricionista esportivo",
    "Otávio Costa Garcia",
    "CRN-11 5161",
  ],
  alternates: { canonical: start2027Config.project.slug },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: `${siteConfig.brand.domain}${start2027Config.project.slug}`,
    siteName: `${siteConfig.brand.name} · ${siteConfig.brand.role}`,
    title: fullSocialTitle,
    description: pageDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: fullSocialTitle,
    description: pageDescription,
  },
};

export default function Start2027Page() {
  const pageUrl = `${siteConfig.brand.domain}${start2027Config.project.slug}`;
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
      },
      {
        "@type": "Service",
        "@id": `${pageUrl}/#service`,
        name: `${start2027Config.project.name} · ${siteConfig.brand.name}`,
        description: pageDescription,
        url: pageUrl,
        serviceType: "Acompanhamento Nutricional em Grupo Online (45 dias)",
        areaServed: "BR",
        provider: {
          "@id": `${siteConfig.brand.domain}/#person`,
        },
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
      <Start2027Experience />
    </>
  );
}
