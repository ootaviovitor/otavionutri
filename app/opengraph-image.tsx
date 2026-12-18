import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { siteConfig } from "@/lib/config/site";

export const alt = `${siteConfig.brand.name} · ${siteConfig.brand.role} | Acompanhamento Nutricional de 90 Dias`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const symbolBuffer = await readFile(
    join(process.cwd(), "public/images/simbolo-nutri.png")
  );
  const symbolSrc = `data:image/png;base64,${symbolBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          position: "relative",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "68px 76px",
          background:
            "radial-gradient(circle at 85% 15%, rgba(204, 143, 70, 0.2), #0E0E11 60%)",
          color: "#F2EDE6",
          fontFamily: "sans-serif",
          border: "1px solid #2E2E38",
          overflow: "hidden",
        }}
      >
        <img
          src={symbolSrc}
          alt=""
          width={420}
          height={336}
          style={{
            position: "absolute",
            right: -60,
            top: 40,
            opacity: 0.08,
            objectFit: "contain",
          }}
        />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 22,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "#CC8F46",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <img
              src={symbolSrc}
              alt=""
              width={45}
              height={36}
              style={{ objectFit: "contain" }}
            />
            <span>{siteConfig.brand.specialtyLine}</span>
          </div>
          <span>{siteConfig.brand.crn}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              fontSize: 60,
              fontWeight: 700,
              lineHeight: 1.06,
              letterSpacing: "-0.02em",
              color: "#F2EDE6",
              maxWidth: 960,
            }}
          >
            90 dias de direção e acompanhamento.
          </div>
          <div
            style={{
              fontSize: 28,
              lineHeight: 1.4,
              color: "#B8B2A7",
              maxWidth: 920,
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
            borderTop: "1px solid #2E2E38",
            paddingTop: 28,
            fontSize: 24,
            color: "#E8C48F",
          }}
        >
          <span>{siteConfig.brand.name}</span>
          <span style={{ color: "#9B9488", fontSize: 22 }}>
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
