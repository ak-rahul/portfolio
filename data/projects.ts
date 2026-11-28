import type { Project } from "@/types";

/** Order here is display order. `featured: true` puts a project in the two
 *  large spotlight cards; everything else goes in the compact "More Work" list.
 *  Descriptions and tech tags are taken from each repo's README and
 *  dependency files — keep them in sync with the repos, not the other way. */
export const projects = [
  {
    id: 1,
    title: "banana-bench",
    description: "Python package of 70+ benchmark functions for testing optimization algorithms",
    longDescription:
      "A Python package of 70+ standard benchmark functions for evaluating optimization algorithms, including the complete CEC2006 constrained suite, ZDT multi-objective problems with analytic Pareto fronts, and CEC-style shift, rotation and composition wrappers. Ships a BenchmarkRunner for serial or parallel runs, side-by-side algorithm comparison, and Matplotlib/Plotly visualizations. Published on PyPI (formerly optimization-benchmarks).",
    tech: ["Python", "NumPy", "Matplotlib", "Plotly", "PyPI"],
    github: "https://github.com/ak-rahul/banana-bench",
    pypi: "https://pypi.org/project/banana-bench/",
    featured: true,
  },
  {
    id: 2,
    title: "DrRepo",
    description: "Multi-agent platform that runs a full health check on any GitHub repository",
    longDescription:
      "Give DrRepo a GitHub URL and it clones the repository into a sandbox, runs five parallel recon collectors (ruff and semgrep static analysis, bandit and secret scanning, OSV.dev dependency audits, README quality, maintainability signals), then a LangGraph Lead Investigator agent decides which categories need a deep, tool-calling investigation. Every verdict ships with a trace of the tool calls behind it, the analyzed code is never executed, and the project is backed by 292 Pytest tests and a GitHub Actions pipeline.",
    tech: ["Python", "LangGraph", "LangChain", "Groq", "Streamlit", "Docker"],
    github: "https://github.com/ak-rahul/drrepo",
    featured: true,
  },
  {
    id: 7,
    title: "Totally Not Sarcastic",
    description: "Context-aware sarcasm detection with RoBERTa, live on HuggingFace Spaces",
    longDescription:
      "RoBERTa fine-tuned on 100k Reddit comments (SARC) for context-aware sarcasm and irony detection, reaching 80.6% accuracy and 80.4% F1. Deployed as a Gradio dashboard on HuggingFace Spaces with LIME explanations for each prediction; the model is published on the HuggingFace Hub.",
    tech: ["Python", "RoBERTa", "Transformers", "PyTorch", "Gradio", "LIME"],
    github: "https://github.com/ak-rahul/totally-not-sarcastic",
    demo: "https://huggingface.co/spaces/AK-Rahul/totally-not-sarcastic",
    featured: false,
  },
  {
    id: 5,
    title: "KrishiSight",
    description: "ML price prediction for Indian agricultural commodity markets",
    longDescription:
      "End-to-end ML dashboard for analysing and predicting commodity prices across Indian mandis, built on 26 years of AGMARKNET data. A stacking ensemble of Random Forest, XGBoost and LightGBM over 24 engineered features (lags, rolling statistics, target encoding) with a time-aware train/test split, 90% confidence intervals and SHAP explanations, in a seven-tab Gradio dashboard.",
    tech: ["Python", "XGBoost", "LightGBM", "SHAP", "Gradio", "Plotly"],
    github: "https://github.com/ak-rahul/KrishiSight",
    featured: false,
  },
  {
    id: 4,
    title: "Kanban Task Manager",
    description: "Real-time Kanban boards with authentication, built on Next.js and Supabase",
    longDescription:
      "A SaaS-style Kanban app with drag-and-drop powered by dnd-kit, multiple boards with custom icons and colors, real-time updates through Supabase Realtime with optimistic UI, and full authentication including password management and account deletion. Dark mode throughout.",
    tech: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS", "shadcn/ui", "dnd-kit"],
    github: "https://github.com/ak-rahul/kanban-task-manager",
    featured: false,
  },
  {
    id: 6,
    title: "Steganography Project",
    description: "Image steganography desktop app with AES-256 and built-in steganalysis",
    longDescription:
      "A PyQt6 desktop app with a Windows 11 Fluent design for hiding messages in images, using three algorithms (LSB, PVD and histogram-preserving LSB-Match) and AES-256 encryption with PBKDF2 key derivation. Includes built-in steganalysis (chi-square, bit-pattern and entropy analysis), PSNR quality metrics, a capacity calculator and multi-threaded batch processing.",
    tech: ["Python", "PyQt6", "AES-256", "NumPy", "SciPy"],
    github: "https://github.com/ak-rahul/Steganography-Project",
    featured: false,
  },
  {
    id: 8,
    title: "Vehicle Service Simulator",
    description: "Simulation of vehicle service center operations",
    longDescription:
      "Models a vehicle service center to study queueing and resource allocation, with a command-line interface and a web dashboard for the results.",
    tech: ["Python", "Simulation", "Web Dashboard", "Data Analytics", "CLI"],
    github: "https://github.com/ak-rahul/vehicle-service-sim",
    featured: false,
  },
  {
    id: 3,
    title: "CloudCampus",
    description: "Campus network management platform",
    longDescription:
      "A platform for managing campus (or enterprise) networks, with user management, resource monitoring and cloud-based administration tools.",
    tech: ["React", "Node.js", "Cloud Services", "REST APIs"],
    github: "https://github.com/ak-rahul/CloudCampus",
    featured: false,
  },
  {
    id: 9,
    title: "AEO Diagnostic",
    description: "AI search visibility report card for e-commerce brands",
    longDescription:
      "Shows Amazon sellers and DTC brands how visible they are in AI search. Queries GPT-4o, Claude and Gemini through OpenRouter, scores brand mentions with fuzzy matching, and uses Claude for gap analysis of what top-ranked brands do differently. FastAPI backend with rate limiting and PDF/CSV export; React dashboard with an interactive leaderboard.",
    tech: ["Python", "FastAPI", "OpenRouter", "React", "Vite", "Recharts"],
    github: "https://github.com/ak-rahul/aeo-diagnostic",
    featured: false,
  },
] satisfies Project[];
