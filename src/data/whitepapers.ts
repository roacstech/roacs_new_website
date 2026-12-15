export interface WhitepaperChapter {
  num: string;
  title: string;
  summary: string;
  paragraphs: string[];
  checklist: string[];
}

export interface WhitepaperItem {
  code: string;
  slug: string;
  category: string;
  title: string;
  subtitle: string;
  pages: string;
  readTime: string;
  edition: string;
  theme: "navy" | "paper" | "crimson" | "slate";
  abstract: string;
  audience: string[];
  highlights: { label: string; value: string }[];
  chapters: WhitepaperChapter[];
}

export const whitepapersData: WhitepaperItem[] = [
  {
    code: "WP-01",
    slug: "enterprise-rag-private-llm-architecture",
    category: "AI & LLMs",
    title: "Enterprise RAG & Private LLM Reference Architecture",
    subtitle: "Security boundaries, hybrid retrieval, RBAC & evaluation for production copilots",
    pages: "28 pages",
    readTime: "18 min read",
    edition: "2026 Edition",
    theme: "navy",
    abstract:
      "A comprehensive engineering blueprint for deploying private, permission-aware large language model assistants over internal SOPs, contracts, and relational databases without exposing proprietary data to public endpoints.",
    audience: ["CTOs & AI Leads", "Platform Architects", "Security & Compliance"],
    highlights: [
      { label: "Data Residency", value: "VPC / On-Prem" },
      { label: "Retrieval Mode", value: "Hybrid BM25 + Vector" },
      { label: "Grounding", value: "Page-Level Citations" },
    ],
    chapters: [
      {
        num: "01",
        title: "Trust Boundaries & Deployment Topology",
        summary: "Isolating inference, embeddings, and vector storage inside a single private network perimeter.",
        paragraphs: [
          "Enterprise AI deployments fail security reviews when retrieval pipelines bypass existing identity controls or forward raw document text to third-party APIs without data processing guarantees.",
          "A resilient topology places the API gateway, ingestion workers, vector store, and model runtime inside your private VPC or on-premise GPU cluster, enforcing mutual TLS and centralized secret rotation.",
        ],
        checklist: [
          "Zero external retention via private endpoints or self-hosted open-weight models.",
          "Encrypt document blobs, chunks, and audit logs at rest using KMS-managed keys.",
          "Separate ingestion service credentials from read-only query credentials.",
        ],
      },
      {
        num: "02",
        title: "Hybrid Indexing & Permission-Filtered Retrieval",
        summary: "Combining lexical precision with semantic recall under strict document-level RBAC.",
        paragraphs: [
          "Dense embeddings alone miss exact SKU codes, legal clause IDs, and internal acronyms. Pairing full-text search with vector similarity and reranking consistently boosts retrieval accuracy by 25–40%.",
          "Crucially, SSO group ACL filters must run inside the database WHERE clause before candidate chunks are ranked or passed into the prompt context window.",
        ],
        checklist: [
          "Use structure-aware chunking to preserve tables, headings, and numbered SOPs.",
          "Filter by user ACL groups at query time—never rely on system-prompt instructions.",
          "Version-stamp chunks so superseded policy documents are retired automatically.",
        ],
      },
      {
        num: "03",
        title: "Continuous Evaluation & Observability",
        summary: "Measuring faithfulness, citation accuracy, and latency regressions before every release.",
        paragraphs: [
          "Treat prompts, chunking strategies, and rerankers like versioned code. Maintain a curated golden dataset of 100–200 real enterprise questions and score every pull request for retrieval recall and grounded answers.",
        ],
        checklist: [
          "Track citation-to-claim match rate and abstention accuracy on out-of-scope queries.",
          "Alert on p95 time-to-first-token regressions and token-cost spikes per department.",
          "Log prompt hashes and retrieved chunk IDs for full compliance traceability.",
        ],
      },
    ],
  },
  {
    code: "WP-02",
    slug: "legacy-modernization-zero-downtime-blueprint",
    category: "Modernization",
    title: "Legacy Modernization & Zero-Downtime Migration Blueprint",
    subtitle: "Incremental strangler-fig execution, dual-write safety & cost modeling",
    pages: "24 pages",
    readTime: "15 min read",
    edition: "2026 Edition",
    theme: "paper",
    abstract:
      "How engineering leaders retire aging monoliths and brittle ERP dependencies in predictable phases—shipping measurable value every quarter without risking a high-stakes big-bang cutover.",
    audience: ["VPs of Engineering", "Enterprise Architects", "Operations Directors"],
    highlights: [
      { label: "Migration Pattern", value: "Strangler-Fig" },
      { label: "Target Cutover", value: "Zero Downtime" },
      { label: "Risk Control", value: "Dual-Read Shadowing" },
    ],
    chapters: [
      {
        num: "01",
        title: "Auditing Domain Boundaries & Coupling",
        summary: "Mapping hidden database dependencies before writing a single line of replacement code.",
        paragraphs: [
          "Most failed rewrites underestimate shared-table coupling inside legacy systems. Start by mapping read/write paths, batch jobs, and external webhooks to isolate high-value, low-coupling seams first.",
        ],
        checklist: [
          "Rank modules by business change frequency, incident rate, and operational cost.",
          "Establish automated contract tests around existing legacy API and report outputs.",
          "Freeze schema drift with explicit ownership across legacy and modern teams.",
        ],
      },
      {
        num: "02",
        title: "Incremental Routing & Shadow Traffic",
        summary: "Shifting traffic safely behind an API edge proxy with instant fallback controls.",
        paragraphs: [
          "Introduce a routing layer in front of the monolith so individual endpoints migrate independently. Mirror read traffic to the new service and compare payload diffs continuously before flipping production writes.",
        ],
        checklist: [
          "Keep feature-flagged rollback paths warm for at least 14 days post-cutover.",
          "Reconcile dual-written ledgers asynchronously with automated discrepancy alerts.",
          "Decommission retired legacy code promptly to eliminate parallel maintenance cost.",
        ],
      },
    ],
  },
  {
    code: "WP-03",
    slug: "production-devops-cicd-cloud-governance",
    category: "Cloud & DevOps",
    title: "Production DevOps, CI/CD & Cloud Governance Playbook",
    subtitle: "Immutable builds, Kubernetes hardening, IaC standards & FinOps guardrails",
    pages: "32 pages",
    readTime: "20 min read",
    edition: "2026 Edition",
    theme: "crimson",
    abstract:
      "A practical reference standard for accelerating release frequency while tightening security posture, multi-environment reliability, and cloud unit economics across growing engineering organizations.",
    audience: ["DevOps & SRE Leads", "Cloud Architects", "Security Engineers"],
    highlights: [
      { label: "Supply Chain", value: "OIDC + Signed Digests" },
      { label: "Release Strategy", value: "Canary & Auto-Rollback" },
      { label: "Cost Control", value: "Automated FinOps" },
    ],
    chapters: [
      {
        num: "01",
        title: "Immutable Release Pipelines",
        summary: "Eliminating environment drift by promoting signed SHA-256 digests from dev to prod.",
        paragraphs: [
          "Rebuilding images per environment introduces invisible drift. Compile, test, scan for CVEs, generate an SBOM, and sign once—then promote the exact same digest across every cluster.",
        ],
        checklist: [
          "Replace static cloud access keys with short-lived OIDC workload federation.",
          "Enforce branch protections, automated security gates, and pinned base images.",
          "Decouple backward-compatible database migrations from app container rollouts.",
        ],
      },
      {
        num: "02",
        title: "Observability, SLOs & FinOps Discipline",
        summary: "Connecting deployment health directly to error budgets and resource efficiency.",
        paragraphs: [
          "Every production service should declare explicit availability and p95 latency SLOs, paired with automated canary rollback triggers and right-sizing recommendations to curb idle cloud spend.",
        ],
        checklist: [
          "Instrument distributed traces, structured JSON logs, and golden-signal metrics.",
          "Tag all cloud resources by team, service, and environment via Terraform modules.",
          "Schedule automated shutdowns for non-production clusters outside working hours.",
        ],
      },
    ],
  },
  {
    code: "WP-04",
    slug: "ai-computer-vision-industrial-safety",
    category: "Computer Vision",
    title: "AI Computer Vision for Industrial Safety & Compliance",
    subtitle: "Edge hardware sizing, RTSP stream pipelines, false-positive control & audit logs",
    pages: "22 pages",
    readTime: "14 min read",
    edition: "2026 Edition",
    theme: "slate",
    abstract:
      "An operational guide for EHS leaders and industrial IT teams deploying real-time PPE detection and restricted-zone monitoring over existing CCTV infrastructure with sub-45ms edge inference.",
    audience: ["EHS & Plant Leaders", "Edge AI Engineers", "Industrial IT Teams"],
    highlights: [
      { label: "Inference Latency", value: "< 45ms Edge GPU" },
      { label: "Video Pipeline", value: "On-Prem RTSP LAN" },
      { label: "Compliance", value: "Timestamped Audits" },
    ],
    chapters: [
      {
        num: "01",
        title: "Edge Compute vs. Cloud Streaming",
        summary: "Keeping heavy HD video feeds local while shipping lightweight incident events upstream.",
        paragraphs: [
          "Streaming dozens of continuous HD cameras to the cloud saturates plant uplinks and collapses during brief ISP outages. Running INT8-quantized models on compact on-premise edge nodes ensures continuous safety coverage.",
        ],
        checklist: [
          "Size edge GPU memory based on concurrent RTSP decode + inference batch count.",
          "Buffer short pre/post event clips locally before uploading alert evidence.",
          "Monitor camera health, lens obstruction, and frame drop rates automatically.",
        ],
      },
      {
        num: "02",
        title: "Reducing Alert Fatigue on the Floor",
        summary: "Temporal smoothing, tracking IDs, and zone-aware rule engines that earn supervisor trust.",
        paragraphs: [
          "Safety systems succeed when every alert reflects a genuine risk. Multi-frame debouncing, per-person cooldown timers, and site-specific calibration cut nuisance alerts drastically.",
        ],
        checklist: [
          "Require N consecutive violation frames before firing an operational alert.",
          "Define restricted-zone polygons independently from PPE detection classes.",
          "Review weekly low-confidence crops to adapt models to real lighting shifts.",
        ],
      },
    ],
  },
];

export function getWhitepaperBySlug(slug: string): WhitepaperItem | undefined {
  return whitepapersData.find((wp) => wp.slug === slug);
}
