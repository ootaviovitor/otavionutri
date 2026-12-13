# Spec — Fase 3: Conversão, LGPD e Fluxos Interativos

**Projeto:** Landing Page Otávio Costa Garcia (`www.otavionutri.com.br`)  
**Referência PRD:** Seções 7 (Seções 09–12 e Rodapé), 8, 9, 10.7, 11.3, 11.7, 15.4, 15.5  
**Requisitos cobertos:** `LP-05`, `LP-06`, `LP-14` a `LP-27`

---

## 1. Objetivo da Fase

Implementar todos os pontos de conversão e captação da landing page com segurança, acessibilidade e conformidade LGPD: WhatsApp como canal principal de atendimento comercial, modal de pré-consulta com Typebot, newsletter persistida no Supabase com consentimentos granulares, FAQ completo, CTA final, Rodapé, Política de Privacidade e Descadastro.

---

## 2. Panorama de Implementação por Spec

### Spec 3.1 — Canal WhatsApp & Seção 12 (CTA Final) (`LP-06`, `LP-27`)
- **Configuração ativa:** Número `+55 99 98439-2185` (`5599984392185`) em `lib/config/site.ts`, com possibilidade de sobrescrita via variável de ambiente (`NEXT_PUBLIC_WHATSAPP_NUMBER`).
- **Mensagem pré-preenchida:** *"Olá! Conheci seu acompanhamento nutricional de 90 dias pela sua página e gostaria de entender melhor como funciona."* (configurável).
- **Seção 12 — CTA Final (`components/sections/FinalCtaSection.tsx`):**
  - Chamada *"Sua evolução merece direção."* + botão principal *"Conversar com Otávio pelo WhatsApp."*
  - Nota de transparência (Seção 4.5): informar que mensagens podem ser enviadas a qualquer momento e as respostas ocorrem conforme disponibilidade profissional (sem prometer tempo real).
  - **Botão flutuante discreto no mobile (opcional/não intrusivo):** se utilizado, garantir que não cubra texto do rodapé nem o formulário da newsletter (Seção 10.7).

### Spec 3.2 — Seção 09: Pré-consulta Gratuita com Typebot em Modal (`LP-19` a `LP-26`)
- **Componente `PreConsultationModal.tsx`:**
  - Acionado pelo CTA secundário do Hero e pela Seção 09 (*"Experimente uma pré-consulta gratuita."*).
  - **Renderização sob demanda:** só instancia o embed do Typebot (`https://typebot.co/pre-consulta-drotavio`) quando o modal é aberto, evitando scripts e requisições de terceiros no carregamento inicial (preservando Core Web Vitals).
  - **Integração recomendada:** testar primeiro o pacote oficial `@typebot.io/react` (`Standard` com `typebot="pre-consulta-drotavio"` ou URL configurável) para capturar `onEnd` caso o Typebot emita o callback de conclusão; manter fallback seguro para `<iframe>` com `allow` mínimo necessário e botão explícito *"Concluir e voltar para a página"* / *"Fechar"*.
  - **Acessibilidade:** gerenciamento completo de foco (ao abrir, foca o botão fechar ou container do modal; ao fechar por `Escape`, backdrop ou botão, restaura o foco ao gatilho que abriu; mantém a posição exata de scroll na LP).
  - **Documentação técnica:** registrar no código/README qualquer limitação observada no comportamento `onEnd` do fluxo hospedado em `typebot.co` (conforme critério 6 da Seção 13).

### Spec 3.3 — Seção 10: Newsletter + Supabase + LGPD (`LP-14` a `LP-18`, Seção 11.7)
- **Frontend (`components/sections/NewsletterSection.tsx`):**
  - Posicionada próxima ao rodapé com peso visual secundário ao CTA de WhatsApp.
  - **Campos:**
    1. `email` (obrigatório, validação HTML5 + regex/Zod).
    2. `whatsapp` (opcional, máscara amigável BR exibida ao usuário e normalizada para E.164 `+55...` antes do envio).
  - **Consentimentos separados (obrigatórios para conformidade LGPD):**
    - Checkbox 1 (obrigatório para envio): *"Concordo em receber conteúdos e novidades por e-mail, ciente de que posso cancelar a qualquer momento conforme a Política de Privacidade."*
    - Checkbox 2 (condicional/independente — habilitado ou exigido quando o usuário preenche o WhatsApp): *"Concordo também em receber comunicações por WhatsApp neste número, ciente de que este canal é opcional e revogável."*
  - **Feedback:** mensagens de erro acessíveis por campo e estado de confirmação claro via `aria-live="polite"` com link direto para política de privacidade e menção ao descadastro.
