import { readFile } from "node:fs/promises";
import { join } from "node:path";

/** Read a bundled font for next/og's ImageResponse (icon, apple-icon,
 *  opengraph-image). Satori can't fall back to system fonts: an unregistered
 *  fontFamily renders as garbled glyph substitutions, so every face used in
 *  a generated image must be registered. Files are .woff (Satori doesn't
 *  read .woff2) in assets/og-fonts/, read from disk rather than fetched from
 *  Google Fonts, so a flaky network can't turn these routes into 500s. */
export function loadOgFont(file: string) {
  return readFile(join(process.cwd(), "assets/og-fonts", file));
}
