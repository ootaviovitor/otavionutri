import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/admin/dal";
import {
  listSubscribersForExport,
  parseSubscriberFilters,
} from "@/lib/admin/subscribers";

const CSV_COLUMNS = [
  "email",
  "whatsapp",
  "status",
  "email_consent",
  "whatsapp_consent",
  "created_at",
  "confirmed_at",
  "unsubscribed_at",
  "privacy_policy_version",
  "consent_source",
  "sync_status",
] as const;

/** Neutraliza fórmulas de planilha (CSV injection) em campos de texto livre. */
function neutralizeFormula(value: string): string {
  if (/^[=+\-@\t\r]/.test(value)) {
    return `'${value}`;
  }
  return value;
}

function escapeCsvCell(value: unknown): string {
  if (value === null || value === undefined) return "";
  const raw = neutralizeFormula(String(value));
  if (/[";\r\n]/.test(raw)) {
    return `"${raw.replace(/"/g, '""')}"`;
  }
  return raw;
}

export async function GET(request: NextRequest) {
  if (!(await isAdminRequest())) {
    return NextResponse.json(
      { error: "Não autorizado." },
      { status: 401, headers: { "Cache-Control": "no-store" } }
    );
  }

  const rawParams: Record<string, string> = {};
  request.nextUrl.searchParams.forEach((value, key) => {
    rawParams[key] = value;
  });

  const filters = parseSubscriberFilters(rawParams);
  const rows = await listSubscribersForExport(filters);

  const lines = [
    CSV_COLUMNS.join(";"),
    ...rows.map((row) =>
      CSV_COLUMNS.map((column) => escapeCsvCell(row[column])).join(";")
    ),
  ];

  // BOM para o Excel reconhecer UTF-8; quebra CRLF para compatibilidade.
  const csv = `\uFEFF${lines.join("\r\n")}\r\n`;
  const dateStamp = new Date().toISOString().slice(0, 10);

  return new NextResponse(csv, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="inscritos-newsletter-${dateStamp}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
