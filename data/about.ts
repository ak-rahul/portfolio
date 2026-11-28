import { projects } from "@/data/projects";

export const highlights = [
  {
    title: "Multi-Agent Systems",
    description:
      "Expert in building collaborative AI agents using LangGraph and LangChain",
  },
  {
    title: "PyPI Publisher",
    description: "Published optimization-benchmarks with 245+ daily downloads",
  },
  {
    title: "Certified Agentic AI Developer",
    description: "Certified by Ready Tensor",
  },
  {
    title: "Google Data Analytics Professional",
    description: "Certified by Coursera",
  },
];

/** Headline numbers beside the bio. `value` counts up on scroll-in. */
export const stats = [
  { value: projects.length, suffix: "", label: "Projects" },
  { value: 245, suffix: "+", label: "Daily PyPI downloads" },
];

/** Credentials line in the Hero. */
export const credentials = [
  "Certified Agentic AI Developer",
  "Google Data Analytics Professional",
  "PyPI Publisher",
];
