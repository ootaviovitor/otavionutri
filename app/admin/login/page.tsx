import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { hasAdminSession, isAdminConfigured } from "@/lib/admin/auth";
import { LoginForm } from "./LoginForm";
import "../admin.css";

export const metadata: Metadata = {
  title: "Acesso ao painel",
  description:
    "Área restrita do profissional para gerenciar os inscritos da newsletter.",
  robots: { index: false, follow: false },
  alternates: { canonical: null },
  openGraph: {
    title: "Acesso ao painel",
    description:
      "Área restrita do profissional para gerenciar os inscritos da newsletter.",
  },
  twitter: {
    card: "summary",
    title: "Acesso ao painel",
    description:
      "Área restrita do profissional para gerenciar os inscritos da newsletter.",
  },
};

export default async function AdminLoginPage() {
  if (await hasAdminSession()) {
    redirect("/admin");
  }

  const configured = isAdminConfigured();

  return (
    <main className="admin-login">
      <div className="admin-login__card">
        <p className="admin-login__eyebrow">Área restrita</p>
        <h1 className="admin-login__title">Painel da newsletter</h1>
        <p className="admin-login__lead">
          Acesso exclusivo do profissional responsável. Aqui você consulta os
          inscritos, filtra por canal e exporta a base.
        </p>

        {configured ? (
          <LoginForm />
        ) : (
          <p className="form-feedback form-feedback--error" role="alert">
            Painel não configurado. Defina a variável de ambiente{" "}
            <code>ADMIN_PASSWORD</code> e reinicie o servidor.
          </p>
        )}

        <p className="admin-login__back">
          <Link href="/">Voltar para o site</Link>
        </p>
      </div>
    </main>
  );
}
