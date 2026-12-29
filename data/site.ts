export const SITE = {
  name: "Charan Tej",
  fullName: "Devanapally Charan Tej",
  domain: "charantej.dev",
  url: "https://charantej.dev",
  positioning: "AI Engineer · Full-Stack Developer · Product Builder",
  headline: "Building causal AI systems, resilient products, and full-stack software.",
  email: "devanapallycharantej@gmail.com",
  github: "https://github.com/charan-143",
  githubHandle: "charan-143",
  linkedin: "https://www.linkedin.com/in/charan-tej-devanapally/",
  location: "India",
  availability: "Open to AI Engineer, Full-Stack Developer, and Product Engineering roles.",
} as const;

export const NAV_LINKS = [
  { href: "/projects", label: "Projects" },
  { href: "/writing", label: "Writing" },
  { href: "/about", label: "About" },
  { href: "/resume", label: "Resume" },
  { href: "/contact", label: "Contact" },
] as const;

export const CAPABILITIES = [
  {
    id: "ai-ml",
    index: "01",
    title: "AI & Machine Learning",
    summary:
      "Causal inference, uplift modeling, imbalanced risk classification, calibration, and fairness-audited evaluation pipelines.",
    stack: ["Python", "scikit-learn", "LightGBM", "XGBoost", "TreeSHAP", "PyTorch"],
  },
  {
    id: "llm-agents",
    index: "02",
    title: "Generative AI & Agentic Systems",
    summary:
      "Hybrid BM25 + dense/TF-IDF retrieval, reciprocal-rank fusion, citation-grounded synthesis, and reproducible offline RAG evaluation.",
    stack: ["OpenAI API", "Hybrid RAG", "Reciprocal-Rank Fusion", "Recall@k / nDCG", "Agent Workflows"],
  },
  {
    id: "fullstack",
    index: "03",
    title: "Full-Stack Product Engineering",
    summary:
      "End-to-end web applications with type-safe APIs, role-based access control, relational schemas, and accessible editorial interfaces.",
    stack: ["Next.js", "TypeScript", "React", "FastAPI", "PostgreSQL", "Tailwind CSS"],
  },
  {
    id: "systems",
    index: "04",
    title: "Offline-First & Resilient Systems",
    summary:
      "Zero-grid peer-to-peer protocols, binary packet codecs, battery-aware duty cycling, and edge-first state synchronization.",
    stack: ["BLE 5.0", "Acoustic TDoA", "Micro-PWA", "Binary Codecs", "SQLite / Edge State"],
  },
] as const;

export const JOURNEY = [
  {
    period: "2024 — Present",
    title: "AI & Full-Stack Systems Builder",
    organization: "Independent Engineering & Research",
    detail:
      "Designing and shipping open-source research engines and product prototypes spanning fraud risk modeling (FraudShield), hybrid RAG education (EcoScholar), offline disaster mesh protocols (Setu), causal marketing attribution (IncrementIQ), and event commerce architecture (Utsav).",
  },
  {
    period: "2025 — 2026",
    title: "Technical Writing & Open Evaluation",
    organization: "Engineering Journal & LinkedIn",
    detail:
      "Publishing reproducible engineering case studies focused on temporal leakage prevention, customer-friction cost curves, retrieval evaluation, and honest reporting of system boundaries.",
  },
  {
    period: "Education",
    title: "Computer Science & Engineering",
    organization: "Undergraduate Studies",
    detail:
      "Focused on machine learning, distributed systems, algorithms, and human-centered software engineering.",
  },
] as const;
