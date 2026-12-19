export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface JourneyStep {
  step: string;
  title: string;
  detail: string;
  phase: "Início" | "Estruturação" | "Continuidade";
}

export interface PillarItem {
  id: "sono" | "hidratacao" | "atividade" | "alimentacao";
  title: string;
  summary: string;
  factors: string[];
}

export interface PortalTab {
  id: string;
  label: string;
  title: string;
  description: string;
  highlights: string[];
  slotLabel: string;
}

/**
 * Leitura editorial da home em quatro atos.
 * O ato I é a própria abertura (hero + Contexto) e não recebe marcador.
 * Os marcadores são a única copy nova: numeral do ato + nome curto.
 */
export const actChapters = {
  abertura: { numeral: "I", label: "Abertura" },
  metodo: { numeral: "II", label: "Método" },
  percurso: { numeral: "III", label: "Percurso" },
  decisao: { numeral: "IV", label: "Decisão" },
} as const;

/** Seção → ato, usada pelo rótulo de orientação do header no mobile. */
export const actBySection = {
  contexto: actChapters.abertura,
  proposta: actChapters.metodo,
  metodologia: actChapters.metodo,
  portal: actChapters.metodo,
  jornada: actChapters.percurso,
  "orientacao-zero": actChapters.percurso,
  sobre: actChapters.percurso,
  "pre-consulta": actChapters.decisao,
  duvidas: actChapters.decisao,
  contato: actChapters.decisao,
  newsletter: actChapters.decisao,
} as const;

/** Nós do fio condutor (rail lateral no desktop). */
export const threadNodes = [
  { id: "contexto", label: "Contexto" },
  { id: "proposta", label: "Proposta" },
  { id: "metodologia", label: "Método" },
  { id: "portal", label: "Portal" },
  { id: "jornada", label: "Jornada" },
  { id: "orientacao-zero", label: "Zero" },
  { id: "sobre", label: "Sobre" },
  { id: "contato", label: "Contato" },
] as const;

export const heroContent = {
  headline: "90 dias de direção e acompanhamento.",
  subheadline:
    "Estratégia nutricional individualizada para hipertrofia, redução de gordura e recomposição corporal — com investigação clínica, planejamento aplicável e ajustes contínuos.",
  primaryCta: "Quero conhecer o acompanhamento",
  secondaryCta: "Experimentar pré-consulta gratuita",
  credentialsLine: "Otávio Costa Garcia · Nutricionista · CRN-11 5161",
} as const;

export const contextContent = {
  heading: "Quando o esforço no treino não se traduz em constância fora dele.",
  lead: "Muitas pessoas já investem em academia, alimentação e suplementação, mas seguem sem um processo estruturado que sustente evolução ao longo das semanas.",
  situations: [
    {
      title: "Treinar com regularidade, sem clareza alimentar",
      description:
        "Cumprir a rotina de treinos sem saber se a ingestão energética e de nutrientes está alinhada ao objetivo de hipertrofia ou redução de gordura.",
    },
    {
      title: "Investir bem, mas perder ritmo na rotina",
      description:
        "Começar planos rígidos que funcionam por duas semanas e se tornam inviáveis diante do trabalho, da família e dos compromissos sociais.",
    },
    {
      title: "Dificuldade para organizar escolhas e horários",
      description:
        "Falta de praticidade para traduzir recomendações nutricionais em refeições reais, compatíveis com a agenda de cada dia.",
    },
    {
      title: "Não saber quais ajustes realmente fazem sentido",
      description:
        "Mudar tudo por conta própria diante de oscilações naturais, sem leitura clínica do que precisa ser mantido ou adaptado.",
    },
    {
      title: "Sentir falta de acompanhamento contínuo",
      description:
        "Receber um papel isolado após uma consulta única e ficar sem direção profissional justamente quando surgem as dúvidas da execução.",
    },
  ],
} as const;

