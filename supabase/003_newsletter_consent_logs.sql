-- =============================================================================
-- 003_newsletter_consent_logs.sql
-- Projeto: Landing Page Otavio Costa Garcia (www.otavionutri.com.br)
-- Ordem de execucao: 3 de 4
-- Descricao: Registro imutavel de eventos de consentimento e descadastro (LGPD).
--            Nao armazena IP em texto claro (apenas hash SHA-256 com salt
--            gerenciado na aplicacao, quando enviado).
-- =============================================================================

create table if not exists public.newsletter_consent_logs (
  id uuid primary key default gen_random_uuid(),
  subscriber_id uuid not null references public.newsletter_subscribers (id) on delete cascade,
  action public.consent_action not null,
  channel public.consent_channel not null,
  privacy_policy_version text not null,
  consent_text text not null,
  ip_hash text null,
  user_agent text null,
  created_at timestamptz not null default now(),

  constraint chk_consent_logs_user_agent_len
    check (user_agent is null or char_length(user_agent) <= 512)
);

create index if not exists idx_newsletter_consent_logs_subscriber_created
  on public.newsletter_consent_logs (subscriber_id, created_at desc);

comment on table public.newsletter_consent_logs is
  'Trilha de auditoria LGPD para comprovacao de consentimento, alteracoes de canal e descadastro.';
