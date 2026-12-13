import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/config/site";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { buildWhatsAppUrl } from "@/lib/utils/whatsapp";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description:
    "Política de Privacidade e tratamento de dados pessoais (LGPD) da página oficial de Otávio Costa Garcia.",
  alternates: { canonical: "/privacidade" },
};

export default function PrivacyPage() {
  const whatsappUrl = buildWhatsAppUrl(
    "Olá! Gostaria de tratar sobre dados pessoais e privacidade (LGPD)."
  );

  return (
    <>
      <SiteHeader />
      <main className="container legal-page">
        <h1>Política de Privacidade</h1>
        <p>
          Versão {siteConfig.privacy.version} · Atualizada em{" "}
          {siteConfig.privacy.updatedAt}.
        </p>

        <h2>1. Controlador dos dados</h2>
        <p>
          Esta página é mantida por <strong>{siteConfig.brand.name}</strong>,{" "}
          {siteConfig.brand.role} ({siteConfig.brand.crn}), acessível em{" "}
          <strong>{siteConfig.brand.domain}</strong>.
        </p>

        <h2>2. Quais dados coletamos e para qual finalidade</h2>
        <ul>
          <li>
            <strong>
              {siteConfig.newsletter.editorialName ?? "Newsletter"} (e-mail
              obrigatório e WhatsApp opcional):
            </strong>{" "}
            utilizados exclusivamente para envio de conteúdos informativos e
            atualizações relacionadas à nutrição, mediante consentimento
            específico e separado por canal.
          </li>
          <li>
            <strong>Pré-consulta gratuita (Typebot):</strong> as respostas
            fornecidas voluntariamente no fluxo interativo servem apenas para
            organizar o primeiro contato caso você opte por conversar sobre o
            acompanhamento nutricional.
          </li>
          <li>
            <strong>Contato direto pelo WhatsApp:</strong> utilizado para
            esclarecimento de dúvidas e alinhamento comercial do acompanhamento de
            90 dias.
          </li>
          <li>
            <strong>Métricas de navegação (Google Analytics 4):</strong>{" "}
            carregadas exclusivamente após o seu aceite no banner de
            privacidade, para medir visualizações de página e cliques em botões
            de contato sem envio de dados pessoais identificáveis. Você pode
            alterar ou revogar essa opção a qualquer momento em{" "}
            <em>Preferências de cookies</em> no rodapé.
          </li>
        </ul>

        <h2>3. Consentimentos independentes e descadastro</h2>
        <p>
          Os consentimentos para recebimento por e-mail e por WhatsApp são
          solicitados separadamente. Você pode revogar o consentimento a
          qualquer momento pela{" "}
          <Link href={siteConfig.privacy.unsubscribePath}>
            página de descadastro
          </Link>{" "}
          ou solicitando diretamente pelo{" "}
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            WhatsApp oficial
          </a>
          .
        </p>

        <h2>4. Segurança e retenção</h2>
        <p>
          Aplicamos coleta mínima de dados, tráfego criptografado via HTTPS e
          controle de acesso restrito no banco de dados.{" "}
          {siteConfig.privacy.retentionDescription}
        </p>

        <h2>5. Direitos do titular (LGPD)</h2>
        <p>
          Nos termos da Lei nº 13.709/2018 (LGPD), você pode solicitar
          confirmação de tratamento, acesso, correção, portabilidade, revogação
          do consentimento ou exclusão de seus dados pessoais pelo WhatsApp{" "}
          <strong>{siteConfig.contact.whatsappDisplay}</strong>.
        </p>

        <p style={{ marginTop: "2.5rem" }}>
          <Link href="/" className="btn btn--secondary">
            Voltar para a página inicial
          </Link>
        </p>
      </main>
      <SiteFooter />
    </>
  );
}