export const valuePropositionContent = {
  heading:
    "O acompanhamento não termina na entrega de um planejamento alimentar. Ele continua durante os 90 dias.",
  lead: "Em vez de uma consulta pontual com entrega de dieta, você entra em um ciclo acompanhado de investigação, execução, leitura de resposta e ajuste profissional.",
  pillars: [
    {
      title: "Estratégia individualizada",
      description:
        "Construída a partir da sua rotina, histórico clínico, preferências alimentares e demanda de treino.",
    },
    {
      title: "Investigação da rotina real",
      description:
        "Mapeamento honesto de horários, trabalho, ambiente social e fatores que influenciam a adesão.",
    },
    {
      title: "Planejamento alimentar em até 24h",
      description:
        "Documento estruturado e entregue em até 24 horas após a consulta inicial, pronto para aplicação.",
    },
    {
      title: "Check-ins quinzenais e feedbacks",
      description:
        "Avaliação periódica da evolução, percepção de energia, adesão e composição corporal no contexto clínico.",
    },
    {
      title: "Ajustes baseados na prática",
      description:
        "Correções de rota feitas pelo nutricionista conforme sua resposta real ao longo das semanas.",
    },
    {
      title: "Tecnologia a serviço da clareza",
      description:
        "Portal digital individual para centralizar planejamento, cronograma de ações, check-ins e feedbacks.",
    },
  ],
} as const;

export const methodologyContent = {
  heading: "Um raciocínio clínico que enxerga além do prato.",
  lead: "A composição corporal não responde à alimentação de forma isolada. Na consulta inicial, investigamos quatro pilares interdependentes junto ao seu contexto pessoal.",
  pillars: [
    {
      id: "sono",
      title: "Sono",
      summary: "Duração, regularidade e qualidade de recuperação.",
      factors: ["Horários de descanso", "Recuperação neuromuscular", "Impacto na saciedade"],
    },
    {
      id: "hidratacao",
      title: "Hidratação",
      summary: "Ingestão hídrica distribuída ao longo do dia e do treino.",
      factors: ["Rotina de trabalho", "Desempenho físico", "Sinais de sub-hidratação"],
    },
    {
      id: "atividade",
      title: "Atividade Física",
      summary: "Volume, intensidade e horários de musculação ou esporte.",
      factors: ["Demanda energética", "Janela pré e pós-treino", "Prática recreacional ou avançada"],
    },
    {
      id: "alimentacao",
      title: "Alimentação",
      summary: "Estrutura das refeições, preferências, saciedade e suplementação.",
      factors: ["Preferências reais", "Viabilidade financeira", "Aporte proteico e calórico"],
    },
  ] satisfies PillarItem[],
  lifeContextTitle: "Contexto pessoal investigado em conjunto",
  lifeContextItems: [
    "Família e dinâmica doméstica",
    "Horários e exigências do trabalho",
    "Ambiente social e refeições fora de casa",
    "Rotina semanal e deslocamentos",
    "Condições que interferem na adesão ao plano",
  ],
  scopeNote:
    "A investigação respeita rigorosamente os limites de atuação do nutricionista. Quando necessário, há orientação para acompanhamento complementar com outros profissionais de saúde.",
} as const;

