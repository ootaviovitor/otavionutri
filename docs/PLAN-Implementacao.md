# Plano Mestre de Implementação — Landing Page Otávio Costa Garcia

**Base normativa:** [PRD-LP-Otavio.md](./PRD-LP-Otavio.md) (v1.0)  
**Stack:** Next.js 16.4.6 (App Router) · React 19.3.1 · TypeScript · CSS com Tokens · Supabase (Postgres + RLS)  
**Domínio oficial:** `https://www.otavionutri.com.br`  
**WhatsApp configurado:** `+55 99 98439-2185` (`https://wa.me/5599984392185`)  
**Typebot pré-consulta:** `https://typebot.co/pre-consulta-drotavio` (fluxo completo validado + script `postMessage` ao finalizar)  
**Instagram configurado:** `https://www.instagram.com/otavviocosta` *(única rede social ativa)*  
**Newsletter configurada:** `Padrão Fitness Newsletter` *(captação LGPD ativa no Supabase; envio futuro planejado via **AWS SES** com identidade dedicada para `otavionutri.com.br`)*  
**GA4 configurado:** `G-S42ZDPR4QT` (com consentimento LGPD)  
**Vercel configurada:** Projeto `otavionutri` (`otaviocostand-6787`) com variáveis de ambiente em **Preview** e **Production**, e domínios `www.otavionutri.com.br` + `otavionutri.com.br` (redirect 308) vinculados  
**Pendências registradas:** Fotografias profissionais do Otávio e capturas anonimizadas do portal *(Manual de Marca v1.0 — cores, `Sora`/`Inter` e símbolo oficial em `.svg` aplicados em `13/12/2026`)*. Site publicado em produção em `17/12/2026` (merge `b870b8f`), com smoke tests e pagamento de validação estornado em `18/12/2026`.

---

## 1. Decisões Arquiteturais Consolidadas

1. **Repositório único de implementação:** `D:\Criação\Code\otavio-nutri`, evoluindo a página atual de manutenção para a Landing Page completa sem adicionar frameworks CSS ou bibliotecas pesadas desnecessárias (preservando Core Web Vitals).
2. **Direção visual provisória:** Paleta escura preliminar da PRD (**Preto, Carvão, Grafite, Cinza profundo, Champagne e Bronze/Dourado envelhecido**) isolada em `app/tokens.css`, permitindo trocar para a identidade oficial na **Fase 4** alterando apenas tokens e fontes.
3. **Configurabilidade & Regra Ética de Preço:** Todos os parâmetros comerciais/operacionais centralizados em `lib/config/`. Na LP principal (`/`), o valor-base (`R$ 1.200,00`) permanece oculto (`showPublicPrice: false`) e nenhum checkout ocorre diretamente na LP (`LP-27`). Na campanha secundária autônoma `/start-2027` ([PRD-Start-2027.md](./PRD-Start-2027.md)), o checkout embutido Stripe (`ui_mode: "form"`) é exibido sob clique após configuração das variáveis e preços oficiais.
4. **Persistência no Supabase (`supabase/`):** Modelada para **Newsletter, Consentimento LGPD granular (e-mail e WhatsApp separados), Trilha de Auditoria e Descadastro por token** (`001`..`004`), além da **matrícula confirmada do Projeto Start 2027 via webhook da Stripe** (`005`), sempre com RLS bloqueando leitura pública (`anon`/`authenticated`) e todo acesso via Route Handlers server-side.

---

## 2. Scripts SQL Preparados (`supabase/`)

Executar no Supabase SQL Editor **nesta ordem exata**:

1. [`supabase/001_extensions_and_types.sql`](../supabase/001_extensions_and_types.sql) — Extensão `pgcrypto` e enums de status/canal/ação/sync.
2. [`supabase/002_newsletter_subscribers.sql`](../supabase/002_newsletter_subscribers.sql) — Tabela `newsletter_subscribers` com validação de formato, consentimentos separados, tokens e metadados para ESP futuro.
3. [`supabase/003_newsletter_consent_logs.sql`](../supabase/003_newsletter_consent_logs.sql) — Tabela imutável `newsletter_consent_logs` para auditoria LGPD (IP apenas via hash).
4. [`supabase/004_rls_and_security.sql`](../supabase/004_rls_and_security.sql) — RLS estrito, revogação de privilégios públicos e funções `unsubscribe_newsletter_by_token` e `purge_expired_pending_subscribers`.
5. [`supabase/005_start2027_enrollments.sql`](../supabase/005_start2027_enrollments.sql) — Tabelas `start2027_enrollments` e `start2027_webhook_events` com RLS estrito para persistência idempotente dos inscritos pagos do `/start-2027` via webhook Stripe.
6. Guia de execução e variáveis `.env`: [`supabase/README.md`](../supabase/README.md) (e [`STRIPE_INTEGRATION_TODO.md`](../STRIPE_INTEGRATION_TODO.md) para o checkout).

