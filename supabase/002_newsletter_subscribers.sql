-- =============================================================================
-- 002_newsletter_subscribers.sql
-- Projeto: Landing Page Otavio Costa Garcia (www.otavionutri.com.br)
-- Ordem de execucao: 2 de 4
-- Descricao: Tabela de inscritos da newsletter com consentimentos separados
--            (e-mail obrigatorio, WhatsApp opcional), tokens de confirmacao e
--            descadastro, e campos preparados para integracao futura com ESP.
-- Requisitos PRD: Secao 10, Secao 11.7 (LGPD), LP-14 a LP-18.
-- =============================================================================

create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),

  -- Dados minimos coletados (normalizacao para lowercase em e-mail)
  email text not null,
  whatsapp text null,

  -- Consentimentos granulares separados (LGPD)
  email_consent boolean not null default false,
  email_consented_at timestamptz null,
  whatsapp_consent boolean not null default false,
  whatsapp_consented_at timestamptz null,

  -- Rastreabilidade normativa
  privacy_policy_version text not null default '1.0',
  consent_source text not null default 'landing_page_newsletter',

  -- Ciclo de vida da inscricao e descadastro
  status public.newsletter_status not null default 'active',
  confirmation_token uuid not null default gen_random_uuid(),
  confirmed_at timestamptz null,
  unsubscribe_token uuid not null default gen_random_uuid(),
  unsubscribed_at timestamptz null,

  -- Preparacao para integracao futura com ferramenta externa (LP-18)
  external_provider text null,
  external_subscriber_id text null,
  sync_status public.newsletter_sync_status not null default 'not_configured',
  last_synced_at timestamptz null,

  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  -- Validacoes de integridade e conformidade LGPD
  constraint chk_newsletter_email_format
    check (email ~* '^[A-Z0-9._%+\-]+@[A-Z0-9.\-]+\.[A-Z]{2,}$'),
  constraint chk_newsletter_email_lowercase
    check (email = lower(btrim(email))),
  constraint chk_newsletter_whatsapp_digits
    check (whatsapp is null or whatsapp ~ '^\+[1-9][0-9]{7,14}$'),
  constraint chk_newsletter_whatsapp_consent_requires_phone
    check (whatsapp_consent = false or whatsapp is not null),
  constraint chk_newsletter_active_requires_email_consent
    check (status <> 'active' or email_consent = true)
);

create unique index if not exists uq_newsletter_subscribers_email
  on public.newsletter_subscribers (email);

create unique index if not exists uq_newsletter_subscribers_confirmation_token
  on public.newsletter_subscribers (confirmation_token);

create unique index if not exists uq_newsletter_subscribers_unsubscribe_token
  on public.newsletter_subscribers (unsubscribe_token);

create index if not exists idx_newsletter_subscribers_status_sync
  on public.newsletter_subscribers (status, sync_status);

-- Trigger para manter updated_at sempre atualizado
create or replace function public.set_newsletter_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_newsletter_subscribers_updated_at on public.newsletter_subscribers;
create trigger trg_newsletter_subscribers_updated_at
  before update on public.newsletter_subscribers
  for each row
  execute function public.set_newsletter_updated_at();

comment on table public.newsletter_subscribers is
  'Inscritos da newsletter da LP Otavio Costa Garcia com consentimentos LGPD granulares e suporte a descadastro.';
