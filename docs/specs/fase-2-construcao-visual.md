# Spec — Fase 2: Construção Visual (Seções 01 a 08)

**Projeto:** Landing Page Otávio Costa Garcia (`www.otavionutri.com.br`)  
**Referência PRD:** Seções 1 a 7 (Seções 01–08), 10, 12, 15.2, 15.3  
**Requisitos cobertos:** `LP-01`, `LP-02`, `LP-03`, `LP-04`, `LP-07`, `LP-08`, `LP-09`, `LP-10`, `LP-11`, `LP-12`, `LP-13`

---

## 1. Objetivo da Fase

Construir a narrativa visual progressiva da landing page conduzindo o visitante da identificação imediata até a confiança profissional, respeitando rigorosamente o princípio central da PRD: **"Não estamos apresentando apenas uma consulta nutricional. Estamos apresentando um processo de acompanhamento profissional de 90 dias."**

---

## 2. Panorama de Implementação por Spec

### Spec 2.1 — Seção 01 (Hero) & Seção 02 (Contexto e Identificação)
- **Seção 01 — Hero (`components/sections/HeroSection.tsx`):**
  - **Estrutura:** Layout assimétrico no desktop (copy editorial à esquerda + área visual/retrato atmosférico à direita) e empilhamento limpo no mobile (copy e CTAs visíveis acima da dobra).
  - **Conteúdo obrigatório:** Identificação discreta (`Otávio Costa Garcia · Nutricionista · CRN-11 5161`), H1 único com posicionamento (*"90 dias de direção e acompanhamento."*), subtítulo conciso conectando estratégia individualizada, hipertrofia, redução de gordura e recomposição corporal (`LP-02`), CTA principal para WhatsApp (*"Quero conhecer o acompanhamento"*) e CTA secundário abrindo o modal de pré-consulta (*"Experimentar pré-consulta gratuita"*).
  - **Performance:** Imagem hero (ou composição provisória com `simbolo-nutri.png`/placeholder preparado) com `priority` e dimensões explícitas para otimizar LCP.
- **Seção 02 — Contexto e Identificação (`components/sections/ContextSection.tsx`):**
  - **Abordagem:** 4 a 5 pontos de identificação apresentados em grid editorial minimalista (números sutis em Bronze + texto direto): treinar sem clareza alimentar, investir sem consistência, dificuldade de rotina, dúvidas sobre ajustes e falta de acompanhamento.
  - **Regra de tom:** Zero culpabilização, zero linguagem sensacionalista ou promessa garantida.

### Spec 2.2 — Seção 03 (Proposta de Valor) & Seção 04 (Metodologia)
- **Seção 03 — Proposta de Valor (`components/sections/ValuePropositionSection.tsx`):**
  - **Mensagem-âncora:** *"O acompanhamento não termina na entrega de um planejamento alimentar. Ele continua durante os 90 dias."*
  - **Estrutura:** Destaque em dois planos — o momento inicial (investigação da rotina + estratégia + planejamento) e a continuidade (acompanhamento, check-ins, feedbacks, ajustes e tecnologia).
- **Seção 04 — Metodologia (`components/sections/MethodologySection.tsx`):**
  - **Diagrama dos 4 Pilares (`components/visual/PillarsDiagram.tsx`):** SVG vetorial responsivo e acessível (com `aria-labelledby` e fallback textual) mostrando **Sono**, **Hidratação**, **Atividade Física** e **Alimentação** orbitando e convergindo para a **Composição Corporal & Contexto Pessoal** (família, trabalho, ambiente social, rotina e adesão).
  - **Regra PRD (Seção 5.2):** Não fixar o nome *"Visão 360°"* como marca oficial enquanto não for aprovado; tratar como metodologia de investigação integrada.
  - **Nota clínica:** Deixar claro que a investigação respeita os limites da nutrição e pode envolver recomendação de acompanhamento complementar com outros profissionais.