---

## 3. Fases de Implementação e Specs

| Fase | Spec | Escopo Principal | Dependências Externas |
| :--- | :--- | :--- | :--- |
| **Fase 1 — Fundação** | [fase-1-fundacao.md](./specs/fase-1-fundacao.md) | Arquitetura Next.js, `lib/config/`, tokens escuros provisórios, tipografia, primitivas acessíveis (`Modal`, `Accordion`, `Section`), execução dos SQLs no Supabase | Variáveis Supabase (`.env.local`) |
| **Fase 2 — Construção Visual** | [fase-2-construcao-visual.md](./specs/fase-2-construcao-visual.md) | Seções 01 a 08 (Hero, Contexto, Proposta de Valor, Diagrama 4 Pilares, Experiência Digital com slot do portal, Jornada 90 dias em 9 etapas, Orientação Zero, Sobre Otávio) | Nenhuma bloqueante (usa slots preparados até entrega de fotos/prints) |
| **Fase 3 — Conversão & LGPD** | [fase-3-conversao.md](./specs/fase-3-conversao.md) | CTAs WhatsApp (`+55 99 98439-2185`), Modal Typebot (`pre-consulta-drotavio`), Newsletter + API + `/descadastro`, `/privacidade`, FAQ (12 perguntas), CTA Final e Rodapé | Validar comportamento `onEnd` do Typebot |
| **Fase 4 — Refinamento** | [fase-4-refinamento.md](./specs/fase-4-refinamento.md) | Aplicação do manual de marca oficial, logo SVG, fotos profissionais, capturas anonimizadas do portal, Instagram, microinterações e analytics com consentimento | Manual de marca, fotos, prints anonimizados, Instagram, ferramenta de analytics |
| **Fase 5 — Validação** | [fase-5-validacao.md](./specs/fase-5-validacao.md) | SEO (`sitemap`, `robots`, JSON-LD, OG), responsividade, acessibilidade WCAG, Lighthouse/Core Web Vitals, auditoria LGPD/RLS, revisão ética CFN e deploy em `www.otavionutri.com.br` | Fases 1 a 4 concluídas |

---

## 4. Matriz de Rastreabilidade (Requisitos Funcionais `LP-01` a `LP-27`)

