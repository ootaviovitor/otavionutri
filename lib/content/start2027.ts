import type { AccordionEntry } from "@/components/ui/Accordion";

export interface StartTrack {
  id: "emagrecimento" | "massa-magra";
  label: string;
  title: string;
  summary: string;
  focusPoints: string[];
}

export interface StartPhase {
  phase: string;
  period: string;
  days: string;
  title: string;
  detail: string;
}

export const startHeroContent = {
  headline: "Projeto Start 2027: 45 dias de direção prática em grupo.",
  subheadline:
    "De 04 de janeiro a 17 de fevereiro de 2027, receba acesso ao acompanhamento profissional de Otávio Costa Garcia com direcionamento alimentar por objetivo — emagrecimento ou ganho de massa magra —, Portal Digital por fases e grupo exclusivo no WhatsApp.",
  primaryCta: "Quero garantir minha vaga",
  secondaryCta: "Tirar dúvidas no WhatsApp",
  credentialsLine:
    "Otávio Costa Garcia · Nutricionista · CRN-11 5161 · Inscrições até 03/01/2027",
  dossierTitle: "Ficha técnica da turma",
  dossierRows: [
    { label: "Início oficial", value: "04 de janeiro de 2027" },
    { label: "Ciclo completo", value: "45 dias (até 17/02/2027)" },
    { label: "Inscrições", value: "Até 03/01/2027 · Vagas limitadas" },
    { label: "Objetivos", value: "Emagrecimento e/ou Massa Magra" },
    {
      label: "Estrutura",
      value: "Portal Digital por fase + Grupo exclusivo WhatsApp",
    },
  ],
} as const;

export const startContextContent = {
  heading: "Começar o ano no improviso costuma custar a consistência em duas semanas.",
  lead: "Janeiro frequentemente traz motivação alta, mas planos extremos e falta de direcionamento fazem muita gente abandonar o ritmo antes de fevereiro.",
  situations: [
    {
      title: "Metas de início de ano sem estratégia aplicável",
      description:
        "Cortar alimentos de forma abrupta ou copiar rotinas genéricas que não conversam com seus horários reais de trabalho, família e treino.",
    },
    {
      title: "Insegurança sobre como ajustar para o seu objetivo",
      description:
        "Não saber organizar prioridades nutricionais diferentes para redução de gordura ou construção de massa magra com segurança técnica.",
    },
    {
      title: "Excesso de informação solta e pouca organização",
      description:
        "Pular de dica em dica nas redes sociais sem um cronograma claro do que executar primeiro, o que manter e o que ajustar ao longo das semanas.",
    },
    {
      title: "Executar o processo inteiro sem referência profissional",
      description:
        "Enfrentar oscilações naturais da rotina sozinho, sem um canal direto para tirar dúvidas com um nutricionista durante o percurso.",
    },
  ],
} as const;

export const startTracksContent = {
  heading: "Duas trilhas estruturadas dentro de um mesmo acompanhamento.",
  lead: "Você escolhe a direção compatível com a sua fase atual e conta com a estrutura organizada do Portal Digital e do grupo exclusivo no WhatsApp durante todos os 45 dias.",
  tracks: [
    {
      id: "emagrecimento",
      label: "Trilha 01",
      title: "Emagrecimento",
      summary:
        "Direcionamento nutricional estruturado para redução de gordura corporal sem depender de restrições impraticáveis.",
      focusPoints: [
        "Organização energética compatível com saciedade e rotina real",
        "Priorização de aporte proteico e escolhas práticas para o dia a dia",
        "Estratégias de adesão para trabalho, treinos e compromissos sociais",
      ],
    },
    {
      id: "massa-magra",
      label: "Trilha 02",
      title: "Ganho de massa magra",
      summary:
        "Direcionamento nutricional voltado ao suporte de treino, recuperação muscular e consistência alimentar para hipertrofia.",
      focusPoints: [
        "Estrutura calórica e proteica alinhada à rotina de musculação",
        "Distribuição prática das refeições ao redor dos horários de treino",
        "Orientação coerente sobre hidratação, descanso e suplementação básica",
      ],
    },
  ] satisfies StartTrack[],
  deliverablesTitle: "Como o acompanhamento acontece na prática",
  deliverables: [
    {
      title: "Grupo exclusivo no WhatsApp",
      description:
        "Ambiente fechado com os participantes da turma para orientações contínuas, alinhamento semanal e espaço para tirar dúvidas diretamente com Otávio Costa Garcia.",
    },
    {
      title: "Portal Digital organizado por fase",
      description:
        "Acesso ao portal com diretrizes por objetivo, materiais práticos e sequência de ações divididas ao longo dos 45 dias — sem arquivos perdidos em conversas.",
    },
    {
      title: "Direcionamento alimentar por objetivo",
      description:
        "Orientações estruturadas separadamente para quem entra buscando emagrecimento e para quem busca ganho de massa magra.",
    },
  ],
} as const;