export const digitalExperienceContent = {
  heading: "Organização digital para você não depender de mensagens soltas ou arquivos perdidos.",
  lead: "Como parte do acompanhamento de 90 dias, você acessa um portal individual que reúne tudo o que precisa executar, registrar e acompanhar com clareza.",
  tabs: [
    {
      id: "portal",
      label: "Portal do Paciente",
      title: "Acesso individual e centralizado",
      description:
        "Ambiente exclusivo para consultar seu histórico de acompanhamento, orientações vigentes e próximos marcos dos 90 dias.",
      highlights: [
        "Visão clara da etapa atual do acompanhamento",
        "Acesso organizado pelo computador ou celular",
        "Centralização de documentos e orientações",
      ],
      slotLabel: "Estrutura ilustrativa · Visão geral do Portal do Paciente",
    },
    {
      id: "plano",
      label: "Planejamento Alimentar",
      title: "Plano estruturado e opções práticas",
      description:
        "Refeições organizadas por horário, quantidades claras e substituições equivalentes para manter flexibilidade sem perder direção.",
      highlights: [
        "Entrega em até 24h após a consulta inicial",
        "Lista de substituições pensada para sua rotina",
        "Orientações práticas de suplementação quando indicada",
      ],
      slotLabel: "Estrutura ilustrativa · Organização do Planejamento Alimentar",
    },
    {
      id: "cronograma",
      label: "Cronograma de Ações",
      title: "Pequenos compromissos distribuídos no tempo",
      description:
        "Metas comportamentais e operacionais organizadas por fase, traduzindo a Orientação Zero e os ajustes quinzenais em ações objetivas.",
      highlights: [
        "Sequência clara do que priorizar em cada semana",
        "Integração com metas de sono, água e refeições",
        "Evolução gradual sem sobrecarga",
      ],
      slotLabel: "Estrutura ilustrativa · Cronograma semanal de ações",
    },
    {
      id: "checkins",
      label: "Check-ins e Ajustes",
      title: "Registro quinzenal e feedback do nutricionista",
      description:
        "Espaço dedicado para registrar evolução, dificuldades da quinzena e receber análises e atualizações diretamente no seu plano.",
      highlights: [
        "Check-ins quinzenais estruturados",
        "Feedback clínico registrado pelo Otávio",
        "Histórico transparente de cada ajuste realizado",
      ],
      slotLabel: "Estrutura ilustrativa · Registro de check-ins e feedbacks",
    },
  ] satisfies PortalTab[],
} as const;

export const journeyContent = {
  heading: "Como funcionam os 90 dias, passo a passo.",
  lead: "Do primeiro encontro por videochamada aos ajustes quinzenais, cada etapa tem propósito claro e prazo definido.",
  steps: [
    {
      step: "01",
      title: "Consulta inicial",
      detail: "Encontro online por videochamada com duração aproximada de 45 a 60 minutos.",
      phase: "Início",
    },
    {
      step: "02",
      title: "Investigação individualizada",
      detail: "Análise integrada de sono, hidratação, atividade física, alimentação e contexto de vida.",
      phase: "Início",
    },
    {
      step: "03",
      title: "Orientação Zero",
      detail: "Primeiro direcionamento prático definido já na consulta para iniciar mudanças possíveis.",
      phase: "Início",
    },
    {
      step: "04",
      title: "Elaboração do planejamento",
      detail: "Construção da estratégia nutricional adaptada aos seus objetivos e horários reais.",
      phase: "Estruturação",
    },
    {
      step: "05",
      title: "Entrega em até 24 horas",
      detail: "Disponibilização do planejamento alimentar no portal do paciente em até 24h após a consulta.",
      phase: "Estruturação",
    },
    {
      step: "06",
      title: "Execução acompanhada",
      detail: "Aplicação na rotina com acesso direto ao portal e contato pelo WhatsApp para dúvidas.",
      phase: "Estruturação",
    },
    {
      step: "07",
      title: "Check-ins quinzenais",
      detail: "Envio estruturado de informações sobre adesão, rotina e sinais de resposta a cada 15 dias.",
      phase: "Continuidade",
    },
    {
      step: "08",
      title: "Análise e feedback",
      detail: "Leitura clínica dos check-ins pelo nutricionista considerando o contexto de evolução.",
      phase: "Continuidade",
    },
    {
      step: "09",
      title: "Ajustes e continuidade",
      detail: "Refinamentos necessários no planejamento alimentar e nas metas durante todo o ciclo de 90 dias.",
      phase: "Continuidade",
    },
  ] satisfies JourneyStep[],
} as const;

