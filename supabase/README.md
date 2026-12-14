# Scripts SQL — Supabase (Landing Page Otávio Costa Garcia)

Pasta com as migrações SQL ordenadas para criação da estrutura de **Newsletter e conformidade LGPD** no Supabase.

## Ordem de execução

Execute os arquivos exatamente na ordem numérica abaixo (via **Supabase SQL Editor** ou `supabase db push` / `psql`):

1. `001_extensions_and_types.sql` — Extensão `pgcrypto` e enums (`newsletter_status`, `consent_channel`, `consent_action`, `newsletter_sync_status`).
2. `002_newsletter_subscribers.sql` — Tabela `public.newsletter_subscribers` (e-mail obrigatório, WhatsApp opcional em formato E.164, consentimentos granulares separados, tokens de confirmação/descadastro e metadados para ESP futuro).
3. `003_newsletter_consent_logs.sql` — Tabela imutável `public.newsletter_consent_logs` para auditoria de consentimentos e revogações.
4. `004_rls_and_security.sql` — Ativação de RLS, bloqueio de leitura/escrita direta por `anon`/`authenticated`, funções `unsubscribe_newsletter_by_token` e `purge_expired_pending_subscribers`.
5. `005_start2027_enrollments.sql` — Tabelas `public.start2027_enrollments` e `public.start2027_webhook_events` com RLS estrito para persistir de forma idempotente os inscritos pagos do Projeto Start 2027 via webhook da Stripe.

## Variáveis de ambiente esperadas na aplicação Next.js

Configure em `.env.local` (nunca expor a `service_role` no cliente):

```env
NEXT_PUBLIC_SUPABASE_URL=https://<seu-projeto>.supabase.co
SUPABASE_SERVICE_ROLE_KEY=<sua-service-role-key>
LGPD_IP_HASH_SALT=<string-aleatoria-secreta-para-hash-de-ip>
```

## Notas de Segurança e LGPD

- Nenhuma tabela expõe dados pessoais (`email`, `whatsapp`) para a role pública `anon`.
- Toda criação, confirmação e descadastro deve ocorrer exclusivamente em Route Handlers server-side (`app/api/newsletter/*`).
- O campo `whatsapp` só é aceito quando `whatsapp_consent = true`, e seu descadastro limpa o número armazenado.
