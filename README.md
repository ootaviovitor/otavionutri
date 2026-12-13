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
  page.tsx                        ← LP principal + JSON-LD (Person + ProfessionalService)
  layout.tsx                      ← fontes Google, metadados SEO, Open Graph, Analytics + Banner LGPD
  opengraph-image.tsx             ← geração estática de og:image (1200×630)
  privacidade/page.tsx            ← Política de Privacidade (LGPD)
  descadastro/page.tsx            ← Autoatendimento de revogação por token
  robots.ts / sitemap.ts          ← rastreamento e indexação
  api/newsletter/subscribe/       ← cadastro granular (e-mail + WhatsApp opcional) + trilha de auditoria
  api/newsletter/unsubscribe/     ← revogação parcial/total via RPC no Supabase
  tokens.css / base.css / globals.css
components/
  LandingExperience.tsx           ← orquestração das 12 seções + modal de pré-consulta
  sections/                       ← Hero, Contexto, Proposta, Metodologia, Portal, Jornada, Orientação Zero, Sobre, Pré-consulta, FAQ, CTA Final, Newsletter
  analytics/                      ← GA4/GTM condicionado ao aceite LGPD e banner de cookies
  modals/PreConsultationModal.tsx ← modal acessível com Typebot carregado sob demanda
lib/
  config/site.ts                  ← marca, CRN, WhatsApp, Typebot, Instagram, GA4 e política de privacidade
  config/offer.ts                 ← parâmetros do acompanhamento de 90 dias (preço oculto por padrão)
  content/landing.ts              ← textos editoriais das 12 seções e 12 perguntas do FAQ
  analytics/                      ← consent.ts e track.ts (sem envio de PII)
  supabase/server.ts              ← cliente REST server-only (SERVICE_ROLE_KEY)
supabase/
  001..004_*.sql                  ← schema, logs de consentimento LGPD, RLS estrito e funções RPC
docs/
  PRD-LP-Otavio.md                ← documento normativo do produto
  PLAN-Implementacao.md           ← plano mestre e controle de fases
  specs/                          ← especificações das Fases 1 a 5
```

---

## Variáveis de ambiente

Consulte [`.env.example`](./.env.example). Em produção/preview na Vercel, configure:

- `NEXT_PUBLIC_SUPABASE_URL` e `SUPABASE_SERVICE_ROLE_KEY`
- `LGPD_IP_HASH_SALT` (string aleatória longa para hash de IP nos logs de consentimento)
- `NEXT_PUBLIC_WHATSAPP_NUMBER` (padrão: `5599984392185`)
- `NEXT_PUBLIC_TYPEBOT_URL` (padrão: `https://typebot.co/pre-consulta-drotavio`)
- `NEXT_PUBLIC_INSTAGRAM_URL` (padrão: `https://www.instagram.com/otavviocosta`)
- `NEXT_PUBLIC_GA_MEASUREMENT_ID` (padrão: `G-S42ZDPR4QT`) e opcionalmente `NEXT_PUBLIC_GTM_ID`
- `NEXT_PUBLIC_SHOW_PUBLIC_PRICE` (`false` por padrão conforme regra ética da PRD)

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

1. **Preview:** pushes na branch `feat/landing-page-preview` geram deploys automáticos de preview no projeto `otavionutri`. As 8 variáveis de ambiente já estão cadastradas em **Preview** e **Production**.
2. **Produção:** após concluir a Fase 4, realizar merge para `main`.
3. **Domínio `www.otavionutri.com.br`:** já vinculado ao projeto `otavionutri` (`otavionutri.com.br` com redirect 308 para `www.otavionutri.com.br`). Após o merge para `main`, realizar o smoke test final em produção.
