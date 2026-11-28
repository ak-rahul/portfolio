import { site, socials } from "@/data/site";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  jobTitle: site.role,
  description: site.description,
  sameAs: [socials.github.href, socials.linkedin.href],
  knowsAbout: [
    "Agentic AI",
    "Multi-Agent Systems",
    "LangChain",
    "LangGraph",
    "Retrieval-Augmented Generation",
    "Python",
    "Next.js",
  ],
};

/** Exact string layout.tsx renders into the JSON-LD <script> tag. Kept in
 *  its own module so there's one source of truth if it ever needs to be
 *  hashed or reused. */
export const personJsonLdString = JSON.stringify(personJsonLd);
