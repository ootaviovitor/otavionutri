export interface SocialLink {
  id: "instagram";
  label: string;
  href: string | null;
}

export const siteConfig = {
  brand: {
    name: "Otávio Costa Garcia",
    role: "Nutricionista",
    specialtyLine: "Nutrição Clínica e Esportiva",
    crn: "CRN-11 5161",
    domain: "https://www.otavionutri.com.br",
    emailPublicNote: "Atendimento online com acompanhamento contínuo.",
  },
  contact: {
    whatsappPhoneE164: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "5599984392185",
    whatsappDisplay: "+55 99 98439-2185",
    whatsappDefaultMessage:
      process.env.NEXT_PUBLIC_WHATSAPP_MESSAGE ??
      "Olá! Conheci seu acompanhamento nutricional de 90 dias pela sua página e gostaria de entender melhor como funciona.",
    availabilityNote:
      "Você pode enviar mensagem a qualquer momento. As respostas acontecem conforme a disponibilidade profissional.",
  },
  typebot: {
    url:
      process.env.NEXT_PUBLIC_TYPEBOT_URL ??
      "https://typebot.co/pre-consulta-drotavio",
    title: "Pré-consulta gratuita",
  },
  social: [
    {
      id: "instagram",
      label: "Instagram",
      href:
        process.env.NEXT_PUBLIC_INSTAGRAM_URL ??
        "https://www.instagram.com/otavviocosta",
    },
  ] satisfies SocialLink[],
  privacy: {
    version: "1.0",
    updatedAt: "12 de dezembro de 2026",
    path: "/privacidade",
    unsubscribePath: "/descadastro",
    retentionDescription:
      "Os dados cadastrados permanecem armazenados enquanto houver consentimento ativo. Registros pendentes não confirmados são excluídos após 30 dias.",
  },
  newsletter: {
    editorialName: "Padrão Fitness Newsletter" as string | null,
    providerConfigured: false,
    plannedProvider: "aws_ses" as const,
  },
  analytics: {
    gaMeasurementId:
      process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() || "G-S42ZDPR4QT",
    gtmId: process.env.NEXT_PUBLIC_GTM_ID?.trim() || null,
  },
} as const;
