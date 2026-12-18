const rawPublishableKey =
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY?.trim() || "";

const normalizedPublishableKey =
  rawPublishableKey.startsWith("pk_") && !rawPublishableKey.endsWith("...")
    ? rawPublishableKey
    : null;

export const start2027Config = {
  project: {
    name: "Projeto Start 2027",
    slug: "/start-2027",
    durationDays: 45,
    durationLabel: "45 dias",
    startDateLabel: "04 de janeiro de 2027",
    startDateShort: "04/01/2027",
    endDateLabel: "17 de fevereiro de 2027",
    endDateShort: "17/02/2027",
    enrollmentDeadlineLabel: "03 de janeiro de 2027",
    enrollmentDeadlineShort: "03/01/2027",
    limitedSpotsLabel: "Vagas limitadas",
    enrollmentRule:
      "Inscrições abertas até 03/01/2027 ou até o preenchimento das vagas da turma.",
  },
  checkout: {
    publishableKey: normalizedPublishableKey,
    priceDisplay: process.env.NEXT_PUBLIC_START_2027_PRICE_DISPLAY?.trim() || null,
    installmentsDisplay:
      process.env.NEXT_PUBLIC_START_2027_INSTALLMENTS_DISPLAY?.trim() || null,
    paymentTypeSummary: "Pagamento único à vista (sem parcelamento)",
    installmentsNote:
      process.env.NEXT_PUBLIC_START_2027_INSTALLMENTS_NOTE?.trim() ||
      "Pagamento único à vista no valor integral (não há opção de parcelamento). As formas de pagamento habilitadas são exibidas diretamente no formulário seguro da Stripe.",
  },
  contact: {
    whatsappQuestionMessage:
      process.env.NEXT_PUBLIC_START_2027_WHATSAPP_MESSAGE?.trim() ||
      "Olá! Vi a página do Projeto Start 2027 (45 dias a partir de 04/01/2027) e gostaria de tirar uma dúvida antes de garantir minha vaga.",
    whatsappConfirmedMessage:
      "Olá! Acabei de concluir minha inscrição no Projeto Start 2027 e gostaria de receber as orientações iniciais do grupo e do Portal Digital.",
  },
} as const;
