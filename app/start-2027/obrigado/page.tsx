import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/config/site";
import { start2027Config } from "@/lib/config/start2027";
import { getStripeClient } from "@/lib/stripe/server";
import { buildWhatsAppUrl } from "@/lib/utils/whatsapp";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { BrandSymbol } from "@/components/visual/BrandSymbol";
import { ArrowUpRightIcon } from "@/components/ui/Icons";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Confirmação de Inscrição · Projeto Start 2027",
  description:
    "Status da sua inscrição no Projeto Start 2027 com Otávio Costa Garcia.",
  robots: { index: false, follow: false },
};

type ReturnState =
  | {
      kind: "paid";
      customerName: string | null;
      customerEmail: string | null;
      amountFormatted: string | null;
    }
  | {
      kind: "processing";
      customerEmail: string | null;
    }
  | { kind: "open" }
  | { kind: "invalid" };

function formatCurrency(amountTotal: number | null, currency: string | null): string | null {
  if (typeof amountTotal !== "number" || !currency) return null;
  try {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: currency.toUpperCase(),
    }).format(amountTotal / 100);
  } catch {
    return null;
  }
}

async function resolveSessionState(rawSessionId: string | string[] | undefined): Promise<ReturnState> {
  const sessionId =
    typeof rawSessionId === "string" ? rawSessionId.trim() : "";

  if (!sessionId || !sessionId.startsWith("cs_")) {
    return { kind: "invalid" };
  }

  const stripe = getStripeClient();
  if (!stripe) {
    return { kind: "invalid" };
  }

  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId);

    if (session.metadata?.campaign !== "start-2027") {
      return { kind: "invalid" };
    }

    if (session.status === "open") {
      return { kind: "open" };
    }

    if (session.status === "complete") {
      const email =
        session.customer_details?.email || session.customer_email || null;

      if (
        session.payment_status === "paid" ||
        session.payment_status === "no_payment_required"
      ) {
        return {
          kind: "paid",
          customerName: session.customer_details?.name?.trim() || null,
          customerEmail: email,
          amountFormatted: formatCurrency(session.amount_total, session.currency),
        };
      }

      return {
        kind: "processing",
        customerEmail: email,
      };
    }

    return { kind: "invalid" };
  } catch {
    return { kind: "invalid" };
  }
}

