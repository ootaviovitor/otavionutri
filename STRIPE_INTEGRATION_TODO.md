# Stripe Integration TODO — Projeto Start 2027 (`/start-2027`)

Esta integração adiciona o **Checkout Embedded (`ui_mode: "form"`, Checkout Form SDK)** exclusivamente à campanha `/start-2027`, expandindo o formulário de pagamento na seção `#inscricao` após o clique em **"Garantir minha vaga agora"** e persistindo os inscritos pagos na tabela `public.start2027_enrollments` no Supabase via webhook assinado.

A página principal `/` (Acompanhamento Individual de 90 Dias) permanece inalterada, sem checkout na página.

---

## Values to Replace

Os campos abaixo precisam das credenciais e identificadores reais no arquivo `.env.local` (desenvolvimento) e nas variáveis de ambiente da Vercel (Preview e Production) antes de ativar o checkout ao vivo.

**Files containing placeholders or env-backed config:**
- [.env.example](.env.example)
- [app/api/create-checkout-session/route.ts](app/api/create-checkout-session/route.ts)
- [lib/stripe/server.ts](lib/stripe/server.ts)
- [lib/config/start2027.ts](lib/config/start2027.ts)

| Field / Env Var | Current Value | What to Set |
|-----------------|---------------|-------------|
| `mode` | `payment` | Já definido como `"payment"` (compra única da turma de 45 dias; não alterar para `"subscription"`). |
| `return_url` | `${origin}/start-2027/obrigado?session_id={CHECKOUT_SESSION_ID}` | Defina `NEXT_PUBLIC_SITE_URL` (`http://localhost:3000` localmente e `https://www.otavionutri.com.br` em produção), mantendo `{CHECKOUT_SESSION_ID}`. |
| `line_items[].price` (`STRIPE_START_2027_PRICE_ID`) | `price_1UmYmLFNIVrDLIm4EJG8k5yH` | Configurado em `.env.local` e em `Production` na Vercel. |
| `STRIPE_SECRET_KEY` | `# STRIPE_SECRET_KEY=sk_test_...` | Chave secreta de servidor. Prefira uma chave secreta com permissões mínimas para Checkout Sessions (a Stripe nomeia no Dashboard como **Create secret key** / *Create restricted key* conforme a conta; prefixos `rk_...` ou `sk_...` são aceitos) e use um **Sandbox** isolado para dev/testes. |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | `# NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...` | Chave publicável (`pk_test_...` ou `pk_live_...`) correspondente ao mesmo ambiente da `STRIPE_SECRET_KEY`. |
| `STRIPE_WEBHOOK_SECRET` | `# STRIPE_WEBHOOK_SECRET=whsec_...` | Segredo de assinatura do endpoint `/api/webhooks/stripe` (`stripe listen` em dev ou Dashboard Workbench Webhooks em produção). |
| `NEXT_PUBLIC_START_2027_PRICE_DISPLAY` | vazio | Texto público do preço à vista exibido no card `#inscricao` (ex.: `R$ ...`) antes de expandir o formulário. |
| `NEXT_PUBLIC_START_2027_INSTALLMENTS_DISPLAY` | opcional (omitido em `Production`) | Só preencher se houver texto complementar; quando omitido ou igual ao preço, a interface exibe automaticamente `"Pagamento único à vista (sem parcelamento)"`. |

> Enquanto `STRIPE_SECRET_KEY`, `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` ou `STRIPE_START_2027_PRICE_ID` estiverem ausentes ou com valores placeholder (`price_...`, `pk_test_...`, `sk_test_...`), a rota `/start-2027` preserva o estado transparente de **inscrição em preparação com CTA para WhatsApp** sem exibir valores fictícios.

---

## Configured Parameters

Os parâmetros abaixo foram definidos no Stripe Checkout Studio (`fixed_by_ui`) e aplicados exatamente na criação da sessão.

**Files containing these parameters:**
- [app/api/create-checkout-session/route.ts](app/api/create-checkout-session/route.ts)

