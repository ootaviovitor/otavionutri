-- =============================================================================
-- 005_start2027_enrollments.sql
-- Projeto: Landing Page Otavio Costa Garcia (www.otavionutri.com.br)
-- Ordem de execucao: 5 (apos 001..004)
-- Descricao: Persistencia idempotente de inscritos pagos no Projeto Start 2027
--            via webhook assinado da Stripe, com trilha de eventos de webhook
--            e Row Level Security (RLS) restrito ao service_role.
-- =============================================================================

-- Status de pagamento da matricula no Start 2027
do $$
begin
  if not exists (
    select 1 from pg_type t
    join pg_namespace n on n.oid = t.typnamespace
    where n.nspname = 'public' and t.typname = 'enrollment_payment_status'
  ) then
    create type public.enrollment_payment_status as enum (
      'pending',
      'paid',
      'failed',
      'expired',
      'refunded'
    );
  end if;
end
$$;

-- Inscricoes do Projeto Start 2027 persistidas pelo webhook da Stripe
create table if not exists public.start2027_enrollments (
  id uuid primary key default gen_random_uuid(),

  campaign text not null default 'start-2027',
  stripe_checkout_session_id text not null,
  stripe_payment_intent_id text null,
  stripe_customer_id text null,

  customer_email text null,
  customer_name text null,

  amount_total integer null,
  currency text null,

  payment_status public.enrollment_payment_status not null default 'pending',
  stripe_session_status text null,
  stripe_payment_status text null,
  payment_method_types jsonb null,

  marketing_opt_in boolean not null default false,
  terms_accepted boolean not null default false,

  paid_at timestamptz null,
  refunded_at timestamptz null,
  last_stripe_event_id text null,
  last_stripe_event_type text null,
  metadata jsonb not null default '{}'::jsonb,

  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint chk_start2027_enrollments_email_lowercase
    check (customer_email is null or customer_email = lower(btrim(customer_email))),
  constraint chk_start2027_enrollments_amount_non_negative
    check (amount_total is null or amount_total >= 0)
);

create unique index if not exists uq_start2027_enrollments_session_id
  on public.start2027_enrollments (stripe_checkout_session_id);

create index if not exists idx_start2027_enrollments_payment_intent_id
  on public.start2027_enrollments (stripe_payment_intent_id)
  where stripe_payment_intent_id is not null;

create index if not exists idx_start2027_enrollments_campaign_status
  on public.start2027_enrollments (campaign, payment_status);

create index if not exists idx_start2027_enrollments_customer_email
  on public.start2027_enrollments (customer_email)
  where customer_email is not null;

-- Trigger para manter updated_at sempre atualizado
create or replace function public.set_start2027_enrollments_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_start2027_enrollments_updated_at on public.start2027_enrollments;
create trigger trg_start2027_enrollments_updated_at
  before update on public.start2027_enrollments
  for each row
  execute function public.set_start2027_enrollments_updated_at();

-- Registro de eventos de webhook ja processados para garantir idempotencia
create table if not exists public.start2027_webhook_events (
  stripe_event_id text primary key,
  event_type text not null,
  checkout_session_id text null,
  processed_at timestamptz not null default now()
);

create index if not exists idx_start2027_webhook_events_session_id
  on public.start2027_webhook_events (checkout_session_id)
  where checkout_session_id is not null;

-- Seguranca e RLS estrito: nenhum dado exposto via anon/authenticated
alter table public.start2027_enrollments enable row level security;
alter table public.start2027_webhook_events enable row level security;

revoke all on table public.start2027_enrollments from anon, authenticated, public;
revoke all on table public.start2027_webhook_events from anon, authenticated, public;

grant select, insert, update, delete on table public.start2027_enrollments to service_role;
grant select, insert, update, delete on table public.start2027_webhook_events to service_role;

comment on table public.start2027_enrollments is
  'Inscritos confirmados do Projeto Start 2027 persistidos de forma idempotente pelo webhook oficial da Stripe.';

comment on table public.start2027_webhook_events is
  'Registro de idempotencia dos eventos de webhook da Stripe processados pelo backend.';
