# Onboarding Automático Pós-Venda — Projeto Start 2027

**Status:** definição aprovada para implementação (18/12/2026) — **implementação pendente** de credenciais AWS SES, links oficiais do grupo/Portal e templates finais.
**Escopo:** `/start-2027` — inscrições confirmadas via Checkout Embedded Stripe (`mode: "payment"`), persistidas em `public.start2027_enrollments`.
**Objetivo:** após o pagamento confirmado, entregar automaticamente boas-vindas, links de acesso (grupo WhatsApp + Portal Digital) e lembretes programados, com idempotência, cancelamento em estorno e alerta em falhas — sem depender de envio manual pelo WhatsApp.

> Enquanto esta automação não estiver ativa, o fluxo atual permanece: `/start-2027/obrigado` confirma o pagamento e direciona ao WhatsApp para receber as orientações iniciais.

---

## 1. Gatilhos e ciclo de vida

| Gatilho | Origem | Ação no onboarding |
| :--- | :--- | :--- |
| Pagamento confirmado (`paid`) | Webhook `checkout.session.completed` (quando pago) ou `checkout.session.async_payment_succeeded` | Cria/atualiza `start2027_onboarding` como `pending` e enfileira mensagens do fluxo (idempotente por `enrollment_id`) |
| Pagamento assíncrono falhou | Webhook `checkout.session.async_payment_failed` | Não cria onboarding ativo; registra falha e mantém apenas o fluxo de suporte por WhatsApp |
| Estorno (`charge.refunded`) | Webhook Stripe | Marca onboarding como `canceled` e cancela mensagens futuras ainda não enviadas |
| Mensagem vencida na fila | Vercel Cron a cada 5 min | Envia e-mail transacional via AWS SES e atualiza status |
| Acesso ao Portal / clique no grupo | Rotas de redirecionamento rastreadas com token | Registra primeiro acesso (`portal_first_access_at`, `whatsapp_group_clicked_at`) |

Reaproveita a idempotência existente em `start2027_webhook_events`; o onboarding não cria novo evento de webhook, apenas reage ao estado persistido da inscrição.

---

## 2. Modelo de dados (migração futura `supabase/006_start2027_onboarding.sql`)

### 2.1 `public.start2027_onboarding`

Uma linha por inscrição confirmada.

| Campo | Tipo | Observação |
| :--- | :--- | :--- |
| `id` | uuid PK | `gen_random_uuid()` |
| `enrollment_id` | uuid UNIQUE NOT NULL | FK `start2027_enrollments(id) ON DELETE CASCADE` |
| `status` | enum `pending \| in_progress \| completed \| canceled` | `pending` → `in_progress` ao enviar boas-vindas → `completed` ao registrar primeiro acesso ao Portal |
| `onboarding_token` | uuid UNIQUE | Token opaco para links rastreados de Portal/grupo (não expõe e-mail/CPF/sessão Stripe) |
| `welcome_email_status` | enum `pending \| sent \| failed \| skipped` | Estado do e-mail principal |
| `welcome_email_sent_at` | timestamptz | Preenchido quando o provedor aceita o envio |
| `portal_clicked_at` | timestamptz | Primeiro clique no link do Portal Digital |
| `portal_first_access_at` | timestamptz | Primeiro redirecionamento bem-sucedido ao Portal |
| `whatsapp_group_clicked_at` | timestamptz | Primeiro clique no convite do grupo WhatsApp |
| `orientation_completed_at` | timestamptz | Registro manual/automático opcional da Orientação Zero (04/01/2027) |
| `canceled_at` | timestamptz | Estorno ou cancelamento operacional |
| `last_error` | text | Última falha de envio (sem PII) |
| `created_at` / `updated_at` | timestamptz | Trigger de `updated_at` |

### 2.2 `public.start2027_onboarding_messages` (outbox idempotente)