export const startRoadmapContent = {
  heading: "45 dias divididos em 3 fases progressivas.",
  lead: "Do ponto de partida em 04 de janeiro à consolidação em 17 de fevereiro de 2027, cada quinzena tem foco claro para transformar intenção em rotina.",
  phases: [
    {
      phase: "Fase 01",
      days: "Dias 1 a 15",
      period: "04/01 a 18/01/2027",
      title: "Ponto de partida e Orientação Zero",
      detail:
        "Entrada no Portal Digital e no grupo exclusivo, definição da trilha (Emagrecimento ou Massa Magra) e implementação imediata dos primeiros hábitos de base em sono, hidratação, treino e refeições.",
    },
    {
      phase: "Fase 02",
      days: "Dias 16 a 30",
      period: "19/01 a 02/02/2027",
      title: "Consistência e ajustes na rotina real",
      detail:
        "Aprofundamento prático no grupo, resolução de gargalos reais do dia a dia (horários apertados, finais de semana, organização de compras) e reforço das prioridades de cada trilha.",
    },
    {
      phase: "Fase 03",
      days: "Dias 31 a 45",
      period: "03/02 a 17/02/2027",
      title: "Consolidação e continuidade pós-ciclo",
      detail:
        "Revisão da constância construída ao longo das seis semanas e orientações finais para sustentar os hábitos alimentares e a rotina de treino após o encerramento do projeto.",
    },
  ] satisfies StartPhase[],
} as const;

export const startMethodologyContent = {
  heading: "Os 4 pilares e a lógica da Orientação Zero aplicados ao grupo.",
  lead: "Mesmo em grupo, o raciocínio respeita a mesma base clínica: composição corporal depende do conjunto entre sono, hidratação, atividade física, alimentação e contexto real.",
  zeroTitle: "Orientação Zero: começar pelo que se sustenta",
  zeroParagraphs: [
    "Inspirada no princípio de pequenos hábitos e consistência progressiva, a Orientação Zero evita a armadilha clássica de tentar reformular toda a vida na primeira segunda-feira de janeiro.",
    "Nos primeiros dias da turma, você recebe prioridades objetivas e executáveis para ganhar tração desde 04/01/2027 — respeitando sua rotina atual e evitando rupturas precoces.",
  ],
} as const;

export const startOfferContent = {
  heading: "Inscrição e investimento para a turma de 04 de janeiro.",
  lead: "Transparência total sobre o que está incluído no Projeto Start 2027, condições comerciais e diferença para o atendimento individual.",
  includedTitle: "O que você recebe nos 45 dias",
  includedItems: [
    "Participação no grupo exclusivo no WhatsApp de 04/01 a 17/02/2027",
    "Acesso ao Portal Digital com orientações organizadas em 3 fases",
    "Direcionamento alimentar estruturado por objetivo (Emagrecimento ou Massa Magra)",
    "Aplicação guiada dos 4 pilares e da Orientação Zero",
    "Espaço aberto para dúvidas no grupo junto ao nutricionista (CRN-11 5161)",
  ],
  scopeNoteTitle: "Transparência sobre o formato em grupo",
  scopeNote:
    "O Projeto Start 2027 é um acompanhamento nutricional em grupo com direcionamento por objetivo. Não inclui consulta individual por videochamada nem plano alimentar clínico 1:1 (modalidade disponível no Acompanhamento Individual de 90 Dias na página principal). No grupo, você pode enviar dúvidas a qualquer momento e as respostas acontecem conforme disponibilidade profissional.",
  checkoutCtaLabel: "Garantir minha vaga agora",
  checkoutCloseLabel: "Recolher formulário de pagamento",
  checkoutExpandedHint:
    "Preencha seus dados abaixo para concluir sua inscrição com segurança nesta página.",
  whatsappCtaLabel: "Tirar dúvida no WhatsApp antes de entrar",
  pendingTitle: "Inscrições em ativação para a turma de 04/01/2027",
  pendingDescription:
    "Os valores oficiais e o checkout online na Stripe estão sendo finalizados para abertura desta turma. Caso queira confirmar sua participação ou consultar condições antes da liberação pública, fale diretamente pelo WhatsApp.",
  pendingWhatsappCtaLabel: "Consultar condições e reservar pelo WhatsApp",
  stripeSecurityNote:
    "Pagamento processado diretamente no ambiente oficial da Stripe em formulário criptografado na página, sem armazenamento de dados de cartão neste servidor.",
} as const;