| ID | Requisito | Fase / Spec |
| :--- | :--- | :--- |
| `LP-01` | Apresentar o acompanhamento de 90 dias | Fase 2 (`2.1`, `2.2`, `2.3`) |
| `LP-02` | Comunicar hipertrofia e redução de gordura | Fase 2 (`2.1`) + Fase 3 (`3.4`) |
| `LP-03` | Demonstrar o funcionamento do portal | Fase 2 (`2.3`) + Fase 4 (`4.2`) |
| `LP-04` | Explicar check-ins, feedbacks e ajustes | Fase 2 (`2.2`, `2.3`) + Fase 3 (`3.4`) |
| `LP-05` | Manter informações comerciais configuráveis | Fase 1 (`1.1`) + Fase 3 (`3.1`) |
| `LP-06` | Disponibilizar contato pelo WhatsApp | Fase 3 (`3.1`) |
| `LP-07` | Apresentar o profissional e suas credenciais | Fase 2 (`2.4`) + Fase 4 (`4.2`) |
| `LP-08` | Explicar a metodologia (4 pilares + contexto) | Fase 2 (`2.2`) |
| `LP-09` | Informar duração da consulta inicial (45–60 min) | Fase 2 (`2.3`) + Fase 3 (`3.4`) |
| `LP-10` | Apresentar a Orientação Zero | Fase 2 (`2.3`, `2.4`) |
| `LP-11` | Comunicar prazo de entrega do planejamento (até 24h) | Fase 2 (`2.3`) + Fase 3 (`3.4`) |
| `LP-12` | Apresentar filosofia de pequenos passos | Fase 2 (`2.4`) |
| `LP-13` | Explicar a jornada dos 90 dias (9 marcos) | Fase 2 (`2.3`) |
| `LP-14` | Campo de e-mail obrigatório para newsletter | Fase 3 (`3.3`) + `supabase/002` |
| `LP-15` | Campo de WhatsApp opcional na newsletter | Fase 3 (`3.3`) + `supabase/002` |
| `LP-16` | Consentimento separado por canal de comunicação | Fase 3 (`3.3`) + `supabase/002`, `003` |
| `LP-17` | Confirmação de inscrição | Fase 3 (`3.3`) |
| `LP-18` | Integração futura com ferramenta de newsletter | Fase 3 (`3.3`) + `supabase/002` |
| `LP-19` | CTA para pré-consulta gratuita | Fase 2 (`2.1`) + Fase 3 (`3.2`) |
| `LP-20` | Abrir chatbot Typebot em modal ou popup | Fase 1 (`1.3`) + Fase 3 (`3.2`) |
| `LP-21` | Modal responsivo | Fase 1 (`1.3`) + Fase 3 (`3.2`) |
| `LP-22` | Exibir perguntas automatizadas do Typebot | Fase 3 (`3.2`) |
| `LP-23` | Tratar conclusão do fluxo (ou documentar limitação) | Fase 3 (`3.2`) |
| `LP-24` | Permitir fechar o modal e continuar navegando | Fase 1 (`1.3`) + Fase 3 (`3.2`) |
| `LP-25` | Manter endereço do Typebot configurável | Fase 1 (`1.1`) + Fase 3 (`3.2`) |
| `LP-26` | Preservar a navegação da landing page | Fase 3 (`3.2`) |
| `LP-27` | Sem checkout direto na LP; fechamento WhatsApp + Stripe posterior | Fase 3 (`3.1`, `3.4`) |

---

## 5. Sequência Recomendada de Execução

1. **Executar os scripts SQL no Supabase** (`supabase/001` → `004`) e configurar `.env.local` no projeto `D:\Criação\Code\otavio-nutri`.
2. **Implementar Fases 1, 2 e 3 em sequência** (estrutura + seções visuais + conversão/Typebot/newsletter), validando build e fluxos em localhost antes de receber os materiais finais.
3. **Executar Fase 4** assim que o manual de marca, fotos profissionais, capturas anonimizadas e Instagram forem entregues.
4. **Executar Fase 5** (auditorias finais, DNS na Vercel para `www.otavionutri.com.br` e smoke test em produção).

---

## 6. Controle de Conclusão das Fases

> **Regra de fechamento:** Marcar cada fase abaixo como `[x]` somente após todos os critérios de aceite da respectiva spec terem sido implementados e verificados.

- [x] **FASE 1 — Fundação** ([spec](./specs/fase-1-fundacao.md)) — *Concluída em: 12/12/2026*
- [x] **FASE 2 — Construção Visual** ([spec](./specs/fase-2-construcao-visual.md)) — *Concluída em: 12/12/2026 (slots preparados para mídia da Fase 4)*
- [x] **FASE 3 — Conversão, Typebot e Newsletter/LGPD** ([spec](./specs/fase-3-conversao.md)) — *Concluída em: 12/12/2026 (Supabase e fluxo completo do Typebot validados)*
- [ ] **FASE 4 — Refinamento, Marca Oficial e Analytics** ([spec](./specs/fase-4-refinamento.md)) — *Concluída em: ____/____/______ (pendentes apenas fotografias profissionais e capturas anonimizadas do portal)*
- [ ] **FASE 5 — Validação, Compliance e Publicação** ([spec](./specs/fase-5-validacao.md)) — *Concluída em: ____/____/______ (publicação em produção e smoke tests em 17–18/12/2026; revalidar Core Web Vitals/acessibilidade após as mídias da Fase 4)*

**Status geral do projeto:** `[x] Em planejamento` → `[x] Em implementação` → `[ ] Pronto para publicação` — **em produção em `www.otavionutri.com.br` desde 17/12/2026**, com pendências de mídia da Fase 4 (fotografias profissionais e capturas anonimizadas do portal, ainda pendentes) e itens pós-lançamento (chave restrita Stripe, sandbox no Preview/desenvolvimento e implementação do onboarding automático definido em `docs/ONBOARDING-START-2027.md`).
