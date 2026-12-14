import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { siteConfig } from "@/lib/config/site";

export const alt = `Projeto Start 2027 · ${siteConfig.brand.name} (${siteConfig.brand.crn})`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Start2027OpenGraphImage() {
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
            "radial-gradient(circle at 86% 14%, rgba(204, 143, 70, 0.2), #FAF7F2 58%)",
          color: "#111114",
          fontFamily: "sans-serif",
          border: "1px solid rgba(17, 17, 20, 0.14)",
          overflow: "hidden",
        }}
      >
        <img
          src={symbolSrc}
          alt=""
          width={400}
          height={320}
          style={{
            position: "absolute",
            right: -50,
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
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            color: "#7D511D",
            fontWeight: 700,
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
            <span>Projeto Start 2027 · Início 04/01/2027</span>
          </div>
          <span>{siteConfig.brand.crn}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              fontSize: 58,
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.025em",
              color: "#111114",
              maxWidth: 960,
            }}
          >
            45 dias de direção prática em grupo.
          </div>
          <div
            style={{
              fontSize: 28,
              lineHeight: 1.4,
              color: "#46423B",
              maxWidth: 940,
            }}
          >
            Emagrecimento e ganho de massa magra com Portal Digital por fases e
            grupo exclusivo no WhatsApp.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(17, 17, 20, 0.14)",
            paddingTop: 28,
            fontSize: 24,
            color: "#111114",
            fontWeight: 600,
          }}
        >
          <span>{siteConfig.brand.name}</span>
          <span style={{ color: "#625C53", fontSize: 22, fontWeight: 500 }}>
            www.otavionutri.com.br/start-2027
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
