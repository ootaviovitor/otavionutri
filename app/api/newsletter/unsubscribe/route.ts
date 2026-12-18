import { NextResponse } from "next/server";
import { supabaseRest } from "@/lib/supabase/server";

interface UnsubscribePayload {
  token?: unknown;
  channel?: unknown;
}

interface UnsubscribeRpcRow {
  unsubscribed: boolean;
  resulting_status: string | null;
  email_active: boolean;
  whatsapp_active: boolean;
}

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export async function POST(request: Request) {
  let body: UnsubscribePayload;
  try {
    body = (await request.json()) as UnsubscribePayload;
  } catch {
    return NextResponse.json(
      { error: "Formato de requisição inválido." },
      { status: 400 }
    );
  }

  const token = typeof body.token === "string" ? body.token.trim() : "";
  if (!UUID_REGEX.test(token)) {
    return NextResponse.json(
      { error: "Token de descadastro inválido ou ausente." },
      { status: 400 }
    );
  }

  const rawChannel = typeof body.channel === "string" ? body.channel : "all";
  const channel =
    rawChannel === "email" || rawChannel === "whatsapp" || rawChannel === "all"
      ? rawChannel
      : "all";

  const rpcResult = await supabaseRest<UnsubscribeRpcRow[]>(
    "rpc/unsubscribe_newsletter_by_token",
    {
      method: "POST",
      body: JSON.stringify({
        p_token: token,
        p_channel: channel,
      }),
    }
  );

  if (rpcResult.error || !rpcResult.data || rpcResult.data.length === 0) {
    return NextResponse.json(
      { error: "Não foi possível processar o descadastro no momento." },
      { status: rpcResult.status === 503 ? 503 : 500 }
    );
  }

  const result = rpcResult.data[0];
  if (!result.unsubscribed) {
    return NextResponse.json(
      { error: "Solicitação não localizada ou já encerrada." },
      { status: 404 }
    );
  }

  return NextResponse.json({
    message:
      channel === "whatsapp"
        ? "Seu número de WhatsApp foi removido das comunicações da newsletter."
        : "Seu descadastro foi concluído com sucesso.",
    status: result.resulting_status,
    emailActive: result.email_active,
    whatsappActive: result.whatsapp_active,
  });
}
