"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import {
  clearLoginFailures,
  createAdminSession,
  isAdminConfigured,
  isLoginRateLimited,
  registerLoginFailure,
  verifyAdminPassword,
} from "@/lib/admin/auth";

export interface LoginState {
  error: string | null;
}

function getClientKey(headerList: Headers): string {
  const forwardedFor = headerList.get("x-forwarded-for");
  if (forwardedFor) {
    return forwardedFor.split(",")[0]?.trim() || "unknown";
  }
  return headerList.get("x-real-ip") ?? "unknown";
}

export async function signInAction(
  _previousState: LoginState | undefined,
  formData: FormData
): Promise<LoginState> {
  if (!isAdminConfigured()) {
    return {
      error:
        "Painel não configurado. Defina ADMIN_PASSWORD nas variáveis de ambiente.",
    };
  }

  const password = formData.get("password");
  if (typeof password !== "string" || password.trim().length === 0) {
    return { error: "Informe a senha de acesso." };
  }

  const requestHeaders = await headers();
  const clientKey = getClientKey(requestHeaders);

  if (isLoginRateLimited(clientKey)) {
    return {
      error: "Muitas tentativas de acesso. Aguarde alguns minutos e tente novamente.",
    };
  }

  if (!verifyAdminPassword(password)) {
    registerLoginFailure(clientKey);
    return { error: "Senha incorreta." };
  }

  clearLoginFailures(clientKey);
  await createAdminSession();
  redirect("/admin");
}
