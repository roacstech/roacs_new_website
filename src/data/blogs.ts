export type BlogLayoutTemplate =
  | "classic"
  | "left-sidebar"
  | "wide"
  | "minimal"
  | "split-hero";

export type BlogBlock =
  | {
      id: string;
      type: "section";
      heading: string;
      headingLevel?: "h2" | "h3";
      image?: string;
      html: string;
      codeSnippet?: { label: string; code: string };
      blockWidth?: number;
      blockAlign?: "left" | "center" | "right";
    }
  | {
      id: string;
      type: "image";
      image: string;
      caption?: string;
      linkHref?: string;
      width?: "contained" | "wide";
      blockWidth?: number;
      blockAlign?: "left" | "center" | "right";
    }
  | {
      id: string;
      type: "gallery";
      heading?: string;
      columns?: 2 | 3;
      images: { image: string; caption?: string }[];
      blockWidth?: number;
      blockAlign?: "left" | "center" | "right";
    }
  | {
      id: string;
      type: "video";
      title?: string;
      url: string;
      caption?: string;
      blockWidth?: number;
      blockAlign?: "left" | "center" | "right";
    }
  | {
      id: string;
      type: "split";
      heading?: string;
      image: string;
      html: string;
      imagePosition?: "left" | "right";
      mediaWidth?: number;
      blockWidth?: number;
      blockAlign?: "left" | "center" | "right";
    }
  | {
      id: string;
      type: "columns";
      heading?: string;
      leftHtml: string;
      rightHtml: string;
      columnsHtml?: string[];
      columnsCount?: number;
      layoutMode?: "columns" | "grid";
      ratio?: string;
      gap?: string;
      boxStyle?: "plain" | "bordered" | "tinted";
      blockWidth?: number;
      blockAlign?: "left" | "center" | "right";
    }
  | {
      id: string;
      type: "checklist";
      heading?: string;
      style?: "check" | "numbered";
      items: string[];
      blockWidth?: number;
      blockAlign?: "left" | "center" | "right";
    }
  | {
      id: string;
      type: "table";
      heading?: string;
      headers: string[];
      rows: string[][];
      blockWidth?: number;
      blockAlign?: "left" | "center" | "right";
    }
  | {
      id: string;
      type: "accordion";
      heading?: string;
      items: { question: string; answer: string }[];
      blockWidth?: number;
      blockAlign?: "left" | "center" | "right";
    }
  | {
      id: string;
      type: "callout";
      title?: string;
      text: string;
      variant?: "note" | "quote" | "warning";
      blockWidth?: number;
      blockAlign?: "left" | "center" | "right";
    }
  | {
      id: string;
      type: "code";
      label: string;
      code: string;
      blockWidth?: number;
      blockAlign?: "left" | "center" | "right";
    }
  | {
      id: string;
      type: "stats";
      heading?: string;
      items: { value: string; label: string }[];
      blockWidth?: number;
      blockAlign?: "left" | "center" | "right";
    }
  | {
      id: string;
      type: "cta";
      title: string;
      description?: string;
      buttonText: string;
      buttonHref: string;
      theme?: "navy" | "crimson" | "cream";
      blockWidth?: number;
      blockAlign?: "left" | "center" | "right";
    }
  | {
      id: string;
      type: "buttons";
      align?: "left" | "center" | "right";
      items: { label: string; href: string; variant?: "primary" | "secondary" }[];
      blockWidth?: number;
      blockAlign?: "left" | "center" | "right";
    }
  | {
      id: string;
      type: "divider";
    };

export type BlogSidebarBlock =
  | {
      id: string;
      type: "toc";
      title: string;
    }
  | {
      id: string;
      type: "note";
      title?: string;
      html: string;
    }
  | {
      id: string;
      type: "image";
      image: string;
      caption?: string;
      linkHref?: string;
    }
  | {
      id: string;
      type: "links";
      title: string;
      items: { label: string; href: string }[];
    }
  | {
      id: string;
      type: "cta";
      title: string;
      description?: string;
      buttonText: string;
      buttonHref: string;
    }
  | {
      id: string;
      type: "stats";
      title?: string;
      items: { value: string; label: string }[];
    };

export interface BlogSection {
  heading: string;
  image?: string;
  html?: string;
  paragraphs: string[];
  bullets?: string[];
  codeSnippet?: {
    label: string;
    code: string;
  };
  callout?: string;
}