export const zeroOrientationContent = {
  heading: "Orientação Zero: começar sem tentar mudar tudo de uma vez.",
  paragraphs: [
    "Planos perfeitos no papel costumam falhar quando exigem que você abandone toda a sua rotina na segunda-feira. Inspirada na lógica de pequenos hábitos e consistência progressiva, a Orientação Zero é o primeiro direcionamento prático entregue já durante a consulta inicial.",
    "Ela não é uma solução definitiva nem substitui o planejamento completo — é o ponto de partida realista para destravar execução nas primeiras horas, respeitando sua agenda, seu nível atual e o ritmo que torna o processo sustentável por 90 dias.",
  ],
  principles: [
    {
      label: "Pequenas mudanças intencionais",
      detail: "Ajustes simples de alto retorno que cabem na sua semana atual.",
    },
    {
      label: "Consistência acima de intensidade",
      detail: "Construção progressiva de hábitos antes de aumentar a complexidade.",
    },
    {
      label: "Prazo razoável e realidade individual",
      detail: "Evolução construída com acompanhamento clínico, sem promessas irreais.",
    },
  ],
} as const;

export const aboutContent = {
  heading: "Otávio Costa Garcia",
  subtitle: "Nutricionista · CRN-11 5161",
  bioParagraphs: [
    "Formado em Nutrição há 12 anos, com 8 anos de atuação clínica em consultório voltada à composição corporal. Meu trabalho une base científica, escuta atenta e vivência prática contínua no ambiente de musculação e performance.",
    "Ao longo da prática clínica, atendi desde praticantes recreacionais que buscam organização e qualidade de vida até pessoas envolvidas com fisiculturismo — sempre traduzindo fisiologia, alimentação e suplementação em estratégias executáveis fora do consultório.",
  ],
  credentials: [
    {
      id: "formacao",
      label: "Formação",
      value: "Graduação em Nutrição (12 anos de formação)",
    },
    {
      id: "experiencia-clinica",
      label: "Experiência clínica",
      value: "8 anos em consultório com foco em composição corporal",
    },
    {
      id: "especializacao-esportiva",
      label: "Especialização concluída",
      value: "Nutrição Esportiva",
    },
    {
      id: "especializacao-clinica",
      label: "Especialização concluída",
      value: "Nutrição Clínica",
    },
    {
      id: "formacao-complementar",
      label: "Formação complementar em andamento",
      value:
        "Especialização para atendimento de pessoas no espectro autista (em andamento)",
    },
    {
      id: "registro-profissional",
      label: "Registro profissional",
      value: "CRN-11 5161",
    },
  ],
  portraitSlotLabel: "Nutrição Clínica e Esportiva · Atendimento online",
} as const;

export const preConsultationContent = {
  heading: "Prefere entender seu momento antes de conversar?",
  description:
    "Experimente a pré-consulta gratuita. É um fluxo rápido e automatizado para organizar seu objetivo atual e sua rotina antes de iniciar uma conversa pelo WhatsApp.",
  ctaLabel: "Experimentar pré-consulta gratuita",
  modalHelperNote:
    "Ao concluir ou quando desejar, você pode fechar esta janela e continuar navegando normalmente.",
} as const;

export const newsletterContent = {
  heading: "Receba reflexões e conteúdos sobre rotina, nutrição e composição corporal.",
  description:
    "Deixe seu e-mail para ser avisado quando novas edições forem publicadas. Se preferir, informe também seu WhatsApp com consentimento separado.",
  emailLabel: "E-mail",
  emailPlaceholder: "voce@exemplo.com",
  whatsappLabel: "WhatsApp (opcional)",
  whatsappPlaceholder: "(99) 98439-2185",
  emailConsentText:
    "Concordo em receber conteúdos informativos e comunicações da newsletter por e-mail, conforme a Política de Privacidade.",
  whatsappConsentText:
    "Concordo também em receber comunicados da newsletter pelo WhatsApp neste número (opcional e revogável a qualquer momento).",
  submitLabel: "Inscrever-se",
} as const;

