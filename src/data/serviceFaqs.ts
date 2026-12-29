export interface ServiceFaqItem {
  q: string;
  a: string;
}

export const SERVICE_FAQS_BY_SLUG: Record<string, ServiceFaqItem[]> = {
  "custom-software-development": [
    {
      q: "Do we get full source code and IP ownership for custom software?",
      a: "Yes. All repositories, database schemas, CI/CD scripts, and technical documentation live in your organization's Git accounts with 100% intellectual property transfer.",
    },
    {
      q: "Can custom software integrate with our existing ERP, billing, or CRM?",
      a: "Yes. We build modular REST, GraphQL, and webhook/CDC integration layers to sync cleanly with SAP, Tally, Zoho, Salesforce, HubSpot, and legacy SQL databases.",
    },
    {
      q: "How do you structure pricing and milestones for custom builds?",
      a: "After a short discovery phase, we deliver a scoped milestone plan—supporting fixed-scope phases for well-defined modules or dedicated sprint teams for evolving roadmaps.",
    },
    {
      q: "How do you maintain quality and security before launch?",
      a: "Every pull request goes through automated TypeScript/static checks, unit and integration tests, role-based access validation, and staging user acceptance testing before production release.",
    },
  ],
  "web-development": [
    {
      q: "What stack do you use for enterprise web applications?",
      a: "We primarily build with Next.js App Router, React Server Components, TypeScript, PostgreSQL, and Redis—chosen for server-rendered SEO, fast Core Web Vitals, and maintainable scale.",
    },
    {
      q: "How do you optimize Core Web Vitals and SEO on web portals?",
      a: "We keep client JavaScript bundles lean, stream server-rendered HTML, serve AVIF/WebP responsive images, configure canonical tags and structured data, and benchmark LCP/CLS/INP.",
    },
    {
      q: "Can you support multilingual and right-to-left (Arabic) web apps?",
      a: "Yes. We architect localized routing, hreflang metadata, currency formatting, and full RTL layout mirroring for English, Spanish, Arabic, French, and regional markets.",
    },
    {
      q: "Do you handle authentication, SSO, and role-based dashboards?",
      a: "Yes. We implement OAuth/OIDC, SAML SSO, MFA, and granular tenant/role permissions with audit logging across customer portals and internal admin consoles.",
    },
  ],
  "mobile-development": [
    {
      q: "Should we build our mobile app with Flutter, React Native, or native?",
      a: "We recommend Flutter or React Native when sharing one codebase across iOS and Android lowers cost without sacrificing 60fps UI, and native Swift/Kotlin when deep OS or hardware APIs demand it.",
    },
    {
      q: "Can your mobile apps work offline for field, warehouse, or fleet teams?",
      a: "Yes. We use local encrypted storage (SQLite/Drift/WatermelonDB) with background queue synchronization and conflict resolution so field staff can operate without connectivity.",
    },
    {
      q: "Do you handle Apple App Store and Google Play Store submissions?",
      a: "Yes. We manage provisioning profiles, App Store Connect and Play Console compliance checks, beta tracks, crash telemetry, and phased production rollouts.",
    },
    {
      q: "Can mobile apps integrate barcode scanning, GPS tracking, and push alerts?",
      a: "Yes. We integrate camera/RFID scanning, geofencing, live map tracking, biometric passkeys, payment gateways, and reliable FCM/APNs push notifications.",
    },
  ],
  "ai-solutions": [
    {
      q: "Which business workflows see the fastest ROI from AI automation?",
      a: "High-volume document intake, invoice and order reconciliation, ticket triage, compliance audits, and internal knowledge retrieval typically deliver measurable cycle-time reductions first.",
    },
    {
      q: "How do you prevent AI hallucinations in production workflows?",
      a: "We constrain outputs with structured JSON schemas, ground answers in retrieved enterprise documents with source citations, and route low-confidence or sensitive actions to human-in-the-loop review.",
    },
    {
      q: "Does our company data train public AI models?",
      a: "No. We deploy via zero-data-retention enterprise APIs or private VPC/on-premise models so prompts, embeddings, and proprietary files remain isolated to your environment.",
    },
    {
      q: "Can AI automation plug into our current ERP, email, and ticketing tools?",
      a: "Yes. Our automation pipelines connect directly to Microsoft 365, Google Workspace, Slack, Jira, Postgres, and REST/webhook ERP endpoints with full execution audit logs.",
    },
  ],
  "cloud-devops": [
    {
      q: "Can you migrate workloads to AWS or cloud without production downtime?",
      a: "Yes. We use Change Data Capture (CDC) database replication, blue/green routing, and staged traffic cutovers so live applications stay online throughout migration.",
    },
    {
      q: "How do you control cloud spend after migration?",
      a: "We set FinOps tagging, right-size compute, configure spot/autoscaling policies, trim idle egress and storage, and track unit cost per workload.",
    },
    {
      q: "Do you support data residency and sovereign cloud requirements?",
      a: "Yes. We design region-locked VPC topologies, customer-managed KMS encryption keys, and private endpoints to satisfy India, UAE, EU, and North American residency rules.",
    },
    {
      q: "What deliverables do we receive after a cloud architecture project?",
      a: "You receive modular Terraform/OpenTofu IaC repositories, network and security diagrams, CI/CD deployment pipelines, runbooks, and team handover training.",
    },
  ],
  "ui-ux-design": [
    {
      q: "Do you deliver developer-ready design systems or just static mockups?",
      a: "We deliver token-driven Figma component libraries synced to CSS/React/Flutter variables—covering states, spacing, typography, dark/light modes, and responsive breakpoints.",
    },
    {
      q: "How do you design complex B2B dashboards and operational workflows?",
      a: "We start with task-flow mapping and user interviews, build interactive prototypes, validate dense tables and multi-step forms with real users, and refine before engineering starts.",
    },
    {
      q: "Is accessibility (WCAG 2.2 AA) built into your UX process?",
      a: "Yes. Contrast ratios, keyboard focus order, ARIA semantics, screen-reader labels, and touch-target sizes are verified directly during component design.",
    },
    {
      q: "Can you design multilingual and RTL (Arabic) product interfaces?",
      a: "Yes. We design mirrored layouts, flexible text expansion buffers, and typography scales tested across English, Spanish, French, and Arabic RTL.",
    },
  ],
  "IT-consultancy": [
    {
      q: "How is strategic IT consultancy engaged—retainer or fixed advisory?",
      a: "Both. We offer fixed-duration architecture/build-vs-buy assessments (2–4 weeks) as well as fractional CTO/principal architect retainers guiding internal engineering teams.",
    },
    {
      q: "Can you help us decide between building custom software vs. buying SaaS?",
      a: "Yes. We evaluate total cost of ownership, integration limits, licensing lock-in, and competitive differentiation to give an unbiased build-vs-buy recommendation.",
    },
    {
      q: "Do you assist with vendor selection and technical due diligence?",
      a: "Yes. We review vendor architectures, SLAs, security postures, and codebase quality so leadership makes informed procurement and investment decisions.",
    },
    {
      q: "How do you prioritize technical debt without halting new features?",
      a: "We rank hotspots by incident frequency, deployment drag, and business risk, weaving incremental refactoring into regular product delivery sprints.",
    },
  ],
  "ai-consulting": [
    {
      q: "What happens during an AI readiness and strategy engagement?",
      a: "We audit your data sources, privacy constraints, and operational bottlenecks, then deliver a prioritized roadmap ranking high-ROI AI use cases with cost and feasibility estimates.",
    },
    {
      q: "How do you estimate LLM token and inference costs before building?",
      a: "We model expected query volume, prompt/context lengths, caching hit rates, and model tier routing (small vs. frontier models) so unit economics stay predictable.",
    },
    {
      q: "Do you help establish AI governance and acceptable-use guardrails?",
      a: "Yes. We define PII redaction rules, human-review thresholds, prompt-injection defenses, and evaluation benchmarks tailored to your industry.",
    },
    {
      q: "Can you run a focused proof of concept before full production rollout?",
      a: "Yes. We frequently build a 2–4 week evaluation prototype against your real sample documents and golden test cases before committing to full platform engineering.",
    },
  ],
  "generative-ai-llm": [
    {
      q: "Can you deploy private LLMs inside our own VPC or on-premise servers?",
      a: "Yes. We deploy open-weight models (such as Llama, Qwen, or Mistral variants) via vLLM/Ollama on private cloud GPUs or air-gapped on-premise infrastructure.",
    },
    {
      q: "How do you evaluate generative AI accuracy systematically?",
      a: "We build automated evaluation suites measuring groundedness, citation precision, latency, and JSON schema compliance before every prompt or model update.",
    },
    {
      q: "When should we choose fine-tuning vs. RAG or prompt engineering?",
      a: "We start with RAG and structured prompting for up-to-date facts and citations, reserving fine-tuning for specialized tone, classification, or domain-specific extraction.",
    },
    {
      q: "How do you protect against prompt injection and sensitive data leaks?",
      a: "We enforce input/output guardrails, strict tool-execution permissions, PII masking, and document-level access checks prior to generation.",
    },
  ],
  "domain-rag-knowledge-ai": [
    {
      q: "How does Enterprise RAG enforce user document permissions?",
      a: "Every indexed chunk carries ACL and department metadata synced from your identity provider, so retrieval filters strictly to documents the querying user is allowed to read.",
    },
    {
      q: "Why combine keyword search (BM25) with vector embeddings?",
      a: "Dense embeddings alone miss exact SKU codes, policy numbers, and domain acronyms; hybrid retrieval with cross-encoder reranking catches both semantic intent and exact terms.",
    },
    {
      q: "What file formats and connectors do you support for Knowledge AI?",
      a: "We ingest PDFs, Word docs, Excel sheets, SharePoint, Google Drive, Confluence, Notion, and SQL tables—preserving headings and tables during chunking.",
    },
    {
      q: "Do answers include clickable citations back to source pages?",
      a: "Yes. Responses return exact document titles, section/page references, and highlighted snippets so teams can verify every answer in one click.",
    },
  ],
  "machine-learning-analytics": [
    {
      q: "What kinds of ML models do you build for enterprise operations?",
      a: "We build demand and inventory forecasting, anomaly detection, predictive maintenance, churn scoring, and dynamic pricing/routing models using tabular and time-series data.",
    },
    {
      q: "How clean does our historical data need to be to start?",
      a: "We start with a data audit, build automated validation and feature pipelines to handle missing or noisy records, and establish baseline metrics before complex modeling.",
    },
    {
      q: "How do you prevent ML models from degrading after launch?",
      a: "We implement MLOps monitoring for data drift, prediction distribution shifts, and scheduled retraining workflows with rollback support.",
    },
    {
      q: "Can executives inspect why a model made a specific prediction?",
      a: "Yes. We expose SHAP/feature-importance explanations and confidence intervals inside clean BI dashboards rather than opaque black-box scores.",
    },
  ],
  "computer-vision-ocr": [
    {
      q: "Can computer vision run at the edge on existing site cameras?",
      a: "Yes. We optimize lightweight vision models (ONNX/TensorRT) for local edge gateways connected to existing RTSP CCTV streams, minimizing cloud bandwidth and latency.",
    },
    {
      q: "What documents can your OCR and extraction pipelines process?",
      a: "We extract structured line items from multi-layout invoices, bills of lading, receipts, IDs, lab reports, and scanned quality inspection sheets with confidence scoring.",
    },
    {
      q: "How do you handle privacy in workplace camera analytics?",
      a: "We process video frames locally where required, blur faces or retain only violation/event metadata clips instead of storing continuous raw video streams.",
    },
    {
      q: "How accurate is vision detection under poor lighting or occlusion?",
      a: "We test and calibrate thresholds on representative site footage, using multi-angle augmentation and human verification queues for edge-case lighting conditions.",
    },
  ],
  "multi-tenant-saas": [
    {
      q: "How do you isolate tenant data in a multi-tenant SaaS architecture?",
      a: "Depending on compliance and scale, we implement PostgreSQL Row-Level Security (RLS), schema-per-tenant, or dedicated database isolation for enterprise tiers.",
    },
    {
      q: "Do you build subscription billing, usage metering, and trials?",
      a: "Yes. We integrate Stripe, Razorpay, or Paddle for tiered plans, seat licensing, metered usage billing, webhooks, tax handling, and self-serve customer portals.",
    },
    {
      q: "Can enterprise customers use their own SSO and custom domains?",
      a: "Yes. We support SAML/OIDC SSO, SCIM user provisioning, custom subdomains, and granular RBAC per workspace.",
    },
    {
      q: "How quickly can you take a SaaS product from MVP to multi-region scale?",
      a: "We typically ship an initial production-ready MVP in 6–10 weeks on modular foundations designed to scale without rewriting core tenancy or billing.",
    },
  ],
  "api-system-integration": [
    {
      q: "How do you prevent duplicate orders or data loss during API failures?",
      a: "We build idempotency keys, exponential backoff retries, dead-letter queues, and transactional outbox patterns so network blips never corrupt downstream records.",
    },
    {
      q: "Can you integrate legacy SOAP/XML or flat-file systems with modern REST/GraphQL?",
      a: "Yes. We build clean adapter services that translate legacy EDI, SOAP, FTP/CSV, and proprietary protocols into documented, versioned modern APIs.",
    },
    {
      q: "How do you secure third-party and partner APIs?",
      a: "We enforce mTLS, OAuth2 client credentials, HMAC webhook signatures, rate limiting, and schema validation at the API gateway.",
    },
    {
      q: "Do you provide API documentation and sandbox testing environments?",
      a: "Yes. Every integration ships with OpenAPI/Swagger specs, Postman collections, contract tests, and isolated sandbox mocks.",
    },
  ],
  "devops-cicd": [
    {
      q: "What improvements can we expect from upgrading our CI/CD pipelines?",
      a: "Faster, repeatable builds with automated testing, dependency/container vulnerability gates, preview environments per PR, and safer one-click rollbacks.",
    },
    {
      q: "Which CI/CD platforms do you support?",
      a: "We engineer pipelines across GitHub Actions, GitLab CI, Azure DevOps, Bitbucket Pipelines, and ArgoCD for GitOps-driven deployments.",
    },
    {
      q: "How do you enable zero-downtime deployments?",
      a: "We configure rolling updates, blue/green or canary traffic shifting, database backward-compatibility checks, and automated health probes.",
    },
    {
      q: "How are secrets and production credentials managed in pipelines?",
      a: "We replace static long-lived keys with OIDC workload identity federation and centralized secret managers (AWS Secrets Manager, Vault, or KMS).",
    },
  ],
  "kubernetes-containerization": [
    {
      q: "How do you reduce Kubernetes infrastructure overhead and cluster costs?",
      a: "We use Karpenter just-in-time node provisioning, right-sized resource requests/limits, spot instance pools for stateless workloads, and clean namespace quotas.",
    },
    {
      q: "Do you manage EKS, AKS, GKE, and self-hosted clusters?",
      a: "Yes. We design, harden, and upgrade managed Kubernetes clusters across AWS EKS, Azure AKS, Google GKE, and bare-metal/on-prem deployments.",
    },
    {
      q: "How do you secure containers and pod-to-pod networking?",
      a: "We enforce minimal non-root distroless images, image signing/scanning, Cilium/NetworkPolicies, Gateway API TLS termination, and RBAC least privilege.",
    },
    {
      q: "Can Kubernetes orchestrate GPU workloads for AI models?",
      a: "Yes. We configure GPU node pools, time-slicing or MIG partitioning, DCGM telemetry, and autoscaling tailored for model inference.",
    },
  ],
  "infrastructure-as-code": [
    {
      q: "Do you work with Terraform, OpenTofu, or Pulumi?",
      a: "Yes. We build modular, versioned Infrastructure as Code in Terraform, OpenTofu, or Pulumi—matching your team's existing skills and licensing preferences.",
    },
    {
      q: "How do you prevent configuration drift in production cloud accounts?",
      a: "We schedule automated drift-detection runs in CI, lock state backends with encryption, and apply policy-as-code gates (OPA/Checkov) before applying changes.",
    },
    {
      q: "Can you import existing manually created cloud resources into IaC?",
      a: "Yes. We audit live cloud accounts, generate and import state blocks safely without recreating resources, and standardize naming and FinOps tags.",
    },
    {
      q: "How are environments (dev, staging, prod) separated cleanly?",
      a: "We isolate accounts/workspaces with reusable environment modules so staging mirrors production topology without sharing state or credentials.",
    },
  ],
  "cloud-security-governance": [
    {
      q: "How do you prepare cloud environments for SOC 2 or ISO 27001 audits?",
      a: "We map controls directly to automated guardrails—enforcing encryption at rest/in transit, centralized immutable audit logs, MFA/JIT access, and continuous compliance checks.",
    },
    {
      q: "What is included in a Zero-Trust IAM & access review?",
      a: "We eliminate wildcard roles, enforce short-lived just-in-time admin elevation, rotate machine identities, and segment VPCs with private subnets.",
    },
    {
      q: "Do you cover AI Security Posture Management (AI-SPM)?",
      a: "Yes. We audit model endpoints, vector database access controls, egress policies, and prompt/response logging for shadow AI or data exposure risks.",
    },
    {
      q: "How do you prioritize security findings without overwhelming engineers?",
      a: "We filter out noisy false positives and focus remediation on reachable attack paths—public exposure combined with critical vulnerabilities and high privileges.",
    },
  ],
  "sre-observability": [
    {
      q: "Which observability tools and standards do you implement?",
      a: "We standardize instrumentation on vendor-neutral OpenTelemetry (OTel) exporting logs, metrics, and traces to Grafana/Prometheus, Datadog, New Relic, or CloudWatch.",
    },
    {
      q: "How do SLOs and error budgets reduce alert fatigue?",
      a: "Instead of paging on every CPU spike, we alert on user-impacting burn rates against agreed availability and latency SLOs, with clear triage runbooks.",
    },
    {
      q: "Do you provide 24/7 production monitoring and incident response?",
      a: "Yes. We offer managed SRE retainers with automated alert enrichment, PagerDuty/Slack escalation, root-cause postmortems, and reliability sprints.",
    },
    {
      q: "Can observability trace bottlenecks inside microservices and databases?",
      a: "Yes. Distributed tracing links slow user requests straight down to N+1 SQL queries, lock contention, or upstream third-party API timeouts.",
    },
  ],
  "technology-architecture-review": [
    {
      q: "What do we receive at the end of an architecture review?",
      a: "You get a concise findings report mapping single points of failure, security gaps, database bottlenecks, cost drains, and a prioritized 30/60/90-day remediation plan.",
    },
    {
      q: "How long does a typical technology architecture audit take?",
      a: "Most reviews complete in 1–2 weeks, combining codebase, database, and cloud telemetry inspection with interviews of your engineering leads.",
    },
    {
      q: "Do you inspect live database performance and cloud egress costs?",
      a: "Yes. We analyze slow query plans, indexing, connection pooling, caching ratios, and cross-AZ/egress spend alongside code structure.",
    },
    {
      q: "Can Roacs help execute the remediation plan afterward?",
      a: "Yes. Your team can implement the roadmap internally, or our engineers can pair with you on the highest-risk fixes.",
    },
  ],
  "digital-transformation-roadmap": [
    {
      q: "How do you avoid big-bang transformation failures?",
      a: "We structure delivery into 4–8 week waves anchored to measurable operational KPIs—fixing data foundations and high-friction workflows before scaling.",
    },
    {
      q: "Do you evaluate our existing ERP, spreadsheets, and legacy tools first?",
      a: "Yes. We shadow key workflows across departments to see what should be kept, integrated, replaced, or automated rather than forcing unnecessary rewrites.",
    },
    {
      q: "How do you support team adoption after new software ships?",
      a: "We provide role-specific onboarding guides, phased user rollouts, champion training, and feedback loops so staff actually use the new system.",
    },
    {
      q: "Can the roadmap incorporate AI readiness alongside core modernization?",
      a: "Yes. Clean APIs, unified master data, and audit logging are built early so AI copilots and analytics plug in safely later.",
    },
  ],
  "startup-mvp-consulting": [
    {
      q: "How long does it take to launch a production-ready MVP?",
      a: "Most focused MVPs ship in 6–10 weeks—cutting non-essential bloat while building clean authentication, core workflows, billing, and telemetry properly from day one.",
    },
    {
      q: "Will we have to throw away the MVP codebase when we scale?",
      a: "No. We build on standard TypeScript, Next.js, Flutter, and PostgreSQL foundations so your team or ours can keep extending the same codebase post-seed.",
    },
    {
      q: "How do you validate AI product features so they aren't fragile wrappers?",
      a: "We design structured outputs, fallback flows, token-cost budgets, and evaluation sets early so core features stay reliable under real user traffic.",
    },
    {
      q: "Can you stay on as our fractional engineering partner after launch?",
      a: "Yes. We can support iterative releases while helping you recruit and hand over smoothly to an in-house engineering team.",
    },
  ],
  "legacy-system-modernization": [
    {
      q: "Do we have to rewrite our entire legacy system at once?",
      a: "No. We use the Strangler Fig pattern and anti-corruption layers to replace risky modules one slice at a time while keeping daily operations running.",
    },
    {
      q: "How do you keep data in sync between the legacy and new databases?",
      a: "We use Change Data Capture (CDC) and expand-and-contract schema migrations with dual verification and feature-flag rollbacks.",
    },
    {
      q: "What if our legacy codebase lacks documentation or automated tests?",
      a: "We start by mapping critical business rules and adding characterization tests around existing behavior before modifying or extracting services.",
    },
    {
      q: "How do you minimize disruption for staff during cutover?",
      a: "We run shadow traffic and staged department/canary rollouts with familiar exports and side-by-side validation before retiring old screens.",
    },
  ],
  "private-llm-development": [
    {
      q: "Will our company documents or prompts ever train public AI models?",
      a: "No. We deploy private VPC or on-premise open-weight models with zero external data retention so your files, code, and queries never leave your security boundary.",
    },
    {
      q: "How do you enforce document-level permissions in enterprise RAG?",
      a: "We index ACLs alongside document chunks from SharePoint, Google Drive, or SQL databases and filter retrieval at query time based on each user's verified role.",
    },
    {
      q: "How do users verify that an AI answer is accurate?",
      a: "Every synthesized response includes inline page-level citations linking directly back to the exact source document and passage.",
    },
    {
      q: "Can you deploy LLMs on-premise or in air-gapped environments?",
      a: "Yes. We package vLLM/TGI inference stacks, vector stores, and UI gateways for private cloud VPCs or on-premise GPU servers.",
    },
  ],
  "ai-automation": [
    {
      q: "What processes benefit most from AI automation?",
      a: "High-volume workflows involving unstructured PDFs, emails, invoices, support triage, or manual data entry between disconnected systems.",
    },
    {
      q: "How do you prevent AI automation from making costly errors?",
      a: "We enforce strict JSON schema validation, deterministic business rules, confidence thresholds, and human-in-the-loop approval queues for exceptions.",
    },
    {
      q: "Can it integrate with older ERPs or systems without modern APIs?",
      a: "Yes. We build clean adapters using REST APIs, database views, SFTP batch drops, or webhook bridges depending on your existing infrastructure.",
    },
    {
      q: "How quickly can we see results from a first automation?",
      a: "Focused pilots such as invoice extraction or ticket triage typically go live in 4 to 6 weeks.",
    },
  ],
  "enterprise-software-development": [
    {
      q: "Do we retain full source code and IP ownership?",
      a: "Yes. All code is committed directly to your repositories, and you retain 100% intellectual property ownership with zero proprietary lock-in.",
    },
    {
      q: "How do you modernize legacy enterprise software without halting operations?",
      a: "We use incremental strangler-fig patterns and Change Data Capture (CDC) synchronization so new modules run alongside legacy systems and cut over safely.",
    },
    {
      q: "Can you integrate custom enterprise software with SAP, Tally, Salesforce, or internal ERPs?",
      a: "Yes. We build resilient API bridges, webhook consumers, and batch reconciliation pipelines to keep existing enterprise systems in sync.",
    },
    {
      q: "Which backend technologies do you recommend for enterprise platforms?",
      a: "Depending on your team and ecosystem, we commonly engineer enterprise backends in Java Spring Boot, .NET Core, Node.js/TypeScript, or Python with PostgreSQL.",
    },
  ],
  "saas-product-development": [
    {
      q: "How long does it take to build a SaaS MVP?",
      a: "A focused B2B or B2C SaaS MVP typically launches in 6 to 10 weeks, depending on third-party integrations and domain complexity.",
    },
    {
      q: "How do you handle multi-tenant data isolation?",
      a: "We design tenant isolation intentionally—using PostgreSQL row-level security, scoped query middleware, or per-tenant schemas depending on enterprise compliance needs.",
    },
    {
      q: "Can you add AI features to an existing SaaS product?",
      a: "Yes. We integrate private RAG search, document extraction, and workflow copilots with per-tenant permission checks and token cost controls.",
    },
    {
      q: "Do you support ongoing product development after launch?",
      a: "Yes. Most clients continue with a dedicated product engineering pod or transition cleanly to their internal team with full documentation.",
    },
  ],
  "flutter-app-development": [
    {
      q: "When should we choose Flutter over React Native or native iOS/Android?",
      a: "Choose Flutter when you want pixel-consistent UI across iOS and Android from one Dart codebase, smooth 60/120fps rendering via Impeller, and lower long-term maintenance cost than maintaining two separate native apps.",
    },
    {
      q: "Can a Flutter app integrate with our existing REST, GraphQL, or ERP backend?",
      a: "Yes. We connect Flutter apps cleanly to existing Next.js, Node, Java, .NET, Python, or legacy ERP APIs with typed contracts and secure OAuth2/JWT auth.",
    },
    {
      q: "Do you handle Google Play Store and Apple App Store publishing?",
      a: "Yes. We manage store screenshots, metadata, privacy disclosures, TestFlight/internal testing tracks, review responses, and automated CI/CD release pipelines.",
    },
    {
      q: "Can we also hire dedicated Flutter developers from Roacs after launch?",
      a: "Yes. You can either keep Roacs on a managed support/feature retainer or augment your team directly through our Hire Flutter Developers engagement model.",
    },
  ],
  "multilingual-ecommerce-development": [
    {
      q: "Do we need separate websites for every country and language?",
      a: "No. We build a single manageable platform using clean locale subdirectories (like /en/, /es/, /ar/) with centralized catalog, inventory, and order operations.",
    },
    {
      q: "Do you support full Arabic RTL layouts and regional payment gateways?",
      a: "Yes. We engineer true bidirectional (LTR/RTL) UI layouts and integrate regional payment providers alongside Stripe and PayPal.",
    },
    {
      q: "How do you protect SEO when launching multiple language versions?",
      a: "We implement reciprocal hreflang tags, locale-specific canonical URLs, translated metadata, and separate XML sitemap entries so search engines index each market cleanly.",
    },
    {
      q: "Can our ERP manage stock across all countries in one place?",
      a: "Yes. We connect storefronts to your ERP or Roacs Material Management so warehouse stock, pricing, and orders stay synchronized.",
    },
  ],
  "ecommerce-development": [
    {
      q: "When should we choose custom or headless e-commerce over a basic template?",
      a: "Custom or headless builds pay off when you have complex B2B pricing rules, multi-warehouse ERP integration, high traffic, or strict UX/performance goals.",
    },
    {
      q: "Can you integrate our e-commerce store with SAP, Tally, or warehouse systems?",
      a: "Yes. We build reliable two-way integrations for SKU updates, stock levels, customer accounts, orders, and invoices.",
    },
    {
      q: "Do you build B2B ordering portals with net terms and quote workflows?",
      a: "Yes. We build B2B portals supporting RFQ-to-order conversion, tiered contract pricing, bulk SKU upload, and approval hierarchies.",
    },
    {
      q: "Can we expand the store internationally later?",
      a: "Yes. Our commerce architectures support multi-currency, localized catalogs, and hreflang SEO from day one.",
    },
  ],
  "staff-augmentation": [
    {
      "q": "How is Roacs IT staff augmentation different from traditional body shopping?",
      "a": "Traditional body shopping places unvetted resumes with minimal oversight. Roacs pre-vets engineers through senior architectural reviews, provides ongoing engineering support, ensures real timezone overlap, and includes replacement protection."
    },
    {
      "q": "How quickly can dedicated developers from India onboard into our team?",
      "a": "We typically share vetted, role-matched profiles within 3–5 business days and complete onboarding into your repositories, Jira, and communication channels within 1–2 weeks."
    },
    {
      "q": "What timezone overlap do you provide for USA, UAE, Singapore, and LatAm?",
      "a": "Our Coimbatore engineering hub overlaps 4–6 hours daily with US/Canada morning windows, full business hours with UAE/GCC, Singapore/Malaysia, and East/South Africa, and structured async + overlap handoffs for Mexico and Chile."
    },
    {
      "q": "Who owns the code, IP, and security access?",
      "a": "Your company retains 100% ownership of all source code and intellectual property under signed NDA and MSA agreements. Engineers work directly inside your Git repositories and access-controlled environments."
    }
  ],
  "hire-full-stack-developers": [
    {
      "q": "What seniority levels of full stack developers can we hire?",
      "a": "We provide Mid-Level (3–5 years), Senior (5–8 years), and Lead/Principal (8+ years) full stack engineers depending on whether you need feature velocity or architectural ownership."
    },
    {
      "q": "Do your full stack developers write automated tests and handle deployments?",
      "a": "Yes. Every vetted full stack developer is tested on unit/integration coverage, database migrations, and CI/CD container workflows—not only UI components."
    },
    {
      "q": "Can we interview engineers directly before onboarding?",
      "a": "Yes. You review anonymized capability profiles and run live technical/team-fit interviews with every shortlisted engineer before confirming."
    },
    {
      "q": "Can we scale from 1 developer to a full pod later?",
      "a": "Yes. Many clients start with one senior full stack engineer and add QA, DevOps, or mobile engineers seamlessly as product scope expands."
    }
  ],
  "hire-java-developers": [
    {
      "q": "Are your Java developers experienced with legacy monolith modernization?",
      "a": "Yes. Our senior Java engineers specialize in incremental Strangler Fig migrations, CDC database sync, and extracting clean Spring Boot APIs without disrupting daily operations."
    },
    {
      "q": "Do your Java engineers cover concurrency, caching, and SQL tuning?",
      "a": "Yes. Technical screening tests JVM memory/thread profiling, connection pooling, JPA N+1 prevention, indexing strategies, and Redis caching patterns."
    },
    {
      "q": "Can Java engineers work alongside our existing DevOps or frontend teams?",
      "a": "Yes. They follow your OpenAPI contracts, Git branching model, CI quality gates, and Agile ceremonies seamlessly."
    },
    {
      "q": "How fast can we onboard a dedicated Java team?",
      "a": "Shortlisted Java profiles are typically ready within 3–5 business days, with onboarding completed in 1–2 weeks."
    }
  ],
  "hire-dotnet-developers": [
    {
      "q": "Can your .NET developers migrate legacy .NET Framework apps to .NET 8?",
      "a": "Yes. Our engineers handle incremental upgrades from legacy WebForms/WCF/.NET Framework to cross-platform ASP.NET Core and .NET 8 without big-bang downtime."
    },
    {
      "q": "Do they have experience with SQL Server performance tuning?",
      "a": "Yes. Candidates are screened on execution plans, indexing, stored procedure optimization, and avoiding Entity Framework query bottlenecks."
    },
    {
      "q": "Can they integrate Microsoft Entra ID (Azure AD) and enterprise SSO?",
      "a": "Yes. We regularly implement Entra ID, OAuth2/OIDC, SAML SSO, and role-based permissions in .NET enterprise portals."
    },
    {
      "q": "How does ongoing support work after onboarding?",
      "a": "Engineers join your daily standups and Azure DevOps/GitHub workflows directly, backed by Roacs delivery management and replacement coverage."
    }
  ],
  "hire-aws-engineers": [
    {
      "q": "Should we hire a dedicated AWS engineer or book a Cloud & DevOps project?",
      "a": "Hire dedicated AWS engineers when you want ongoing daily infrastructure, CI/CD, and FinOps support inside your sprint team; choose Cloud & DevOps consulting for scoped migrations or landing-zone builds."
    },
    {
      "q": "Do your AWS engineers work with Terraform or OpenTofu?",
      "a": "Yes. Infrastructure changes are managed declaratively in modular Terraform, OpenTofu, or CDK with automated plan checks in CI rather than manual console clicks."
    },
    {
      "q": "How do you protect AWS account access and secrets?",
      "a": "Engineers operate under least-privilege IAM roles, short-lived OIDC tokens, MFA enforcement, and centralized secret managers—all inside your AWS Organization."
    },
    {
      "q": "Can they help optimize our monthly AWS bill?",
      "a": "Yes. Our AWS engineers audit idle resources, storage tiers, NAT/egress traffic, and autoscaling policies to eliminate avoidable cloud spend."
    }
  ],
  "hire-flutter-developers": [
    {
      "q": "What state management approaches do your Flutter developers use?",
      "a": "Our engineers are experienced with Bloc/Cubit, Riverpod, and Provider—adapting cleanly to your existing architecture or recommending scalable modular patterns for greenfield apps."
    },
    {
      "q": "Can your Flutter developers build native Swift or Kotlin bridges when needed?",
      "a": "Yes. When an app needs custom Bluetooth, RFID, background location, or SDK wrappers, our engineers write clean MethodChannel/PlatformChannel integrations."
    },
    {
      "q": "Do they handle offline sync and poor field connectivity?",
      "a": "Yes. We use local SQLite/Drift databases with optimistic UI updates and reliable retry queues so field, fleet, and warehouse workflows keep working offline."
    },
    {
      "q": "Should we hire Flutter developers or outsource full Flutter app delivery?",
      "a": "Hire dedicated Flutter developers if you already have product/backend leadership and want daily sprint velocity; choose our Flutter App Development service for turnkey end-to-end delivery."
    }
  ],
  "travel-software-development": [
    {
      "q": "Do we need our own IATA accreditation or GDS contract before building?",
      "a": "You need an active GDS agreement (Amadeus Office ID / Travelport PCC) or an authorized consolidator/aggregator API contract to ticket live flights. We can start development using sandbox credentials while your commercial agreement is finalized."
    },
    {
      "q": "Can one portal combine Amadeus, Galileo, and low-cost carrier (LCC) feeds?",
      "a": "Yes. Our booking architecture normalizes multiple GDS and aggregator suppliers, deduplicates identical itineraries, and applies supplier-specific markup rules automatically."
    },
    {
      "q": "Do B2B sub-agents get their own wallets, markups, and invoices?",
      "a": "Yes. B2B portals include agency hierarchies, prepaid wallet/credit limits, commission tiers, and downloadable branded e-tickets and tax invoices."
    },
    {
      "q": "How do you handle flight cancellations, voids, and schedule changes?",
      "a": "We automate GDS queue polling, void-window checks, refund/reissue request tracking, and back-office reconciliation logs."
    }
  ],
  "gds-api-integration": [
    {
      "q": "What prerequisites are needed before starting a GDS API integration?",
      "a": "You need an active commercial relationship with the GDS provider (Amadeus, Travelport, etc.) or an authorized consolidator issuing your test PCC/Office ID and API credentials."
    },
    {
      "q": "How do you manage GDS look-to-book ratio limits?",
      "a": "We implement smart Redis caching for popular routes, debounce search requests, and optimize session pooling so you avoid excess search penalties while keeping fares accurate at checkout."
    },
    {
      "q": "Do you handle GDS certification test scripts before going live?",
      "a": "Yes. We execute all required certification scenarios—multi-pax bookings, SSRs, voids, cancellations, and error handling—and log XML/JSON traces for provider sign-off."
    },
    {
      "q": "Can you integrate a GDS into our existing website or mobile app?",
      "a": "Yes. We can expose a clean, unified REST/JSON flight API layer that plugs directly into your existing Next.js, React, mobile, or ERP stack."
    }
  ],
  "amadeus-api-integration": [
    {
      "q": "Do you support both Amadeus Self-Service APIs and Amadeus Enterprise Web Services?",
      "a": "Yes. We build integrations for both Amadeus Self-Service REST APIs and Enterprise XML/Web Services depending on your commercial contract and ticketing setup."
    },
    {
      "q": "Is Roacs an official Amadeus partner?",
      "a": "No—Roacs is an independent software engineering partner that integrates Amadeus APIs using the credentials and commercial access granted under your agency or consolidator contract."
    },
    {
      "q": "How do you handle price changes between search and PNR booking?",
      "a": "We run live Amadeus price confirmation right before payment/booking so fare shifts or sold-out classes are surfaced clearly to the user or agent before funds are captured."
    },
    {
      "q": "Can Amadeus results be combined with low-cost carrier APIs?",
      "a": "Yes. We can merge Amadeus full-service itineraries with LCC/NDC consolidator feeds inside a single unified search interface."
    }
  ],
  "galileo-api-integration": [
    {
      "q": "Do you integrate Travelport Universal API (uAPI) as well as newer JSON APIs?",
      "a": "Yes. We support Travelport Galileo Universal API (uAPI) XML workflows and Travelport JSON endpoints, normalizing both into clean internal APIs."
    },
    {
      "q": "Is Roacs an official Travelport or Galileo partner?",
      "a": "No—Roacs is an independent engineering team. We integrate Galileo using your licensed Travelport PCC and API credentials."
    },
    {
      "q": "How do you keep Galileo search responses fast?",
      "a": "Travelport XML responses can be large; we enable HTTP compression, stream-parse relevant segments, cache non-volatile fare metadata, and optimize payload sizes sent to the browser."
    },
    {
      "q": "Can we run both Galileo and Amadeus in the same booking portal?",
      "a": "Yes. Our multi-GDS aggregation layer lets you route or compare fares across both Galileo and Amadeus seamlessly."
    }
  ],
  "flight-booking-engine-development": [
    {
      "q": "Do we own the flight booking engine source code?",
      "a": "Yes. Unlike rented white-label SaaS tools that charge per-ticket fees or lock your customer data, Roacs delivers full repository and IP ownership."
    },
    {
      "q": "Can we set different markups for B2B agents vs. B2C retail travelers?",
      "a": "Yes. Our rules engine supports granular markups and commissions by user group, supplier, carrier, cabin class, route, and payment method."
    },
    {
      "q": "Can agents pay using prepaid deposits or credit limits?",
      "a": "Yes. Built-in wallet ledgers track deposits, credit caps, automatic balance holds at booking, and instant ledger adjustments on refunds."
    },
    {
      "q": "Which payment gateways can be integrated?",
      "a": "We integrate Stripe, Razorpay, PayTabs, Telr, M-Pesa, or regional acquiring banks required in UAE, USA, Africa, APAC, and Latin America."
    }
  ],
  "flight-aggregator-integration": [
    {
      "q": "Why integrate both GDS and LCC/NDC aggregators?",
      "a": "Combining GDS with NDC and LCC feeds gives your portal broader route coverage, competitive low-cost fares, and direct airline ancillaries without forcing agents to check multiple terminals."
    },
    {
      "q": "What happens if one flight supplier API responds slowly or times out?",
      "a": "Our parallel fan-out architecture applies strict per-supplier timeouts so results from healthy feeds render immediately without blocking the search page."
    },
    {
      "q": "How do you prevent duplicate identical flights from cluttering search results?",
      "a": "We fingerprint offers by marketing/operating carrier, flight numbers, timestamps, and fare rules, then keep the most competitive or preferred supplier option."
    },
    {
      "q": "Can we add new consolidator or NDC feeds later without rewriting the UI?",
      "a": "Yes. Every supplier connects behind one normalized internal schema, so adding new feeds requires only a new adapter module."
    }
  ],
};

export function getServiceFaqs(slug: string, serviceTitle: string): ServiceFaqItem[] {
  const matched = SERVICE_FAQS_BY_SLUG[slug];
  if (matched && matched.length > 0) return matched;

  return [
    {
      q: `How does Roacs scope a ${serviceTitle} engagement?`,
      a: `We start with a focused technical discovery session covering your current stack, integration targets, and timeline, then share a milestone plan before engineering begins.`,
    },
    {
      q: `Who owns the source code and cloud assets built for ${serviceTitle}?`,
      a: `You retain 100% ownership of all repositories, infrastructure-as-code templates, and technical documentation from day one.`,
    },
    {
      q: `How do you handle security and post-launch support for ${serviceTitle}?`,
      a: `Security checks, automated tests, and observability are built into the delivery pipeline, with flexible SLA maintenance or full handover to your team.`,
    },
  ];
}
