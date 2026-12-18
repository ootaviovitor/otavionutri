# Specs Técnicas e de Experiência — Projeto Start 2027 (`/start-2027`)

**Base normativa:** [PRD-Start-2027.md](../PRD-Start-2027.md)  
**Stack:** Next.js 16.4.6 (App Router) · React 19.3.1 · TypeScript 5.9.3 · CSS Tokens Escopados · Supabase (Newsletter LGPD)  
**Requisitos cobertos:** `START-01` a `START-20`

---

## Spec 1 — Configuração Centralizada, Contrato de Variáveis e Banco (`START-02`, `START-10`, `START-11`, `START-12`)

### 1.1. Módulos `lib/config/start2027.ts` e `lib/stripe/server.ts`
Centralizam os dados comerciais e a integração Stripe da campanha (exclusiva de `/start-2027`):
- `project`: nome (`Projeto Start 2027`), slug (`/start-2027`), `durationDays: 45`, `04 de janeiro de 2027` a `17 de fevereiro de 2027`, prazo até `03 de janeiro de 2027`, regra de vagas limitadas.
- `checkout`: `priceDisplay`, `installmentsDisplay`, `paymentTypeSummary` e `installmentsNote` (`NEXT_PUBLIC_START_2027_*`), comunicando pagamento único à vista (sem parcelamento), e `publishableKey` (`NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`).
- Server-only (`lib/stripe/server.ts`): instancia `Stripe` com `STRIPE_SECRET_KEY` (API `2026-11-18.endive`, `>= 2026-03-25.dahlia`), lê `STRIPE_START_2027_PRICE_ID` e `STRIPE_WEBHOOK_SECRET`, e verifica se todas as chaves são reais (não placeholders).
- `contact`: `whatsappQuestionMessage` específica para dúvidas prévias sobre o Projeto Start 2027.

### 1.2. Comportamento da UI quando variáveis de checkout ainda não estão definidas
Para cumprir estritamente a regra de **"zero números inventados na interface"**:
- **Quando as chaves reais da Stripe (`STRIPE_SECRET_KEY`, `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`, `STRIPE_START_2027_PRICE_ID`) e `priceDisplay` estão configuradas:** o bloco `#inscricao` exibe valor à vista (deixando explícito que não há parcelamento), nota transparente de pagamento e botão **"Garantir minha vaga agora"**, que ao ser clicado expande dentro do próprio card o formulário embutido da Stripe (`ui_mode: "form"`, `stripe.initCheckoutFormSdk`).
- **Quando a configuração Stripe ou `priceDisplay` ainda está pendente/placeholder:** nunca exibir `R$ XXX` ou abrir formulário quebrado. Exibir estado informativo transparente (*"Condições de investimento e inscrição online em ativação para a turma de 04/01/2027"*) e CTA encaminhando dúvidas/reserva ao WhatsApp oficial.

### 1.3. Backend Stripe e Persistência no Supabase
- `POST /api/create-checkout-session`: cria sessão `ui_mode: "form"`, `mode: "payment"`, `customer_creation: "always"`, parâmetros `fixed_by_ui` do Checkout Studio e `return_url` para `/start-2027/obrigado?session_id={CHECKOUT_SESSION_ID}`, retornando `{ client_secret }`.
- `POST /api/webhooks/stripe`: valida assinatura com `STRIPE_WEBHOOK_SECRET` sobre `request.text()`, garante idempotência em `public.start2027_webhook_events` e persiste os inscritos pagos (`checkout.session.completed` quando `payment_status !== "unpaid"`, `checkout.session.async_payment_succeeded`, além de atualização em `async_payment_failed` e `charge.refunded`) em `public.start2027_enrollments` com RLS estrito (`service_role` apenas).
- `app/start-2027/obrigado/page.tsx`: página de retorno dinâmica (`noindex`) que consulta a sessão na Stripe server-side e orienta os próximos passos do aluno conforme o status do pagamento.

---

## Spec 2 — Arquitetura Visual & Tema Claro Isolado (`START-17`, `START-20`)

