import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import { siteConfig } from "@/lib/config/site";
import { AnalyticsScripts } from "@/components/analytics/AnalyticsScripts";
import { CookieConsentBanner } from "@/components/analytics/CookieConsentBanner";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-dm-sans",
  display: "swap",
});

const pageTitle =
  "Otávio Costa Garcia · Nutricionista Esportivo | Acompanhamento de 90 Dias";
const pageDescription =
  "Acompanhamento nutricional individualizado de 90 dias para hipertrofia, redução de gordura e recomposição corporal. Consulta online, planejamento em até 24h, portal do paciente e check-ins quinzenais. CRN-11 5161.";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.brand.domain),
  title: {
    default: pageTitle,
    template: "%s · Otávio Costa Garcia | Nutricionista",
  },
  description: pageDescription,
  keywords: [
    "nutricionista",
    "nutrição esportiva",
    "acompanhamento nutricional",
    "hipertrofia",
    "redução de gordura",
    "recomposição corporal",
    "nutricionista online",
    "Otávio Costa Garcia",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: siteConfig.brand.domain,
    siteName: `${siteConfig.brand.name} · ${siteConfig.brand.role}`,
    title: pageTitle,
    description: pageDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#09090b",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pt-BR"
      className={`${cormorant.variable} ${dmSans.variable}`}
    >
      <body>
        {children}
        <AnalyticsScripts />
        <CookieConsentBanner />
      </body>
    </html>
  );
}
