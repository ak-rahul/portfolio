import { readFile } from "node:fs/promises";
import { join } from "node:path";

/** Read a bundled font for next/og's ImageResponse (icon, apple-icon,
 *  opengraph-image). Satori can't fall back to system fonts: an unregistered
 *  fontFamily renders as garbled glyph substitutions, so every face used in
 *  a generated image must be registered. All fonts live in app/fonts/: the
 *  .woff2 files feed next/font/local in layout.tsx, the .woff files are for
 *  these images (Satori doesn't read .woff2). Read from disk rather than
 *  fetched from Google Fonts, so a flaky network can't break these routes. */
export function loadOgFont(file: string) {
  return readFile(join(process.cwd(), "app/fonts", file));
}
