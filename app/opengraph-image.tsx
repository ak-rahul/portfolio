import { ImageResponse } from "next/og";
import { loadOgFont } from "@/lib/og-font";
import { site } from "@/data/site";

export const alt = site.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const EYEBROW_TEXT = site.availability.toUpperCase();

export default async function Image() {
  const name = site.name;
  const [displayFont, roleFont, labelFont] = await Promise.all([
    loadOgFont("newsreader-latin-700-normal.woff"),
    loadOgFont("newsreader-latin-500-italic.woff"),
    loadOgFont("ibm-plex-sans-latin-600-normal.woff"),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "90px",
          background: "#F6F2E7",
          fontFamily: "IBM Plex Sans",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 32 }}>
          <div style={{ width: 10, height: 10, background: "#3C4F35" }} />
          <div
            style={{
              fontSize: 20,
              letterSpacing: 5,
              color: "#3C4F35",
              fontWeight: 600,
            }}
          >
            {EYEBROW_TEXT}
          </div>
        </div>

        <div
          style={{
            fontFamily: "Newsreader",
            fontWeight: 700,
            fontSize: 132,
            color: "#28241C",
            lineHeight: 1,
            marginBottom: 22,
          }}
        >
          {name}
        </div>

        <div
          style={{
            fontFamily: "Newsreader",
            fontWeight: 500,
            fontStyle: "italic",
            fontSize: 38,
            color: "#6E6A5C",
            marginBottom: 48,
          }}
        >
          {site.role}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 24, fontSize: 24, color: "#3C4F35", fontWeight: 600 }}>
          <div style={{ display: "flex" }}>LangChain</div>
          <div style={{ display: "flex", color: "#DCD3BE" }}>·</div>
          <div style={{ display: "flex" }}>RAG</div>
          <div style={{ display: "flex", color: "#DCD3BE" }}>·</div>
          <div style={{ display: "flex" }}>Multi-Agent Systems</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Newsreader", data: displayFont, weight: 700, style: "normal" },
        { name: "Newsreader", data: roleFont, weight: 500, style: "italic" },
        { name: "IBM Plex Sans", data: labelFont, weight: 600, style: "normal" },
      ],
    }
  );
}
