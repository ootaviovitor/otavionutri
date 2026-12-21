import { cache } from "react";
import { redirect } from "next/navigation";
import { hasAdminSession } from "./auth";

/**
 * Camada de acesso do painel: toda página e Server Action administrativa passa
 * por aqui antes de tocar em dados. Nunca confie apenas no layout ou no proxy.
 */
export const requireAdmin = cache(async () => {
  if (!(await hasAdminSession())) {
    redirect("/admin/login");
  }

  return { isAdmin: true as const };
});

/** Versão para Route Handlers, que devem responder 401 em vez de redirecionar. */
export async function isAdminRequest(): Promise<boolean> {
  return hasAdminSession();
}