export const faqContent = {
  heading: "Perguntas frequentes",
  lead: "Respostas diretas sobre como o acompanhamento funciona na prática.",
  items: [
    {
      id: "como-funciona",
      question: "Como funciona o acompanhamento de 90 dias?",
      answer:
        "É um processo contínuo de três meses que começa com uma consulta inicial por videochamada, segue com a entrega do planejamento alimentar em até 24 horas, acesso ao portal do paciente, check-ins quinzenais, feedbacks clínicos, ajustes no plano sempre que necessários e contato direto pelo WhatsApp durante todo o período.",
    },
    {
      id: "atendimento-online",
      question: "O atendimento é online?",
      answer:
        "Sim. Todo o acompanhamento — da consulta inicial por videochamada aos check-ins quinzenais e acesso ao portal digital — foi estruturado para funcionar online com organização e proximidade.",
    },
    {
      id: "consulta-inicial",
      question: "Como funciona a consulta inicial?",
      answer:
        "Tem duração aproximada de 45 a 60 minutos por videochamada. Nela realizamos uma investigação individualizada sobre sono, hidratação, atividade física, alimentação e seu contexto real de rotina, além de definir a Orientação Zero para você começar de forma prática.",
    },
    {
      id: "prazo-entrega",
      question: "Quando recebo meu planejamento alimentar?",
      answer:
        "O planejamento alimentar individualizado é elaborado após a consulta inicial e entregue em até 24 horas diretamente no portal digital do paciente.",
    },
    {
      id: "checkins",
      question: "Como funcionam os check-ins?",
      answer:
        "Os check-ins acontecem de forma quinzenal pelo portal do paciente. Você registra informações sobre adesão, rotina, treinos, sinais clínicos e evolução para que eu avalie o andamento do processo.",
    },
    {
      id: "ajustes",
      question: "Como são feitos os ajustes?",
      answer:
        "Após cada check-in quinzenal, faço a análise clínica das suas respostas e da sua evolução no contexto do acompanhamento. Quando há necessidade, envio feedback e realizo ajustes no planejamento alimentar e nas metas.",
    },
    {
      id: "contato-whatsapp",
      question: "Como funciona o contato pelo WhatsApp?",
      answer:
        "Durante os 90 dias, você pode enviar dúvidas e atualizações pelo WhatsApp a qualquer momento. As respostas acontecem conforme a minha disponibilidade profissional, sem atendimento automático em tempo real.",
    },
    {
      id: "portal-paciente",
      question: "Preciso utilizar o portal?",
      answer:
        "Sim, o portal do paciente é a ferramenta central de organização do acompanhamento: lá ficam reunidos seu planejamento alimentar, cronograma de ações, check-ins quinzenais, feedbacks e histórico de ajustes.",
    },
    {
      id: "pagamento",
      question: "Como funciona o pagamento?",
      answer:
        "A contratação não é feita diretamente pela página. Primeiro conversamos pelo WhatsApp para alinhar objetivos e condições; após a decisão de iniciar, envio individualmente o link de pagamento via Stripe, com possibilidade de parcelamento conforme disponibilidade da conta (eventuais custos de parcelamento são informados antes da confirmação).",
    },
    {
      id: "objetivos-indicados",
      question: "O acompanhamento é indicado para quais objetivos?",
      answer:
        "O foco principal está em hipertrofia, redução de gordura corporal, recomposição corporal e estruturação de estratégias nutricionais alinhadas à prática de atividade física e à construção de hábitos consistentes.",
    },
    {
      id: "somente-uma-consulta",
      question: "Posso contratar somente uma consulta?",
      answer:
        "O modelo apresentado nesta página é estruturado especificamente como acompanhamento nutricional de 90 dias, justamente porque a evolução consistente depende de investigação, execução, check-ins e ajustes ao longo do tempo. Caso tenha dúvidas sobre seu momento atual, podemos conversar pelo WhatsApp.",
    },
    {
      id: "como-comeco",
      question: "Como começo?",
      answer:
        "Você pode clicar em qualquer botão de WhatsApp da página para conversar diretamente comigo e entender os detalhes, ou experimentar primeiro a pré-consulta gratuita aqui mesmo na página.",
    },
  ] satisfies FaqItem[],
} as const;

export const finalCtaContent = {
  heading: "Sua evolução merece direção.",
  description:
    "Conheça o acompanhamento nutricional de 90 dias e descubra como podemos estruturar esse processo de acordo com a sua rotina.",
  ctaLabel: "Conversar com Otávio pelo WhatsApp",
} as const;
