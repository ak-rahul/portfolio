import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { personJsonLdString } from "@/lib/structured-data";
import { site } from "@/data/site";

// Self-hosted (app/fonts/, SIL OFL; Latin subset from Fontsource) instead
// of next/font/google, so dev and build never depend on reaching
// fonts.googleapis.com. A flaky connection used to drop every face to the
// fallback font for the whole dev session.
const newsreader = localFont({
  src: [
    { path: "./fonts/newsreader-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/newsreader-latin-500-italic.woff2", weight: "500", style: "italic" },
    { path: "./fonts/newsreader-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "./fonts/newsreader-latin-600-italic.woff2", weight: "600", style: "italic" },
    { path: "./fonts/newsreader-latin-700-normal.woff2", weight: "700", style: "normal" },
    { path: "./fonts/newsreader-latin-700-italic.woff2", weight: "700", style: "italic" },
  ],
  variable: "--font-newsreader",
  display: "swap",
  fallback: ["Georgia", "serif"],
});

const ibmPlexSans = localFont({
  src: [
    { path: "./fonts/ibm-plex-sans-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/ibm-plex-sans-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/ibm-plex-sans-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "./fonts/ibm-plex-sans-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-ibm-plex-sans",
  display: "swap",
  fallback: ["Segoe UI", "Helvetica", "Arial", "sans-serif"],
});

const ibmPlexMono = localFont({
  src: [
    { path: "./fonts/ibm-plex-mono-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/ibm-plex-mono-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/ibm-plex-mono-latin-600-normal.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-ibm-plex-mono",
  display: "swap",
  fallback: ["SFMono-Regular", "Consolas", "monospace"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "AI Developer",
    "Agentic AI",
    "Multi-Agent Systems",
    "LangChain",
    "LangGraph",
    "RAG",
    "Python",
    "Next.js",
    "Full-Stack Developer",
    "Machine Learning",
    "OpenAI",
    "HuggingFace",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.url,
    siteName: `${site.name} Portfolio`,
    title: site.title,
    description: site.description,
    // Image comes from app/opengraph-image.tsx (generated at build time) —
    // Next.js injects it automatically, don't also list a static file here.
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
  alternates: {
    canonical: site.url,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#F6F2E7",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      // next/font's .variable classes only set CSS custom properties
      // (--font-ibm-plex-sans etc.) — they must live on <html> (:root),
      // not <body>. globals.css's @theme block declares --font-sans /
      // --font-display / --font-mono on `:root, :host` and resolves the
      // var(--font-ibm-plex-sans) reference right there; a var() that
      // can't resolve at the element matching the rule computes as
      // invalid — and stays invalid through inheritance even on
      // descendants that redefine the inner variable themselves. With
      // the classes on <body> (a :root descendant), every themed font
      // silently fell back to the OS default everywhere on the site.
      className={`${newsreader.variable} ${ibmPlexSans.variable} ${ibmPlexMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          // Static, developer-authored string from lib/structured-data.ts —
          // no user input reaches this.
          dangerouslySetInnerHTML={{ __html: personJsonLdString }}
        />
        {/* Without JS the IntersectionObserver in Reveal never runs, so
            every .reveal block would stay at opacity 0. Show them as-is. */}
        <noscript>
          <style>{`.reveal{opacity:1;transform:none}`}</style>
        </noscript>
      </head>
      <body className="font-sans antialiased min-h-screen bg-background text-foreground overflow-x-hidden">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
