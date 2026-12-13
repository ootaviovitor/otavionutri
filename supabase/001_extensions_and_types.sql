-- =============================================================================
-- 001_extensions_and_types.sql
-- Projeto: Landing Page Otavio Costa Garcia (www.otavionutri.com.br)
-- Ordem de execucao: 1 de 4
-- Descricao: Extensoes e tipos ENUM base para Newsletter e auditoria LGPD.
-- =============================================================================

-- Garante gen_random_uuid() e funcoes criptograficas (hash de IP para LGPD)
create extension if not exists pgcrypto with schema extensions;

-- Status do ciclo de vida do inscrito na newsletter
do $$
begin
  if not exists (
    select 1 from pg_type t
    join pg_namespace n on n.oid = t.typnamespace
    where n.nspname = 'public' and t.typname = 'newsletter_status'
  ) then
    create type public.newsletter_status as enum (
      'pending_confirmation',
      'active',
      'unsubscribed'
    );
  end if;
end
$$;

-- Canal especifico de comunicacao (consentimento granular LGPD)
do $$
begin
  if not exists (
    select 1 from pg_type t
    join pg_namespace n on n.oid = t.typnamespace
    where n.nspname = 'public' and t.typname = 'consent_channel'
  ) then
    create type public.consent_channel as enum (
      'email',
      'whatsapp',
      'all'
    );
  end if;
end
$$;

-- Eventos auditaveis de consentimento e revogacao
do $$
begin
  if not exists (
    select 1 from pg_type t
    join pg_namespace n on n.oid = t.typnamespace
    where n.nspname = 'public' and t.typname = 'consent_action'
  ) then
    create type public.consent_action as enum (
      'subscribe',
      'confirm',
      'grant_channel',
      'revoke_channel',
      'unsubscribe_all',
      'anonymize'
    );
  end if;
end
$$;

-- Estado de sincronizacao futura com provedor de newsletter (ESP)
do $$
begin
  if not exists (
    select 1 from pg_type t
    join pg_namespace n on n.oid = t.typnamespace
    where n.nspname = 'public' and t.typname = 'newsletter_sync_status'
  ) then
    create type public.newsletter_sync_status as enum (
      'pending',
      'synced',
      'failed',
      'not_configured'
    );
  end if;
end
$$;
