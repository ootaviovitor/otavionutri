# Spec — Fase 1: Fundação

**Projeto:** Landing Page Otávio Costa Garcia (`www.otavionutri.com.br`)  
**Referência PRD:** Seções 10, 11.1, 11.2, 11.6, 16 (Fase 1)  
**Requisitos cobertos:** `LP-05`, `LP-25`, base estrutural de `LP-01` a `LP-27`

---

## 1. Objetivo da Fase

Substituir a estrutura mínima de manutenção por uma arquitetura modular em **Next.js 16 (App Router) + React 19 + TypeScript + CSS com tokens**, aplicando a **paleta escura preliminar da PRD** (Preto, Grafite, Carvão, Cinza profundo, Champagne, Bronze/Dourado envelhecido) e deixando todas as configurações comerciais e operacionais desacopladas para futura troca sem refatoração.

---

## 2. Panorama de Implementação por Spec

### Spec 1.1 — Arquitetura de Pastas e Configuração Centralizada (`LP-05`, `LP-25`)
- **Estrutura recomendada:**
  - `lib/config/site.ts`: identidade profissional (`Otávio Costa Garcia`, `Nutricionista`, `CRN-11 5161`), domínio `https://www.otavionutri.com.br`, WhatsApp oficial (`+55 99 98439-2185` / `5599984392185`), mensagem pré-preenchida configurável, URL do Typebot (`https://typebot.co/pre-consulta-drotavio`), redes sociais (Instagram `null`/pendente por padrão), política de privacidade (versão `1.0`).
  - `lib/config/offer.ts`: dados do Acompanhamento Nutricional de 90 Dias, incluindo `basePriceBrl: 1200` e `showPublicPrice: false` (regra ética da Seção 4.3/12 — nunca exibir valor publicamente até validação normativa).
  - `lib/content/`: módulos tipados separando conteúdo editorial das 12 seções (`hero.ts`, `methodology.ts`, `journey.ts`, `about.ts`, `faq.ts`), facilitando revisão de copy e manutenção.
  - `lib/utils/whatsapp.ts`: função pura `buildWhatsAppUrl(phone, message)` validando dígitos e codificando `text=` com `encodeURIComponent`.
  - `lib/supabase/server.ts`: cliente Supabase server-only usando `NEXT_PUBLIC_SUPABASE_URL` e `SUPABASE_SERVICE_ROLE_KEY` (com falha explícita caso variáveis não estejam configuradas em runtime de API).
- **Melhor prática:** nunca importar `SUPABASE_SERVICE_ROLE_KEY` em Client Components (`"use client"`). Isolar todo acesso ao banco em Route Handlers (`app/api/*`).

### Spec 1.2 — Design System Provisório, Tokens e Tipografia (Seção 10)
- **Paleta escura preliminar (`app/tokens.css`):**
  - Fundos em camadas sutis: Preto profundo (`#09090B`), Carvão (`#111114`), Grafite elevado (`#18181C`), Cinza profundo de borda/divisória (`#27272D`).
  - Acentos sofisticados: Champagne (`#E8DEC8`), Bronze / Dourado envelhecido (`#C59B5F` e variação suave para hover/foco), mantendo contraste mínimo **WCAG AA (≥ 4.5:1)** para texto sobre fundos escuros.
  - Tokens semânticos (`--bg-canvas`, `--bg-surface`, `--bg-elevated`, `--text-primary`, `--text-secondary`, `--accent-champagne`, `--accent-bronze`, `--border-subtle`) para que, na **Fase 4**, o manual de identidade visual oficial seja aplicado alterando apenas `tokens.css` e fontes.
- **Tipografia provisória (`app/layout.tsx` via `next/font/google`):**
  - Títulos: serifada editorial de alto contraste e elegância (ex.: *Cormorant Garamond* ou *Instrument Serif*) via variável `--font-display`.
  - Corpo e interface: sans-serif geométrica/humanista altamente legível (ex.: *DM Sans* já presente no projeto ou *Plus Jakarta Sans* / *Manrope*) via `--font-sans`.
- **Acessibilidade e Movimento (`app/base.css`):**
  - `:focus-visible` nítido com anel em Champagne/Bronze.
  - `@media (prefers-reduced-motion: reduce)` anulando transições/animações para zero movimento.
  - Remoção de `ThemePicker` claro/escuro na versão principal da LP (já que a direção preliminar é dark premium) ou manutenção isolada caso solicitado no futuro.

### Spec 1.3 — Componentes Base Reutilizáveis e Navegação (Seção 10.7, 11.1, 11.6)
- **Primitivas em `components/ui/`:**
  - `Section.tsx` & `Container.tsx`: ritmo vertical generoso, largura máxima confortável (`1120px`–`1200px`), `scroll-margin-top` para âncoras não ficarem atrás do header fixo.
  - `ActionLink.tsx` / `Button.tsx`: variantes `primary` (Bronze/Champagne), `secondary` (outline discreto), `ghost`, com suporte a ícones e estados `disabled`/loading.
  - `Modal.tsx`: portal/dialog acessível (`role="dialog"`, `aria-modal="true"`, trap de foco com Tab/Shift+Tab, fechamento por `Escape` e clique no backdrop, bloqueio de scroll do `body`, retorno automático do foco ao elemento que abriu).
  - `Accordion.tsx`: componente semântico (`<button aria-expanded aria-controls>`) para o FAQ com transição suave em CSS puro.
  - `PlaceholderMedia.tsx`: moldura elegante e honesta para imagens pendentes (retratos e capturas do portal), com proporção travada (`aspect-ratio`) para **CLS = 0**.
- **Header e Navegação Mobile-first:**
  - Header enxuto e translúcido (`backdrop-filter: blur`) com símbolo/logotipo, âncoras principais (`Metodologia`, `Jornada`, `Sobre`, `Dúvidas`) e CTA discreto de WhatsApp; menu mobile acessível em drawer/popover com fechamento por `Escape`.

---

## 3. Critérios de Aceite da Fase 1

- [x] Build de produção (`npm run build`) e checagem TypeScript (`npx tsc --noEmit`) passam sem erros.
- [x] Paleta escura preliminar (Preto/Carvão/Champagne/Bronze) e tokens tipográficos aplicados em `app/tokens.css`.
- [x] Todos os dados configuráveis (WhatsApp `+55 99 98439-2185`, CRN-11 5161, URL Typebot, preço oculto `showPublicPrice: false`, domínio `www.otavionutri.com.br`) centralizados em `lib/config/`.
- [x] Scripts SQL em `supabase/` (`001` a `004`) revisados e prontos para execução.
- [x] Primitivas de UI (`Section`, `Modal`, `Accordion`, `Button`) funcionam por teclado e respeitam `prefers-reduced-motion`.
