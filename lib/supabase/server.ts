import { createHash } from "node:crypto";

interface SupabaseConfig {
  url: string;
  serviceRoleKey: string;
}

export function getSupabaseServerConfig(): SupabaseConfig | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

  if (!url || !serviceRoleKey) {
    return null;
  }

  return {
    url: url.replace(/\/+$/, ""),
    serviceRoleKey,
  };
}

export function hashIpForLgpd(ip: string | null): string | null {
  if (!ip) return null;
  const salt = process.env.LGPD_IP_HASH_SALT ?? "otavio-nutri-lgpd-default-salt";
  return createHash("sha256").update(`${salt}:${ip}`).digest("hex");
}

export interface SupabaseRestResult<T> {
  data: T | null;
  error: string | null;
  status: number;
  /** Headers da resposta — usado para ler o total em `Content-Range`. */
  headers: Headers | null;
}

export async function supabaseRest<T>(
  path: string,
  options: RequestInit & { prefer?: string } = {}
): Promise<SupabaseRestResult<T>> {
  const config = getSupabaseServerConfig();
  if (!config) {
    return {
      data: null,
      error: "Configuração do Supabase ausente no servidor.",
      status: 503,
      headers: null,
    };
  }

  const headers = new Headers(options.headers);
  headers.set("apikey", config.serviceRoleKey);
  // Legacy JWT service_role keys use Authorization: Bearer; new sb_secret_ keys
  // are not JWTs and must be sent only via the apikey header.
  if (!config.serviceRoleKey.startsWith("sb_")) {
    headers.set("Authorization", `Bearer ${config.serviceRoleKey}`);
  }
  headers.set("Content-Type", "application/json");
  if (options.prefer) {
    headers.set("Prefer", options.prefer);
  }

  try {
    const response = await fetch(`${config.url}/rest/v1/${path}`, {
      ...options,
      headers,
      cache: "no-store",
    });

    const text = await response.text();
    const parsed = text ? (JSON.parse(text) as T | { message?: string }) : null;

    if (!response.ok) {
      const message =
        parsed && typeof parsed === "object" && "message" in parsed && parsed.message
          ? String(parsed.message)
          : `Erro Supabase (${response.status})`;
      return {
        data: null,
        error: message,
        status: response.status,
        headers: response.headers,
      };
    }

    return {
      data: parsed as T,
      error: null,
      status: response.status,
      headers: response.headers,
    };
  } catch (err) {
    return {
      data: null,
      error: err instanceof Error ? err.message : "Falha ao comunicar com Supabase.",
      status: 500,
      headers: null,
    };
  }
}
