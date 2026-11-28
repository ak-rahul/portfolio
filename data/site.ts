/** Site-wide identity and links: the one place to change the URL, name,
 *  tagline or a social handle. Read by metadata (layout, sitemap, robots,
 *  manifest, JSON-LD) and by the Hero/Footer/Contact UI. */
export const site = {
  url: "https://ak-rahul.vercel.app",
  name: "AK Rahul",
  handle: "ak-rahul",
  role: "AI Developer & Agentic Systems Engineer",
  title: "AK Rahul — AI Developer & Agentic Systems Engineer",
  description:
    "Full-Stack AI Developer specializing in multi-agent architectures, LangChain, RAG systems, and production-grade agentic applications. Certified Agentic AI Developer by Ready Tensor.",
  /** Hero + OG eyebrow. Be specific about what you're looking for. */
  availability: "Open to AI engineering roles",
} as const;

export const socials = {
  github: {
    label: "GitHub",
    handle: "@ak-rahul",
    href: "https://github.com/ak-rahul",
  },
  linkedin: {
    label: "LinkedIn",
    handle: "ak-rahul",
    href: "https://www.linkedin.com/in/ak-rahul",
  },
} as const;
