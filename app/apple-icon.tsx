import { ImageResponse } from "next/og";
import { loadOgFont } from "@/lib/og-font";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default async function AppleIcon() {
  const font = await loadOgFont("newsreader-latin-700-normal.woff");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#3C4F35",
          fontFamily: "Newsreader",
          fontWeight: 700,
          fontSize: 110,
          color: "#F6F2E7",
        }}
      >
        A
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Newsreader", data: font, weight: 700, style: "normal" }],
    }
  );
}
