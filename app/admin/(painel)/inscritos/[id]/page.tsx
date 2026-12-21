import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/admin/dal";
import {
  formatDateTime,
  getSubscriber,
  getSubscriberConsentLogs,
  statusLabel,
  type SubscriberStatus,
} from "@/lib/admin/subscribers";
import { UnsubscribeActions } from "./UnsubscribeActions";

export const metadata: Metadata = {
  title: "Detalhe do inscrito",
};

interface SubscriberDetailPageProps {
  params: Promise<{ id: string }>;
}

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

const actionLabels: Record<string, string> = {
  subscribe: "Inscrição",
  confirm: "Confirmação",
  grant_channel: "Consentimento de canal",
  revoke_channel: "Revogação de canal",
  unsubscribe_all: "Descadastro total",
  anonymize: "Anonimização",
};

const channelLabels: Record<string, string> = {
  email: "E-mail",
  whatsapp: "WhatsApp",
  all: "Todos os canais",
};

function statusBadgeClass(status: SubscriberStatus): string {
  if (status === "active") return "admin-badge admin-badge--active";
  if (status === "unsubscribed") return "admin-badge admin-badge--unsubscribed";
  return "admin-badge admin-badge--pending";
}

function consentLabel(active: boolean): string {
  return active ? "Ativo" : "Inativo";
}

export default async function SubscriberDetailPage({
  params,
}: SubscriberDetailPageProps) {
  await requireAdmin();

  const { id } = await params;
  if (!UUID_REGEX.test(id)) {
    notFound();
  }

  const subscriber = await getSubscriber(id);
  if (!subscriber) {
    notFound();
  }

  const logs = await getSubscriberConsentLogs(subscriber.id);

  return (
    <div className="admin-container">
      <div className="admin-page-header">
        <div>
          <p className="admin-card__hint">
            <Link href="/admin" className="admin-nav__link">
              ← Voltar para inscritos
            </Link>
          </p>
          <h1 className="admin-page-title">{subscriber.email}</h1>
        </div>
      </div>

      <div className="admin-detail-grid">
        <section className="admin-card" aria-label="Dados do inscrito">
          <div className="admin-card__header">
            <h2 className="admin-card__title">Dados e consentimentos</h2>
            <span className={statusBadgeClass(subscriber.status)}>
              {statusLabel(subscriber.status)}
            </span>
          </div>

          <dl className="admin-detail-list">
            <div>
              <dt>E-mail</dt>
              <dd>{subscriber.email}</dd>
            </div>
            <div>
              <dt>WhatsApp</dt>
              <dd>{subscriber.whatsapp ?? "—"}</dd>
            </div>
            <div>
              <dt>Consentimento de e-mail</dt>
              <dd>{consentLabel(subscriber.email_consent)}</dd>
            </div>
            <div>
              <dt>Consentimento de WhatsApp</dt>
              <dd>{consentLabel(subscriber.whatsapp_consent)}</dd>
            </div>
            <div>
              <dt>Inscrito em</dt>
              <dd>{formatDateTime(subscriber.created_at)}</dd>
            </div>
            <div>
              <dt>Confirmado em</dt>
              <dd>{formatDateTime(subscriber.confirmed_at)}</dd>
            </div>
            <div>
              <dt>Descadastrado em</dt>
              <dd>{formatDateTime(subscriber.unsubscribed_at)}</dd>
            </div>
            <div>
              <dt>Versão da política</dt>
              <dd>{subscriber.privacy_policy_version}</dd>
            </div>
            <div>
              <dt>Origem do consentimento</dt>
              <dd>{subscriber.consent_source}</dd>
            </div>
            <div>
              <dt>Sincronização com provedor</dt>
              <dd>{subscriber.sync_status}</dd>
            </div>
          </dl>

          <UnsubscribeActions
            subscriberId={subscriber.id}
            token={subscriber.unsubscribe_token}
            emailActive={subscriber.email_consent}
            whatsappActive={subscriber.whatsapp_consent}
            isActive={subscriber.status === "active"}
          />
        </section>

        <section className="admin-card" aria-label="Histórico de consentimento">
          <div className="admin-card__header">
            <h2 className="admin-card__title">Trilha de consentimento (LGPD)</h2>
            <span className="admin-card__hint">
              {logs.length} {logs.length === 1 ? "evento" : "eventos"}
            </span>
          </div>

          {logs.length === 0 ? (
            <div className="admin-empty">
              <p className="admin-empty__title">Nenhum evento registrado</p>
              <p className="admin-empty__text">
                A trilha é gravada a cada inscrição, consentimento ou revogação.
              </p>
            </div>
          ) : (
            <ul className="admin-timeline">
              {logs.map((log) => (
                <li key={log.id} className="admin-timeline__item">
                  <div className="admin-timeline__head">
                    <span>{actionLabels[log.action] ?? log.action}</span>
                    <span className="admin-badge admin-badge--muted">
                      {channelLabels[log.channel] ?? log.channel}
                    </span>
                  </div>
                  <p className="admin-timeline__text">{log.consent_text}</p>
                  <p className="admin-timeline__meta">
                    {formatDateTime(log.created_at)} · política v
                    {log.privacy_policy_version}
                    {log.ip_hash ? ` · IP hash ${log.ip_hash.slice(0, 12)}…` : ""}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
