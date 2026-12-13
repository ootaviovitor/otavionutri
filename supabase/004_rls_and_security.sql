-- =============================================================================
-- 004_rls_and_security.sql
-- Projeto: Landing Page Otavio Costa Garcia (www.otavionutri.com.br)
-- Ordem de execucao: 4 de 4
-- Descricao: Habilita Row Level Security (RLS), bloqueia exposicao de PII via
--            PostgREST (anon/authenticated) e disponibiliza funcoes auxiliares
--            seguras para descadastro por token e higiene de retencao LGPD.
-- =============================================================================

alter table public.newsletter_subscribers enable row level security;
alter table public.newsletter_consent_logs enable row level security;

-- Bloqueia acesso direto via roles publicas (todo acesso passa pelos Route
-- Handlers do Next.js usando SUPABASE_SERVICE_ROLE_KEY ou RPC controlada).
revoke all on table public.newsletter_subscribers from anon, authenticated, public;
revoke all on table public.newsletter_consent_logs from anon, authenticated, public;

grant select, insert, update, delete on table public.newsletter_subscribers to service_role;
grant select, insert on table public.newsletter_consent_logs to service_role;

-- Funcao segura para descadastro via token unico (canal: 'email' | 'whatsapp' | 'all')
create or replace function public.unsubscribe_newsletter_by_token(
  p_token uuid,
  p_channel public.consent_channel default 'all'
)
returns table (
  unsubscribed boolean,
  resulting_status public.newsletter_status,
  email_active boolean,
  whatsapp_active boolean
)
language plpgsql
security definer
set search_path = public
as $$
declare
  v_sub public.newsletter_subscribers%rowtype;
begin
  select * into v_sub
  from public.newsletter_subscribers
  where unsubscribe_token = p_token
  for update;

  if not found then
    return query select false, null::public.newsletter_status, false, false;
    return;
  end if;

  if p_channel = 'whatsapp' then
    update public.newsletter_subscribers
    set
      whatsapp_consent = false,
      whatsapp = null,
      whatsapp_consented_at = null
    where id = v_sub.id
    returning * into v_sub;

    insert into public.newsletter_consent_logs (
      subscriber_id, action, channel, privacy_policy_version, consent_text
    ) values (
      v_sub.id, 'revoke_channel', 'whatsapp', v_sub.privacy_policy_version,
      'Descadastro solicitado pelo usuario para o canal WhatsApp.'
    );

  elsif p_channel = 'email' then
    update public.newsletter_subscribers
    set
      email_consent = false,
      status = 'unsubscribed',
      unsubscribed_at = coalesce(unsubscribed_at, now())
    where id = v_sub.id
    returning * into v_sub;

    insert into public.newsletter_consent_logs (
      subscriber_id, action, channel, privacy_policy_version, consent_text
    ) values (
      v_sub.id, 'revoke_channel', 'email', v_sub.privacy_policy_version,
      'Descadastro solicitado pelo usuario para o canal e-mail.'
    );

  else
    update public.newsletter_subscribers
    set
      email_consent = false,
      whatsapp_consent = false,
      whatsapp = null,
      whatsapp_consented_at = null,
      status = 'unsubscribed',
      unsubscribed_at = coalesce(unsubscribed_at, now())
    where id = v_sub.id
    returning * into v_sub;

    insert into public.newsletter_consent_logs (
      subscriber_id, action, channel, privacy_policy_version, consent_text
    ) values (
      v_sub.id, 'unsubscribe_all', 'all', v_sub.privacy_policy_version,
      'Descadastro total solicitado pelo usuario via token.'
    );
  end if;

  return query
  select true, v_sub.status, v_sub.email_consent, v_sub.whatsapp_consent;
end;
$$;

revoke all on function public.unsubscribe_newsletter_by_token(uuid, public.consent_channel) from anon, authenticated, public;
grant execute on function public.unsubscribe_newsletter_by_token(uuid, public.consent_channel) to service_role;

-- Funcao de manutencao para retencao LGPD: remove inscricoes pendentes nao confirmadas apos N dias
create or replace function public.purge_expired_pending_subscribers(
  p_retention_days integer default 30
)
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  v_deleted integer;
begin
  delete from public.newsletter_subscribers
  where status = 'pending_confirmation'
    and created_at < now() - make_interval(days => p_retention_days);

  get diagnostics v_deleted = row_count;
  return v_deleted;
end;
$$;

revoke all on function public.purge_expired_pending_subscribers(integer) from anon, authenticated, public;
grant execute on function public.purge_expired_pending_subscribers(integer) to service_role;