| Parameter | Value |
|-----------|-------|
| `ui_mode` | `"form"` |
| `billing_address_collection` | `"auto"` |
| `phone_number_collection` | `{ "enabled": false }` |
| `automatic_tax` | `{ "enabled": false }` |
| `submit_type` | `"auto"` |
| `name_collection` | `{ "individual": { "enabled": true } }` |
| `saved_payment_method_options` | `{ "payment_method_save": "enabled" }` |
| `integration_identifier` | `"custom_embedded_web_0001"` |

**Observações importantes de conformidade aplicadas:**
- `payment_method_collection` foi omitido propositalmente porque `mode` é `"payment"` (Regra 8: usar apenas em `"subscription"`).
- `customer_creation: "always"` foi incluído para que `saved_payment_method_options.payment_method_save: "enabled"` funcione em `mode: "payment"`.
- `payment_method_types` foi omitido para manter **Dynamic Payment Methods** controlados pelo Stripe Dashboard.
- SDK `stripe` (`23.3.0`) configurado com API version `2026-11-18.endive` (`>= 2026-03-25.dahlia`), sem headers legados de preview.

---

## Setup and Next Steps

### 1. Executar a migração no Supabase
Antes de testar webhooks com gravação no banco, execute o script abaixo no **Supabase SQL Editor** (após `001`..`004`):
- [supabase/005_start2027_enrollments.sql](supabase/005_start2027_enrollments.sql)

Isso cria as tabelas `public.start2027_enrollments` e `public.start2027_webhook_events` com **Row Level Security (RLS)** habilitado e privilégios revogados para `anon`/`authenticated` (acesso exclusivo via `SUPABASE_SERVICE_ROLE_KEY`).