### 2.1. Escopo e Isolamento de Tema
- `app/start-2027/layout.tsx` importa `./start-2027.css` exclusivamente para o segmento `/start-2027` e exporta `viewport: Viewport = { colorScheme: "light", themeColor: "#FAF7F2" }`.
- O wrapper raiz `.start-2027-theme` redefine os tokens semânticos apenas dentro da árvore da rota `/start-2027`, combinado com `html:has(.start-2027-theme), body:has(.start-2027-theme)` para eliminar flash ou overscroll escuro.

### 2.2. Paleta Verificada com Contraste WCAG AA+ (Sobre `#FAF7F2` e `#FFFFFF`)
| Token | Valor Hex / RGBA | Uso | Contraste Mínimo |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | `#FAF7F2` | Fundo principal (`--surface-light`) | Base clara |
| `--bg-charcoal` | `#F2ECE1` | Seções alternadas (`section--surface`) | Base linho quente |
| `--bg-surface` | `#FFFFFF` | Cards, formulário, caixas | Base papel branco |
| `--bg-elevated` | `#E8DFCF` | Chips e superfícies elevadas | — |
| `--text-primary` | `#111114` | Títulos, corpo principal, labels | `~17.3:1` sobre `#FAF7F2` |
| `--text-secondary` | `#46423B` | Subtítulos, descrições, parágrafos | `~9.1:1` sobre `#FAF7F2` |
| `--text-muted` | `#625C53` | Metadados, notas de apoio, rodapé | `~6.3:1` sobre `#FAF7F2` |
| `--accent-bronze` | `#7D511D` | Textos de destaque, ícones, índices | `~6.1:1` sobre `#FAF7F2` |
| `--accent-champagne` | `#633F14` | Hover de links e subtítulos em componentes compartilhados | `~8.4:1` sobre `#FAF7F2` |
| `--brand-bronze-fill` | `#CC8F46` | Ornamentos da marca e fundo de botão com ink `#0E0E11` | `~6.2:1` com `#0E0E11` |
| `--border-subtle` | `rgba(17, 17, 20, 0.12)` | Divisores e bordas de cards | — |
| `--border-strong` | `rgba(17, 17, 20, 0.24)` | Hover e inputs | — |
| `--status-success` | `#1B653D` | Feedback de sucesso na newsletter | `~6.7:1` sobre `#FFFFFF` |
| `--status-error` | `#A62C22` | Feedback de erro na newsletter | `~6.1:1` sobre `#FFFFFF` |

### 2.3. Adaptação Multi-Tema de Componentes Compartilhados
- `components/visual/PillarsDiagram.tsx`: usa variáveis CSS (`--diagram-orbit`, `--diagram-core-bg`, `--diagram-node-bg`, `--diagram-title`, `--diagram-subtext`, `--diagram-node-text`, `--diagram-accent`) com fallbacks idênticos às cores originais do tema escuro.
- `components/sections/NewsletterSection.tsx` e `components/layout/SiteFooter.tsx`: reutilizados diretamente via redefinição escopada dos tokens em `.start-2027-theme`.

---

## Spec 3 — Estrutura de Seções da Página (`/start-2027`)