- **Backend (`app/api/newsletter/subscribe/route.ts` & `unsubscribe/route.ts`):**
  - Validação estrita com schema (ex.: Zod ou validação tipada sem bloat) + proteção básica anti-abuso (honeypot invisível + rate limiting leve por IP hash ou cabeçalho).
  - Gravação na tabela `public.newsletter_subscribers` e registro imutável em `public.newsletter_consent_logs` (usando `supabase/001`..`004`), gerando `ip_hash` com `LGPD_IP_HASH_SALT` (nunca armazenando IP cru).
  - Retorno de mensagem de confirmação sem vazar dados se o e-mail já existir (upsert seguro atualizando preferências/consentimentos e registrando log).
- **Rotas Legais e de Autoatendimento:**
  - `app/privacidade/page.tsx`: Política de Privacidade completa e objetiva (quem é o controlador: Otávio Costa Garcia CRN-11 5161, dados coletados na newsletter e Typebot, finalidades, base legal/consentimento, prazo de retenção, direitos do titular e canal de contato).
  - `app/descadastro/page.tsx`: Página para processar descadastro via `?token=<uuid>&canal=all|email|whatsapp` usando a função SQL `unsubscribe_newsletter_by_token`, com confirmação visual imediata.

### Spec 3.4 — Seção 11 (FAQ) & Rodapé
- **Seção 11 — FAQ (`components/sections/FaqSection.tsx`):**
  - Implementar exatamente as **12 perguntas previstas na PRD**, com respostas objetivas, transparentes e alinhadas às regras comerciais e éticas:
    1. Como funciona o acompanhamento de 90 dias?
    2. O atendimento é online?
    3. Como funciona a consulta inicial? *(45–60 min por videochamada + investigação dos 4 pilares + Orientação Zero)*
    4. Quando recebo meu planejamento alimentar? *(em até 24h após a consulta)*
    5. Como funcionam os check-ins? *(quinzenais)*
    6. Como são feitos os ajustes? *(após análise dos check-ins pelo nutricionista)*
    7. Como funciona o contato pelo WhatsApp? *(envio a qualquer momento; respostas conforme disponibilidade profissional)*
    8. Preciso utilizar o portal? *(apoia acesso ao plano, cronograma, check-ins e feedbacks)*
    9. Como funciona o pagamento? *(combinado pelo WhatsApp após alinhamento; link Stripe enviado individualmente, com opção de parcelamento conforme condições)*
    10. O acompanhamento é indicado para quais objetivos? *(hipertrofia, redução de gordura, recomposição corporal e hábitos consistentes)*
    11. Posso contratar somente uma consulta? *(esclarecer de forma honesta o foco no processo contínuo de 90 dias)*
    12. Como começo? *(clicar para conversar no WhatsApp ou experimentar a pré-consulta gratuita)*
- **Rodapé (`components/sections/Footer.tsx`):**
  - Otávio Costa Garcia · Nutricionista · CRN-11 5161
  - Link para WhatsApp (`+55 99 98439-2185`), link condicional para Instagram (oculto ou marcado até ser fornecido), link para `/privacidade`, link para `/descadastro` (quando aplicável), direitos autorais e aviso profissional/ético.

---

## 3. Critérios de Aceite da Fase 3

- [x] Todos os botões de WhatsApp abrem `https://wa.me/5599984392185?text=...` com a mensagem correta.
- [x] Modal do Typebot abre de forma responsiva em desktop e mobile, carrega `pre-consulta-drotavio`, fecha por botão/Escape e devolve o foco ao gatilho. *(Observação: comportamento do evento `postMessage` de conclusão automática ainda não testado até o fim do fluxo real.)*
- [x] Newsletter implementada com API (`/api/newsletter/subscribe` e `/api/newsletter/unsubscribe`), consentimento obrigatório de e-mail, consentimento separado de WhatsApp e rota `/descadastro` *(pendente teste de gravação real no Supabase após preencher `.env.local`)*.
- [x] Página `/privacidade` acessível no formulário da newsletter e no rodapé.
- [x] 12 perguntas do FAQ renderizam em accordion acessível e coerente com a PRD.
- [x] Nenhum checkout Stripe direto na LP (`LP-27`).