export const startFaqContent = {
  heading: "Dúvidas frequentes sobre o Projeto Start 2027",
  lead: "Respostas objetivas sobre funcionamento, datas, formato em grupo e inscrições.",
  items: [
    {
      id: "como-funciona-start",
      question: "Como funciona o Projeto Start 2027 na prática?",
      answer:
        "É um acompanhamento nutricional profissional em grupo com duração de 45 dias, de 04 de janeiro a 17 de fevereiro de 2027. Os participantes têm acesso ao Portal Digital com orientações e materiais organizados em três fases, direcionamento alimentar estruturado para Emagrecimento ou Ganho de Massa Magra e participação no grupo exclusivo no WhatsApp com Otávio Costa Garcia.",
    },
    {
      id: "datas-duracao",
      question: "Quando começa e qual é a duração exata?",
      answer:
        "O projeto começa na segunda-feira, 04 de janeiro de 2027, e segue por 45 dias corridos até 17 de fevereiro de 2027, dividido em três fases quinzenais de 15 dias cada.",
    },
    {
      id: "emagrecimento-massa",
      question: "Serve tanto para emagrecimento quanto para ganho de massa magra?",
      answer:
        "Sim. Dentro do projeto existem duas trilhas estruturadas por objetivo — uma voltada ao emagrecimento (redução de gordura com preservação de saciedade e rotina) e outra ao ganho de massa magra (suporte nutricional ao treino e hipertrofia).",
    },
    {
      id: "diferenca-individual",
      question: "Vou ter consulta por videochamada ou plano alimentar individualizado 1:1?",
      answer:
        "Não. O Start 2027 foi desenhado especificamente como acompanhamento em grupo com direcionamento alimentar estruturado por objetivo e orientações no Portal Digital e WhatsApp. Se você procura consulta inicial por videochamada (45–60 min), plano alimentar clínico individualizado e check-ins privados durante três meses, o formato indicado é o Acompanhamento Individual de 90 Dias na página inicial.",
    },
    {
      id: "duvidas-whatsapp",
      question: "Como funciona o tira-dúvidas no grupo de WhatsApp?",
      answer:
        "Você pode enviar suas dúvidas sobre execução, substituições, rotina e organização alimentar no grupo exclusivo durante todo o ciclo de 45 dias. As respostas são conduzidas por mim conforme minha disponibilidade profissional — sem promessa de atendimento instantâneo 24 horas por dia.",
    },
    {
      id: "acesso-portal",
      question: "Como acesso os materiais e orientações?",
      answer:
        "Todas as orientações estruturadas por objetivo e as metas de cada fase ficam centralizadas no Portal Digital, garantindo clareza para consultar pelo celular ou computador sem depender de mensagens antigas perdidas no chat.",
    },
    {
      id: "prazo-vagas",
      question: "Até quando posso garantir minha vaga?",
      answer:
        "As inscrições ficam abertas até 03 de janeiro de 2027 (véspera do início oficial) ou até o preenchimento das vagas disponíveis para manter a qualidade do acompanhamento no grupo.",
    },
    {
      id: "pagamento-stripe",
      question: "Como funciona o pagamento? Posso parcelar?",
      answer:
        "O pagamento é único e à vista no valor integral — não há opção de parcelamento. Ao clicar em \"Garantir minha vaga agora\", você conclui a inscrição diretamente nesta página no formulário seguro da Stripe, visualizando os meios de pagamento disponíveis antes da confirmação final.",
    },
    {
      id: "duvida-antes",
      question: "E se eu tiver uma dúvida antes de clicar para pagar?",
      answer:
        "Você pode usar o botão secundário de WhatsApp nesta página para conversar diretamente comigo antes da inscrição e confirmar se o formato em grupo de 45 dias atende ao seu momento atual.",
    },
  ] satisfies AccordionEntry[],
} as const;

export const startFinalCtaContent = {
  heading: "Comece 2027 com direção clara e ritmo acompanhado.",
  description:
    "De 04 de janeiro a 17 de fevereiro de 2027: 45 dias de organização prática em grupo para emagrecimento ou ganho de massa magra.",
} as const;
