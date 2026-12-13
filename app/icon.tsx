import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const size = {
  width: 64,
  height: 64,
};
export const contentType = "image/png";

export default async function Icon() {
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
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#0E0E11",
          borderRadius: 12,
          padding: 12, // ~18.75% de respiro por lado conforme Manual v1.0 p.10
        }}
      >
        <img
          src={symbolSrc}
          alt=""
          width={40}
          height={32}
          style={{ objectFit: "contain" }}
        />
      </div>
    ),
    {
      ...size,
    }
  );
}
