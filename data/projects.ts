export type ProjectStatus =
  | "Research Engine"
  | "Prototype"
  | "Ongoing Development"
  | "Architecture & Specification";

export interface ProjectLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface ProjectCaseStudy {
  slug: string;
  name: string;
  shortTitle: string;
  tagline: string;
  status: ProjectStatus;
  category: string;
  year: string;
  role: string;
  featured: boolean;
  summary: string;
  problem: string;
  solution: string;
  architecture: {
    overview: string;
    layers: { name: string; detail: string }[];
  };
  technologies: string[];
  personalContributions: string[];
  engineeringDecisions: { title: string; rationale: string }[];
  challenges: string[];
  evaluation: {
    note: string;
    findings: string[];
  };
  limitations: string[];
  links: ProjectLink[];
}

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: "incrementiq",
    name: "IncrementIQ",
    shortTitle: "IncrementIQ",
    tagline: "Causal AI for Marketing Optimization",
    status: "Architecture & Specification",
    category: "Causal ML & Decision Intelligence",
    year: "2026",
    role: "Creator · ML Systems & Product Architect",
    featured: true,
    summary:
      "A causal inference and incrementality modeling system designed to separate true incremental marketing lift from organic baseline conversions and correlation-heavy attribution.",
    problem:
      "Standard multi-touch attribution rewards channels that capture already-converted users rather than channels that cause incremental demand. Marketing teams over-allocate budget to high-intent retargeting while under-investing in genuinely causal touchpoints.",
    solution:
      "IncrementIQ models Conditional Average Treatment Effects (CATE) and uplift curves using double machine learning and meta-learner baselines, pairing counterfactual lift estimates with budget-allocation constraints and sensitivity checks.",
    architecture: {
      overview:
        "Modular causal pipeline separating exposure logging, propensity estimation, heterogeneous treatment effect modeling, and constrained budget optimization.",
      layers: [
        {
          name: "Treatment & Confounder Store",
          detail:
            "Time-aligned feature snapshots ensuring pre-treatment covariates are strictly separated from post-exposure outcomes to prevent leakage.",
        },
        {
          name: "Causal Estimator Core",
          detail:
            "T-Learner, X-Learner, and Double Machine Learning (DML) estimators with cross-fitted nuisance models for propensity and outcome.",
        },
        {
          name: "Policy & Budget Simulator",
          detail:
            "Qini / uplift curve evaluation and diminishing-returns optimizer for channel-level spend reallocation.",
        },
      ],
    },
    technologies: [
      "Python",
      "Causal Inference (DML / Uplift)",
      "scikit-learn",
      "LightGBM",
      "TypeScript",
      "Next.js",
    ],
    personalContributions: [
      "Defined the end-to-end causal problem formulation, leakage-free feature timing contract, and estimator comparison framework.",
      "Designed the Qini-curve and policy-value evaluation workflow for comparing uplift models against naive propensity targeting.",
      "Authored the system specification and interactive scenario explorer architecture.",
    ],
    engineeringDecisions: [
      {
        title: "Cross-fitted Double ML over naive uplift trees",
        rationale:
          "Separating nuisance estimation from treatment-effect estimation reduces regularization bias in high-dimensional confounder spaces.",
      },
      {
        title: "Explicit positivity & overlap diagnostics",
        rationale:
          "Budget recommendations are gated on propensity overlap checks rather than extrapolating into unsupported spend regimes.",
      },
    ],
    challenges: [
      "Unobserved confounding in observational campaign logs cannot be eliminated without randomized holdouts or natural experiments.",
      "Communicating confidence intervals and counterfactual uncertainty to non-technical stakeholders without false precision.",
    ],
    evaluation: {
      note: "Status: Architecture & Specification. No production campaign lift or live customer ROI numbers are claimed.",
      findings: [
        "Evaluation protocol centers on Qini coefficient, AUUC (Area Under Uplift Curve), and placebo-treatment refutation tests on synthetic and benchmark datasets.",
        "Live validation requires randomized geo-lift or ghost-bid holdout experiments.",
      ],
    },
    limitations: [
      "Not yet deployed against live production ad-platform spend.",
      "Observational estimates remain sensitive to unmeasured external shocks (seasonality, competitor pricing).",
    ],
    links: [
      {
        label: "Related Article: Causal Uplift vs Attribution",
        href: "/writing/causal-uplift-over-attribution",
      },
    ],
  },
  {
    slug: "fraudshield",
    name: "FraudShield",
    shortTitle: "FraudShield",
    tagline: "Intelligent Fraud Risk Engine",
    status: "Research Engine",
    category: "Applied ML & Risk Engineering",
    year: "2026",
    role: "Creator · ML & Full-Stack Engineer",
    featured: true,
    summary:
      "An executable fraud risk research engine featuring eight model families, temporal split benchmarks, customer-friction policy analysis, fairness audits, and an interactive stakeholder dashboard.",
    problem:
      "Fraud detection benchmarks routinely optimize raw ROC-AUC on randomly shuffled splits, hiding temporal drift, review-queue capacity limits, and the real cost of false-positive customer friction.",
    solution:
      "FraudShield evaluates eight model families under strict temporal splits, pairs probabilities with review-budget and cost-assumption sliders, and includes an assurance extension with synthetic account-opening fairness audits and TreeSHAP explanations.",
    architecture: {
      overview:
        "Reproducible Python training and evaluation pipeline emitting locked run artifacts, paired with a local inference API and self-contained stakeholder evidence dashboard.",
      layers: [
        {
          name: "Training & Benchmark Engine",
          detail:
            "Evaluates prevalence baseline, logistic regression, random forest, Extra Trees, histogram boosting, isolation forest, LightGBM, and XGBoost on temporal splits.",
        },
        {
          name: "Assurance & Fairness Layer",
          detail:
            "Separate synthetic 8-month BAF account-opening study with age-group error-rate audits, named-feature TreeSHAP explanations, and label-maturity checks.",
        },
        {
          name: "Stakeholder Dashboard & CLI",
          detail:
            "Local Python server and CLI (`run.py score`) for batch CSV scoring, precision-recall/calibration inspection, and append-only research dispositions.",
        },
      ],
    },
    technologies: [
      "Python",
      "LightGBM",
      "XGBoost",
      "scikit-learn",
      "TreeSHAP",
      "pytest",
      "HTML/JS Dashboard",
    ],
    personalContributions: [
      "Built the end-to-end training, calibration, and temporal benchmarking pipeline across eight model families.",
      "Designed the customer-friction vs. fraud-capture policy simulator tied to review-queue budgets.",
      "Implemented the BAF synthetic assurance extension, data contracts, and append-only disposition audit trail.",
    ],
    engineeringDecisions: [
      {
        title: "Strict temporal splits over k-fold random CV",
        rationale:
          "Random splits leak future transaction patterns into past folds and artificially inflate precision-recall metrics.",
      },
      {
        title: "Dataset-fingerprint-bound dispositions",
        rationale:
          "Research review records bind to the exact dataset fingerprint and measured run so evidence cannot be silently mixed across runs.",
      },
    ],
    challenges: [
      "Extreme class imbalance (~0.17% positive rate in ULB card data) makes accuracy meaningless and requires careful PR-AUC and calibration tracking.",
      "Separating 2013 anonymized PCA card evidence from synthetic account-opening studies without overclaiming real-world generalizability.",
    ],
    evaluation: {
      note: "Status: Open-Source Research Engine. Measured on public anonymized ULB/Worldline card data and synthetic BAF benchmarks—not live payment traffic.",
      findings: [
        "Reproducible precision-recall, ROC, calibration, and AP uncertainty curves generated per run in `artifacts/run.json`.",
        "Explicitly distinguishes retrospective research dispositions from live payment blocking.",
      ],
    },
    limitations: [
      "Trained on historical anonymized PCA features (`V1`–`V28`) and synthetic BAF data; not transferable as-is to arbitrary production schemas.",
      "Does not execute live payment declines or establish criminal intent.",
    ],
    links: [
      {
        label: "GitHub Repository",
        href: "https://github.com/charan-143/FraudShield",
        external: true,
      },
      {
        label: "LinkedIn Article",
        href: "https://www.linkedin.com/pulse/fraudshield-finding-trade-off-between-fraud-capture-charan-tej-xu6rf",
        external: true,
      },
    ],
  },
  {
    slug: "utsav",
    name: "Utsav",
    shortTitle: "Utsav",
    tagline: "Trust-First Event Commerce & Execution OS",
    status: "Ongoing Development",
    category: "Product Engineering & Marketplace Systems",
    year: "2026",
    role: "Founder & Product Architect",
    featured: true,
    summary:
      "A trust-first event commerce and execution operating system designed to bring milestone verification, vendor accountability, and structured run-of-show workflows to fragmented local event markets.",
    problem:
      "High-stakes personal and institutional events rely on informal WhatsApp agreements, opaque advance payments, and uncoordinated vendor schedules—leading to last-minute cancellations and zero execution visibility.",
    solution:
      "Utsav structures event delivery around verified vendor milestones, escrow-style payment gating, and a shared execution timeline so hosts and vendors operate from a single source of truth.",
    architecture: {
      overview:
        "State-machine-driven commerce and execution platform modeling bookings, milestone proofs, dispute states, and day-of-event runbooks.",
      layers: [
        {
          name: "Booking & Milestone State Machine",
          detail:
            "Deterministic lifecycle transitions from quote -> deposit -> pre-event readiness check -> day-of check-in -> settlement.",
        },
        {
          name: "Trust & Verification Ledger",
          detail:
            "Immutable audit log of scope changes, deliverable confirmations, and timestamped vendor check-ins.",
        },
        {
          name: "Host & Vendor Execution Surfaces",
          detail:
            "Role-specific Next.js workspaces for timeline coordination, checklist sign-offs, and payment release tracking.",
        },
      ],
    },
    technologies: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Prisma / SQL",
      "Tailwind CSS",
      "State Machines",
    ],
    personalContributions: [
      "Conducted domain workflow mapping for multi-vendor event execution and failure modes.",
      "Designed the milestone-gated commerce state machine and trust-verification data model.",
      "Building the full-stack application architecture and host/vendor interfaces.",
    ],
    engineeringDecisions: [
      {
        title: "Milestone-gated execution over simple directory listing",
        rationale:
          "Discovery alone does not solve event anxiety; reliability comes from structured pre-event readiness and accountable handoffs.",
      },
      {
        title: "Explicit state transitions with audit trail",
        rationale:
          "Every scope modification or schedule shift is recorded with actor and timestamp to prevent he-said/she-said disputes.",
      },
    ],
    challenges: [
      "Designing low-friction mobile check-in flows for field vendors who operate primarily on phones during live setups.",
      "Balancing strict payment-release rules with the flexibility real-world events require.",
    ],
    evaluation: {
      note: "Status: Ongoing Development. Currently in product architecture and active build phase; no live GMV or user metrics are claimed.",
      findings: [
        "Core domain model and state transitions validated against common multi-vendor failure scenarios.",
        "Pilot onboarding and live transaction metrics will be tracked only after controlled beta launch.",
      ],
    },
    limitations: [
      "Not yet publicly launched; payment escrow integration requires regulatory/partner onboarding.",
      "Vendor supply density is market-dependent.",
    ],
    links: [
      {
        label: "Related Article: Designing Trust-First Marketplaces",
        href: "/writing/trust-first-event-commerce",
      },
    ],
  },
  {
    slug: "ecoscholar",
    name: "EcoScholar",
    shortTitle: "EcoScholar",
    tagline: "AI-Powered Sustainability Education & Hybrid RAG",
    status: "Prototype",
    category: "Generative AI & Full-Stack",
    year: "2026",
    role: "Creator · Full-Stack & RAG Engineer",
    featured: false,
    summary:
      "A sustainability learning platform built with Next.js, FastAPI, PostgreSQL, and scikit-learn—combining structured modules, RBAC, hybrid TF-IDF + BM25 retrieval, citation-validated LLM synthesis, and offline RAG benchmarks.",
    problem:
      "Sustainability education tools often hallucinate climate statistics or present disconnected articles without structured progression, source provenance, or measurable retrieval quality.",
    solution:
      "EcoScholar pairs four curated learning modules with a hybrid retriever (TF-IDF + BM25 via reciprocal-rank fusion), optional OpenAI synthesis with strict source-label validation and evidence-only fallback, and an environmental dataset catalog.",
    architecture: {
      overview:
        "Decoupled Next.js frontend and FastAPI backend backed by PostgreSQL, Argon2/JWT authentication, and a reproducible offline evaluation harness.",
      layers: [
        {
          name: "Next.js App & RBAC Client",
          detail:
            "Interactive learning modules (climate, clean energy, biodiversity, circular economy), quizzes, and dataset explorer.",
        },
        {
          name: "FastAPI + Hybrid RAG Core",
          detail:
            "Combines TF-IDF and BM25 with reciprocal-rank fusion, curated primary sources (IPCC, UNEP, IEA, IPBES, FAO, World Bank, OWID), and evidence-only fallback.",
        },
        {
          name: "Evaluation Harness",
          detail:
            "Offline Recall@k, MRR, and nDCG@k evaluation over `rag_queries.json` plus in-process latency benchmarking.",
        },
      ],
    },
    technologies: [
      "Next.js",
      "FastAPI",
      "PostgreSQL",
      "scikit-learn",
      "BM25 / TF-IDF",
      "Argon2 / JWT",
      "Docker Compose",
    ],
    personalContributions: [
      "Architected and implemented the Next.js frontend, FastAPI backend, PostgreSQL schema, and Alembic migrations.",
      "Built the hybrid TF-IDF + BM25 retriever with reciprocal-rank fusion and citation-label verification.",
      "Created the offline evaluation suite (`metrics.py`, `benchmark.py`) and CI test coverage.",
    ],
    engineeringDecisions: [
      {
        title: "Evidence-only fallback when LLM synthesis is unavailable or unverified",
        rationale:
          "Ensures learners never receive ungrounded claims if an external LLM key is absent or output fails source-label checks.",
      },
      {
        title: "Hybrid lexical + TF-IDF retrieval before dense embeddings",
        rationale:
          "Provides fast, deterministic, zero-GPU-cost retrieval with transparent ranking signals and sub-3ms in-process latency.",
      },
    ],
    challenges: [
      "Preventing source-label drift when synthesizing across multiple institutional climate reports.",
      "Keeping live dataset previews bounded and allowlisted so external CSV/API endpoints cannot be abused.",
    ],
    evaluation: {
      note: "Status: Working Prototype with CI-verified offline retrieval metrics (small 8-query benchmark, not production user outcomes).",
      findings: [
        "Offline hybrid retriever benchmark on `rag_queries.json`: Recall@5 = 0.9375, MRR = 0.7812, nDCG@5 = 0.8061.",
        "In-process CI latency benchmark (80 calls): median 2.068 ms, p95 2.198 ms (excludes network, DB, and LLM time).",
      ],
    },
    limitations: [
      "Environmental dataset catalog fetches bounded live previews rather than storing full normalized raw datasets.",
      "Offline RAG benchmark is a small hand-labeled set (8 queries) and does not measure long-term learner retention.",
    ],
    links: [
      {
        label: "GitHub Repository",
        href: "https://github.com/charan-143/EcoScholar",
        external: true,
      },
    ],
  },
  {
    slug: "practix-dentara",
    name: "Practix / Dentara",
    shortTitle: "Practix / Dentara",
    tagline: "Clinical Technology & AI Workflows",
    status: "Prototype",
    category: "Healthcare Workflows & Applied AI",
    year: "2026",
    role: "Product & Systems Engineer",
    featured: false,
    summary:
      "A clinical workflow and dental practice intelligence prototype focused on structured patient intake, appointment triage, SOAP/clinical note assistance, and human-in-the-loop review.",
    problem:
      "Small and mid-sized dental and outpatient clinics spend disproportionate clinician time on repetitive intake transcription, follow-up scheduling, and fragmented patient histories.",
    solution:
      "Practix / Dentara streamlines intake-to-chairside workflows with structured clinical templates, AI-assisted note drafting gated behind explicit clinician sign-off, and clear separation between administrative automation and medical judgment.",
    architecture: {
      overview:
        "Role-separated clinical workspace with structured intake schemas, human-reviewed AI drafting, and audit-logged record updates.",
      layers: [
        {
          name: "Intake & Triage Layer",
          detail:
            "Structured symptom, allergy, and history capture with validation before chart entry.",
        },
        {
          name: "Clinician-in-the-Loop AI Assistant",
          detail:
            "Drafts structured visit summaries and patient-friendly post-care instructions that require explicit practitioner approval.",
        },
        {
          name: "Practice Operations & Scheduling",
          detail:
            "Chair utilization, follow-up reminders, and treatment-plan status tracking.",
        },
      ],
    },
    technologies: [
      "Next.js",
      "TypeScript",
      "React",
      "Structured LLM Outputs",
      "PostgreSQL",
      "Tailwind CSS",
    ],
    personalContributions: [
      "Designed the clinical intake data model and human-in-the-loop approval UX.",
      "Built structured prompt schemas and validation guards for draft clinical summaries.",
      "Prototyped the chairside and front-desk operational views.",
    ],
    engineeringDecisions: [
      {
        title: "Zero autonomous clinical decisions",
        rationale:
          "AI outputs are strictly labeled as drafts requiring practitioner review and never auto-commit to patient records.",
      },
      {
        title: "Structured schema extraction over free-form chat",
        rationale:
          "Clinicians scan structured fields (chief complaint, contraindications, follow-up) far faster than prose paragraphs.",
      },
    ],
    challenges: [
      "Designing interfaces usable under 30-second chairside time constraints.",
      "Enforcing strict PII/PHI handling boundaries and auditability in prototype environments.",
    ],
    evaluation: {
      note: "Status: Prototype. Not deployed in a live clinical setting and not a certified medical device.",
      findings: [
        "Workflow and UI validated against simulated dental intake and follow-up scenarios.",
        "No clinical efficacy or HIPAA/DPDP production compliance certification is claimed.",
      ],
    },
    limitations: [
      "Prototype status: requires formal healthcare compliance review, EHR integration, and clinical pilot before real patient use.",
    ],
    links: [
      {
        label: "Contact for Architecture Walkthrough",
        href: "/contact",
      },
    ],
  },
  {
    slug: "setu",
    name: "Setu",
    shortTitle: "Setu",
    tagline: "Offline-First Zero-Grid Disaster Communication System",
    status: "Prototype",
    category: "Distributed Systems & Edge Resilience",
    year: "2026",
    role: "Creator · Systems & Protocol Architect",
    featured: false,
    summary:
      "A 100% zero-hardware-cost, offline-first disaster mesh and triage architecture enabling phone-to-phone SOS broadcast, seismic tap decoding, and captive-portal PWA distribution when 95% of telecom infrastructure is down.",
    problem:
      "When earthquakes or floods destroy cell towers and power grids, survivors cannot reach responders, battery drains within hours of continuous radio scanning, and 99% of victims do not have a specialized emergency app pre-installed.",
    solution:
      "Setu combines BLE 5.0 advertising, 18.5–20 kHz ultrasonic chirps, a 120-byte binary triage packet codec, kinetic/light-gated Cryo-Sleep duty cycling, non-vocal SAR-Tap seismic decoding, and an embedded zero-CDN Micro-PWA served over an open Wi-Fi captive portal.",
    architecture: {
      overview:
        "Serverless peer-to-peer edge architecture spanning survivor devices, responder mules, and local triage dispatch.",
      layers: [
        {
          name: "Transport & Non-Vocal Codec",
          detail:
            "BLE 5.0 / ultrasonic packet relay, 120-byte binary bitmask encoder, and SAR-Tap accelerometer + microphone distress decoder.",
        },
        {
          name: "Power & Survival Core",
          detail:
            "Cryo-Sleep Manager (`cryo_sleep_manager.py`) using kinetic & ambient-light gating to stretch low battery reserves.",
        },
        {
          name: "Zero-Install Captive Portal & Triage",
          detail:
            "Open Wi-Fi AP + DNS hijacker serving an embedded offline Micro-PWA, paired with a Golden-Hour vitality decay dispatch engine.",
        },
      ],
    },
    technologies: [
      "Python",
      "BLE 5.0",
      "Ultrasonic / Acoustic TDoA",
      "Offline Micro-PWA",
      "120B Binary Protocol",
      "GCC-PHAT Signal Processing",
    ],
    personalContributions: [
      "Designed the zero-grid peer-to-peer architecture, 120-byte binary packet layout, and captive-portal Micro-PWA delivery model.",
      "Implemented the Cryo-Sleep duty-cycling, SAR-Tap seismic codec, Golden-Hour vitality decay engine, and acoustic TDoA triangulator modules.",
    ],
    engineeringDecisions: [
      {
        title: "120-byte binary bitmask over JSON",
        rationale:
          "Fits within constrained BLE advertising / acoustic payload budgets without fragmentation overhead.",
      },
      {
        title: "Captive-portal Micro-PWA over app-store dependency",
        rationale:
          "Bystanders without pre-installed software can join the mesh from any standard mobile browser.",
      },
    ],
    challenges: [
      "Reliable acoustic and BLE propagation across dense concrete rubble and high-noise environments.",
      "OS-level background BLE and Wi-Fi hotspot restrictions on modern Android/iOS devices.",
    ],
    evaluation: {
      note: "Status: Research Prototype & Architecture Implementation. Field-scale multi-rubble trials have not been conducted.",
      findings: [
        "Core modules (`cryo_sleep_manager.py`, `sar_tap_detector.py`, `vitality_decay_engine.py`, `acoustic_tdoa_triangulator.py`, `captive_portal_server.py`) implemented and demonstrated in device-to-device tests.",
        "Theoretical battery-extension estimates and TDoA depth precision require controlled physical rubble testing for field certification.",
      ],
    },
    limitations: [
      "Not field-certified by disaster response agencies.",
      "Mobile OS background execution limits vary across Android/iOS vendors.",
    ],
    links: [
      {
        label: "GitHub Repository",
        href: "https://github.com/charan-143/setu-zero-grid-disaster-mesh",
        external: true,
      },
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): ProjectCaseStudy[] {
  return PROJECTS.filter((p) => p.featured);
}
