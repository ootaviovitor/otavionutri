"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { destroyAdminSession } from "@/lib/admin/auth";
import { requireAdmin } from "@/lib/admin/dal";
import {
  unsubscribeSubscriberByToken,
  type SubscriberChannel,
} from "@/lib/admin/subscribers";

export async function signOutAction(): Promise<void> {
  await destroyAdminSession();
  redirect("/admin/login");
}

export interface UnsubscribeState {
  error: string | null;
  success: string | null;
}

function parseChannel(value: FormDataEntryValue | null): SubscriberChannel {
  return value === "email" || value === "whatsapp" ? value : "all";
}

export async function adminUnsubscribeAction(
  _previousState: UnsubscribeState,
  formData: FormData
): Promise<UnsubscribeState> {
  await requireAdmin();

  const subscriberId = formData.get("subscriberId");
  const token = formData.get("token");
  const channel = parseChannel(formData.get("channel"));

  if (typeof subscriberId !== "string" || typeof token !== "string") {
    return { error: "Requisição inválida.", success: null };
  }

  const result = await unsubscribeSubscriberByToken(token, channel);

  if (!result.ok) {
    return {
      error: result.error ?? "Não foi possível aplicar o descadastro.",
      success: null,
    };
  }

  revalidatePath("/admin");
  revalidatePath(`/admin/inscritos/${subscriberId}`);

  const message =
    channel === "whatsapp"
      ? "WhatsApp removido e consentimento revogado."
      : channel === "email"
        ? "E-mail revogado e inscrição marcada como descadastrada."
        : "Inscrição descadastrada em todos os canais.";

  return { error: null, success: message };
}