### 2. Configurar chaves e Sandbox Stripe (Ambiente de Teste)
1. Recomenda-se usar um **Stripe Sandbox** separado para desenvolvimento local/preview (não misturar dados de teste com produção).
2. Crie o produto e o preço único em BRL (`mode: payment`) para o **Projeto Start 2027** no Dashboard e copie o `STRIPE_START_2027_PRICE_ID` (`price_...`).
3. Gere uma **Restricted API Key (`rk_...`)** com permissões para criar/consultar Checkout Sessions e preencha `.env.local` usando [`.env.example`](.env.example) como modelo:
   - `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
   - `STRIPE_SECRET_KEY`
   - `STRIPE_WEBHOOK_SECRET`
   - `STRIPE_START_2027_PRICE_ID`
   - `NEXT_PUBLIC_SITE_URL`
   - `NEXT_PUBLIC_START_2027_PRICE_DISPLAY` e `NEXT_PUBLIC_START_2027_INSTALLMENTS_DISPLAY`
4. Na **Vercel**, cadastre `STRIPE_SECRET_KEY` e `STRIPE_WEBHOOK_SECRET` como **Sensitive Environment Variables** separadamente para Preview (sandbox) e Production (live).
   - **Estado atual (18/12/2026):** Production está com as 14 variáveis completas (`NEXT_PUBLIC_SITE_URL=https://www.otavionutri.com.br`).
   - Preview recebeu as 5 variáveis do checkout (`NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `STRIPE_START_2027_PRICE_ID`, `NEXT_PUBLIC_START_2027_PRICE_DISPLAY`) — `NEXT_PUBLIC_SITE_URL` foi omitida de propósito para o `return_url` usar a origem dinâmica do deployment.
   - Como ainda não há chaves de sandbox disponíveis, o Preview está usando as **chaves live** e permanece protegido por Deployment Protection da Vercel (não concluir pagamento no Preview). Recomenda-se migrar o Preview para um Stripe Sandbox quando disponível.

### 3. Configurar o Webhook da Stripe
- **Em produção (Stripe Dashboard -> Workbench -> Webhooks):**
  - URL do endpoint: `https://www.otavionutri.com.br/api/webhooks/stripe`
  - Eventos recomendados:
    - `checkout.session.completed`
    - `checkout.session.async_payment_succeeded`
    - `checkout.session.async_payment_failed`
    - `charge.refunded`
  - Copie o `Signing secret` (`whsec_...`) para `STRIPE_WEBHOOK_SECRET`.
- **Em desenvolvimento local (com Stripe CLI):**
  ```bash
  stripe listen --forward-to localhost:3000/api/webhooks/stripe
  ```
  Copie o segredo `whsec_...` exibido no terminal para `STRIPE_WEBHOOK_SECRET` no `.env.local`.

### 4. Estrutura dos arquivos criados/atualizados
- [lib/stripe/server.ts](lib/stripe/server.ts) — Cliente `Stripe` server-only, validação de chaves e resolução segura da origem para `return_url`.
- [lib/stripe/enrollments.ts](lib/stripe/enrollments.ts) — Idempotência de eventos e upsert dos inscritos pagos no Supabase.
- [app/api/create-checkout-session/route.ts](app/api/create-checkout-session/route.ts) — `POST /api/create-checkout-session` retornando `{ client_secret }`.
- [app/api/webhooks/stripe/route.ts](app/api/webhooks/stripe/route.ts) — `POST /api/webhooks/stripe` com verificação criptográfica `constructEvent` e gravação em `start2027_enrollments`.
- [app/start-2027/layout.tsx](app/start-2027/layout.tsx) — Carregamento exclusivo de `https://js.stripe.com/dahlia/stripe.js` em `/start-2027` (PCI-compliant).
- [components/start2027/StartCheckoutPanel.tsx](components/start2027/StartCheckoutPanel.tsx) — Painel expansível sob clique em *"Garantir minha vaga agora"* com `stripe.initCheckoutFormSdk(...)` e paleta editorial clara.
- [components/start2027/StartFinalCheckoutButton.tsx](components/start2027/StartFinalCheckoutButton.tsx) — Botão do CTA final que rola para `#inscricao` e expande o formulário.
- [components/start2027/StartOfferSection.tsx](components/start2027/StartOfferSection.tsx) & [components/start2027/StartFinalCtaSection.tsx](components/start2027/StartFinalCtaSection.tsx) — Orquestração entre estado em ativação e checkout embutido.
- [app/start-2027/obrigado/page.tsx](app/start-2027/obrigado/page.tsx) — Página de retorno (`noindex`) com consulta de status server-side e direcionamento ao WhatsApp.
- [supabase/005_start2027_enrollments.sql](supabase/005_start2027_enrollments.sql) — Migração das tabelas `start2027_enrollments` e `start2027_webhook_events`.
- [next.config.ts](next.config.ts) — Header `Content-Security-Policy` contemplando Stripe Dahlia, Typebot e GA4/GTM.

### 5. Como o fluxo funciona (visão geral)
1. Em `/start-2027`, se as credenciais Stripe e `STRIPE_START_2027_PRICE_ID` forem válidas, o card `#inscricao` exibe o botão **"Garantir minha vaga agora"**.
2. Ao clicar, o painel expande dentro do próprio card, solicita `POST /api/create-checkout-session` e monta o formulário hospedado em iframe da Stripe (`ui_mode: "form"`, `layout: "expanded"`).
3. Ao confirmar o pagamento no formulário, `actions.confirm({ formConfirmEvent })` processa a cobrança na Stripe e redireciona o participante para `/start-2027/obrigado?session_id={CHECKOUT_SESSION_ID}`.
4. Em paralelo, a Stripe envia os eventos assinados para `POST /api/webhooks/stripe`, que garante idempotência em `start2027_webhook_events` e persiste/atualiza o inscrito em `start2027_enrollments` (`paid` apenas quando `payment_status !== "unpaid"` ou após `checkout.session.async_payment_succeeded`).

### 6. Cartões de teste (Sandbox / Test Mode)
Use apenas em ambiente de teste/sandbox (`pk_test_...` / `sk_test_...` / `rk_test_...`):
- **Aprovado (Visa):** `4242 4242 4242 4242` (qualquer data futura, CVC `424`, qualquer CEP válido)
- **Autenticação 3DS obrigatória:** `4000 0025 0000 3155`
- **Recusado (Declined):** `4000 0000 0000 0002`
- **Saldo insuficiente:** `4000 0000 0000 9995`
- Consulte a lista completa em: https://docs.stripe.com/testing

### 7. Próximos passos antes de ir para produção
- [x] Rodar [supabase/005_start2027_enrollments.sql](supabase/005_start2027_enrollments.sql) no projeto Supabase *(verificado: `start2027_enrollments` e `start2027_webhook_events` acessíveis com HTTP `200`)*.
- [x] Criar produto e preço oficial do **Projeto Start 2027** no Dashboard da Stripe (`price_1UmYmLFNIVrDLIm4EJG8k5yH` registrado em `.env.local`).
- [x] Habilitar os métodos de pagamento desejados no Stripe Dashboard.
- [x] Gerar a chave da API e configurar o endpoint de webhook no Dashboard (Signing secret copiado).
- [x] Preencher `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `STRIPE_START_2027_PRICE_ID`, `NEXT_PUBLIC_SITE_URL` (`https://www.otavionutri.com.br`) e `NEXT_PUBLIC_START_2027_PRICE_DISPLAY` (`R$ 97,00`) no `.env.local` e em **Production** na Vercel (`otavionutri`, com segredos salvos como `Secret`). *(`NEXT_PUBLIC_START_2027_INSTALLMENTS_DISPLAY` foi omitida em Production por estar igual ao preço à vista.)*
- [x] Fazer commit/push das alterações locais, merge para `main` e confirmar o novo build/deploy de **Production** na Vercel. *(Concluído em 17/12/2026: PR #1 mergeado em `main` no commit `b870b8f`; deploy Production `otavionutri-kg52fvdug-otaviocostand-6787.vercel.app` concluído e domínio oficial atualizado.)*
- [x] Validar em produção (`https://www.otavionutri.com.br/start-2027`) a abertura do formulário embutido e, se desejar, realizar 1 pagamento de validação ponta a ponta (verificando `/start-2027/obrigado` e a gravação em `public.start2027_enrollments`, com estorno posterior no Dashboard). *(Concluído em 18/12/2026: sessão `cs_live_a0lyoKGFvMdbj18eJLPQJr7Q8AEBdACGJAoJPorkYMOUozHkywoNq2JdvY` paga em R$ 97,00; evento `checkout.session.completed` persistido em `start2027_enrollments`/`start2027_webhook_events`; estorno total `pyr_1UnrB2FNIVrDLIm49y4NWz3Z` com status `succeeded` e evento `charge.refunded` refletido como `payment_status = "refunded"`.)*
- [ ] *(Recomendado pós-lançamento)* Substituir a chave `sk_live_...` atual por uma chave secreta com permissões mínimas para Checkout Sessions — no Dashboard, **Create secret key** (a UI antiga mostra **Create restricted key**) escolhendo **Checkout Sessions: Write** (Write inclui Read para o retrieve da página `/obrigado`; todos os demais recursos `None`). Prefixos `rk_live_...` ou `sk_live_...` são aceitos pelo código; não criar/colar uma chave secreta irrestrita.
- [x] *(Recomendado pós-lançamento)* Remover as chaves live do `.env.local` local (usar apenas sandbox/teste em desenvolvimento). *(Concluído em 18/12/2026: linhas live substituídas por placeholders comentados no `.env.local`; Vercel Production não foi afetada.)*
- [ ] Implementar a automação operacional pós-venda conforme definição em [`docs/ONBOARDING-START-2027.md`](docs/ONBOARDING-START-2027.md) *(definição concluída em 18/12/2026; implementação pendente de AWS SES verificado, links oficiais do grupo/Portal e templates).*

### 8. Recursos oficiais
- Suporte Stripe: https://support.stripe.com
- Stripe MCP & Docs para agentes: https://docs.stripe.com/mcp
- Checklist Go-Live Stripe: https://docs.stripe.com/get-started/checklist/go-live
