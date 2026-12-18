import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { UnsubscribeClient } from "./UnsubscribeClient";

export const metadata: Metadata = {
  title: "Descadastro da Newsletter",
  description:
    "Gerencie ou cancele seu consentimento de comunicação na newsletter de Otávio Costa Garcia.",
  robots: { index: false, follow: false },
};

interface DescadastroPageProps {
  searchParams: Promise<{ token?: string; canal?: string }>;
}

export default async function DescadastroPage({
  searchParams,
}: DescadastroPageProps) {
  const params = await searchParams;
  const token = typeof params.token === "string" ? params.token : null;
  const rawChannel = typeof params.canal === "string" ? params.canal : "all";
  const initialChannel =
    rawChannel === "whatsapp" || rawChannel === "email" || rawChannel === "all"
      ? rawChannel
      : "all";

  return (
    <>
      <SiteHeader />
      <main className="container legal-page">
        <h1>Descadastro da Newsletter</h1>
        <p>
          Em conformidade com a LGPD, você pode revogar seu consentimento para
          um canal específico ou encerrar completamente o recebimento de
          comunicações.
        </p>

        <UnsubscribeClient token={token} initialChannel={initialChannel} />
      </main>
      <SiteFooter />
    </>
  );
}
