import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/config/site";

export const alt = `${siteConfig.brand.name} · ${siteConfig.brand.role} | Acompanhamento Nutricional de 90 Dias`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "68px 76px",
          background:
            "radial-gradient(circle at 85% 15%, rgba(197, 155, 95, 0.22), #09090b 60%)",
          color: "#f3efe6",
          fontFamily: "sans-serif",
          border: "1px solid #26262f",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 22,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "#c59b5f",
          }}
        >
          <span>{siteConfig.brand.specialtyLine}</span>
          <span>{siteConfig.brand.crn}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              fontSize: 64,
              fontWeight: 600,
              lineHeight: 1.06,
              letterSpacing: "-0.02em",
              color: "#f3efe6",
            }}
          >
            90 dias de direção e acompanhamento.
          </div>
          <div
            style={{
              fontSize: 28,
              lineHeight: 1.4,
              color: "#b8b0a3",
              maxWidth: 940,
            }}
          >
            Estratégia nutricional individualizada para hipertrofia, redução de
            gordura e recomposição corporal.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #26262f",
            paddingTop: 28,
            fontSize: 24,
            color: "#e6d8c0",
          }}
        >
          <span>{siteConfig.brand.name}</span>
          <span style={{ color: "#928a7e", fontSize: 22 }}>
            www.otavionutri.com.br
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