| Campo | Tipo | Observação |
| :--- | :--- | :--- |
| `id` | uuid PK | |
| `onboarding_id` | uuid NOT NULL | FK `start2027_onboarding(id) ON DELETE CASCADE` |
| `template_key` | text NOT NULL | `welcome`, `portal_reminder_24h`, `pre_start_48h`, `day_zero` |
| `channel` | text NOT NULL | `email` (padrão); demais canais futuros |
| `scheduled_for` | timestamptz NOT NULL | Momento elegível para envio |
| `status` | enum `pending \| sending \| sent \| failed \| canceled \| skipped` | Controle de entrega |
| `attempts` | integer NOT NULL DEFAULT 0 | Máximo 5 |
| `provider_message_id` | text NULL | ID retornado pelo SES |
| `last_error` | text NULL | |
| `sent_at` / `created_at` / `updated_at` | timestamptz | |

- **Unique:** `(onboarding_id, template_key)` → impede duplicidade em retries de webhook.
- **Índice:** `(status, scheduled_for)` para o worker.
- **RLS:** habilitado; `revoke all` de `anon`, `authenticated`, `public`; `grant select/insert/update/delete` apenas para `service_role`.
- **RPC de claim:** `claim_due_start2027_onboarding_messages(p_limit integer)` `security definer`, com `FOR UPDATE SKIP LOCKED`, marca `sending`, incrementa `attempts`; executável apenas por `service_role`.

---

## 3. Sequência de mensagens (horário de Brasília)

| Template | Quando | Condição de envio | Conteúdo principal |
| :--- | :--- | :--- | :--- |
| `welcome` | Imediatamente após `paid` | Sempre que ainda não enviado | Confirmação da vaga, período `04/01/2027` a `17/02/2027`, botão/link do grupo WhatsApp exclusivo, botão/link do Portal Digital, próximo passo da Orientação Zero e canal de suporte |
| `portal_reminder_24h` | `paid_at + 24h` | Somente se `portal_clicked_at IS NULL` e ainda não enviado | Lembrete curto com link do Portal e do grupo WhatsApp |
| `pre_start_48h` | `02/01/2027 09:00` | Inscrições pagas até `02/01/2027 09:00`; ignora se já passou do horário | Preparação para o início em `04/01/2027`: confirmar acesso ao Portal e ao grupo |
| `day_zero` | `04/01/2027 08:00` | Inscrições pagas antes de `04/01/2027 08:00` | Boas-vindas ao primeiro dia, instrução para a Orientação Zero e link do Portal |
| `late_welcome` (variação do `welcome`) | Imediatamente após `paid` | Compras a partir de `04/01/2027 08:00` | Acesso imediato com orientação de acompanhar a turma em andamento |

**Regras adicionais:**
- Estorno antes do envio: mensagens `pending` passam para `canceled`; `sending`/`sent` não são reenviadas.
- Worker verifica condição (`portal_clicked_at`) no momento do claim, não apenas no agendamento.
- Toda mensagem inclui link para `/privacidade` e identificação do remetente; é **transacional/contratual** (não depende de opt-in de marketing da newsletter, que permanece separado).
- Sem imagens pesadas; HTML simples e versão texto; remetente `Otávio Costa Garcia <start2027@otavionutri.com.br>` com `Reply-To` de suporte.

---

## 4. Worker de envio (Vercel Cron + AWS SES)

1. **Endpoint:** `GET /api/cron/onboarding` protegido por `CRON_SECRET` (`Authorization: Bearer ${CRON_SECRET}`), configurado em `vercel.json` com `schedule: "*/5 * * * *"`.
2. **Claim:** RPC `claim_due_start2027_onboarding_messages(20)` busca até 20 mensagens vencidas com `SKIP LOCKED`.
3. **Envio:** AWS SES v2 (`SendEmail`) com credenciais IAM mínimas (`ses:SendEmail` restrito à identidade remetente).
4. **Resultado:**
   - Sucesso → `sent`, `sent_at`, `provider_message_id`; `onboarding.status = in_progress` no primeiro envio.
   - Falha → registra `last_error`, retorna para `pending` com backoff exponencial (`5 min`, `30 min`, `2 h`, `6 h`) até 5 tentativas; após a 5ª, `failed` e alerta para `ADMIN_ALERT_EMAIL`.
5. **Timeout/idempotência:** se o processo cair entre envio e atualização, o registro pode ser reenviado no próximo ciclo; aceitável para volume baixo, com `provider_message_id` evitando confusão no log. Para produção, considerar `sending` com lock de tempo (`locked_until`).

---

