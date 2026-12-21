import { supabaseRest } from "@/lib/supabase/server";

export type SubscriberStatus =
  | "pending_confirmation"
  | "active"
  | "unsubscribed";

export type SubscriberChannel = "all" | "email" | "whatsapp";

export interface SubscriberFilters {
  q: string;
  status: "all" | SubscriberStatus;
  channel: SubscriberChannel;
}

export interface Subscriber {
  id: string;
  email: string;
  whatsapp: string | null;
  email_consent: boolean;
  whatsapp_consent: boolean;
  status: SubscriberStatus;
  privacy_policy_version: string;
  consent_source: string;
  sync_status: string;
  created_at: string;
  confirmed_at: string | null;
  unsubscribed_at: string | null;
  unsubscribe_token: string;
}

export interface ConsentLog {
  id: string;
  action: string;
  channel: string;
  privacy_policy_version: string;
  consent_text: string;
  ip_hash: string | null;
  user_agent: string | null;
  created_at: string;
}

export interface SubscriberStats {
  total: number;
  active: number;
  unsubscribed: number;
  whatsapp: number;
  last30Days: number;
}

export const SUBSCRIBER_PAGE_SIZE = 25;

const SUBSCRIBER_COLUMNS = [
  "id",
  "email",
  "whatsapp",
  "email_consent",
  "whatsapp_consent",
  "status",
  "privacy_policy_version",
  "consent_source",
  "sync_status",
  "created_at",
  "confirmed_at",
  "unsubscribed_at",
  "unsubscribe_token",
].join(",");

const STATUS_VALUES: readonly SubscriberStatus[] = [
  "pending_confirmation",
  "active",
  "unsubscribed",
];

/** Mantém apenas caracteres seguros para o padrão `ilike` do PostgREST. */
function sanitizeSearchTerm(term: string): string {
  return term.replace(/[^a-zA-Z0-9@._+\- ]/g, "").trim().slice(0, 80);
}

function buildFilterConditions(filters: SubscriberFilters): string[] {
  const parts: string[] = [];

  if (filters.status !== "all") {
    parts.push(`status=eq.${filters.status}`);
  }

  if (filters.channel === "whatsapp") {
    parts.push("whatsapp_consent=is.true");
  } else if (filters.channel === "email") {
    parts.push("email_consent=is.true");
  }

  const term = sanitizeSearchTerm(filters.q);
  if (term) {
    const encoded = encodeURIComponent(term);
    parts.push(`or=(email.ilike.*${encoded}*,whatsapp.ilike.*${encoded}*)`);
  }

  return parts;
}

function buildListQuery(
  filters: SubscriberFilters,
  options: { limit: number; offset: number } = { limit: SUBSCRIBER_PAGE_SIZE, offset: 0 }
): string {
  const parts: string[] = [
    `select=${SUBSCRIBER_COLUMNS}`,
    "order=created_at.desc",
    `limit=${options.limit}`,
    `offset=${options.offset}`,
    ...buildFilterConditions(filters),
  ];

  return `newsletter_subscribers?${parts.join("&")}`;
}

function buildFilteredCountQuery(filters: SubscriberFilters): string {
  const parts: string[] = ["select=id", ...buildFilterConditions(filters)];
  return `newsletter_subscribers?${parts.join("&")}`;
}

function parseContentRangeTotal(header: string | null): number | null {
  if (!header) return null;
  const match = /\/(\d+)\s*$/.exec(header);
  if (!match) return null;
  const total = Number(match[1]);
  return Number.isFinite(total) ? total : null;
}

async function countRows(query: string): Promise<number> {
  const result = await supabaseRest<unknown[]>(`${query}&limit=1`, {
    prefer: "count=exact",
  });

  if (result.error) return 0;

  const total = parseContentRangeTotal(result.headers?.get("content-range") ?? null);
  if (total !== null) return total;

  return Array.isArray(result.data) ? result.data.length : 0;
}

export function parseSubscriberFilters(
  input: Record<string, string | string[] | undefined>
): SubscriberFilters {
  const rawQuery = input.q;
  const rawStatus = input.status;
  const rawChannel = input.channel;

  const q = typeof rawQuery === "string" ? rawQuery : "";
  const status =
    typeof rawStatus === "string" &&
    (STATUS_VALUES as readonly string[]).includes(rawStatus)
      ? (rawStatus as SubscriberStatus)
      : "all";
  const channel =
    rawChannel === "email" || rawChannel === "whatsapp" ? rawChannel : "all";

  return { q, status, channel };
}

export function hasActiveFilters(filters: SubscriberFilters): boolean {
  return filters.q.trim().length > 0 || filters.status !== "all" || filters.channel !== "all";
}

/** Serializa os filtros para links de paginação e para a exportação CSV. */
export function buildSubscriberQueryString(
  filters: SubscriberFilters,
  options: { page?: number } = {}
): string {
  const params = new URLSearchParams();

  if (filters.q.trim()) params.set("q", filters.q.trim());
  if (filters.status !== "all") params.set("status", filters.status);
  if (filters.channel !== "all") params.set("channel", filters.channel);
  if (options.page && options.page > 1) params.set("page", String(options.page));

  const query = params.toString();
  return query ? `?${query}` : "";
}


