/** Hero copy and the "exhibit" card beside it. */

export const headline = {
  /** Large serif claim under the name. Keep it to about two lines. */
  statement: "I build multi-agent AI systems that ship.",
  /** One supporting sentence in muted body text. */
  support:
    "Open-source work across LangChain, LangGraph and RAG, from a PyPI package with 245+ daily downloads to AI-driven repository analysis.",
};

/** The exhibit card: an illustrative DrRepo run, shown as a terminal-style
 *  trace. Numbers are illustrative, and the caption says so. */
export const trace = {
  title: "drrepo",
  command: "drrepo analyze ak-rahul/KrishiSight",
  steps: [
    { stage: "fetch", detail: "47 files from GitHub" },
    { stage: "chunk", detail: "312 chunks → vectors" },
    { stage: "retrieve", detail: "top-8 relevant chunks" },
    { stage: "analyze", detail: "LangChain RAG chain" },
    { stage: "write", detail: "README · architecture" },
  ],
  result: "report ready",
  caption: "Fig. 00 — An illustrative DrRepo run",
};

/** Proof strip along the bottom of the hero. The first cell is the
 *  availability status (from data/site.ts), these follow it. */
export const proof = [
  { label: "Ready Tensor", value: "Certified Agentic AI Developer" },
  { label: "Google · Coursera", value: "Data Analytics Professional" },
  { label: "PyPI package", value: "optimization-benchmarks" },
];
