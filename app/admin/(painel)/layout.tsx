import type { Metadata } from "next";
import Link from "next/link";
import { requireAdmin } from "@/lib/admin/dal";
import { AdminNav } from "./AdminNav";
import { signOutAction } from "./actions";
import "../admin.css";

const adminDescription =
  "Área restrita do profissional para gerenciar os inscritos da newsletter.";

export const metadata: Metadata = {
  title: {
    default: "Painel administrativo",
    template: "%s · Painel administrativo",
  },
  description: adminDescription,
  robots: { index: false, follow: false },
  alternates: { canonical: null },
  openGraph: {
    title: "Painel administrativo",
    description: adminDescription,
  },
  twitter: {
    card: "summary",
    title: "Painel administrativo",
    description: adminDescription,
  },
};

export default async function AdminPanelLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  // Verificação otimista de shell. Cada página e Server Action repete a
  // checagem via requireAdmin() antes de ler ou alterar dados.
  await requireAdmin();

  return (
    <div className="admin-shell">
      <header className="admin-topbar">
        <div className="admin-topbar__inner">
          <Link href="/admin" className="admin-brand">
            <span className="admin-brand__name">Otávio Costa Garcia</span>
            <span className="admin-brand__meta">Painel da newsletter</span>
          </Link>

          <div className="admin-nav">
            <nav className="admin-nav__links" aria-label="Navegação do painel">
              <AdminNav />
            </nav>
            <form action={signOutAction} className="admin-nav__logout">
              <button type="submit" className="btn btn--ghost">
                Sair
              </button>
            </form>
          </div>
        </div>
      </header>

      <main className="admin-main">{children}</main>
    </div>
  );
}