export interface SubscriberListResult {
  rows: Subscriber[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
  error: string | null;
}

export async function listSubscribers(
  filters: SubscriberFilters,
  requestedPage: number
): Promise<SubscriberListResult> {
  const page =
    Number.isFinite(requestedPage) && requestedPage > 0
      ? Math.floor(requestedPage)
      : 1;
  const offset = (page - 1) * SUBSCRIBER_PAGE_SIZE;

  const result = await supabaseRest<Subscriber[]>(
    buildListQuery(filters, { limit: SUBSCRIBER_PAGE_SIZE, offset }),
    { prefer: "count=exact" }
  );

  let rows = Array.isArray(result.data) ? result.data : [];
  let error = result.error;
  let total =
    parseContentRangeTotal(result.headers?.get("content-range") ?? null) ??
    (error ? 0 : rows.length);
  let effectivePage = page;

  // O PostgREST responde 416 quando o offset passa do fim da tabela.
  // Nesse caso recuperamos o total real e ajustamos para a última página.
  if (rows.length === 0 && page > 1 && (error === null || result.status === 416)) {
    total = await countRows(buildFilteredCountQuery(filters));
    const totalPages = Math.max(1, Math.ceil(total / SUBSCRIBER_PAGE_SIZE));
    if (total > 0) {
      effectivePage = Math.min(page, totalPages);
      const retry = await supabaseRest<Subscriber[]>(
        buildListQuery(filters, {
          limit: SUBSCRIBER_PAGE_SIZE,
          offset: (effectivePage - 1) * SUBSCRIBER_PAGE_SIZE,
        })
      );
      if (!retry.error && Array.isArray(retry.data)) {
        rows = retry.data;
        error = null;
      }
    } else {
      error = null;
    }
  }

  const totalPages = Math.max(1, Math.ceil(total / SUBSCRIBER_PAGE_SIZE));

  return {
    rows,
    total,
    page: effectivePage,
    pageSize: SUBSCRIBER_PAGE_SIZE,
    totalPages,
    error,
  };
}

export async function getSubscriberStats(): Promise<SubscriberStats> {
  const thirtyDaysAgo = new Date(
    Date.now() - 30 * 24 * 60 * 60 * 1000
  ).toISOString();

  const [total, active, unsubscribed, whatsapp, last30Days] = await Promise.all([
    countRows("newsletter_subscribers?select=id"),
    countRows("newsletter_subscribers?select=id&status=eq.active"),
    countRows("newsletter_subscribers?select=id&status=eq.unsubscribed"),
    countRows("newsletter_subscribers?select=id&whatsapp_consent=is.true"),
    countRows(
      `newsletter_subscribers?select=id&created_at=gte.${encodeURIComponent(thirtyDaysAgo)}`
    ),
  ]);

  return { total, active, unsubscribed, whatsapp, last30Days };
}

export async function getSubscriber(id: string): Promise<Subscriber | null> {
  const result = await supabaseRest<Subscriber[]>(
    `newsletter_subscribers?select=${SUBSCRIBER_COLUMNS}&id=eq.${encodeURIComponent(id)}&limit=1`
  );

  if (result.error || !Array.isArray(result.data)) return null;
  return result.data[0] ?? null;
}

export async function getSubscriberConsentLogs(
  subscriberId: string
): Promise<ConsentLog[]> {
  const result = await supabaseRest<ConsentLog[]>(
    `newsletter_consent_logs?select=id,action,channel,privacy_policy_version,consent_text,ip_hash,user_agent,created_at&subscriber_id=eq.${encodeURIComponent(
      subscriberId
    )}&order=created_at.desc&limit=100`
  );

  if (result.error || !Array.isArray(result.data)) return [];
  return result.data;
}

export async function listSubscribersForExport(
  filters: SubscriberFilters,
  maxRows = 20000
): Promise<Subscriber[]> {
  const chunkSize = 1000;
  const rows: Subscriber[] = [];

  while (rows.length < maxRows) {
    const result = await supabaseRest<Subscriber[]>(
      buildListQuery(filters, { limit: chunkSize, offset: rows.length })
    );

    if (result.error || !Array.isArray(result.data)) break;

    rows.push(...result.data);
    if (result.data.length < chunkSize) break;
  }

  return rows.slice(0, maxRows);
}

export async function unsubscribeSubscriberByToken(
  token: string,
  channel: SubscriberChannel
): Promise<{ ok: boolean; error: string | null }> {
  const result = await supabaseRest<Array<{ unsubscribed: boolean }>>(
    "rpc/unsubscribe_newsletter_by_token",
    {
      method: "POST",
      body: JSON.stringify({ p_token: token, p_channel: channel }),
    }
  );

  if (result.error) {
    return { ok: false, error: result.error };
  }

  const applied = Array.isArray(result.data) && result.data[0]?.unsubscribed === true;
  return applied
    ? { ok: true, error: null }
    : { ok: false, error: "Registro não encontrado ou já descadastrado." };
}

/* ------------------------------------------------------------------ */
/* Formatação (pt-BR)                                                  */
/* ------------------------------------------------------------------ */

const dateFormatter = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "America/Sao_Paulo",
});

export function formatDateTime(value: string | null): string {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return dateFormatter.format(date);
}

const statusLabels: Record<SubscriberStatus, string> = {
  active: "Ativo",
  unsubscribed: "Descadastrado",
  pending_confirmation: "Pendente",
};

export function statusLabel(status: SubscriberStatus): string {
  return statusLabels[status] ?? status;
}