### Spec 2.3 — Seção 05 (Experiência Digital) & Seção 06 (Jornada de 90 Dias)
- **Seção 05 — Experiência Digital (`components/sections/DigitalExperienceSection.tsx`):**
  - **Regra crítica (Seção 7.05):** Não transformar em landing page de SaaS. Apresentar o portal como infraestrutura que organiza o acompanhamento clínico.
  - **Funcionalidades cobertas (`LP-03`, `LP-04`):** Acesso individual, planejamento alimentar, cronograma de ações, check-ins quinzenais, feedbacks e histórico de ajustes realizados pelo nutricionista.
  - **Estratégia para pendência (Seção 15.3):** Enquanto não chegam as capturas anonimizadas do sistema real, implementar um componente `PortalPreviewFrame` com abas interativas/estáticas elegantes mostrando a moldura preparada para receber os screenshots reais (sem dados fictícios de pacientes reais, apenas rótulos estruturais ilustrativos da interface).
- **Seção 06 — Jornada de 90 Dias (`components/sections/JourneySection.tsx`):**
  - **Estrutura:** Timeline vertical no mobile / horizontal ou escalonada em 3 blocos no desktop cobrindo exatamente as **9 etapas previstas (`LP-09`, `LP-11`, `LP-13`):**
    1. Consulta inicial por videochamada (45–60 min)
    2. Investigação individualizada (4 pilares + contexto)
    3. Orientação Zero (direcionamento prático inicial)
    4. Elaboração do planejamento individualizado
    5. Entrega em até 24 horas após a consulta
    6. Execução assistida na rotina
    7. Check-ins quinzenais estruturados
    8. Análise clínica e feedback do nutricionista
    9. Ajustes e continuidade ao longo dos 90 dias

### Spec 2.4 — Seção 07 (Orientação Zero) & Seção 08 (Sobre Otávio)
- **Seção 07 — Orientação Zero (`components/sections/ZeroOrientationSection.tsx`):**
  - **Conceito (`LP-10`, `LP-12`):** Filosofia inspirada em *Hábitos Atômicos* (pequenos passos, consistência, construção progressiva respeitando a realidade individual). Explicar explicitamente que é o **ponto de partida prático**, não uma solução definitiva.
  - **Visual:** Elemento gráfico minimalista em CSS/SVG sugerindo progressão gradual contínua (sem gráficos falsos de emagrecimento/evolução corporal de pacientes!).
- **Seção 08 — Sobre Otávio (`components/sections/AboutSection.tsx`):**
  - **Conteúdo obrigatório (`LP-07`, Seção 6 & 12):**
    - Moldura preparada para retrato profissional (Seção 15.2).
    - Graduação em Nutrição, 12 anos desde a formação, 8 anos de consultório em composição corporal.
    - Especialização concluída em **Nutrição Esportiva** e **Nutrição Clínica**.
    - Especialização **em andamento** para atendimento de pessoas no espectro autista (obrigatoriamente sinalizada como *em andamento / não concluída*, conforme Seção 12).
    - Vivência prática contínua com musculação, praticantes recreacionais, fisiculturismo e suplementação.
    - Registro profissional **CRN-11 5161**.

---

## 3. Critérios de Aceite da Fase 2

- [x] Seções 01 a 08 implementadas em componentes independentes com hierarquia semântica (`h1` único no Hero, `h2` por seção).
- [x] Diagrama dos 4 pilares legível e proporcional em `375px` (mobile) e `1280px+` (desktop).
- [x] Duração da consulta (45–60 min), entrega em até 24h, check-ins quinzenais e Orientação Zero comunicados com clareza.
- [x] Nenhuma imagem de "antes e depois", depoimento fictício, promessa de resultado garantido ou exibição pública de preço.
- [x] Slots visuais para retrato e capturas do portal preparados com `aspect-ratio` fixo e zero shift de layout.
