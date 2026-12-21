# Otávio Costa Garcia · Nutricionista

Landing page oficial do acompanhamento nutricional de 90 dias de **Otávio Costa Garcia** (`CRN-11 5161`) — **https://www.otavionutri.com.br**.

Stack: **Next.js 16 (App Router)** · **React 19** · **TypeScript** · **CSS com Tokens** · **Supabase (Postgres + RLS)** · **GA4 com consentimento LGPD**.

---

## Rodar localmente

Requer **Node.js 20.9+** e variáveis de ambiente configuradas em `.env.local` (use `.env.example` como referência).

```bash
npm install
npm run dev
```

Acesse `http://localhost:3000`.

Outros comandos:
- `npx tsc --noEmit` — checagem estrita de tipos TypeScript
- `npm run build` — build otimizado de produção
- `npm run start` — servidor local com build de produção

---

## Estrutura principal

```text
app/
  page.tsx                        ← LP principal (/) + JSON-LD (Person + ProfessionalService)
  layout.tsx                      ← fontes Google, metadados SEO, Open Graph, Analytics + Banner LGPD
  opengraph-image.tsx             ← geração estática de og:image (1200×630)
  privacidade/page.tsx            ← Política de Privacidade (LGPD)
  descadastro/page.tsx            ← Autoatendimento de revogação por token
  admin/                          ← painel protegido da newsletter (login por senha, lista, detalhe, exportação CSV)
  robots.ts / sitemap.ts          ← rastreamento e indexação
  start-2027/                     ← campanha Projeto Start 2027 (tema claro isolado + checkout embutido)
    obrigado/page.tsx             ← página de retorno pós-pagamento Stripe (noindex)
  api/
    create-checkout-session/      ← criação de sessão Stripe (ui_mode: "form", mode: "payment")
    webhooks/stripe/              ← webhook assinado persistindo inscritos pagos no Supabase
    newsletter/subscribe/         ← cadastro granular (e-mail + WhatsApp opcional) + trilha de auditoria
    newsletter/unsubscribe/       ← revogação parcial/total via RPC no Supabase
    admin/subscribers/export/     ← exportação CSV da base (protegida por sessão admin)
  tokens.css / base.css / globals.css
components/
  LandingExperience.tsx           ← orquestração das 12 seções + modal de pré-consulta
  sections/                       ← seções da LP principal + Newsletter compartilhada
  start2027/                      ← seções da campanha + StartCheckoutPanel expansível Stripe
  analytics/                      ← GA4/GTM condicionado ao aceite LGPD e banner de cookies
  modals/PreConsultationModal.tsx ← modal acessível com Typebot carregado sob demanda
lib/
  config/site.ts                  ← marca, CRN, WhatsApp, Typebot, Instagram, GA4 e política de privacidade
  config/offer.ts                 ← parâmetros do acompanhamento de 90 dias (preço oculto por padrão)
  config/start2027.ts             ← parâmetros da campanha Projeto Start 2027
  content/landing.ts              ← textos editoriais das 12 seções e 12 perguntas do FAQ
  content/start2027.ts            ← textos editoriais e FAQ do Projeto Start 2027
  stripe/server.ts                ← cliente Stripe server-only, validação de chaves e resolução de origem
  stripe/enrollments.ts           ← idempotência de webhooks e upsert de inscritos pagos no Supabase
  analytics/                      ← consent.ts e track.ts (sem envio de PII)
  supabase/server.ts              ← cliente REST server-only (SERVICE_ROLE_KEY)
supabase/
  001..004_*.sql                  ← schema newsletter, logs LGPD, RLS estrito e funções RPC
  005_start2027_enrollments.sql   ← inscritos pagos do Start 2027 + idempotência de webhooks
docs/
  PRD-LP-Otavio.md                ← documento normativo da LP principal (/)
  PRD-Start-2027.md               ← documento normativo da campanha /start-2027
  ONBOARDING-START-2027.md        ← definição do onboarding automático pós-venda (implementação pendente)
  PLAN-Implementacao.md           ← plano mestre e controle de fases
  specs/                          ← especificações das Fases 1 a 5 e start-2027-specs.md
STRIPE_INTEGRATION_TODO.md        ← guia único das pendências e setup do checkout Stripe
```

---

## Variáveis de ambiente

Consulte [`.env.example`](./.env.example). Em produção/preview na Vercel, configure:

- `NEXT_PUBLIC_SUPABASE_URL` e `SUPABASE_SERVICE_ROLE_KEY`
- `LGPD_IP_HASH_SALT` (string aleatória longa para hash de IP nos logs de consentimento)
- `ADMIN_PASSWORD` (senha de acesso ao painel `/admin`; obrigatória para o painel funcionar) e opcionalmente `ADMIN_SESSION_SECRET` (segredo do cookie de sessão; se ausente, derivado da senha)
- `NEXT_PUBLIC_WHATSAPP_NUMBER` (padrão: `5599984392185`)
- `NEXT_PUBLIC_TYPEBOT_URL` (padrão: `https://typebot.co/pre-consulta-drotavio`)
- `NEXT_PUBLIC_INSTAGRAM_URL` (padrão: `https://www.instagram.com/otavviocosta`)
- `NEXT_PUBLIC_GA_MEASUREMENT_ID` (padrão: `G-S42ZDPR4QT`) e opcionalmente `NEXT_PUBLIC_GTM_ID`
- `NEXT_PUBLIC_SHOW_PUBLIC_PRICE` (`false` por padrão conforme regra ética da PRD)
- Para o checkout embutido da campanha `/start-2027` (`STRIPE_SECRET_KEY`, `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`, `STRIPE_WEBHOOK_SECRET`, `STRIPE_START_2027_PRICE_ID`, `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_START_2027_*`), consulte [`STRIPE_INTEGRATION_TODO.md`](./STRIPE_INTEGRATION_TODO.md).

