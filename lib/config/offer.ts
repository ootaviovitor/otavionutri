export const offerConfig = {
  name: "Acompanhamento Nutricional de 90 Dias",
  durationDays: 90,
  durationLabel: "90 dias (três meses)",
  initialConsultationDuration: "45 a 60 minutos",
  planDeliverySla: "em até 24 horas após a consulta",
  checkInFrequency: "quinzenais",
  /**
   * Regra ética (Seções 4.3, 8.3 e 12 da PRD):
   * Não exibir o preço publicamente na v1 sem validação normativa.
   * Manter configurável para atualização após validação.
   */
  pricing: {
    basePriceBrl: 1200,
    formattedBasePrice: "R$ 1.200,00",
    showPublicPrice: process.env.NEXT_PUBLIC_SHOW_PUBLIC_PRICE === "true",
    paymentMethod: "Stripe (link enviado individualmente após alinhamento pelo WhatsApp)",
    installmentsNote:
      "Possibilidade de parcelamento conforme disponibilidade da conta; eventuais custos adicionais do parcelamento são informados antes da confirmação.",
  },
  includedItems: [
    "Consulta inicial individualizada por videochamada (45 a 60 min)",
    "Investigação dos 4 pilares e do contexto real de rotina",
    "Orientação Zero para início prático imediato",
    "Planejamento alimentar entregue em até 24 horas após a consulta",
    "Check-ins quinzenais estruturados",
    "Avaliação da evolução da composição corporal no contexto clínico",
    "Análise dos check-ins e feedback profissional",
    "Ajustes no planejamento sempre que necessários",
    "Acesso ao portal digital do paciente",
    "Contato direto com o nutricionista pelo WhatsApp durante os 90 dias",
  ],
} as const;