export default async function Start2027ReturnPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string | string[] }>;
}) {
  const resolvedParams = await searchParams;
  const state = await resolveSessionState(resolvedParams.session_id);

  const confirmedWhatsappUrl = buildWhatsAppUrl(
    start2027Config.contact.whatsappConfirmedMessage
  );
  const questionWhatsappUrl = buildWhatsAppUrl(
    start2027Config.contact.whatsappQuestionMessage
  );

  return (
    <>
      <header className="site-header">
        <div className="container site-header__inner">
          <Link href="/start-2027" className="brand-link">
            <BrandSymbol className="brand-link__mark" decorative />
            <span className="brand-link__text">
              <span className="brand-link__name">{siteConfig.brand.name}</span>
              <span className="brand-link__crn">
                {siteConfig.brand.role} · {siteConfig.brand.crn}
              </span>
            </span>
          </Link>

          <div className="site-header__actions">
            <Link href="/start-2027" className="btn btn--secondary">
              Voltar para a página da turma
            </Link>
          </div>
        </div>
      </header>

      <main className="container start-return-main">
        <section className="start-return-card" aria-labelledby="return-title">
          {state.kind === "paid" ? (
            <>
              <span className="start-return-badge start-return-badge--success">
                Pagamento confirmado
              </span>
              <h1 id="return-title" className="section-title">
                {state.customerName
                  ? `${state.customerName}, sua vaga no Projeto Start 2027 está confirmada.`
                  : "Sua vaga no Projeto Start 2027 está confirmada."}
              </h1>
              <p className="section-lead">
                O pagamento foi aprovado pela Stripe e sua participação na turma
                de <strong>{start2027Config.project.startDateShort}</strong> a{" "}
                <strong>{start2027Config.project.endDateShort}</strong> (45 dias)
                foi registrada.
              </p>

              <dl className="start-return-summary">
                <div className="start-return-summary__row">
                  <dt>Programa</dt>
                  <dd>{start2027Config.project.name} · 45 dias</dd>
                </div>
                {state.customerEmail ? (
                  <div className="start-return-summary__row">
                    <dt>E-mail cadastrado</dt>
                    <dd>{state.customerEmail}</dd>
                  </div>
                ) : null}
                {state.amountFormatted ? (
                  <div className="start-return-summary__row">
                    <dt>Valor confirmado</dt>
                    <dd>{state.amountFormatted}</dd>
                  </div>
                ) : null}
                <div className="start-return-summary__row">
                  <dt>Início da turma</dt>
                  <dd>{start2027Config.project.startDateLabel}</dd>
                </div>
              </dl>

              <div className="start-return-steps">
                <p>
                  <strong>Próximo passo:</strong> clique no botão do WhatsApp
                  abaixo para enviar sua confirmação e receber as instruções de
                  acesso ao grupo exclusivo da turma e ao Portal Digital.
                </p>
              </div>

              <div className="start-return-actions">
                <a
                  href={confirmedWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary"
                >
                  Receber orientações no WhatsApp
                  <ArrowUpRightIcon />
                </a>
                <Link href="/start-2027" className="btn btn--secondary">
                  Voltar ao Projeto Start 2027
                </Link>
              </div>
            </>
          ) : null}

          {state.kind === "processing" ? (
            <>
              <span className="start-return-badge start-return-badge--pending">
                Pagamento em processamento
              </span>
              <h1 id="return-title" className="section-title">
                Recebemos o seu pedido de inscrição.
              </h1>
              <p className="section-lead">
                O método de pagamento escolhido ainda aguarda compensação
                bancária ou confirmação assíncrona. Assim que a Stripe confirmar
                a liquidação, sua vaga será liberada automaticamente.
              </p>
              {state.customerEmail ? (
                <p>
                  Acompanhe também pelo e-mail{" "}
                  <strong>{state.customerEmail}</strong> ou entre em contato
                  pelo WhatsApp se precisar de suporte.
                </p>
              ) : null}
              <div className="start-return-actions">
                <a
                  href={questionWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary"
                >
                  Falar no WhatsApp
                  <ArrowUpRightIcon />
                </a>
                <Link href="/start-2027" className="btn btn--secondary">
                  Voltar ao Projeto Start 2027
                </Link>
              </div>
            </>
          ) : null}

          {state.kind === "open" ? (
            <>
              <span className="start-return-badge start-return-badge--neutral">
                Pagamento não finalizado
              </span>
              <h1 id="return-title" className="section-title">
                Sua inscrição ainda não foi concluída.
              </h1>
              <p className="section-lead">
                Parece que a confirmação do pagamento foi interrompida ou
                cancelada antes da finalização. Você pode retornar à página da
                turma para tentar novamente ou tirar dúvidas pelo WhatsApp.
              </p>
              <div className="start-return-actions">
                <Link href="/start-2027#inscricao" className="btn btn--primary">
                  Voltar para concluir inscrição
                </Link>
                <a
                  href={questionWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--secondary"
                >
                  Tirar dúvida no WhatsApp
                  <ArrowUpRightIcon />
                </a>
              </div>
            </>
          ) : null}

          {state.kind === "invalid" ? (
            <>
              <span className="start-return-badge start-return-badge--neutral">
                Sessão não identificada
              </span>
              <h1 id="return-title" className="section-title">
                Não foi possível consultar esta confirmação.
              </h1>
              <p className="section-lead">
                Se você acabou de realizar um pagamento e precisa confirmar sua
                participação no Projeto Start 2027, fale diretamente pelo
                WhatsApp ou retorne à página da campanha.
              </p>
              <div className="start-return-actions">
                <a
                  href={confirmedWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary"
                >
                  Confirmar pelo WhatsApp
                  <ArrowUpRightIcon />
                </a>
                <Link href="/start-2027" className="btn btn--secondary">
                  Voltar ao Projeto Start 2027
                </Link>
              </div>
            </>
          ) : null}
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