---

## Painel administrativo (`/admin`)

Área restrita do profissional para gerenciar os inscritos da newsletter sem abrir o dashboard do Supabase.

- **Acesso:** `/admin/login` com a senha definida em `ADMIN_PASSWORD`. A sessão fica em cookie `HttpOnly` assinado com HMAC-SHA256, válido por 12h; tentativas de login são limitadas (8 por 10 min por IP/processo). Sem `ADMIN_PASSWORD` configurada, o login é recusado.
- **O que faz:** lista paginada de `newsletter_subscribers` (25 por página), busca por e-mail/WhatsApp, filtros por status e canal, cards de resumo (total, ativos, descadastrados, WhatsApp ativo, novos em 30 dias), página de detalhe `/admin/inscritos/[id]` com a trilha `newsletter_consent_logs`, e revogação de consentimento (e-mail, WhatsApp ou total) chamando a mesma RPC do descadastro público.
- **Exportação:** `GET /api/admin/subscribers/export` devolve CSV (`;`, UTF-8 com BOM) respeitando os filtros ativos. O endpoint exige sessão admin (401 caso contrário).
- **Segurança:** toda página, Server Action e Route Handler administrativo chama `requireAdmin()` / `isAdminRequest()` (`lib/admin/dal.ts`) antes de tocar nos dados. `/admin` está em `robots.ts` como `disallow` e as páginas usam `noindex`. O código fica em `app/admin/`, `lib/admin/` e `app/api/admin/`.

---

## Onde atualizar quando chegarem os ativos da Fase 4

1. **Identidade visual (cores e tipografia):** ajustar os tokens em `app/tokens.css` e, se o manual definir outras famílias tipográficas, atualizar `app/layout.tsx`.
2. **Logotipo SVG/PNG:** substituir o símbolo provisório em `components/layout/SiteHeader.tsx` e `app/icon.svg`.
3. **Fotografias oficiais:** substituir os slots provisórios em `components/sections/HeroSection.tsx` e `components/sections/AboutSection.tsx` (e opcionalmente `app/opengraph-image.tsx`).
4. **Capturas anonimizadas do Portal do Paciente:** substituir o frame estrutural `.portal-frame` em `components/sections/DigitalExperienceSection.tsx` pelas imagens `webp`/`avif` via `next/image`.
5. **Newsletter (AWS SES futuro):** a `Padrão Fitness Newsletter` já grava os inscritos e consentimentos no Supabase (`sync_status: "not_configured"`). Quando for ativar o disparo via **AWS SES** (aproveitando a conta AWS existente com identidade separada para `otavionutri.com.br` — DKIM/SPF/DMARC), conectar o envio em `app/api/newsletter/subscribe/route.ts` / worker e marcar `siteConfig.newsletter.providerConfigured = true` em `lib/config/site.ts`.

---

## Observação técnica — Typebot (`onEnd`)

O fluxo de pré-consulta (`https://typebot.co/pre-consulta-drotavio`) é carregado sob demanda dentro de um `<iframe>` apenas quando o modal é aberto, evitando scripts de terceiros no carregamento inicial da landing page.

O fluxo no Typebot possui script no bloco final emitindo `window.parent.postMessage({ typebotEnded: true }, "*")`. O `PreConsultationModal.tsx` valida estritamente a origem (`new URL(siteConfig.typebot.url).origin`), registra `typebot_complete` no GA4 (quando há consentimento) e mantém fechamento explícito permanente (*Fechar* / `Escape` / clique fora / *Abrir em nova aba*) para garantir saída segura em qualquer cenário.

---

## Publicação na Vercel e domínio oficial

1. **Preview:** pushes na branch `feat/landing-page-preview` geram deploys automáticos de preview no projeto `otavionutri`. As 8 variáveis base estão cadastradas em **Preview** e **Production**; o **Production** tem as 14 variáveis completas (incluindo `NEXT_PUBLIC_SITE_URL` e as chaves Stripe) e o **Preview** tem também as 5 variáveis do checkout (sem `NEXT_PUBLIC_SITE_URL`, para usar a origem dinâmica do deployment; atualmente com chaves live protegidas por Deployment Protection — migrar para sandbox quando disponível).
2. **Produção:** merge para `main` concluído em 17/12/2026 (commit `b870b8f`) e deploy de **Production** concluído e validado no domínio oficial.
3. **Domínio `www.otavionutri.com.br`:** vinculado ao projeto `otavionutri` (`otavionutri.com.br` com redirect 308 para `www.otavionutri.com.br`). Smoke tests de páginas, headers, sitemap/robots, checkout, webhook Stripe e newsletter executados em produção em 17–18/12/2026; pagamento live de validação (R$ 97,00) foi gravado em `start2027_enrollments` e estornado com `charge.refunded` refletido no banco.
