import type { Metadata } from "next";
import Link from "next/link";
import { requireAdmin } from "@/lib/admin/dal";
import {
  buildSubscriberQueryString,
  formatDateTime,
  getSubscriberStats,
  hasActiveFilters,
  listSubscribers,
  parseSubscriberFilters,
  statusLabel,
  type SubscriberStatus,
} from "@/lib/admin/subscribers";

export const metadata: Metadata = {
  title: "Inscritos da newsletter",
};

interface AdminPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

function statusBadgeClass(status: SubscriberStatus): string {
  if (status === "active") return "admin-badge admin-badge--active";
  if (status === "unsubscribed") return "admin-badge admin-badge--unsubscribed";
  return "admin-badge admin-badge--pending";
}

export default async function AdminSubscribersPage({
  searchParams,
}: AdminPageProps) {
  await requireAdmin();

  const params = await searchParams;
  const filters = parseSubscriberFilters(params);
  const rawPage = typeof params.page === "string" ? Number(params.page) : 1;

  const [list, stats] = await Promise.all([
    listSubscribers(filters, rawPage),
    getSubscriberStats(),
  ]);

  const exportQuery = buildSubscriberQueryString(filters);
  const filtered = hasActiveFilters(filters);

  return (
    <div className="admin-container">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Inscritos da newsletter</h1>
          <p className="admin-page-lead">
            Base armazenada no Supabase. Os dados só são exibidos após
            autenticação; descadastros pelo link público atualizam esta visão
            automaticamente.
          </p>
        </div>

        <div className="admin-page-header__actions">
          <a
            href={`/api/admin/subscribers/export${exportQuery}`}
            className="btn btn--secondary"
          >
            Exportar CSV{filtered ? " (filtrado)" : ""}
          </a>
        </div>
      </div>

      <section className="admin-stats" aria-label="Resumo da base">
        <div className="admin-stat">
          <p className="admin-stat__label">Total</p>
          <p className="admin-stat__value">{stats.total}</p>
        </div>
        <div className="admin-stat admin-stat--accent">
          <p className="admin-stat__label">Ativos</p>
          <p className="admin-stat__value">{stats.active}</p>
        </div>
        <div className="admin-stat">
          <p className="admin-stat__label">Descadastrados</p>
          <p className="admin-stat__value">{stats.unsubscribed}</p>
        </div>
        <div className="admin-stat">
          <p className="admin-stat__label">WhatsApp ativo</p>
          <p className="admin-stat__value">{stats.whatsapp}</p>
        </div>
        <div className="admin-stat">
          <p className="admin-stat__label">Novos (30 dias)</p>
          <p className="admin-stat__value">{stats.last30Days}</p>
        </div>
      </section>

      <section className="admin-card" aria-label="Lista de inscritos">
        <div className="admin-card__header">
          <form method="get" action="/admin" className="admin-toolbar">
            <div className="field admin-toolbar__search">
              <label className="field__label" htmlFor="admin-q">
                Buscar
              </label>
              <input
                id="admin-q"
                name="q"
                type="search"
                className="field__input"
                placeholder="E-mail ou WhatsApp"
                defaultValue={filters.q}
              />
            </div>

            <div className="field admin-toolbar__select">
              <label className="field__label" htmlFor="admin-status">
                Status
              </label>
              <select
                id="admin-status"
                name="status"
                className="field__input"
                defaultValue={filters.status}
              >
                <option value="all">Todos</option>
                <option value="active">Ativos</option>
                <option value="unsubscribed">Descadastrados</option>
                <option value="pending_confirmation">Pendentes</option>
              </select>
            </div>

            <div className="field admin-toolbar__select">
              <label className="field__label" htmlFor="admin-channel">
                Canal
              </label>
              <select
                id="admin-channel"
                name="channel"
                className="field__input"
                defaultValue={filters.channel}
              >
                <option value="all">Todos</option>
                <option value="email">E-mail ativo</option>
                <option value="whatsapp">WhatsApp ativo</option>
              </select>
            </div>

            <div className="admin-toolbar__actions">
              <button type="submit" className="btn btn--primary">
                Filtrar
              </button>
              {filtered ? (
                <Link href="/admin" className="btn btn--ghost">
                  Limpar
                </Link>
              ) : null}
            </div>
          </form>
        </div>

        {list.error ? (
          <div className="admin-empty">
            <p className="admin-empty__title">Não foi possível carregar a base</p>
            <p className="admin-empty__text">{list.error}</p>
          </div>
        ) : list.rows.length === 0 ? (
          <div className="admin-empty">
            <p className="admin-empty__title">
              {filtered
                ? "Nenhum inscrito encontrado com esses filtros"
                : "Nenhum inscrito ainda"}
            </p>
            <p className="admin-empty__text">
              {filtered
                ? "Ajuste a busca ou limpe os filtros para ver a base completa."
                : "As inscrições feitas na landing page aparecerão aqui."}
            </p>
          </div>
        ) : (
          <>
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th scope="col">E-mail</th>
                    <th scope="col">WhatsApp</th>
                    <th scope="col">Status</th>
                    <th scope="col">Consentimentos</th>
                    <th scope="col">Inscrição</th>
                    <th scope="col">Detalhes</th>
                  </tr>
                </thead>
                <tbody>
                  {list.rows.map((row) => (
                    <tr key={row.id}>
                      <td>
                        <Link
                          href={`/admin/inscritos/${row.id}`}
                          className="admin-table__email"
                        >
                          {row.email}
                        </Link>
                      </td>
                      <td className="admin-table__nowrap">
                        {row.whatsapp ?? "—"}
                      </td>
                      <td>
                        <span className={statusBadgeClass(row.status)}>
                          {statusLabel(row.status)}
                        </span>
                      </td>
                      <td>
                        <div className="admin-badges">
                          <span
                            className={
                              row.email_consent
                                ? "admin-badge admin-badge--active"
                                : "admin-badge admin-badge--muted"
                            }
                          >
                            E-mail
                          </span>
                          <span
                            className={
                              row.whatsapp_consent
                                ? "admin-badge admin-badge--active"
                                : "admin-badge admin-badge--muted"
                            }
                          >
                            WhatsApp
                          </span>
                        </div>
                      </td>
                      <td className="admin-table__numeric">
                        {formatDateTime(row.created_at)}
                      </td>
                      <td>
                        <Link
                          href={`/admin/inscritos/${row.id}`}
                          className="admin-nav__link"
                        >
                          Abrir
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="admin-pagination">
              <span>
                Página {list.page} de {list.totalPages} · {list.total}{" "}
                {list.total === 1 ? "registro" : "registros"}
              </span>

              <div className="admin-pagination__links">
                {list.page > 1 ? (
                  <Link
                    href={`/admin${buildSubscriberQueryString(filters, {
                      page: Math.min(list.page - 1, list.totalPages),
                    })}`}
                    className="btn btn--secondary"
                  >
                    Anterior
                  </Link>
                ) : (
                  <span className="admin-pagination__disabled">Anterior</span>
                )}

                {list.page < list.totalPages ? (
                  <Link
                    href={`/admin${buildSubscriberQueryString(filters, {
                      page: list.page + 1,
                    })}`}
                    className="btn btn--secondary"
                  >
                    Próxima
                  </Link>
                ) : (
                  <span className="admin-pagination__disabled">Próxima</span>
                )}
              </div>
            </div>
          </>
        )}
      </section>
    </div>
  );
}