## 5. Rotas rastreadas de acesso

- `GET /start-2027/acessar?token=<onboarding_token>`
  - Valida token, grava `portal_clicked_at` (se nulo) e `portal_first_access_at`, atualiza `status = completed` se boas-vindas já enviadas, redireciona (302) para `START2027_PORTAL_URL`.
- `GET /start-2027/entrar-grupo?token=<onboarding_token>`
  - Valida token, grava `whatsapp_group_clicked_at` e redireciona (302) para `START2027_WHATSAPP_GROUP_URL`.
- Tokens inválidos respondem 404 sem revelar dados; nenhum dado pessoal é exposto na URL.
- Se `START2027_PORTAL_URL` ou `START2027_WHATSAPP_GROUP_URL` não estiverem configurados, o `welcome` usa fallback textual com o botão atual de WhatsApp (`/start-2027/obrigado`).

---

## 6. Variáveis de ambiente adicionais

| Variável | Ambiente | Uso |
| :--- | :--- | :--- |
| `AWS_REGION` | Production | Região do SES (ex.: `sa-east-1` ou `us-east-1`) |
| `AWS_ACCESS_KEY_ID` / `AWS_SECRET_ACCESS_KEY` | Production (Secret) | Usuário IAM dedicado com `ses:SendEmail` apenas na identidade remetente |
| `START2027_EMAIL_FROM` | Production | Ex.: `Otávio Costa Garcia <start2027@otavionutri.com.br>` |
| `START2027_REPLY_TO` | Production | E-mail de suporte |
| `START2027_PORTAL_URL` | Production | URL do Portal Digital |
| `START2027_WHATSAPP_GROUP_URL` | Production | Convite do grupo exclusivo da turma |
| `ADMIN_ALERT_EMAIL` | Production | Recebe alerta de falha definitiva de envio |
| `CRON_SECRET` | Production (Secret) | Protege `/api/cron/onboarding` |

`NEXT_PUBLIC_*` não é necessário: nenhum segredo ou link interno deve ir para o bundle client além do que já existe.

---

## 7. Pré-requisitos para implementar

1. Verificar identidade AWS SES de `otavionutri.com.br` (DKIM, SPF, DMARC) e sair do sandbox SES.
2. Definir `START2027_WHATSAPP_GROUP_URL`, `START2027_PORTAL_URL`, `START2027_EMAIL_FROM`, `START2027_REPLY_TO` e `ADMIN_ALERT_EMAIL`.
3. Aprovar os textos dos templates (`welcome`, `portal_reminder_24h`, `pre_start_48h`, `day_zero`).
4. Aplicar a migração `006_start2027_onboarding.sql` e configurar as variáveis na Vercel Production.
5. Implementar: webhook (criação/cancelamento), worker cron, rotas rastreadas, templates e testes de idempotência/estorno.

---

## 8. Critérios de aceite

- [ ] Pagamento confirmado cria exatamente 1 onboarding e 4 mensagens agendadas (sem duplicar em retry de webhook).
- [ ] E-mail `welcome` é enviado em até 5 minutos após o webhook e contém links rastreados válidos.
- [ ] Retry de webhook/worker não duplica envio (`provider_message_id` único por mensagem).
- [ ] Estorno antes do envio cancela mensagens futuras.
- [ ] Clique no Portal marca `portal_first_access_at` e conclui onboarding; clique no grupo é registrado.
- [ ] Falha definitiva de envio gera alerta para `ADMIN_ALERT_EMAIL`.
- [ ] Nenhuma tabela nova é legível por `anon`/`authenticated` (RLS + grants apenas `service_role`).
- [ ] Fluxo atual de `/start-2027/obrigado` e WhatsApp continua funcionando como fallback.

---

## 9. Fora de escopo desta automação

- Disparo automático de mensagens no WhatsApp (sem WhatsApp Business API); o grupo é entregue por link rastreado.
- Envio da newsletter (`Padrão Fitness Newsletter`), que segue fluxo LGPD próprio.
- Emissão de nota fiscal, controle de acesso ao Portal (autenticação do Portal permanece no sistema externo) e gestão de turmas.
- Substituição das fotos e capturas do portal na landing page — **permanecem pendentes** como itens de mídia da Fase 4.