export interface BlogPost {
  id: string;
  num: string;
  slug: string;
  category: string;
  title: string;
  subtitle: string;
  excerpt: string;
  readTime: string;
  date: string;
  author: string;
  authorRole: string;
  image: string;
  tags: string[];
  keyTakeaways: string[];
  sections: BlogSection[];
}

export const blogPostsData: BlogPost[] = [
  {
    id: "applied-ai-private-rag",
    num: "01",
    slug: "private-enterprise-rag-copilot-architecture",
    category: "Applied AI",
    title: "Building a Private Enterprise RAG Copilot: Architecture, Chunking & RBAC",
    subtitle: "Private RAG & Enterprise LLMs",
    excerpt:
      "How to connect internal SOPs, PDFs, and SQL databases to a private LLM with citation-backed answers and strict role-based document permissions.",
    readTime: "7 min read",
    date: "Dec 2026",
    author: "Roacs AI Practice",
    authorRole: "Applied AI & Systems Engineering",
    image: "/images/blog/hero/01-applied-ai.webp",
    tags: ["RAG", "Private LLM", "RBAC", "pgvector"],
    keyTakeaways: [
      "Always filter by document-level RBAC metadata before running vector similarity ranking.",
      "Combine BM25 keyword search with dense embeddings for acronyms, SKUs, and policy codes.",
      "Require source chunk IDs in every prompt response so users can verify citations in one click.",
    ],
    sections: [
      {
        heading: "Why Naive Vector Search Fails in Production",
        paragraphs: [
          "Most internal RAG prototypes look impressive in a demo folder of ten clean PDFs. Once you ingest thousands of SharePoint policies, SOP revisions, and SQL exports, two problems appear immediately: hallucinated numbers and unauthorized data leakage.",
          "Treating retrieval as a simple top-k cosine similarity lookup ignores structure, freshness, and who is actually allowed to read each document. Production copilots treat retrieval as a governed search pipeline, not an afterthought.",
        ],
      },
      {
        heading: "Document Chunking & Hybrid Indexing",
        paragraphs: [
          "Fixed 500-token sliding windows slice tables and policy clauses right in the middle. Use structure-aware chunking that keeps headings, markdown tables, and numbered procedures intact, and attach canonical metadata (source URL, department, updated_at, and ACL group IDs) to every chunk.",
        ],
        bullets: [
          "Pair dense embeddings with full-text keyword search (BM25 / Postgres tsvector) via Reciprocal Rank Fusion.",
          "Run a lightweight cross-encoder reranker on the top 25 candidates down to the best 5–6 chunks.",
          "Version-stamp chunks so superseded SOPs are soft-deleted during incremental syncs.",
        ],
      },
      {
        heading: "Enforcing RBAC at Query Time",
        paragraphs: [
          "Never rely on a system prompt to tell an LLM not to reveal confidential content. Enforce authorization inside the database query before any chunk ever reaches the model context window.",
        ],
        codeSnippet: {
          label: "SQL — Permission-filtered hybrid retrieval",
          code: `SELECT chunk_id, doc_title, content,
       1 - (embedding <=> $1::vector) AS score
FROM knowledge_chunks
WHERE acl_groups && $2::text[]   -- user SSO group IDs
  AND is_active = true
ORDER BY embedding <=> $1::vector
LIMIT 12;`,
        },
        callout:
          "Tip: Log every retrieved chunk ID alongside the user role and prompt hash so security teams have a complete audit trail for compliance reviews.",
      },
    ],
  },
  {
    id: "edge-vision-ppe",
    num: "02",
    slug: "real-time-ai-ppe-detection-at-the-edge",
    category: "Edge Vision",
    title: "Real-Time AI PPE Detection at the Edge: Latency, RTSP & Alert Pipelines",
    subtitle: "Real-Time PPE & Safety AI",
    excerpt:
      "Turning existing plant CCTV streams into sub-45ms helmet, vest, and restricted-zone safety checks without overwhelming cloud bandwidth.",
    readTime: "6 min read",
    date: "Dec 2026",
    author: "Roacs Vision Team",
    authorRole: "Computer Vision & IoT",
    image: "/images/blog/hero/02-edge-vision.webp",
    tags: ["Computer Vision", "Edge AI", "RTSP", "Safety"],
    keyTakeaways: [
      "Run inference on-premise near the NVR to avoid streaming gigabits of raw video to the cloud.",
      "Use temporal smoothing (3–5 consecutive frames) before triggering supervisor alerts.",
      "Track restricted-zone polygons separately from PPE classes to minimize false positives.",
    ],
    sections: [
      {
        heading: "Why Processing Belongs at the Edge",
        paragraphs: [
          "A single warehouse with 32 HD cameras pushes over 120 Mbps of continuous video. Uploading raw feeds to a central cloud GPU cluster is expensive, fragile during ISP drops, and introduces unacceptable round-trip latency.",
          "Deploying quantized detection models on a compact edge server inside the plant lets existing RTSP camera feeds stay on the local LAN while sending only lightweight JSON events and cropped snapshot evidence upstream.",
        ],
      },
      {
        heading: "Building a Noise-Free Alert Pipeline",
        paragraphs: [
          "Supervisors ignore safety dashboards that cry wolf. Single-frame detection flickers whenever a worker walks behind a forklift mast or bends down below a camera angle.",
        ],
        bullets: [
          "Debounce violations across N consecutive frames inside a rolling 1.5-second window.",
          "Maintain per-person tracking IDs with a cooldown timer so the same breach alerts once, not 40 times.",
          "Capture a short 3-second pre/post clip in local ring memory for fast incident verification.",
        ],
        callout:
          "Aim for < 45ms per-frame inference on INT8-quantized models so a single edge node comfortably handles 12–16 live camera streams.",
      },
      {
        heading: "Lighting, Angles & Continuous Calibration",
        paragraphs: [
          "Factory lighting shifts dramatically between morning skylights, overhead LEDs, and loading-bay glare. Schedule weekly sampling of low-confidence edge crops to retrain against real site conditions rather than generic public datasets.",
        ],
      },
    ],
  },
  {
    id: "cloud-native-cicd",
    num: "03",
    slug: "production-cicd-pipeline-kubernetes-github-actions",
    category: "Cloud Native",
    title: "A Production CI/CD Pipeline Checklist with Kubernetes & GitHub Actions",
    subtitle: "Kubernetes & CI/CD Pipelines",
    excerpt:
      "Practical patterns for immutable builds, canary rollouts, zero-downtime migrations, and automated rollback guardrails on multi-cluster cloud setups.",
    readTime: "8 min read",
    date: "Nov 2026",
    author: "Roacs Cloud Practice",
    authorRole: "Platform & SRE Engineering",
    image: "/images/blog/hero/03-cloud-native.webp",
    tags: ["Kubernetes", "CI/CD", "GitHub Actions", "SRE"],
    keyTakeaways: [
      "Build container images once and promote the exact same immutable digest from staging to production.",
      "Always decouple backward-compatible database migrations from application rollout steps.",
      "Tie readiness probes and automated canary rollbacks directly to error-rate SLOs.",
    ],
    sections: [
      {
        heading: "Build Once, Promote by Digest",
        paragraphs: [
          "Rebuilding Docker images per environment invites subtle dependency drift. Compile, test, scan, and sign your container once on merge to main, then promote the exact SHA-256 image digest across staging and production clusters.",
        ],
        bullets: [
          "Pin base images to specific digests and run Trivy/Grype vulnerability gates in CI.",
          "Use OIDC federation between GitHub Actions and your cloud provider—zero static secrets.",
          "Publish SBOM artifacts automatically for every production release tag.",
        ],
      },
      {
        heading: "Zero-Downtime Database Migrations",
        paragraphs: [
          "Application pods roll smoothly with Kubernetes RollingUpdates, but destructive SQL migrations break older replicas still serving live traffic. Follow the expand-and-contract pattern across two releases.",
        ],
        codeSnippet: {
          label: "YAML — Safe rolling update strategy",
          code: `strategy:
  type: RollingUpdate
  rollingUpdate:
    maxUnavailable: 0
    maxSurge: 1
readinessProbe:
  httpGet:
    path: /api/health/ready
    port: 3000
  initialDelaySeconds: 5
  periodSeconds: 10`,
        },
      },
      {
        heading: "Observability & Automated Rollback",
        paragraphs: [
          "A deployment isn't finished when pods turn green. Watch 5xx ratios, p95 latency, and saturation metrics for 10 minutes post-release, and trigger an automatic rollback if burn rates cross your error budget.",
        ],
      },
    ],
  },
  {
    id: "custom-saas-multitenant",
    num: "04",
    slug: "multi-tenant-saas-database-patterns",
    category: "Custom SaaS",
    title: "Multi-Tenant SaaS Database Patterns: Shared Schema vs. Schema-per-Tenant",
    subtitle: "Multi-Tenant Web Platforms",
    excerpt:
      "Tradeoffs in tenant isolation, connection pooling, migration safety, and per-customer billing when scaling B2B web platforms past 100 organizations.",
    readTime: "6 min read",
    date: "Nov 2026",
    author: "Roacs Platform Team",
    authorRole: "SaaS Architecture",
    image: "/images/blog/hero/04-custom-saas.webp",
    tags: ["SaaS", "PostgreSQL", "RLS", "Multi-Tenancy"],
    keyTakeaways: [
      "Shared-schema with Postgres Row-Level Security (RLS) hits the best cost-to-isolation balance for most B2B SaaS products.",
      "Schema-per-tenant shines for regulated enterprise tiers that require per-customer backups or export boundaries.",
      "Always index composite keys starting with tenant_id to prevent noisy-neighbor full table scans.",
    ],
    sections: [
      {
        heading: "Choosing the Right Isolation Model",
        paragraphs: [
          "Early SaaS teams either over-engineer separate databases for every tiny workspace or skip tenant guards entirely and pray every WHERE clause is right. The three standard tiers—pooled shared schema, schema-per-tenant, and database-per-tenant—each serve a distinct growth stage.",
        ],
        bullets: [
          "Shared schema + RLS: Lowest operational overhead, effortless schema migrations, great up to thousands of tenants.",
          "Schema-per-tenant: Cleaner per-tenant restore/export, but migrations and connection pooling grow complex past 200 schemas.",
          "Database-per-tenant: Reserved for strict enterprise residency or compliance contracts.",
        ],
      },
      {
        heading: "Defense-in-Depth with Row-Level Security",
        paragraphs: [
          "PostgreSQL Row-Level Security guarantees that even if a developer forgets a tenant filter in a new endpoint, the database engine refuses to return another organization's rows.",
        ],
        codeSnippet: {
          label: "SQL — Tenant isolation policy",
          code: `ALTER TABLE invoices ENABLE ROW LEVEL SECURITY;

CREATE POLICY tenant_isolation ON invoices
  USING (tenant_id = current_setting('app.current_tenant')::uuid);`,
        },
        callout:
          "Set app.current_tenant inside a transaction-scoped SET LOCAL call so pooled connections never leak tenant context across requests.",
      },
    ],
  },
  {
    id: "web-security-zerotrust",
    num: "05",
    slug: "zero-trust-owasp-checklist-nextjs",
    category: "Web Security",
    title: "Zero-Trust & OWASP Top 10 Checklist for Modern Next.js Applications",
    subtitle: "Zero-Trust & OWASP Practices",
    excerpt:
      "Hardening server actions, API boundaries, token rotation, CSP headers, and dependency auditing before your web platform hits production.",
    readTime: "7 min read",
    date: "Oct 2026",
    author: "Roacs Security Team",
    authorRole: "Application Security",
    image: "/images/blog/hero/05-web-security.webp",
    tags: ["Security", "OWASP", "Next.js", "Zero-Trust"],
    keyTakeaways: [
      "Treat every Server Action and Route Handler as a public unauthenticated API endpoint until explicitly verified.",
      "Validate both input schemas (Zod) and resource ownership inside every mutation.",
      "Ship strict CSP, HSTS, and HttpOnly SameSite cookies by default.",
    ],
    sections: [
      {
        heading: "Server Actions Are Public Endpoints",
        paragraphs: [
          "Modern full-stack frameworks blur the visual line between client components and server code, making it easy to assume a hidden button prevents unauthorized calls. Every Server Action must re-verify session identity, role permissions, and payload shape on the server.",
        ],
        bullets: [
          "Parse all incoming payloads strictly with Zod or Valibot before touching the database.",
          "Check object ownership (IDOR defense) on every read, update, and delete query.",
          "Never pass raw database records directly to Client Components—return explicit DTOs.",
        ],
      },
      {
        heading: "Browser Hardening Headers",
        paragraphs: [
          "A crisp baseline of HTTP security headers eliminates entire classes of XSS, clickjacking, and MIME-sniffing issues at zero runtime cost.",
        ],
        codeSnippet: {
          label: "HTTP — Baseline security headers",
          code: `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
Referrer-Policy: strict-origin-when-cross-origin`,
        },
      },
      {
        heading: "Automated Supply-Chain Hygiene",
        paragraphs: [
          "Enable automated dependency PRs, lockfile integrity checks, and secret scanning directly in pre-commit hooks and CI so leaked API keys never reach a remote branch.",
        ],
      },
    ],
  },
  {
    id: "e-governance-portals",
    num: "06",
    slug: "modernizing-citizen-portals-e-governance",
    category: "E-Governance",
    title: "Modernizing Citizen Portals: Architecture Basics for E-Governance Platforms",
    subtitle: "Modern Citizen Portals",
    excerpt:
      "Designing accessible, audit-ready public-sector digital services with federated identity, verifiable documents, and resilient high-traffic queues.",
    readTime: "6 min read",
    date: "Oct 2026",
    author: "Roacs Public Sector Team",
    authorRole: "Digital Governance Architecture",
    image: "/images/blog/hero/06-e-governance.webp",
    tags: ["E-Governance", "Accessibility", "Identity", "Scale"],
    keyTakeaways: [
      "Build forms as resumable draft workflows with asynchronous document verification queues.",
      "Design for WCAG 2.1 AA accessibility, multilingual RTL/LTR support, and low-bandwidth mobile devices.",
      "Maintain tamper-evident append-only audit logs for every status transition and approval.",
    ],
    sections: [
      {
        heading: "Designing for Peak Civic Demand",
        paragraphs: [
          "Tax deadlines, permit renewals, and scholarship portals experience 20x traffic spikes over a few days. Coupling front-end form submissions directly to legacy back-office ERPs causes cascading timeouts and lost citizen applications.",
          "Instead, accept validated submissions into a durable message queue, issue an instant receipt ID, and process downstream department approvals asynchronously with transparent status tracking.",
        ],
      },
      {
        heading: "Accessibility, Trust & Transparency",
        paragraphs: [
          "Public digital infrastructure must work equally well on flagship laptops, older Android phones, and screen readers—across every regional language your citizens speak.",
        ],
        bullets: [
          "Follow WCAG 2.1 AA contrast, keyboard navigation, and clear error messaging standards.",
          "Support federated national/SSO identity and digitally signed PDF certificates with QR verification.",
          "Keep every approval step immutable with timestamp, officer ID, and reason code.",
        ],
        callout:
          "Progressive saving lets citizens upload documents over unreliable mobile connections without losing a half-completed application.",
      },
    ],
  },
  {
    id: "smart-logistics-iot",
    num: "07",
    slug: "real-time-fleet-supply-chain-dashboards-iot",
    category: "Smart Logistics",
    title: "Real-Time Fleet & Supply Chain Dashboards: From IoT Telemetry to UI",
    subtitle: "IoT Fleet & Supply Systems",
    excerpt:
      "Streaming GPS and warehouse sensor events through lightweight queues into crisp operator dashboards that stay responsive during peak shipments.",
    readTime: "7 min read",
    date: "Sep 2026",
    author: "Roacs Systems Team",
    authorRole: "Real-Time Data & Logistics",
    image: "/images/blog/hero/07-smart-logistics.webp",
    tags: ["IoT", "Logistics", "Streaming", "Dashboards"],
    keyTakeaways: [
      "Buffer raw MQTT/GPS pings through a durable stream before aggregating into time-series storage.",
      "Throttle UI map marker updates to 1–2 Hz using batched deltas instead of re-rendering on every packet.",
      "Surface exceptions first (delays, temperature drift, geofence exits) so dispatchers act faster.",
    ],
    sections: [
      {
        heading: "From Noisy Sensors to Clean Event Streams",
        paragraphs: [
          "Connected trucks, cold-chain probes, and dock scanners fire thousands of small telemetry packets per second. Writing every raw ping straight into a relational database quickly creates lock contention and sluggish dispatch views.",
          "Ingest telemetry through an MQTT/HTTP gateway into a partitioned stream, normalize coordinates and units once, and split traffic into a hot path (live WebSocket deltas) and a cold path (compressed time-series history).",
        ],
      },
      {
        heading: "Keeping Operator Dashboards Fast",
        paragraphs: [
          "A dispatch map with 1,500 moving vehicles slows to a crawl if React re-renders the entire tree on every WebSocket message.",
        ],
        bullets: [
          "Batch incoming updates inside a 500ms client buffer before updating map layers.",
          "Highlight exception states—ETA slippage, idle time, cold-chain breaches—above routine green pins.",
          "Use cursor-based pagination and materialized rollups for daily SLA reports.",
        ],
        callout:
          "Design offline resilience into driver mobile apps: queue status scans locally in IndexedDB/SQLite and replay idempotently once signal returns.",
      },
    ],
  },
];

export function getBlogBySlug(slug: string): BlogPost | undefined {
  return blogPostsData.find((post) => post.slug === slug);
}