1. **Cabeçalho Autônomo (`StartHeader`):** `BrandSymbol` + nome/CRN apontando para `/`, âncoras da campanha (`#projeto`, `#trilhas`, `#fases`, `#metodologia`, `#inscricao`, `#duvidas`), CTA `"Garantir vaga"` (`#inscricao`) e menu mobile acessível (`Escape`).
2. **Seção 01 — Hero Editorial (`StartHeroSection`):** Eyebrow da turma, H1 único (*"45 dias de direção prática em grupo para começar 2027 no caminho certo."*), subtítulo, CTA primário (`#inscricao`), CTA secundário WhatsApp e Cartão-Dossiê objetivo da turma (`04/01/2027`, `45 dias` até `17/02/2027`, `até 03/01/2027`, `Emagrecimento · Massa Magra`, `Portal Digital + Grupo WhatsApp`).
3. **Seção 02 — Contexto (`StartContextSection`):** 4 pontos reais de atrito de início de ano sem sensacionalismo.
4. **Seção 03 — Trilhas e Ecossistema (`StartTracksSection`):** Cards comparativos para **Emagrecimento** e **Ganho de Massa Magra** + os 3 pilares operacionais do grupo (direcionamento por objetivo, Portal Digital por fases, Grupo exclusivo WhatsApp).
5. **Seção 04 — Jornada de 45 Dias em 3 Fases (`StartRoadmapSection`):**
   - Fase 01 (`04/01 a 18/01/2027` · Dias 1–15): Ponto de Partida e Orientação Zero
   - Fase 02 (`19/01 a 02/02/2027` · Dias 16–30): Consistência e Refinamento na Prática
   - Fase 03 (`03/02 a 17/02/2027` · Dias 31–45): Consolidação e Continuidade
6. **Seção 05 — Metodologia 4 Pilares & Orientação Zero (`StartMethodologySection`):** Reutiliza `PillarsDiagram` + conteúdo verificado dos 4 pilares e aplica a filosofia da Orientação Zero ao início de 2027.
7. **Seção 06 — Investimento e Checkout (`#inscricao` — `StartOfferSection` + `StartCheckoutPanel`):** Lista do que está incluído, nota explícita de transparência diferenciando grupo de 45 dias do atendimento individual 1:1 de 90 dias (`/`), investimento aberto via env/config, botão *"Garantir minha vaga agora"* que expande o formulário embutido da Stripe (`https://js.stripe.com/dahlia/stripe.js`, com tema `appearance` alinhado à paleta clara editorial) + CTA secundário WhatsApp.
8. **Seção 07 — Sobre Otávio Costa Garcia (`StartAboutSection`):** Credenciais verificadas (`CRN-11 5161`, 12 anos formação, 8 anos consultório, Nutrição Esportiva, Nutrição Clínica, especialização em andamento para espectro autista).
9. **Seção 08 — Perguntas Frequentes (`StartFaqSection`):** 9 FAQs específicas da turma usando `<Accordion />`.
10. **Seção 09 — CTA Final, Newsletter e Rodapé (`StartFinalCtaSection` + `NewsletterSection` + `SiteFooter`):** CTA final rola para `#inscricao` e aciona a expansão do checkout embutido quando configurado.

---

## Spec 4 — Analytics, SEO e Compliance (`START-16`, `START-18`, `START-19`, `START-20`)

- `lib/analytics/track.ts`: estender `WhatsAppCtaLocation` (`start2027_hero`, `start2027_offer`, `start2027_final_cta`) e manter `cta_checkout_click` (`campaign: "start-2027"`, `location: "offer" | "final_cta"`), além de `checkout_form_ready` / `checkout_confirm_attempt` sem envio de PII.
- `app/start-2027/layout.tsx`: carrega `https://js.stripe.com/dahlia/stripe.js` apenas no segmento `/start-2027` para não impactar o LCP da LP principal `/`.
- `app/start-2027/page.tsx`: `metadata` completa (`canonical: "/start-2027"`), JSON-LD (`Person` + `Service`).
- `app/start-2027/obrigado/page.tsx`: rota de retorno marcada como `noindex` e bloqueada em `app/robots.ts`.
- `app/start-2027/opengraph-image.tsx`: card OG `1200x630` no tema claro `#FAF7F2`.
- `app/sitemap.ts` & `app/robots.ts`: incluir `/start-2027` e excluir `/start-2027/obrigado` e `/api/`.
- `app/privacidade/page.tsx`: informar checkout embutido seguro da Stripe e armazenamento protegido de confirmação de matrícula no Supabase (RLS).
- `next.config.ts`: `Content-Security-Policy` permitindo `*.stripe.com`, `*.stripecdn.com`, `*.link.com`, Typebot e GA4/GTM sem comprometer geração estática.
