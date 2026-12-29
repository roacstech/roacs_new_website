export interface ServiceMosaicCard {
  num: string;
  title: string;
  desc: string;
  img: string;
  colSpan?: 1 | 2 | 4;
}

export interface ServiceWhyChooseSlide {
  num: string;
  title: string;
  desc: string;
  img: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  seoTitle?: string;
  metaDescription?: string;
  shortDescription: string;
  fullDescription: string;
  iconName: string;
  image: string;
  features: string[];
  capabilities: string[];
  deliverables: string[];
  mosaicHeading?: string;
  mosaicCards?: ServiceMosaicCard[];
  whyChooseHeading?: string;
  whyChooseDescription?: string;
  whyChooseSlides?: ServiceWhyChooseSlide[];
}

export const servicesData: ServiceItem[] = [
  {
    id: "custom-software-development",
    slug: "custom-software-development",
    title: "Custom Software Development",
    seoTitle: "Custom Software Development Company",
    metaDescription:
      "Custom software development company building secure enterprise platforms, ERP, CRM and SaaS products with transparent delivery and full code ownership.",
    shortDescription: "Dependable backend systems, internal tools, and core software built around your operations.",
    fullDescription: "Off-the-shelf software works until your business outgrows its rigid workflows and expensive per-seat licenses. Custom software gives you full ownership of your data model, integrations, and roadmap—engineered cleanly so your team can adapt faster, eliminate manual workarounds, and scale without replatforming every two years.",
    iconName: "Code2",
    image: "/images/services/custom-software.avif",
    features: [
      "Core Business Platforms",
      "Modular Service Architecture",
      "Legacy System Modernization",
      "Internal Ops & Admin Tools",
      "High-Throughput API Backends",
      "Automated QA & Testing"
    ],
    capabilities: [
      "Domain-Driven Backend Engineering",
      "Strangler-Fig Legacy Migrations",
      "Role-Based Access & Audit Logging",
      "Event-Driven Data Sync & Queues",
      "Third-Party ERP, Payment & CRM APIs",
      "CI/CD & Automated Regression Suites"
    ],
    deliverables: [
      "Clean, documented source code in your repository",
      "Automated test suites and CI/CD deployment pipeline",
      "Database schema, API contracts, and runbooks",
      "Full handover training for your internal team"
    ],
    mosaicHeading: "Our Custom Software Development Services",
    mosaicCards: [
      {
        num: "01",
        title: "Core Business Platforms",
        desc: "Purpose-built operational systems designed around how your company actually runs—replacing fragile spreadsheets and disconnected SaaS tools.",
        img: "/images/services/custom-software.avif"
      },
      {
        num: "02",
        title: "Modular Service Architecture",
        desc: "Clean domain boundaries that let teams ship, test, and scale new features independently without risking accidental regressions.",
        img: "/images/services/api-microservices.jpg"
      },
      {
        num: "03",
        title: "Internal Ops & Admin Tools",
        desc: "Fast approval portals, inventory consoles, and customer-ops dashboards that cut hours of repetitive daily clicking for your staff.",
        img: "/images/services/material-management.jpg"
      },
      {
        num: "04",
        title: "Legacy System Modernization",
        desc: "Upgrade aging monoliths incrementally using safe strangler-fig migrations so you reduce downtime risk while keeping daily operations running.",
        img: "/images/about/cloud-infrastructure.jpg"
      },
      {
        num: "05",
        title: "High-Throughput API Backends",
        desc: "Predictable, well-documented REST and GraphQL APIs engineered for reliable concurrency, rate limiting, and clean error handling.",
        img: "/images/services/cloud-devops.jpg"
      },
      {
        num: "06",
        title: "Security & Access Control",
        desc: "Role-based permissions, encryption in transit and at rest, input validation, and audit trails built directly into every module.",
        img: "/images/services/cybersecurity.jpg"
      },
      {
        num: "07",
        title: "Database Design & Tuning",
        desc: "Normalized relational schemas, safe migrations, and query indexing built to keep reports and transactions fast as records multiply.",
        img: "/images/services/rag/contextual-chunking.jpg"
      },
      {
        num: "08",
        title: "Automated Testing & QA",
        desc: "Unit, integration, and end-to-end checks wired into every pull request so bugs are caught before reaching your customers.",
        img: "/images/services/rag/rag-evaluation.jpg"
      },
      {
        num: "09",
        title: "Third-Party ERP, Billing & CRM Integration",
        desc: "Unify accounting, payments, logistics, and customer platforms with idempotent webhooks, retries, and clean monitoring so records stay accurate across every system.",
        img: "/images/blog/insight-1-hd.jpg",
        colSpan: 2
      }
    ],
    whyChooseHeading: "Why Choose ROACS for Custom Software Development",
    whyChooseDescription: "Software engineered for clarity, long-term maintainability, and real ownership—without unnecessary complexity.",
    whyChooseSlides: [
      {
        num: "01",
        title: "Built Around Your Workflow",
        desc: "We start by studying how your teams actually complete daily tasks, where handoffs stall, and which rules truly matter. Instead of forcing your business into a generic template, the software reflects your exact approval chains, pricing logic, and reporting needs.",
        img: "/images/services/it-strategy-consultancy.jpg"
      },
      {
        num: "02",
        title: "Clean, Maintainable Codebases",
        desc: "Any team can ship a quick prototype; keeping it easy to change two years later takes discipline. We enforce strict TypeScript/backend typing, clear module boundaries, peer code reviews, and straightforward conventions so future engineers can onboard in days rather than months.",
        img: "/images/services/genai/mcp-tools.jpg"
      },
      {
        num: "03",
        title: "Safe Incremental Modernization",
        desc: "Big-bang rewrites rarely finish on schedule and carry serious operational risk. When replacing legacy systems, we migrate one bounded workflow at a time behind clean APIs so your staff keep working while old bottlenecks are retired safely.",
        img: "/images/about/cloud-infrastructure.jpg"
      },
      {
        num: "04",
        title: "Full Code & IP Ownership",
        desc: "You own 100% of the source code, database schemas, infrastructure scripts, and technical documentation from commit one. Everything lives directly inside your Git repositories with zero proprietary lock-in or hidden licensing fees.",
        img: "/images/about/integrity.jpg"
      },
      {
        num: "05",
        title: "Security Built In Early",
        desc: "Bolting security on right before launch creates expensive delays. We bake role-based access control, parameterized queries, secret management, dependency scanning, and structured audit logs into the foundation from the very first sprint.",
        img: "/images/services/cybersecurity.jpg"
      },
      {
        num: "06",
        title: "Predictable Delivery in Short Cycles",
        desc: "You should never wait six months to see working software. We break projects into clear two-week milestones with live staging demos, shared issue boards, and honest progress updates so priorities stay aligned with real business feedback.",
        img: "/images/highlights/highlight-team-v2.png"
      },
      {
        num: "07",
        title: "Performance That Holds Up at Scale",
        desc: "We design database indexes, background job queues, caching layers, and API pagination thoughtfully upfront. As user traffic and data volume grow, your platform stays responsive without emergency re-architecture or bloated cloud bills.",
        img: "/images/services/cloud-devops.jpg"
      },
      {
        num: "08",
        title: "Clear Handover & Long-Term Support",
        desc: "At launch, we deliver architecture notes, API docs, deployment runbooks, and walkthrough sessions with your team. Stay independent with internal ownership or partner with us for continuous improvements as your roadmap evolves.",
        img: "/images/about/quality.jpg"
      }
    ]
  },
  {
    id: "web-development",
    slug: "web-development",
    title: "Web Application Development",
    seoTitle: "Web Application Development Company",
    metaDescription:
      "Web application development company building fast, secure enterprise portals and customer platforms with modern frameworks and cloud architecture.",
    shortDescription: "Server-first React and Next.js web applications built for speed, security, and maintainability.",
    fullDescription: "Modern web applications no longer ship bloated JavaScript bundles to every browser. Using React 19, Next.js App Router, Server Components, Partial Prerendering, and end-to-end TypeScript, we build fast, accessible web platforms that render heavy logic on the server, stream dynamic views smoothly, and enforce security boundaries from the database up to the UI.",
    iconName: "Globe",
    image: "/images/services/web-app-development.jpg",
    features: [
      "React Server Components & App Router",
      "Partial Prerendering & Streaming UI",
      "End-to-End TypeScript & Validation",
      "Core Web Vitals Optimization",
      "Security-by-Default Architecture",
      "Accessible Design Systems"
    ],
    capabilities: [
      "Hybrid Static + Dynamic Edge Rendering",
      "Server Actions & Granular Cache Invalidation",
      "Strict Zod Validation & RBAC Authorization",
      "Nonce-Based CSP & Passkey/OAuth Auth",
      "Headless CMS & Multilingual Routing (i18n)",
      "Real-Time Streaming Dashboards & Portals"
    ],
    deliverables: [
      "Production Next.js & TypeScript web application",
      "Core Web Vitals, accessibility, and SEO baseline audit",
      "Automated build, lint, and cross-browser test checks",
      "Analytics, error tracking, and deployment runbooks"
    ],
    mosaicHeading: "Our Web Application Development Services",
    mosaicCards: [
      {
        num: "01",
        title: "React Server Components & App Router",
        desc: "Run database queries and heavy logic on the server so users download dramatically less JavaScript and interact faster.",
        img: "/images/services/web-app-development.jpg"
      },
      {
        num: "02",
        title: "Partial Prerendering & Streaming UI",
        desc: "Serve instant static shells from the edge while streaming personalized sections, live metrics, and user state in parallel.",
        img: "/images/services/genai/llmops-evals.jpg"
      },
      {
        num: "03",
        title: "End-to-End TypeScript & Validation",
        desc: "Keep database schemas, API payloads, and UI props strictly typed with Zod validation at every boundary to prevent runtime crashes.",
        img: "/images/services/genai/mcp-tools.jpg"
      },
      {
        num: "04",
        title: "Core Web Vitals Optimization",
        desc: "Tune LCP, INP, and CLS with Turbopack builds, image optimization, and slim client bundles for stronger retention and search visibility.",
        img: "/images/services/rag/rag-evaluation.jpg"
      },
      {
        num: "05",
        title: "Security-by-Default Architecture",
        desc: "Enforce RBAC authorization inside Server Components and Server Actions, backed by nonce-based CSP headers and modern OAuth/Passkey auth.",
        img: "/images/services/cybersecurity.jpg"
      },
      {
        num: "06",
        title: "Accessible Design Systems",
        desc: "Build reusable, WCAG-compliant component libraries with Tailwind CSS and headless primitives so new features stay consistent and responsive.",
        img: "/images/services/ui-ux-options/option-1-figma-workspace.jpg"
      },
      {
        num: "07",
        title: "Real-Time Customer & Ops Portals",
        desc: "Deliver live order tracking, collaborative workspaces, and interactive dashboards with responsive streaming updates and smooth optimistic UI.",
        img: "/images/industries/ind-saas-v2.jpg",
        colSpan: 2
      },
      {
        num: "08",
        title: "Multilingual & Headless CMS Platforms",
        desc: "Launch global web platforms with structured content workflows, clean URL-based localization, RTL support, and fast edge caching.",
        img: "/images/services/ui-ux-options/option-2-multidevice-mockup.jpg",
        colSpan: 2
      }
    ],
    whyChooseHeading: "Why Choose ROACS for Web Application Development",
    whyChooseDescription: "Modern server-first engineering focused on fast interactions, tight security, and clean code your team enjoys maintaining.",
    whyChooseSlides: [
      {
        num: "01",
        title: "Slim Client Bundles by Default",
        desc: "Legacy single-page apps force browsers to download and parse massive JavaScript bundles before anything works. We keep data fetching, formatting, and business logic inside React Server Components so pages feel crisp even on mid-range mobile devices and slower networks.",
        img: "/images/services/web-app-development.jpg"
      },
      {
        num: "02",
        title: "Hybrid Static + Dynamic Speed",
        desc: "You should not have to choose between static speed and personalized content. Using Partial Prerendering and Suspense boundaries, we deliver an instant cached shell from the CDN while streaming live account details, tables, and alerts seamlessly as they resolve.",
        img: "/images/services/genai/llmops-evals.jpg"
      },
      {
        num: "03",
        title: "Type Safety From Database to UI",
        desc: "Catching broken fields after launch wastes everyone's time. We share strict TypeScript types across PostgreSQL schemas (via Drizzle or Prisma), server mutations, and React props—and verify external inputs and environment variables at runtime with Zod.",
        img: "/images/services/genai/mcp-tools.jpg"
      },
      {
        num: "04",
        title: "Real Security Boundaries",
        desc: "Hiding a button in the frontend is not security. We handle authentication cleanly at the edge while re-checking role-based permissions inside every Server Action and data query, paired with nonce-based CSP headers to shut down XSS and unauthorized mutations.",
        img: "/images/services/cybersecurity.jpg"
      },
      {
        num: "05",
        title: "Granular Caching & Fresh Data",
        desc: "Stale screens confuse users, while uncached queries hammer your database. We apply targeted server-side caching directives paired with exact invalidation after mutations so shared pages stay blazing fast and always reflect real-time changes.",
        img: "/images/services/genai/semantic-cache.jpg"
      },
      {
        num: "06",
        title: "Accessible, Responsive Design Systems",
        desc: "Consistent UI makes complex products easier to learn and faster to expand. We build modular, keyboard-navigable component systems using Tailwind CSS and accessible headless primitives tested cleanly across desktop, tablet, and mobile screens.",
        img: "/images/services/ui-ux-options/option-1-figma-workspace.jpg"
      },
      {
        num: "07",
        title: "Built for Search & Global Growth",
        desc: "Clean semantic HTML, structured metadata, fast Core Web Vitals, and built-in internationalization routing help your platform rank well in both traditional search and AI-assisted discovery—and expand smoothly into new languages including RTL.",
        img: "/images/services/ui-ux-options/option-2-multidevice-mockup.jpg"
      },
      {
        num: "08",
        title: "Microservices & Event-Driven Backends",
        desc: "For growing platforms that outgrow a single monolith, we design decoupled microservices connected by asynchronous event streams, automated circuit breaking, and distributed tracing—so one traffic spike or service failure never takes down the entire application.",
        img: "/images/services/api-microservices.jpg"
      },
      {
        num: "09",
        title: "Micro-Frontends for Multi-Team Scale",
        desc: "When multiple autonomous product teams ship to the same web app, shared releases create bottlenecks. Using typed Module Federation and edge-side composition, we split large frontends cleanly so teams deploy independently with reliable fallback boundaries.",
        img: "/images/services/ui-ux-options/option-3-isometric-layers.jpg"
      },
      {
        num: "10",
        title: "Edge Computing & Global Latency",
        desc: "Instead of routing every user request back to a single origin region, we run authentication checks, localization, caching, and dynamic rendering on global edge runtimes—bringing compute milliseconds away from customers worldwide.",
        img: "/images/about/cloud-infrastructure.jpg"
      },
      {
        num: "11",
        title: "AI-Native Web Architecture",
        desc: "Modern web apps embed intelligence directly into the request path rather than bolting on a separate chat popup. We integrate streaming LLM responses, RAG lookups, and domain-specific model routing cleanly alongside your core APIs and permissions.",
        img: "/images/services/genai/llm-gateway.jpg"
      },
      {
        num: "12",
        title: "Local-First & Offline-Capable Sync",
        desc: "For field tools, collaborative editors, and privacy-sensitive apps, waiting on every network round-trip feels sluggish. We use in-browser databases (SQLite/WASM) and conflict-free sync (CRDTs) so interactions feel instant and sync cleanly when back online.",
        img: "/images/services/rag/hybrid-search.jpg"
      }
    ]
  },
  {
    id: "mobile-development",
    slug: "mobile-development",
    title: "Mobile App Development",
    seoTitle: "Mobile App Development Company",
    metaDescription:
      "Mobile app development company for iOS, Android and cross-platform enterprise apps with secure APIs, offline sync and app-store release support.",
    shortDescription: "Cross-platform and native mobile apps engineered with on-device AI, offline-first sync, and passkeys.",
    fullDescription: "Modern mobile engineering has moved past slow cross-platform bridges and cloud-only workflows. Using React Native's Fabric/JSI architecture, Flutter's Impeller engine, and Kotlin Multiplatform (KMP), we ship responsive iOS and Android apps built offline-first, secured with hardware-bound FIDO2 passkeys, and ready for on-device AI execution.",
    iconName: "Smartphone",
    image: "/images/services/mobile-development.webp",
    features: [
      "Flutter (Impeller) & React Native (JSI)",
      "Kotlin Multiplatform (KMP) Core",
      "Offline-First Sync & Local DBs",
      "On-Device AI & NPU Inference",
      "FIDO2 Passkeys & Secure Enclave",
      "Store Release & Telemetry Ops"
    ],
    capabilities: [
      "Shared Business Logic With Native SwiftUI/Compose",
      "Local Vector Search & Quantized Edge Models",
      "Background Sync Queues & CRDT Conflict Resolution",
      "Biometric Auth, NFC & Hardware Sensor Channels",
      "Unidirectional State (BLoC / Riverpod / ViewModels)",
      "Automated Fastlane Builds & Crash Observability"
    ],
    deliverables: [
      "Signed production iOS (IPA) and Android (AAB) builds",
      "Automated CI/CD and App Store / Play Store governance",
      "Offline sync, push notification, and passkey integration",
      "Real-device performance and compatibility verification"
    ],
    mosaicHeading: "Our Mobile App Development Services",
    mosaicCards: [
      {
        num: "01",
        title: "Flutter (Impeller) & React Native (JSI)",
        desc: "Ship near-native iOS and Android apps from one codebase with zero bridge bottlenecks or shader jank.",
        img: "/images/services/mobile-development.webp"
      },
      {
        num: "02",
        title: "Kotlin Multiplatform (KMP) Core",
        desc: "Share networking, storage, and domain logic across platforms while keeping 100% native SwiftUI and Jetpack Compose screens.",
        img: "/images/services/api-microservices.jpg"
      },
      {
        num: "03",
        title: "Offline-First Sync & Local DBs",
        desc: "Keep apps instant in weak-signal zones using reactive local databases, background sync queues, and conflict-free merges.",
        img: "/images/services/rag/hybrid-search.jpg"
      },
      {
        num: "04",
        title: "On-Device AI & NPU Inference",
        desc: "Run quantized models and local vector search directly on the phone's NPU for low latency, lower API bills, and stronger privacy.",
        img: "/images/services/genai/semantic-cache.jpg"
      },
      {
        num: "05",
        title: "FIDO2 Passkeys & Secure Enclave",
        desc: "Replace brittle passwords and SMS OTPs with hardware-bound passkeys unlocked via Face ID or fingerprint.",
        img: "/images/services/cybersecurity.jpg"
      },
      {
        num: "06",
        title: "Store Release & Telemetry Ops",
        desc: "Automate code signing, staged rollouts, crash diagnostics, and App Store / Google Play compliance checks.",
        img: "/images/services/genai/llmops-evals.jpg"
      },
      {
        num: "07",
        title: "Biometrics & Hardware Sensors",
        desc: "Integrate camera pipelines, QR/NFC scanners, GPS tracking, and Bluetooth/IoT device controls cleanly.",
        img: "/images/case-studies/cs-safety.jpg"
      },
      {
        num: "08",
        title: "Enterprise Field & Workforce Mobile Apps",
        desc: "Equip logistics, maintenance, and sales teams with fast barcode scanning, offline forms, photo capture, and instant ERP sync built for real field conditions.",
        img: "/images/services/material-management.jpg",
        colSpan: 2
      },
      {
        num: "09",
        title: "Modular Design Systems",
        desc: "Maintain dark mode, RTL layouts, accessibility scaling, and consistent controls across every screen size.",
        img: "/images/services/ui-ux-options/option-2-multidevice-mockup.jpg"
      }
    ],
    whyChooseHeading: "Why Choose ROACS for Mobile App Development",
    whyChooseDescription: "Mobile engineering prioritized for real-device speed, offline reliability, passwordless security, and long-term maintainability.",
    whyChooseSlides: [
      {
        num: "01",
        title: "On-Device AI Where It Matters",
        desc: "Sending every tap to a remote cloud model adds lag, data cost, and privacy risk. We deploy compact quantized models and embedded local search directly on the device NPU via CoreML, MediaPipe, or TensorFlow Lite—so smart features stay fast and private even offline.",
        img: "/images/services/genai/semantic-cache.jpg"
      },
      {
        num: "02",
        title: "Offline-First as the Default",
        desc: "Users open mobile apps in elevators, warehouses, and rural routes where signals drop constantly. We treat the local database (SQLDelight, WatermelonDB, or Isar) as the source of truth and reconcile updates cleanly in the background with retry queues and conflict handling.",
        img: "/images/services/rag/hybrid-search.jpg"
      },
      {
        num: "03",
        title: "Passwordless Passkey Security",
        desc: "Passwords and SMS OTPs are expensive to support and easy to phish. We implement native FIDO2 / WebAuthn passkeys bound to each phone's Secure Enclave or Android StrongBox so sign-in takes one biometric tap while shrinking your backend attack surface.",
        img: "/images/services/cybersecurity.jpg"
      },
      {
        num: "04",
        title: "KMP for Native UI + Shared Logic",
        desc: "When your product demands 100% native platform ergonomics—such as fintech, banking, or media-heavy apps—Kotlin Multiplatform lets you share networking, caching, and business rules once while crafting crisp native SwiftUI and Jetpack Compose interfaces.",
        img: "/images/services/api-microservices.jpg"
      },
      {
        num: "05",
        title: "Modern React Native & Flutter",
        desc: "For unified cross-platform delivery, we build exclusively on the modern engines: React Native's synchronous JSI/Fabric architecture and Flutter's Impeller renderer. Paired with unidirectional state (BLoC, Riverpod, or ViewModels), scrolling and animations stay locked at 60/120fps.",
        img: "/images/services/mobile-development.webp"
      },
      {
        num: "06",
        title: "Deep Native Device Integration",
        desc: "Business apps often depend on more than forms and lists. We write clean platform channels for NFC, BLE hardware pairing, camera OCR scanning, geofencing, background location, and encrypted local storage—tested on physical iOS and Android devices.",
        img: "/images/case-studies/cs-safety.jpg"
      },
      {
        num: "07",
        title: "Accessible, Multilingual & RTL Ready",
        desc: "Expanding to French, Spanish, or Arabic markets should not require rewriting layouts. We support dynamic text scaling, VoiceOver/TalkBack labels, and logical RTL mirroring from the start so every user gets a natural experience.",
        img: "/images/services/ui-ux-options/option-2-multidevice-mockup.jpg"
      },
      {
        num: "08",
        title: "Automated Store Ops & Observability",
        desc: "Shipping mobile updates involves signing certificates, staged rollouts, and strict store reviews. We automate CI/CD pipelines (Fastlane / GitHub Actions) alongside crash reporting, startup profiling, and frame-drop telemetry so regressions are caught before users complain.",
        img: "/images/services/genai/llmops-evals.jpg"
      }
    ]
  },
  {
    id: "ai-solutions",
    slug: "ai-solutions",
    title: "AI & Intelligent Automation",
    seoTitle: "AI Development Company",
    metaDescription:
      "AI development company building enterprise AI, intelligent automation, private LLMs and computer vision systems with human oversight and measurable ROI.",
    shortDescription: "Automated workflows, document processing, and smart routing built for daily operations.",
    fullDescription: "AI and intelligent automation removes repetitive manual work from your core business processes. By combining rules-based automation with language models, document extraction, and decision routing, your team spends less time copying data between tools and more time handling exceptions and serving customers.",
    iconName: "Cpu",
    image: "/images/services/ai-solutions.jpg",
    features: [
      "End-to-End Process Orchestration",
      "Intelligent Document Processing",
      "AI Agents & Task Execution",
      "Human-in-the-Loop Approvals",
      "Smart Triage & Ticket Routing",
      "Exception Monitoring & Audit Logs"
    ],
    capabilities: [
      "Invoice, PO & Contract Data Extraction",
      "Multi-Step ERP & CRM Workflow Automation",
      "Customer Support Triage & Draft Replies",
      "Email & Inbound Request Classification",
      "Real-Time Data Validation & Reconciliation",
      "Automated Compliance & Exception Reporting"
    ],
    deliverables: [
      "Mapped process automation workflows and architecture",
      "Production extraction and classification pipelines",
      "Role-based approval queues with fallback rules",
      "Operational dashboards tracking accuracy and throughput"
    ],
    mosaicHeading: "Our AI & Intelligent Automation Services",
    mosaicCards: [
      {
        num: "01",
        title: "End-to-End Process Orchestration",
        desc: "Connect your ERP, CRM, email, and internal databases into reliable automated pipelines that run multi-step operations without manual handoffs.",
        img: "/images/industries/ind-manufacturing-v2.jpg"
      },
      {
        num: "02",
        title: "Intelligent Document Processing",
        desc: "Extract structured data from invoices, purchase orders, bills of lading, and PDFs accurately—even when layouts vary across vendors.",
        img: "/images/services/api-microservices.jpg"
      },
      {
        num: "03",
        title: "AI Agents & Task Execution",
        desc: "Deploy controlled task agents that read context, call approved APIs, update records, and draft responses under strict permission limits.",
        img: "/images/industries/ind-ai-v2.jpg"
      },
      {
        num: "04",
        title: "Human-in-the-Loop Approvals",
        desc: "Route low-confidence items, high-value approvals, and policy exceptions straight to the right reviewer with full context and one-click sign-off.",
        img: "/images/about/innovation.jpg"
      },
      {
        num: "05",
        title: "Smart Triage & Ticket Routing",
        desc: "Classify incoming support tickets, sales inquiries, and vendor requests automatically so urgent cases reach the right team immediately.",
        img: "/images/industries/ind-saas-v2.jpg"
      },
      {
        num: "06",
        title: "Exception Monitoring & Audit Logs",
        desc: "Track every automated action with retries, alerts, accuracy checks, and clear audit trails your operations and compliance teams can review.",
        img: "/images/services/cybersecurity.jpg"
      }
    ],
    whyChooseHeading: "Why Choose ROACS for AI & Intelligent Automation",
    whyChooseDescription: "Built for real operational reliability—automated workflows your teams can trust, audit, and run every day.",
    whyChooseSlides: [
      {
        num: "01",
        title: "Start With the Bottleneck",
        desc: "We do not automate processes just because we can. Before writing code, our team maps where your staff loses hours to manual data entry, email triage, and repetitive reconciliations. You get a clear automation plan focused on measurable time saved and fewer errors.",
        img: "/images/services/it-strategy-consultancy.jpg"
      },
      {
        num: "02",
        title: "Works Inside Your Existing Tools",
        desc: "Good automation fits into the software your people already use. We integrate directly with your CRM, ERP, ticketing desk, cloud storage, and internal APIs so your team does not have to juggle another disconnected portal or re-enter data across systems.",
        img: "/images/services/api-microservices.jpg"
      },
      {
        num: "03",
        title: "Clear Guardrails & Fallbacks",
        desc: "Unchecked automation creates bigger headaches than manual work. Every workflow we ship includes validation rules, confidence thresholds, retry logic, and automatic handoff to a human reviewer whenever an input looks unusual or exceeds defined limits.",
        img: "/images/services/cybersecurity.jpg"
      },
      {
        num: "04",
        title: "Accurate on Messy Real Data",
        desc: "Real business documents are rarely clean templates. We test document extraction and classification pipelines against your actual scanned invoices, multi-page PDFs, spreadsheets, and email threads so accuracy holds up after launch—not just in a demo.",
        img: "/images/services/material-management.jpg"
      },
      {
        num: "05",
        title: "Full Visibility & Audit Trails",
        desc: "Every automated decision leaves a clear record of what triggered it, what data was read, what action was taken, and who approved any exception. Operations managers and auditors get transparent logs without digging through raw server output.",
        img: "/images/about/cloud-infrastructure.jpg"
      },
      {
        num: "06",
        title: "Built to Handle Growth",
        desc: "Whether you process hundreds of requests a week or tens of thousands a day, our event-driven queues and worker architectures scale smoothly. You avoid silent failures, duplicated records, and sudden cost spikes as transaction volume grows.",
        img: "/images/about/ai-cloud-solutions.jpg"
      },
      {
        num: "07",
        title: "Practical Handover & Support",
        desc: "We document every workflow, prompt rule, integration mapping, and alert threshold so your team understands how the system runs. You can either manage it internally with full ownership or keep our engineers on hand to tune and expand automations as your needs change.",
        img: "/images/blog/insight-3-hd.jpg"
      },
      {
        num: "08",
        title: "Voice & Conversational Automation",
        desc: "Handle routine inbound inquiries, appointment scheduling, order status checks, and intake forms across chat and voice channels. Conversations stay grounded in your live business data and escalate seamlessly to a human agent with a clean summary whenever needed.",
        img: "/images/blog/insight-1-hd.jpg"
      },
      {
        num: "09",
        title: "Data Sync & Reconciliation Automation",
        desc: "Keep records consistent across billing, inventory, CRM, and reporting tools without manual CSV exports. Automated checks flag mismatched totals, duplicate entries, and missing fields early so your finance and operations teams work from numbers they can trust.",
        img: "/images/about/cloud-infrastructure.jpg"
      }
    ]
  },
  {
    id: "cloud-devops",
    slug: "cloud-devops",
    title: "Cloud Architecture & Migration",
    seoTitle: "Cloud And DevOps Consulting Services",
    metaDescription:
      "Cloud and DevOps consulting for AWS migration, Kubernetes, CI/CD, observability and cost optimisation with security built into every release.",
    shortDescription: "Sovereign cloud topologies, zero-downtime migrations, AI-ready infrastructure, and shift-left FinOps.",
    fullDescription: "Cloud migration has moved far past lift-and-shift data-center exits. Modern cloud architecture aligns workload placement with sovereign data residency rules, designs low-latency topologies for AI inference and RAG pipelines, embeds FinOps unit economics before provisioning, and executes zero-downtime cutovers using Change Data Capture (CDC) and phased migration waves.",
    iconName: "Cloud",
    image: "/images/services/cloud-devops.jpg",
    features: [
      "Zero-Downtime CDC Migrations",
      "Sovereign Cloud & Residency Design",
      "AI-Ready Compute & Data Topologies",
      "Shift-Left FinOps & FOCUS Reporting",
      "Practical Multi-Cloud Placement",
      "Landing Zones & IaC Foundations"
    ],
    capabilities: [
      "Automated Dependency Mapping & Wave Planning",
      "Blue/Green Cutovers & Streaming DB Replication",
      "Hybrid Control Planes (AWS / Azure / GCP)",
      "Cross-Cloud Policy-as-Code (OPA / Terraform)",
      "Real-Time Cost & AI Spend Anomaly Alerts",
      "Disaster Recovery & Multi-Region Resilience"
    ],
    deliverables: [
      "Target cloud landing zone in Terraform / OpenTofu",
      "Workload placement matrix and FinOps cost model",
      "Phased migration runbooks and rollback checklists",
      "Unified OpenTelemetry dashboards and DR verification"
    ],
    mosaicHeading: "Our Cloud Architecture & Migration Services",
    mosaicCards: [
      {
        num: "01",
        title: "Zero-Downtime CDC Migrations",
        desc: "Synchronize live databases with Change Data Capture and streaming replication before executing fast blue/green DNS cutovers.",
        img: "/images/services/cloud-devops.jpg"
      },
      {
        num: "02",
        title: "Sovereign Cloud & Residency Design",
        desc: "Keep regulated storage inside strict regional boundaries while scaling stateless compute dynamically where latency requires.",
        img: "/images/about/integrity.jpg"
      },
      {
        num: "03",
        title: "AI-Ready Compute & Data Topologies",
        desc: "Position vector stores, object storage, and GPU clusters close together to avoid egress penalties and inference latency spikes.",
        img: "/images/services/genai/private-models.jpg"
      },
      {
        num: "04",
        title: "Shift-Left FinOps & FOCUS Reporting",
        desc: "Model unit economics before launch and normalize multi-cloud billing with the FOCUS standard to keep cloud and AI spend visible.",
        img: "/images/services/genai/semantic-cache.jpg"
      },
      {
        num: "05",
        title: "Practical Multi-Cloud Placement",
        desc: "Avoid cross-cloud chatty latency by distributing independent workloads cleanly rather than splitting tightly coupled apps.",
        img: "/images/about/cloud-infrastructure.jpg"
      },
      {
        num: "06",
        title: "Landing Zones & IaC Foundations",
        desc: "Codify VPCs, IAM boundaries, encryption, and network segmentation in Terraform or OpenTofu with automated policy checks.",
        img: "/images/services/cybersecurity.jpg"
      },
      {
        num: "07",
        title: "Automated Dependency Mapping & Phased Waves",
        desc: "Discover hidden database connections, background jobs, and internal APIs before moving—migrating in tight, reversible waves with full dual-validation testing.",
        img: "/images/services/api-microservices.jpg",
        colSpan: 2
      },
      {
        num: "08",
        title: "Hybrid Control Planes & Unified Observability",
        desc: "Govern on-prem and multi-cloud clusters under consistent identity policies while aggregating logs, metrics, and traces in one OpenTelemetry pane.",
        img: "/images/services/genai/llmops-evals.jpg",
        colSpan: 2
      }
    ],
    whyChooseHeading: "Why Choose ROACS for Cloud Architecture & Migration",
    whyChooseDescription: "Low-risk migrations and cost-disciplined cloud architectures built for AI workloads, compliance, and long-term resilience.",
    whyChooseSlides: [
      {
        num: "01",
        title: "Zero-Downtime Database Cutovers",
        desc: "Pulling the plug on production for a weekend migration is unacceptable for modern businesses. We use Change Data Capture (CDC) and continuous replication to keep target cloud databases in sync until dual-validation passes, then flip traffic cleanly via blue/green DNS cutover.",
        img: "/images/services/cloud-devops.jpg"
      },
      {
        num: "02",
        title: "Sovereign Cloud From Day One",
        desc: "Data residency laws and industry compliance are architectural constraints, not legal footnotes. We evaluate each workload by jurisdiction and sensitivity—isolating regulated storage inside sovereign regions while letting stateless compute scale freely.",
        img: "/images/about/integrity.jpg"
      },
      {
        num: "03",
        title: "Topologies Built for AI Workloads",
        desc: "Traditional web hosting plans break down under RAG ingestion and GPU inference. We place high-throughput object storage, vector databases, and containerized GPU nodes close together with asynchronous queues so AI workloads stay fast and portable.",
        img: "/images/services/genai/private-models.jpg"
      },
      {
        num: "04",
        title: "Shift-Left FinOps & FOCUS Governance",
        desc: "Cost optimization fails when treated as a cleanup project after migration. We model unit costs before provisioning, normalize billing across AWS, Azure, GCP, and AI APIs with FOCUS, and wire real-time anomaly alerts to prevent surprise bills.",
        img: "/images/services/genai/semantic-cache.jpg"
      },
      {
        num: "05",
        title: "Dependency Mapping Before Moving",
        desc: "Stale architecture diagrams hide critical cron jobs, legacy ODBC links, and forgotten integrations. Before moving a single server, we map real runtime traffic and migrate in tight, low-blast-radius waves while keeping the source environment ready as a fallback.",
        img: "/images/services/api-microservices.jpg"
      },
      {
        num: "06",
        title: "Avoid Artificial Multi-Cloud Tax",
        desc: "Splitting an app frontend on one cloud and its database on another creates painful latency and egress fees. We use multi-cloud deliberately—assigning distinct workloads or disaster-recovery failovers where resilience and vendor leverage genuinely pay off.",
        img: "/images/about/cloud-infrastructure.jpg"
      },
      {
        num: "07",
        title: "Policy-as-Code Landing Zones",
        desc: "Every network rule, IAM role, KMS key, and security group is defined in version-controlled Terraform or OpenTofu. Automated OPA policy checks block misconfigurations in pull requests before anything reaches staging or production.",
        img: "/images/services/cybersecurity.jpg"
      },
      {
        num: "08",
        title: "Unified Multi-Cloud Observability",
        desc: "Native cloud dashboards silo metrics per provider. We standardize on OpenTelemetry pipelines feeding one unified observability view so SRE and engineering teams trace latency and failures across on-prem, AWS, Azure, and GCP effortlessly.",
        img: "/images/services/genai/llmops-evals.jpg"
      }
    ]
  },
  {
    id: "ui-ux-design",
    slug: "ui-ux-design",
    title: "UI/UX & Product Design",
    seoTitle: "UI UX Design Services For Software Products | Roacs",
    metaDescription:
      "UI/UX design services for enterprise software and SaaS products: research, wireframes, design systems and developer-ready prototypes.",
    shortDescription: "AI-native interfaces, token-driven design systems, and WCAG 2.2 AA product experiences.",
    fullDescription: "Modern product design goes beyond static screens. Today's best interfaces combine token-driven design systems that sync straight into code, WCAG 2.2 AA accessibility enforced from day one, and agentic UX patterns—clear source attribution, reviewable drafts, and safe undo flows—that help users stay in control of AI-powered software.",
    iconName: "Palette",
    image: "/images/services/ui-ux-design.jpg",
    features: [
      "AI-Native & Agentic Interfaces",
      "Token-Driven Design Systems",
      "WCAG 2.2 AA Accessibility",
      "Adaptive & Data-Dense Dashboards",
      "Interactive Prototypes & Testing",
      "Multilingual & RTL Product UX"
    ],
    capabilities: [
      "Multi-Step AI Review & Approval Flows",
      "Figma-to-Code Design Token Pipelines",
      "Focus States, Hit Targets & Form Ergonomics",
      "B2B Enterprise Portal & SaaS UX",
      "User Research & Journey Mapping",
      "Brand Direction & Responsive Guidelines"
    ],
    deliverables: [
      "Figma component library and semantic design tokens",
      "Interactive clickable prototypes tested with real workflows",
      "WCAG 2.2 AA contrast, focus, and target-size verification",
      "Design-to-code handoff documentation for engineering"
    ],
    mosaicHeading: "Our UI/UX & Product Design Services",
    mosaicCards: [
      {
        num: "01",
        title: "AI-Native & Agentic Interfaces",
        desc: "Design reviewable workflows for AI-powered products—with clear source links, inline editing, confidence cues, and safe undo controls.",
        img: "/images/services/ui-ux-options/option-3-isometric-layers.jpg"
      },
      {
        num: "02",
        title: "Token-Driven Design Systems",
        desc: "Define semantic color, spacing, and typography tokens in Figma that export directly into CSS and code so design never drifts.",
        img: "/images/services/ui-ux-options/option-1-figma-workspace.jpg"
      },
      {
        num: "03",
        title: "WCAG 2.2 AA Accessibility",
        desc: "Build minimum 24x24px hit targets, sharp :focus-visible rings, strong contrast, and redundant-entry prevention into every component.",
        img: "/images/about/quality.jpg"
      },
      {
        num: "04",
        title: "Adaptive & Data-Dense Dashboards",
        desc: "Turn sprawling operational tables, analytics, and multi-filter views into calm, scannable layouts that speed up daily decisions.",
        img: "/images/services/material-management.jpg"
      },
      {
        num: "05",
        title: "Interactive Prototypes & Testing",
        desc: "Validate complex flows, edge cases, and navigation paths with clickable prototypes before investing engineering sprints.",
        img: "/images/services/ui-ux-design.jpg"
      },
      {
        num: "06",
        title: "Multilingual & RTL Product UX",
        desc: "Design flexible containers, logical spacing, and typography scales that adapt smoothly across English, French, Spanish, and Arabic (RTL).",
        img: "/images/services/ui-ux-options/option-2-multidevice-mockup.jpg"
      }
    ],
    whyChooseHeading: "Why Choose ROACS for UI/UX & Product Design",
    whyChooseDescription: "Practical, accessible product design engineered to stay consistent in production code—not just inside Figma mockups.",
    whyChooseSlides: [
      {
        num: "01",
        title: "AI-Native UX Beyond Chat Boxes",
        desc: "Bolting a generic chat bubble onto an old screen rarely helps busy teams get real work done. We design purpose-built agentic flows where AI gathers context, drafts proposals, shows its work, and lets people approve, edit, or step back cleanly.",
        img: "/images/services/ui-ux-options/option-3-isometric-layers.jpg"
      },
      {
        num: "02",
        title: "Design Tokens Synced Straight to Code",
        desc: "Static style guides fall out of date after the second release. We structure semantic color, spacing, radius, and typography tokens in Figma so they export directly as JSON/CSS variables—eliminating handoff drift and giving AI coding tools strict constraints.",
        img: "/images/services/ui-ux-options/option-1-figma-workspace.jpg"
      },
      {
        num: "03",
        title: "WCAG 2.2 AA Built In From Day One",
        desc: "Accessibility is now a baseline procurement and legal requirement across global markets. Every component covers crisp :focus-visible outlines, generous 24x24px+ touch targets, readable contrast, keyboard navigation, and forms that avoid forcing users to re-type information.",
        img: "/images/about/quality.jpg"
      },
      {
        num: "04",
        title: "Trust Gradients & Recoverable Agency",
        desc: "Users lose confidence fast when automated software hides why it made a change. We build clear provenance indicators, preview-before-apply states, and reliable undo controls so people can adopt automation comfortably without fearing irreversible mistakes.",
        img: "/images/about/integrity.jpg"
      },
      {
        num: "05",
        title: "Clarity for Complex B2B Workflows",
        desc: "Enterprise tools pack real operational density—approvals, audit logs, inventory matrices, and role-based views. We organize hierarchy, progressive disclosure, and empty/error states carefully so power users move fast while new staff onboard easily.",
        img: "/images/services/material-management.jpg"
      },
      {
        num: "06",
        title: "Validated Flows Before Engineering",
        desc: "Changing a workflow in Figma costs hours; changing it after backend APIs ship costs weeks. We map journeys, test interactive prototypes against real edge cases, and align stakeholders early so development stays focused and predictable.",
        img: "/images/services/ui-ux-design.jpg"
      },
      {
        num: "07",
        title: "Designed for Global & RTL Languages",
        desc: "Translated UI breaks fast when buttons are sized tightly for short English labels. We account for text expansion in French and Spanish as well as mirrored Right-to-Left (RTL) layouts and Arabic typography so global launches look native.",
        img: "/images/services/ui-ux-options/option-2-multidevice-mockup.jpg"
      }
    ]
  },
  {
    id: "it-consultancy",
    slug: "IT-consultancy",
    title: "Strategic IT Consultancy",
    shortDescription: "AI governance, portfolio build-vs-buy decisions, tech debt prioritization, and Cloud+ FinOps.",
    fullDescription: "Strategic IT leadership has shifted from slide decks and speculative pilots to measurable operational control. We partner with founders, CTOs, and business leaders to govern production AI safely, prioritize technical debt blocking real growth, make disciplined build-vs-buy sourcing decisions, and rein in sprawling cloud, SaaS, and AI inference costs.",
    iconName: "TrendingUp",
    image: "/images/services/it-strategy-consultancy.jpg",
    features: [
      "AI Governance & Control Loops",
      "Portfolio Build vs. Buy Strategy",
      "Tech Debt Prioritization",
      "Cloud+ & AI FinOps Advisory",
      "Vendor & Stack Due Diligence",
      "Fractional CTO & ADRs"
    ],
    capabilities: [
      "Two-Tier AI Governance & Identity Attribution",
      "Layered Core-vs-Custom Sourcing Blueprints",
      "Data-Bottleneck & Modernization Scoring",
      "Real-Time Runtime Spend & Budget Guardrails",
      "Independent SaaS & Cloud Vendor Audits",
      "Architecture Decision Records & Team Enablement"
    ],
    deliverables: [
      "Executive IT strategy and AI governance blueprint",
      "Build-vs-buy scorecard and vendor evaluation matrix",
      "Prioritized tech debt and modernization roadmap",
      "Architecture decision records (ADRs) and FinOps baseline"
    ],
    mosaicHeading: "Our Strategic IT Consultancy Services",
    mosaicCards: [
      {
        num: "01",
        title: "AI Governance & Control Loops",
        desc: "Move from ad-hoc pilots to governed production AI with clear ownership, identity-bound usage tracking, and compliance guardrails.",
        img: "/images/services/it-strategy-consultancy.jpg"
      },
      {
        num: "02",
        title: "Portfolio Build vs. Buy Strategy",
        desc: "Buy commodity infrastructure to move fast and build strictly what differentiates your business—avoiding both bloat and lock-in.",
        img: "/images/blog/insight-1-hd.jpg"
      },
      {
        num: "03",
        title: "Tech Debt Prioritization",
        desc: "Tie refactoring directly to business value by clearing the legacy bottlenecks blocking real-time data pipelines and AI adoption.",
        img: "/images/about/cloud-infrastructure.jpg"
      },
      {
        num: "04",
        title: "Cloud+ & AI FinOps Advisory",
        desc: "Govern total technology value across public cloud, SaaS licenses, and volatile AI token spend with runtime budget guardrails.",
        img: "/images/services/genai/semantic-cache.jpg"
      },
      {
        num: "05",
        title: "Vendor & Stack Due Diligence",
        desc: "Evaluate platforms, pricing tiers, security posture, and exit risks objectively before signing multi-year enterprise contracts.",
        img: "/images/about/integrity.jpg"
      },
      {
        num: "06",
        title: "Fractional CTO & ADRs",
        desc: "Equip growing teams with senior technical direction, documented Architecture Decision Records (ADRs), and clear hiring plans.",
        img: "/images/highlights/highlight-team-v2.png"
      }
    ],
    whyChooseHeading: "Why Choose ROACS for Strategic IT Consultancy",
    whyChooseDescription: "Practical, engineering-grounded advisory focused on real risk, controllable spend, and decisions your team can execute.",
    whyChooseSlides: [
      {
        num: "01",
        title: "AI Governance Built for Execution",
        desc: "Scaling AI without clear controls creates silent compliance and budget risk. We establish practical two-tier governance—tying model access and token spend to verified business identities while mapping guardrails to your regulatory environment.",
        img: "/images/services/it-strategy-consultancy.jpg"
      },
      {
        num: "02",
        title: "Disciplined Build vs. Buy Decisions",
        desc: "Buying generic SaaS creates rigid lock-in, while building everything in-house drains engineering capacity. We help leaders apply a clean portfolio approach: buy standard commodity layers, build proprietary differentiators, and keep data cleanly decoupled.",
        img: "/images/blog/insight-1-hd.jpg"
      },
      {
        num: "03",
        title: "Tech Debt Tied to Business Value",
        desc: "Rewriting working code for aesthetic perfection wastes budget. We target the specific legacy systems, monolithic bottlenecks, and siloed data stores that actively slow down product launches, analytics accuracy, or AI readiness.",
        img: "/images/about/cloud-infrastructure.jpg"
      },
      {
        num: "04",
        title: "Expanded FinOps for Cloud, SaaS & AI",
        desc: "Monthly invoices arrive far too late when bursty AI inference and sprawling SaaS seats overshoot budgets quickly. We introduce shift-left cost modeling, automated routing, and hard runtime spend guardrails so leadership controls total technology value.",
        img: "/images/services/genai/semantic-cache.jpg"
      },
      {
        num: "05",
        title: "Unbiased Vendor & Stack Audits",
        desc: "We do not resell third-party licenses. Our evaluations score frameworks, cloud providers, and AI vendors transparently on total cost of ownership, integration friction, security posture, and long-term exit flexibility.",
        img: "/images/about/integrity.jpg"
      },
      {
        num: "06",
        title: "Senior Technical Leadership On Demand",
        desc: "Every recommendation leaves behind clear Architecture Decision Records (ADRs), pragmatic quarterly milestones, and coaching for your internal engineers—so alignment outlives the engagement instead of gathering dust in a slide deck.",
        img: "/images/highlights/highlight-team-v2.png"
      }
    ]
  },
  {
    id: "ai-consulting",
    slug: "ai-consulting",
    title: "AI Consulting",
    shortDescription: "Practical AI strategy, readiness audits, and architecture planning.",
    fullDescription: "AI consulting helps businesses identify where artificial intelligence can create measurable value. It includes AI strategy development, readiness assessment, implementation planning, technology selection, governance, and integration support to improve efficiency, automate operations, and enable data-driven decision-making.",
    iconName: "BrainCircuit",
    image: "/images/services/ai-solutions.jpg",
    features: [],
    capabilities: [],
    deliverables: []
  },
  {
    id: "generative-ai-llm",
    slug: "generative-ai-llm",
    title: "Generative AI & LLM Systems",
    shortDescription: "Model-agnostic LLM gateways, tool-calling agents, and private deployments built for production.",
    fullDescription: "Production generative AI goes far beyond wrapping a chat API. Modern LLM systems require decoupled model gateways, standardized tool protocols such as MCP, identity-enforced retrieval, semantic caching, and continuous behavioral evaluation. Roacs designs and ships reliable language model architectures that your teams can govern, audit, and evolve as newer models arrive.",
    iconName: "BrainCircuit",
    image: "/images/services/genai/llm-gateway.jpg",
    features: [
      "Model-Agnostic LLM Gateways",
      "Tool Calling & MCP Integration",
      "Private & Fine-Tuned Models",
      "Semantic Caching & Cost Control",
      "Deterministic Guardrails & Security",
      "LLMOps & Continuous Evaluation"
    ],
    capabilities: [
      "Multi-Provider Routing & Automatic Failover",
      "Structured Output Validation (JSON Schema / Pydantic)",
      "VPC-Isolated Open-Weight Model Hosting",
      "Stateful Multi-Agent Orchestration",
      "RBAC Pre-Filtering & PII Redaction",
      "Hallucination & Semantic Drift Monitoring"
    ],
    deliverables: [
      "Centralized LLM gateway with routing, rate limits, and spend tracking",
      "MCP-compliant tool connectors with strict input/output schemas",
      "Automated evaluation suite and prompt rollback pipeline",
      "Security, access-control, and data-residency documentation"
    ],
    mosaicHeading: "Our Generative AI & LLM Systems",
    mosaicCards: [
      {
        num: "01",
        title: "Model-Agnostic LLM Gateways",
        desc: "Route requests across frontier APIs and open-weight models through one gateway with automatic failover, rate limits, and per-team cost tracking.",
        img: "/images/services/genai/llm-gateway.jpg"
      },
      {
        num: "02",
        title: "Tool Calling & MCP Integration",
        desc: "Expose internal APIs and databases through standardized Model Context Protocol (MCP) connectors with strict typed schemas before any action executes.",
        img: "/images/services/genai/mcp-tools.jpg"
      },
      {
        num: "03",
        title: "Private & Fine-Tuned Models",
        desc: "Deploy open-weight models inside your own VPC or fine-tune smaller domain models when data residency, latency, or predictable cost matter most.",
        img: "/images/services/genai/private-models.jpg"
      },
      {
        num: "04",
        title: "LLMOps & Continuous Evaluation",
        desc: "Catch silent hallucinations and quality drift early with automated shadow test sets, behavioral traces, and one-step rollback for prompts and retrievers.",
        img: "/images/services/genai/llmops-evals.jpg"
      },
      {
        num: "05",
        title: "Deterministic Guardrails & Security",
        desc: "Enforce permissions at the data layer before retrieval, redact PII in transit, and defend against prompt injection with verifiable policy checks.",
        img: "/images/services/genai/security-guardrails.jpg"
      },
      {
        num: "06",
        title: "Semantic Caching & Cost Control",
        desc: "Serve repeated and semantically similar requests from a vector cache and route simple tasks to smaller models to cut latency and token spend.",
        img: "/images/services/genai/semantic-cache.jpg"
      }
    ],
    whyChooseHeading: "Why Choose ROACS for Generative AI & LLM Systems",
    whyChooseDescription: "Modular, vendor-independent LLM engineering built for accuracy, predictable costs, and strict enterprise governance.",
    whyChooseSlides: [
      {
        num: "01",
        title: "No Vendor Lock-In",
        desc: "Hardcoding a single model provider into your app creates unnecessary risk when pricing, rate limits, or model quality shifts. We build behind a clean gateway abstraction so you can switch frontier models, run A/B evaluations, or fall back to self-hosted alternatives without rewriting product code.",
        img: "/images/services/genai/llm-gateway.jpg"
      },
      {
        num: "02",
        title: "Data-Layer Access Control",
        desc: "Asking a language model in a prompt to respect user permissions is never reliable enough for real business data. We enforce identity and role-based access rules directly against your databases and vector stores before context ever enters the model window.",
        img: "/images/services/genai/security-guardrails.jpg"
      },
      {
        num: "03",
        title: "Standardized Tool Protocols (MCP)",
        desc: "Instead of maintaining fragile one-off glue code for every agent workflow, we expose your internal services through typed, reusable tool interfaces aligned with the Model Context Protocol. Every call is schema-validated, logged, and bounded by clear permission scopes.",
        img: "/images/services/genai/mcp-tools.jpg"
      },
      {
        num: "04",
        title: "Right-Sized Models for Every Task",
        desc: "Not every request needs the largest, slowest frontier model. We design tiered routing that sends routine classification, extraction, and summarization to fast, low-cost models while reserving reasoning-heavy models for genuinely complex multi-step work.",
        img: "/images/services/genai/semantic-cache.jpg"
      },
      {
        num: "05",
        title: "Private Hosting & Fine-Tuning",
        desc: "For regulated industries or strict data-residency requirements, we deploy quantized open-weight models inside your private cloud or on-prem GPU infrastructure. When prompting alone hits a ceiling, we fine-tune specialized models on curated, verified domain datasets.",
        img: "/images/services/genai/private-models.jpg"
      },
      {
        num: "06",
        title: "Structured, Reliable Outputs",
        desc: "Downstream software cannot depend on free-form paragraphs. We constrain model outputs with strict JSON schemas, Pydantic validators, and automatic retry-on-mismatch logic so integrations into your billing, CRM, and analytics pipelines stay predictable.",
        img: "/images/services/genai/mcp-tools.jpg"
      },
      {
        num: "07",
        title: "Behavioral Observability & Evals",
        desc: "Uptime checks alone will not catch a model that returns confident but wrong answers. We wire up end-to-end trace logging, automated regression suites, and versioned prompt evaluation so every change is measured against real test cases before reaching users.",
        img: "/images/services/genai/llmops-evals.jpg"
      },
      {
        num: "08",
        title: "Controlled Stateful Agents",
        desc: "When language models trigger real writes—updating orders, sending external emails, or modifying records—we wrap them in deterministic state machines with clear retry limits and human approval gates for sensitive actions.",
        img: "/images/services/genai/security-guardrails.jpg"
      },
      {
        num: "09",
        title: "Transparent Token & Latency Economics",
        desc: "We track cost per workflow, cache hit rates, and p95 latency from day one. By combining semantic caching, context trimming, and smart model routing, teams avoid surprise API bills while keeping user-facing responses snappy.",
        img: "/images/services/genai/semantic-cache.jpg"
      }
    ]
  },
  {
    id: "domain-rag-knowledge-ai",
    slug: "domain-rag-knowledge-ai",
    title: "Domain RAG & Knowledge AI",
    shortDescription: "Hybrid search, GraphRAG, and permission-aware retrieval grounded in your private company data.",
    fullDescription: "Standard vector search breaks down on real enterprise knowledge—missing exact part numbers, cross-document dependencies, and user access rules. Modern Domain RAG unifies dense vector search, BM25 keyword matching, knowledge graphs (GraphRAG), cross-encoder reranking, and strict ACL pre-filtering so every answer stays accurate, cited, and restricted to what each user is allowed to see.",
    iconName: "BrainCircuit",
    image: "/images/services/rag/hybrid-search.jpg",
    features: [
      "Hybrid Search & RRF Fusion",
      "GraphRAG & Multi-Hop Reasoning",
      "Agentic & Adaptive Retrieval",
      "Contextual Chunking & Indexing",
      "Cross-Encoder Reranking",
      "Permission-Aware Knowledge ACLs"
    ],
    capabilities: [
      "Dense Vector + Sparse BM25 Hybrid Pipelines",
      "Entity Extraction & Knowledge Graph Traversal",
      "Tiered Query Routing (Linear vs. Agentic RAG)",
      "Multimodal Parsing for PDFs, Tables & Diagrams",
      "Inline Source Citations & Groundedness Checks",
      "Automated Faithfulness & Precision Evaluation"
    ],
    deliverables: [
      "Dual ingestion and query retrieval pipeline architecture",
      "Permission-synced hybrid and GraphRAG knowledge index",
      "Citation-grounded response layer with hallucination checks",
      "Continuous evaluation suite tracking precision and faithfulness"
    ],
    mosaicHeading: "Our Domain RAG & Knowledge AI Services",
    mosaicCards: [
      {
        num: "01",
        title: "Hybrid Search & RRF Fusion",
        desc: "Combine semantic vector search with exact BM25 keyword matching using Reciprocal Rank Fusion so queries find both concepts and exact codes.",
        img: "/images/services/rag/hybrid-search.jpg"
      },
      {
        num: "02",
        title: "GraphRAG & Multi-Hop Reasoning",
        desc: "Connect entities, policies, and system dependencies inside a knowledge graph to answer cross-document questions flat vector stores miss.",
        img: "/images/services/rag/graph-rag.jpg"
      },
      {
        num: "03",
        title: "Agentic & Adaptive Retrieval",
        desc: "Decompose complex questions into targeted sub-queries, check context sufficiency, and re-retrieve automatically when evidence is missing.",
        img: "/images/services/rag/agentic-rag.jpg"
      },
      {
        num: "04",
        title: "Contextual Chunking & Indexing",
        desc: "Preserve document hierarchy with parent summaries and structural headers so every indexed passage retains its full meaning out of context.",
        img: "/images/services/rag/contextual-chunking.jpg"
      },
      {
        num: "05",
        title: "Cross-Encoder Reranking",
        desc: "Score and filter candidate passages through a cross-encoder before generation to cut noise, reduce hallucinations, and lower token spend.",
        img: "/images/services/rag/reranking.jpg"
      },
      {
        num: "06",
        title: "Permission-Aware Knowledge ACLs",
        desc: "Sync source document permissions and verify user security groups at query time so restricted records are never surfaced or leaked.",
        img: "/images/about/integrity.jpg"
      }
    ],
    whyChooseHeading: "Why Choose ROACS for Domain RAG & Knowledge AI",
    whyChooseDescription: "Retrieval architectures engineered for exact citations, multi-hop accuracy, and strict permission enforcement across real company data.",
    whyChooseSlides: [
      {
        num: "01",
        title: "Hybrid Recall Over Guesswork",
        desc: "Pure vector search struggles with SKUs, contract clauses, regulatory IDs, and internal acronyms. We pair dense embeddings with sparse BM25 search and fuse results via Reciprocal Rank Fusion so teams retrieve both exact matches and conceptually related passages reliably.",
        img: "/images/services/rag/hybrid-search.jpg"
      },
      {
        num: "02",
        title: "Multi-Hop Answers With GraphRAG",
        desc: "When an answer depends on relationships spread across dozens of files—such as policy dependencies, supplier networks, or product compatibility—flat chunks fall short. We combine knowledge graphs with vector lookup to trace multi-hop links accurately.",
        img: "/images/services/rag/graph-rag.jpg"
      },
      {
        num: "03",
        title: "Tiered Agentic Retrieval",
        desc: "Not every question needs a slow, multi-step agent loop. We route straightforward lookups through a fast linear hybrid pipeline and reserve agentic plan-and-execute retrieval for ambiguous, cross-source analytical questions—balancing deep accuracy with predictable latency and cost.",
        img: "/images/services/rag/agentic-rag.jpg"
      },
      {
        num: "04",
        title: "Hierarchy-Preserving Chunking",
        desc: "Fixed-size token slicing splits tables, separates headings from rules, and strips away vital context. Our ingestion pipelines inject document hierarchy, parent summaries, and metadata headers into each chunk so retrieved passages make complete sense on their own.",
        img: "/images/services/rag/contextual-chunking.jpg"
      },
      {
        num: "05",
        title: "Precision Reranking First",
        desc: "Dumping dozens of loosely relevant paragraphs into a prompt degrades answer quality and drives up token bills. We pass wider candidate pools through cross-encoder rerankers so only the tightest, highest-signal evidence reaches the language model.",
        img: "/images/services/rag/reranking.jpg"
      },
      {
        num: "06",
        title: "Query-Time Access Control (ACLs)",
        desc: "Enterprise search cannot leak HR records, executive memos, or client contracts to unauthorized staff. We enforce tenant segregation and check live user permissions at query time before passages are ever retrieved or placed into the model context.",
        img: "/images/about/integrity.jpg"
      },
      {
        num: "07",
        title: "Verifiable Citations & Provenance",
        desc: "Every answer should let your team inspect the exact source behind each claim. We wire strict inline citation tracing and groundedness checks so responses link directly back to verified pages, clauses, or database records—and abstain clearly when evidence is absent.",
        img: "/images/about/quality.jpg"
      },
      {
        num: "08",
        title: "Multimodal Document Ingestion",
        desc: "Real company knowledge rarely lives in plain text alone. Our pipelines parse scanned PDFs, complex nested tables, slide decks, and technical diagrams into clean structured representations so valuable data locked inside visual layouts becomes searchable.",
        img: "/images/services/rag/multimodal-ingestion.jpg"
      },
      {
        num: "09",
        title: "Continuous RAG Evaluation",
        desc: "Knowledge bases change daily, and retrieval quality quietly drifts if left unmeasured. We deploy automated evaluation pipelines tracking faithfulness, context precision, and answer relevancy on every index update and release—keeping trust high after launch.",
        img: "/images/services/rag/rag-evaluation.jpg"
      }
    ]
  },
  {
    id: "machine-learning-analytics",
    slug: "machine-learning-analytics",
    title: "Machine Learning & Analytics",
    shortDescription: "Unified semantic layers, predictive modeling, and production MLOps built for decisions you can trust.",
    fullDescription: "Modern analytics and machine learning fail when dashboards, notebooks, and production models each define business metrics differently. We build unified semantic layers, centralized feature stores, predictive models, and automated MLOps pipelines so forecasting, anomaly detection, and executive reporting all run off one reliable source of truth.",
    iconName: "BrainCircuit",
    image: "/images/about/ai-cloud-solutions.jpg",
    features: [
      "Demand & Revenue Forecasting",
      "Unified Semantic Layers",
      "Feature Stores & Data Pipelines",
      "Anomaly & Fraud Detection",
      "Customer Churn & Propensity Models",
      "Production MLOps & Drift Monitoring"
    ],
    capabilities: [
      "Time-Series Forecasting & Inventory Planning",
      "Code-First Semantic Models (dbt / Cube)",
      "Real-Time Streaming & Batch Feature Serving",
      "Automated CI/CD/CT Retraining Pipelines",
      "Data & Concept Drift Detection",
      "Explainable Predictions & Model Lineage"
    ],
    deliverables: [
      "Production-grade predictive models with full lineage",
      "Shared semantic layer powering BI and ML features",
      "Automated training, validation, and drift-monitoring pipelines",
      "Executive analytics dashboards and KPI documentation"
    ],
    mosaicHeading: "Our Machine Learning & Analytics Services",
    mosaicCards: [
      {
        num: "01",
        title: "Demand & Revenue Forecasting",
        desc: "Predict sales, inventory needs, and seasonal capacity with time-series models tested against your real historical cycles.",
        img: "/images/services/material-management.jpg"
      },
      {
        num: "02",
        title: "Unified Semantic Layers",
        desc: "Define core business metrics once in code so BI dashboards, predictive models, and AI assistants always return matching numbers.",
        img: "/images/blog/insight-1-hd.jpg"
      },
      {
        num: "03",
        title: "Feature Stores & Data Pipelines",
        desc: "Compute and serve ML features identically in training and production to eliminate silent train-serve skew across teams.",
        img: "/images/about/cloud-infrastructure.jpg"
      },
      {
        num: "04",
        title: "Anomaly & Fraud Detection",
        desc: "Spot unusual transactions, equipment faults, and billing outliers in real time before small issues turn into major losses.",
        img: "/images/services/cybersecurity.jpg"
      },
      {
        num: "05",
        title: "Churn & Propensity Modeling",
        desc: "Identify which accounts are likely to renew, expand, or leave early so your commercial and support teams focus where it counts.",
        img: "/images/about/customer-focus.jpg"
      },
      {
        num: "06",
        title: "Production MLOps & Drift Monitoring",
        desc: "Automate model versioning, retraining triggers, and live drift alerts so predictive accuracy stays sharp long after launch.",
        img: "/images/services/cloud-devops.jpg"
      }
    ],
    whyChooseHeading: "Why Choose ROACS for Machine Learning & Analytics",
    whyChooseDescription: "From clean metric definitions to live drift monitoring—predictive systems built to stay accurate inside real operations.",
    whyChooseSlides: [
      {
        num: "01",
        title: "One Semantic Layer for BI & AI",
        desc: "When finance, operations, and data science calculate 'active customer' or 'net margin' differently, nobody trusts the numbers. We define core metrics once in a code-first semantic layer so dashboards, predictive models, and text-to-SQL tools all pull identical, governed definitions.",
        img: "/images/blog/insight-1-hd.jpg"
      },
      {
        num: "02",
        title: "Zero Train-Serve Skew With Feature Stores",
        desc: "A model that performs well in a notebook can fail silently in production if live features are calculated differently than training features. We centralize feature pipelines so both batch training and real-time inference consume the exact same validated logic.",
        img: "/images/about/cloud-infrastructure.jpg"
      },
      {
        num: "03",
        title: "Accurate Demand & Inventory Forecasting",
        desc: "Overstocking ties up cash while stockouts lose customers. We build multi-horizon time-series forecasting models that factor in seasonality, lead times, promotions, and external trends so planning teams make sharper purchasing decisions.",
        img: "/images/services/material-management.jpg"
      },
      {
        num: "04",
        title: "Real-Time Anomaly & Outlier Detection",
        desc: "Waiting for monthly reports means discovering revenue leaks, payment abuse, or sensor failures too late. Our streaming detection pipelines flag statistically unusual behavior as it happens and route clear alerts straight to the owning team.",
        img: "/images/services/cybersecurity.jpg"
      },
      {
        num: "05",
        title: "Churn, Propensity & Next-Best-Action",
        desc: "Customer data holds clear signals well before an account cancels or upgrades. We train interpretable propensity and retention models integrated directly into your CRM so account managers act on prioritized, practical recommendations.",
        img: "/images/about/customer-focus.jpg"
      },
      {
        num: "06",
        title: "Versioned Models & Reproducible Lineage",
        desc: "Every prediction in a regulated or high-stakes workflow must be traceable. We version code, data snapshots, feature schemas, and model weights together so your team can audit exactly how any output was produced and roll back safely when needed.",
        img: "/images/about/integrity.jpg"
      },
      {
        num: "07",
        title: "Automated CI/CD/CT Pipelines",
        desc: "Manual model retraining stalls as soon as the original data scientist moves to another project. We wire automated integration, deployment, and continuous retraining triggers tied to schedule or performance thresholds so pipelines run reliably without heroics.",
        img: "/images/services/cloud-devops.jpg"
      },
      {
        num: "08",
        title: "Data & Concept Drift Monitoring",
        desc: "Customer behavior, pricing, and market conditions shift constantly, causing models to decay quietly. We track statistical input drift, prediction distributions, and live ground-truth accuracy so degradation is caught before decisions suffer.",
        img: "/images/blog/insight-2-hd.jpg"
      },
      {
        num: "09",
        title: "Explainable Models Teams Trust",
        desc: "Operations managers rarely act on a black-box score they cannot justify. We pair predictive outputs with clear feature attributions, confidence bands, and plain-language drivers so stakeholders understand why a forecast or risk flag moved.",
        img: "/images/about/quality.jpg"
      },
      {
        num: "10",
        title: "Pricing & Resource Optimization",
        desc: "Beyond predicting what will happen, optimization models help decide what to do next. We build allocation, routing, and dynamic pricing pipelines that weigh real operational constraints like capacity, delivery windows, and margin targets.",
        img: "/images/case-studies/cs-logistics.jpg"
      },
      {
        num: "11",
        title: "Cross-Functional Data Ownership",
        desc: "Analytics succeeds when data engineers, analysts, and software teams share clean contracts. We treat metric and feature definitions like production code—with pull-request reviews, automated tests, and active schema monitoring—so changes never break downstream dashboards or models.",
        img: "/images/highlights/highlight-team-v2.png"
      }
    ]
  },
  {
    id: "computer-vision-ocr",
    slug: "computer-vision-ocr",
    title: "Computer Vision & OCR",
    shortDescription: "Vision-language document parsing, visual inspection, and structured extraction built for accuracy.",
    fullDescription: "Legacy OCR breaks on skewed scans, nested tables, and handwritten annotations. Modern computer vision combines Vision-Language Models (VLMs), deterministic layout parsers, image preprocessing, and schema-constrained JSON extraction so invoices, contracts, schematics, and factory camera feeds turn into validated, ready-to-use data.",
    iconName: "BrainCircuit",
    image: "/images/case-studies/cs-safety.jpg",
    features: [
      "VLM-Powered Document Parsing",
      "Image Preprocessing & Cleanup",
      "Schema-Constrained JSON Output",
      "Visual Quality & Defect Inspection",
      "Per-Field Confidence Scoring",
      "Visual PII Redaction & Privacy"
    ],
    capabilities: [
      "Hybrid Layout Parser + VLM Routing",
      "Multi-Page Table & Handwriting Extraction",
      "Mathematical & Cross-Field Validation Rules",
      "Bounding-Box Grounding & Visual Audit Trails",
      "Real-Time Camera & Manufacturing Inspection",
      "On-Prem & Air-Gapped Quantized VLM Hosting"
    ],
    deliverables: [
      "Hybrid OCR and VLM document extraction pipeline",
      "Schema-validated JSON integration for ERP and CRM",
      "Automated validation and exception-routing queues",
      "Accuracy benchmarks across layout and field-level F1"
    ],
    mosaicHeading: "Our Computer Vision & OCR Services",
    mosaicCards: [
      {
        num: "01",
        title: "VLM-Powered Document Parsing",
        desc: "Extract complex tables, multi-column layouts, and handwritten notes using specialized Vision-Language Models instead of brittle legacy OCR.",
        img: "/images/services/rag/multimodal-ingestion.jpg"
      },
      {
        num: "02",
        title: "Image Preprocessing & Cleanup",
        desc: "Deskew, rotate, enhance contrast, and crop messy phone photos or faxes automatically before extraction to boost field accuracy.",
        img: "/images/services/rag/contextual-chunking.jpg"
      },
      {
        num: "03",
        title: "Schema-Constrained JSON Output",
        desc: "Force extracted fields into strict Pydantic or JSON schemas with bounding-box coordinates ready to write into your ERP.",
        img: "/images/services/api-microservices.jpg"
      },
      {
        num: "04",
        title: "Visual Quality & Defect Inspection",
        desc: "Analyze live camera feeds on production lines and warehouses to flag surface defects, missing labels, or safety hazards instantly.",
        img: "/images/industries/ind-manufacturing-v2.jpg"
      },
      {
        num: "05",
        title: "Per-Field Confidence Scoring",
        desc: "Score every extracted field individually so high-confidence records process automatically while uncertain fields go to human review.",
        img: "/images/services/rag/rag-evaluation.jpg"
      },
      {
        num: "06",
        title: "Visual PII Redaction & Privacy",
        desc: "Mask sensitive names, IDs, and health data directly inside document images before storing files or calling external model APIs.",
        img: "/images/services/cybersecurity.jpg"
      },
      {
        num: "07",
        title: "Multi-Page Table & Handwriting Extraction",
        desc: "Reconstruct dense nested tables, line-item schedules, and handwritten notes across multi-page contracts, claims, and forms without losing row or column structure.",
        img: "/images/services/material-management.jpg",
        colSpan: 2
      },
      {
        num: "08",
        title: "Math & Cross-Field Validation",
        desc: "Verify line-item sums, tax totals, date formats, and vendor IDs automatically against your master database before writing extracted records into production.",
        img: "/images/about/quality.jpg"
      },
      {
        num: "09",
        title: "On-Prem & Air-Gapped VLM Hosting",
        desc: "Run quantized document Vision-Language Models inside your private GPU nodes or on-premises servers when strict residency rules forbid third-party APIs.",
        img: "/images/services/genai/private-models.jpg"
      }
    ],
    whyChooseHeading: "Why Choose ROACS for Computer Vision & OCR",
    whyChooseDescription: "Built for real scans, unpredictable layouts, and strict validation rules—not just clean sample PDFs.",
    whyChooseSlides: [
      {
        num: "01",
        title: "Hybrid VLM + Parser Routing",
        desc: "Running a heavy Vision-Language Model on every simple digital invoice wastes budget and slows throughput. We pair fast, deterministic layout parsers for standardized forms with specialized VLMs for complex, handwritten, or multi-page packets.",
        img: "/images/services/rag/multimodal-ingestion.jpg"
      },
      {
        num: "02",
        title: "Preprocessing for Messy Real Scans",
        desc: "Documents rarely arrive cleanly scanned. Our pipelines automatically deskew tilted pages, correct orientation, boost low contrast, and split multi-document packets before any model runs—delivering noticeably higher accuracy on real mobile photos and faxes.",
        img: "/images/services/rag/contextual-chunking.jpg"
      },
      {
        num: "03",
        title: "Schema-Constrained Extraction",
        desc: "Free-form text descriptions cannot be imported straight into accounting or logistics software. We use constrained decoding to guarantee strict JSON outputs matching your exact ERP schema, complete with page and bounding-box coordinates.",
        img: "/images/services/api-microservices.jpg"
      },
      {
        num: "04",
        title: "Math & Cross-Field Validation",
        desc: "Never trust raw extraction blindly. After parsing, deterministic checks verify that line-item totals match the grand total, dates follow valid formats, and vendor IDs exist in your master database—catching errors before bad records enter production.",
        img: "/images/about/quality.jpg"
      },
      {
        num: "05",
        title: "Per-Field Confidence & Straight-Through Processing",
        desc: "A single document-level score forces humans to check everything when only one digit is blurry. We score every field individually so clean records flow straight through automatically and reviewers only inspect the exact highlighted field in doubt.",
        img: "/images/services/rag/rag-evaluation.jpg"
      },
      {
        num: "06",
        title: "Visual Inspection & Safety Monitoring",
        desc: "Beyond paperwork, our computer vision models inspect manufactured parts, track warehouse inventory, verify packaging labels, and monitor workplace ergonomics or safety zones in real time using standard camera hardware.",
        img: "/images/case-studies/cs-safety.jpg"
      },
      {
        num: "07",
        title: "Visual PII Redaction & Compliance",
        desc: "Financial, legal, and healthcare files carry strict privacy rules. We apply localized visual masking to redact personal identifiers, account numbers, and protected health information directly on the image layer before downstream processing.",
        img: "/images/services/cybersecurity.jpg"
      },
      {
        num: "08",
        title: "On-Prem & Air-Gapped VLM Hosting",
        desc: "When documents cannot leave your network, we deploy compact quantized document VLMs on your private GPU nodes or on-premises servers—giving you full data residency, predictable inference costs, and zero third-party exposure.",
        img: "/images/services/genai/private-models.jpg"
      }
    ]
  },
  {
    id: "multi-tenant-saas",
    slug: "multi-tenant-saas",
    title: "Multi-Tenant SaaS Platforms",
    shortDescription: "Row-level tenant isolation, SSO/SCIM identity, and usage-based billing built for B2B scale.",
    fullDescription: "Serious B2B SaaS cannot rely on a forgotten WHERE tenant_id clause or bolted-on billing scripts. Modern multi-tenant platforms combine database-enforced PostgreSQL Row-Level Security (RLS), hybrid pool-to-silo isolation for enterprise tiers, SAML/OIDC SSO with SCIM 2.0 provisioning, and idempotent usage-based metering—ready to sell upmarket from launch.",
    iconName: "Globe",
    image: "/images/industries/ind-saas-v2.jpg",
    features: [
      "PostgreSQL Row-Level Security (RLS)",
      "Hybrid Pool-to-Silo Isolation",
      "Enterprise SSO & SCIM 2.0",
      "Usage-Based Billing & Metering",
      "Granular Feature Flags & Limits",
      "Multi-Org Roles & Permissions"
    ],
    capabilities: [
      "Tenant-Scoped Database & Vector Boundaries",
      "Bring-Your-Own-IdP (Okta / Entra ID / Google)",
      "Idempotent Event Metering & AI Token Tracking",
      "API-Gateway Entitlement & Rate-Limit Checks",
      "Automated Onboarding & Workspace Provisioning",
      "Per-Tenant Audit Logs & Cost Attribution"
    ],
    deliverables: [
      "Multi-tenant backend with RLS-enforced data isolation",
      "SAML/OIDC SSO and SCIM 2.0 provisioning integration",
      "Event-driven metering and billing reconciliation pipeline",
      "Tenant admin console and compliance-ready audit logging"
    ],
    mosaicHeading: "Our Multi-Tenant SaaS Services",
    mosaicCards: [
      {
        num: "01",
        title: "PostgreSQL Row-Level Security (RLS)",
        desc: "Enforce tenant boundaries directly inside the database engine so a missed application query can never leak cross-tenant data.",
        img: "/images/services/cybersecurity.jpg"
      },
      {
        num: "02",
        title: "Hybrid Pool-to-Silo Isolation",
        desc: "Run SMB accounts efficiently on pooled infrastructure while promoting regulated enterprise clients to dedicated schemas or databases.",
        img: "/images/about/cloud-infrastructure.jpg"
      },
      {
        num: "03",
        title: "Enterprise SSO & SCIM 2.0",
        desc: "Support Okta, Entra ID, and Google Workspace with dynamic issuer routing and automated join/leave provisioning.",
        img: "/images/about/integrity.jpg"
      },
      {
        num: "04",
        title: "Usage-Based Billing & Metering",
        desc: "Track seats, API calls, storage, and AI tokens with idempotent event streams reconciled cleanly against Stripe or Lago.",
        img: "/images/services/material-management.jpg"
      },
      {
        num: "05",
        title: "Granular Feature Flags & Limits",
        desc: "Gate plan tiers, add-ons, and consumption quotas at the API gateway before expensive compute or AI jobs execute.",
        img: "/images/services/genai/llm-gateway.jpg"
      },
      {
        num: "06",
        title: "Multi-Org Roles & Permissions",
        desc: "Decouple user identity from workspace membership so consultants and partners can switch cleanly between organizations.",
        img: "/images/industries/ind-saas-v2.jpg"
      },
      {
        num: "07",
        title: "Per-Tenant Observability, Noisy-Neighbor Protection & Cost Attribution",
        desc: "Track latency, queue depth, error rates, and cloud or LLM spend per workspace—preventing one heavy tenant from slowing down everyone else while giving finance clear margin visibility.",
        img: "/images/services/genai/llmops-evals.jpg",
        colSpan: 4
      }
    ],
    whyChooseHeading: "Why Choose ROACS for Multi-Tenant SaaS Platforms",
    whyChooseDescription: "Enterprise-ready SaaS foundations built from day one so your platform scales securely upmarket without costly rewrites.",
    whyChooseSlides: [
      {
        num: "01",
        title: "Database-Enforced RLS Isolation",
        desc: "Relying purely on developers to append WHERE tenant_id = ? to every SQL query is an accident waiting to happen. We pair request-scoped middleware with PostgreSQL Row-Level Security so the database engine itself blocks any accidental cross-tenant read or write.",
        img: "/images/services/cybersecurity.jpg"
      },
      {
        num: "02",
        title: "Pool-to-Silo Tier Flexibility",
        desc: "Early-stage growth needs cost-efficient pooled databases, while enterprise procurement often demands dedicated data silos. We decouple logical tenant IDs from physical storage placement so high-value accounts can be promoted to isolated databases without rewriting application code.",
        img: "/images/about/cloud-infrastructure.jpg"
      },
      {
        num: "03",
        title: "Enterprise SSO & SCIM 2.0 Ready",
        desc: "Security reviews stall fast without proper identity lifecycle tools. We integrate SAML/OIDC Bring-Your-Own-IdP login alongside automated SCIM 2.0 provisioning so departing employees lose workspace access immediately—checking a core SOC 2 and ISO requirement.",
        img: "/images/about/integrity.jpg"
      },
      {
        num: "04",
        title: "Clean Multi-Org Identity Modeling",
        desc: "Real B2B users often belong to multiple workspaces—agencies, subsidiaries, or partner teams. We separate user identity from tenant membership early so one person signs in once while carrying distinct roles and permissions inside each organization.",
        img: "/images/industries/ind-saas-v2.jpg"
      },
      {
        num: "05",
        title: "Idempotent Usage & AI Metering",
        desc: "Modern SaaS revenue increasingly tracks usage—API calls, workflow runs, and LLM tokens. We stream metering events asynchronously with strict idempotency keys and automated billing reconciliation so duplicate retries never cause billing disputes or revenue leakage.",
        img: "/images/services/material-management.jpg"
      },
      {
        num: "06",
        title: "Gateway-Level Plan Entitlements",
        desc: "Plan limits should protect your margins automatically. We evaluate tenant entitlements, quotas, and feature flags centrally at the API gateway before triggering expensive background jobs, database exports, or frontier AI calls.",
        img: "/images/services/genai/llm-gateway.jpg"
      },
      {
        num: "07",
        title: "Per-Tenant Health & Margin Visibility",
        desc: "Global averages hide single-tenant problems. We tag traces, queue jobs, and cloud/token usage with the tenant ID so engineering catches noisy-neighbor spikes instantly and leadership knows the exact cost-to-serve of every customer tier.",
        img: "/images/services/genai/llmops-evals.jpg"
      }
    ]
  },
  {
    id: "api-system-integration",
    slug: "api-system-integration",
    title: "API & System Integration",
    shortDescription: "Contract-first APIs, event-driven webhooks, and MCP gateways built for reliable machine-speed integration.",
    fullDescription: "APIs are no longer just simple connectors between two apps—they serve as control planes for event-driven operations, external partners, and autonomous AI agents. We design OpenAPI and AsyncAPI contracts, idempotent write endpoints, signed queue-backed webhooks, and governed MCP gateways so systems stay synchronized cleanly without silent drops or duplicate records.",
    iconName: "Code2",
    image: "/images/services/api-microservices.jpg",
    features: [
      "Contract-First OpenAPI & AsyncAPI",
      "MCP Gateways for AI Agents",
      "Event-Driven Architecture (EDA)",
      "Queue-Backed Signed Webhooks",
      "Distributed Idempotency Keys",
      "Dead-Letter Queues & Replay"
    ],
    capabilities: [
      "REST, GraphQL & gRPC Service Integration",
      "CloudEvents & Kafka/Stream Routing",
      "HMAC Signature Verification & Auth Scopes",
      "ERP, CRM, Billing & Logistics Connectors",
      "Rate Limiting, Caching & Circuit Breakers",
      "Automated Contract & Integration Testing"
    ],
    deliverables: [
      "Versioned OpenAPI and AsyncAPI specifications",
      "Hardened webhook ingestion and retry-replay queues",
      "Idempotent integration middleware with full audit logs",
      "MCP server wrappers and gateway security policies"
    ],
    mosaicHeading: "Our API & System Integration Services",
    mosaicCards: [
      {
        num: "01",
        title: "Contract-First OpenAPI & AsyncAPI",
        desc: "Lock down synchronous REST and asynchronous event schemas before coding to generate typed SDKs, mocks, and automated contract tests.",
        img: "/images/services/api-microservices.jpg"
      },
      {
        num: "02",
        title: "MCP Gateways for AI Agents",
        desc: "Expose internal APIs once through governed Model Context Protocol servers so compatible AI agents invoke tools safely with strict scopes.",
        img: "/images/services/genai/mcp-tools.jpg"
      },
      {
        num: "03",
        title: "Event-Driven Architecture (EDA)",
        desc: "Decouple brittle point-to-point calls using CloudEvents and durable message brokers so downstream outages never block core flows.",
        img: "/images/about/cloud-infrastructure.jpg"
      },
      {
        num: "04",
        title: "Queue-Backed Signed Webhooks",
        desc: "Verify HMAC signatures, persist incoming events immediately to a durable queue, and process asynchronously with zero timeout drops.",
        img: "/images/services/cybersecurity.jpg"
      },
      {
        num: "05",
        title: "Distributed Idempotency Keys",
        desc: "Protect every state-changing endpoint against network retries, webhook replays, and looping AI agents so charges and orders never duplicate.",
        img: "/images/about/integrity.jpg"
      },
      {
        num: "06",
        title: "Dead-Letter Queues & Replay",
        desc: "Route persistently failing payloads into inspectable dead-letter queues with alerts and one-click safe replay once issues are fixed.",
        img: "/images/services/cloud-devops.jpg"
      },
      {
        num: "07",
        title: "Rate Limits & Circuit Breakers",
        desc: "Keep third-party hiccups from cascading across your platform with adaptive throttling, exponential backoff, and jitter.",
        img: "/images/services/genai/llm-gateway.jpg"
      },
      {
        num: "08",
        title: "ERP, CRM, Billing & Logistics Integration",
        desc: "Synchronize orders, invoices, inventory, and customer records cleanly across SAP, Salesforce, HubSpot, Stripe, and custom legacy systems with full reconciliation.",
        img: "/images/services/material-management.jpg",
        colSpan: 2
      },
      {
        num: "09",
        title: "End-to-End Traceability",
        desc: "Pass correlation IDs across every service hop and webhook so engineers diagnose failed syncs in minutes instead of days.",
        img: "/images/services/genai/llmops-evals.jpg"
      }
    ],
    whyChooseHeading: "Why Choose ROACS for API & System Integration",
    whyChooseDescription: "Integration layers built for duplicate-free writes, decoupled reliability, and safe access for both apps and AI agents.",
    whyChooseSlides: [
      {
        num: "01",
        title: "Contract-First Specifications",
        desc: "Undocumented APIs turn every new partner or internal consumer into a guessing game. We author OpenAPI specs for HTTP endpoints and AsyncAPI specs for events upfront—feeding generated SDKs, mock servers, and CI contract tests automatically.",
        img: "/images/services/api-microservices.jpg"
      },
      {
        num: "02",
        title: "Governed MCP Gateways for AI",
        desc: "Connecting multiple AI tools to dozens of internal systems creates brittle point-to-point glue. We wrap approved APIs behind Model Context Protocol (MCP) servers mediated by your API gateway so authentication, rate limits, and permission scopes stay centralized.",
        img: "/images/services/genai/mcp-tools.jpg"
      },
      {
        num: "03",
        title: "Mandatory Idempotency on Writes",
        desc: "In real distributed systems, timeouts and retries guarantee duplicate requests will happen. Every state-changing endpoint enforces distributed idempotency keys backed by atomic locks so replayed webhooks or retried agent calls never double-charge or double-book.",
        img: "/images/about/integrity.jpg"
      },
      {
        num: "04",
        title: "Durable, Signed Webhooks",
        desc: "Processing heavy business logic inside a synchronous webhook handler leads to dropped events under load. We verify cryptographic HMAC signatures, write payloads straight to a durable queue, respond 200 immediately, and handle execution safely with backoff retries.",
        img: "/images/services/cybersecurity.jpg"
      },
      {
        num: "05",
        title: "Event-Driven Decoupling",
        desc: "Chaining five synchronous API calls together means one slow vendor slows down your entire checkout or onboarding flow. We introduce asynchronous event streams (CloudEvents / Kafka / cloud queues) so critical paths stay fast and downstream services catch up reliably.",
        img: "/images/about/cloud-infrastructure.jpg"
      },
      {
        num: "06",
        title: "Reliable ERP, CRM & Payment Sync",
        desc: "Accounting, inventory, and sales tools rarely share identical IDs or schemas. We build clean mapping layers, scheduled reconciliation checks, and exception alerts so discrepancies are caught early instead of surprising finance at month-end.",
        img: "/images/services/material-management.jpg"
      },
      {
        num: "07",
        title: "Gateway Security & Rate Protection",
        desc: "External traffic and machine-speed agents can overwhelm legacy backends fast. We enforce OAuth/OIDC tokens, fine-grained scopes, per-tenant rate limits, and circuit breakers at the gateway layer before requests touch your core databases.",
        img: "/images/services/genai/llm-gateway.jpg"
      },
      {
        num: "08",
        title: "DLQ Inspection & Correlation Traces",
        desc: "When an integration fails on a malformed payload, it should never vanish silently. We route failing messages to dead-letter queues with readable error context, correlation IDs across every hop, and safe replay tooling once the root cause is resolved.",
        img: "/images/services/genai/llmops-evals.jpg"
      }
    ]
  },
  {
    id: "devops-cicd",
    slug: "devops-cicd",
    title: "DevOps & CI/CD Pipelines",
    shortDescription: "GitOps delivery, SLSA/SBOM supply-chain security, ephemeral previews, and automated rollbacks.",
    fullDescription: "Modern CI/CD treats your delivery pipeline as a governed product—not a tangle of shell scripts. By combining declarative GitOps (ArgoCD), immutable artifact promotion, SLSA provenance and SBOM signing, ephemeral pull-request environments, and metrics-driven progressive delivery, teams ship faster while cutting change-failure rates.",
    iconName: "CloudCog",
    image: "/images/services/cloud-devops.jpg",
    features: [
      "GitOps & ArgoCD Sync",
      "SLSA Provenance & SBOMs",
      "Ephemeral PR Environments",
      "Progressive Delivery & Canaries",
      "OIDC Keyless Cloud Runners",
      "Sub-10-Minute CI Pipelines"
    ],
    capabilities: [
      "Build-Once Immutable Image Promotion",
      "Sigstore/Cosign Artifact Signing & Admission Checks",
      "Automated Blue/Green & Canary Rollbacks",
      "Feature-Flagged Dark Launches",
      "Parallelized SAST, SCA & Secret Scanning",
      "DORA & Pipeline Latency Observability"
    ],
    deliverables: [
      "Declarative GitOps and CI/CD workflow repositories",
      "Signed container build pipeline with SBOM output",
      "Automated canary rollout and rollback policies",
      "Ephemeral preview environment lifecycle automation"
    ],
    mosaicHeading: "Our DevOps & CI/CD Pipeline Services",
    mosaicCards: [
      {
        num: "01",
        title: "GitOps & ArgoCD Sync",
        desc: "Declare desired cluster state in Git and let ArgoCD reconcile live environments automatically—no manual shell deploys.",
        img: "/images/services/cloud-devops.jpg"
      },
      {
        num: "02",
        title: "SLSA Provenance & SBOMs",
        desc: "Generate signed SBOMs (Syft/CycloneDX) and SLSA attestations on every build so admission controllers block unverified images.",
        img: "/images/services/cybersecurity.jpg"
      },
      {
        num: "03",
        title: "Ephemeral PR Environments",
        desc: "Spin up isolated preview stacks automatically for every pull request and tear them down on merge to end shared-staging bottlenecks.",
        img: "/images/about/cloud-infrastructure.jpg"
      },
      {
        num: "04",
        title: "Progressive Delivery & Canaries",
        desc: "Shift 5% of live traffic to new releases, watch latency and error rates, and roll back automatically if SLOs dip.",
        img: "/images/services/genai/llmops-evals.jpg"
      },
      {
        num: "05",
        title: "OIDC Keyless Cloud Runners",
        desc: "Eliminate long-lived cloud keys in CI secrets by issuing short-lived OIDC tokens scoped tightly to each pipeline job.",
        img: "/images/about/integrity.jpg"
      },
      {
        num: "06",
        title: "Sub-10-Minute CI Pipelines",
        desc: "Keep developer feedback fast with layer caching, sharded test suites, and parallel non-blocking security checks.",
        img: "/images/services/api-microservices.jpg"
      }
    ],
    whyChooseHeading: "Why Choose ROACS for DevOps & CI/CD Pipelines",
    whyChooseDescription: "Fast, auditable delivery pipelines built to promote verified artifacts safely with zero manual guesswork.",
    whyChooseSlides: [
      {
        num: "01",
        title: "Declarative GitOps With ArgoCD",
        desc: "Imperative deploy scripts drift silently from reality and hide who changed production. We move desired state into Git and wire ArgoCD to reconcile dev, staging, and production clusters automatically—giving you clear pull-request history and instant rollbacks.",
        img: "/images/services/cloud-devops.jpg"
      },
      {
        num: "02",
        title: "Build Once, Promote Exact Digests",
        desc: "Rebuilding an app separately for staging and production risks shipping untested dependency changes. Our pipelines build one immutable container digest, test it thoroughly, and promote that exact SHA digest through every environment via manifest updates.",
        img: "/images/services/api-microservices.jpg"
      },
      {
        num: "03",
        title: "Supply-Chain Security (SLSA & SBOM)",
        desc: "Proving how software was built is now essential for enterprise buyers and regulations. Every build generates a signed Software Bill of Materials (SBOM), Cosign image signature, and SLSA build attestation so clusters reject unsigned or tampered artifacts.",
        img: "/images/services/cybersecurity.jpg"
      },
      {
        num: "04",
        title: "Isolated Ephemeral PR Previews",
        desc: "Shared staging servers cause merge queues, overwritten test data, and stalled QA reviews. We automate on-demand ephemeral preview environments per pull request that spin up cleanly for reviewers and auto-destroy upon merge to keep cloud costs tight.",
        img: "/images/about/cloud-infrastructure.jpg"
      },
      {
        num: "05",
        title: "Metrics-Driven Progressive Delivery",
        desc: "All-or-nothing releases turn minor bugs into full outages. Using Argo Rollouts and feature flags, we decouple deployment from release—routing small live traffic slices first and triggering automated rollbacks the moment error or latency thresholds worsen.",
        img: "/images/services/genai/llmops-evals.jpg"
      },
      {
        num: "06",
        title: "Hardened Runners & Keyless OIDC",
        desc: "Long-lived deploy credentials sitting inside CI settings are prime attack targets. We replace static keys with short-lived OIDC federation, restrict runner permissions, and gate merges with Policy-as-Code rules via OPA or Kyverno.",
        img: "/images/about/integrity.jpg"
      },
      {
        num: "07",
        title: "Fast Feedback & Pipeline Telemetry",
        desc: "Slow, flaky CI breaks developer momentum. We tune caching, shard test suites, and run security scans in parallel to keep builds under 10 minutes—while tracking p95 build times, flaky test rates, and DORA deployment metrics continuously.",
        img: "/images/services/rag/rag-evaluation.jpg"
      }
    ]
  },
  {
    id: "kubernetes-containerization",
    slug: "kubernetes-containerization",
    title: "Kubernetes & Containerization",
    shortDescription: "Karpenter autoscaling, eBPF/Cilium networking, Gateway API routing, and GPU-ready clusters.",
    fullDescription: "Modern Kubernetes has outgrown legacy Cluster Autoscaler node groups, iptables bottlenecks, and retired Ingress-NGINX annotations. We build production clusters using Karpenter for just-in-time node scaling, Cilium/eBPF for low-latency zero-trust networking, standard Gateway API edge routing, and Dynamic Resource Allocation (DRA) for GPU and AI inference workloads.",
    iconName: "CloudCog",
    image: "/images/about/cloud-infrastructure.jpg",
    features: [
      "Karpenter Just-in-Time Autoscaling",
      "Cilium & eBPF Networking",
      "Kubernetes Gateway API Routing",
      "GPU & AI Workload Orchestration",
      "Hardened Minimal Containers",
      "Hubble & DCGM Observability"
    ],
    capabilities: [
      "Mixed Spot + On-Demand Consolidation Pools",
      "Identity-Based L7 Zero-Trust Policies",
      "Dynamic Resource Allocation (DRA) for GPUs",
      "Kueue Job Queues & Gang Scheduling",
      "Multi-Tenant Namespace Isolation",
      "Distroless Images & Runtime Security"
    ],
    deliverables: [
      "Production Kubernetes cluster blueprints in Git",
      "Karpenter NodePools, Cilium policies, and Gateway API routes",
      "GPU scheduling and AI-inference metric dashboards",
      "Cluster upgrade, backup, and disaster-recovery runbooks"
    ],
    mosaicHeading: "Our Kubernetes & Containerization Services",
    mosaicCards: [
      {
        num: "01",
        title: "Karpenter Just-in-Time Autoscaling",
        desc: "Provision right-sized nodes directly from pending pod requests, blend Spot and On-Demand capacity, and consolidate idle nodes automatically.",
        img: "/images/about/cloud-infrastructure.jpg"
      },
      {
        num: "02",
        title: "Cilium & eBPF Networking",
        desc: "Replace slow iptables rules with kernel-level eBPF routing, identity-based L7 security policies, and low-overhead service maps.",
        img: "/images/services/cybersecurity.jpg"
      },
      {
        num: "03",
        title: "Kubernetes Gateway API Routing",
        desc: "Standardize edge routing on Gateway, HTTPRoute, and GRPCRoute—moving cleanly past retired Ingress-NGINX annotations.",
        img: "/images/services/api-microservices.jpg"
      },
      {
        num: "04",
        title: "GPU & AI Workload Orchestration",
        desc: "Schedule training and vLLM inference cleanly using Dynamic Resource Allocation (DRA), Kueue queues, and all-or-nothing gang scheduling.",
        img: "/images/services/genai/private-models.jpg"
      },
      {
        num: "05",
        title: "Hardened Minimal Containers",
        desc: "Build small, reproducible distroless images running non-root with read-only filesystems to shrink CVEs and speed up pod starts.",
        img: "/images/about/integrity.jpg"
      },
      {
        num: "06",
        title: "Hubble & DCGM Observability",
        desc: "Track network flows in real time alongside GPU memory, KV-cache hits, and Time-to-First-Token (TTFT) metrics.",
        img: "/images/services/genai/llmops-evals.jpg"
      },
      {
        num: "07",
        title: "Legacy Ingress & Cluster Migrations",
        desc: "Transition existing clusters off deprecated Ingress controllers and static autoscalers cleanly with zero-downtime traffic shifting.",
        img: "/images/services/cloud-devops.jpg",
        colSpan: 2
      },
      {
        num: "08",
        title: "Multi-Region Resilience & Backup Automation",
        desc: "Protect stateful workloads with Velero snapshots, pod disruption budgets, topology spread constraints, and practiced failover drills.",
        img: "/images/services/rag/rag-evaluation.jpg",
        colSpan: 2
      }
    ],
    whyChooseHeading: "Why Choose ROACS for Kubernetes & Containerization",
    whyChooseDescription: "Lean, modern Kubernetes platforms engineered for fast scaling, kernel-level security, and serious AI workloads.",
    whyChooseSlides: [
      {
        num: "01",
        title: "Karpenter Over Static Node Groups",
        desc: "Rigid node groups leave clusters either starved during spikes or paying for idle servers overnight. We configure Karpenter NodePools to launch right-sized compute in seconds, gracefully handle Spot interruptions, and pack underutilized pods automatically to cut cloud bills.",
        img: "/images/about/cloud-infrastructure.jpg"
      },
      {
        num: "02",
        title: "eBPF Networking With Cilium",
        desc: "Legacy iptables chains and heavy sidecar proxies add latency across every microservice hop. Using Cilium powered by eBPF inside the Linux kernel, we deliver fast routing, identity-aware L7 zero-trust policies, and instant Hubble flow visibility with minimal CPU overhead.",
        img: "/images/services/cybersecurity.jpg"
      },
      {
        num: "03",
        title: "Standardized on Gateway API",
        desc: "With Ingress-NGINX retired, brittle annotation-heavy configs create upgrade debt. We standardize edge traffic on the Kubernetes Gateway API—separating infrastructure Gateways managed by platform teams from developer-owned HTTPRoutes and AI routing extensions.",
        img: "/images/services/api-microservices.jpg"
      },
      {
        num: "04",
        title: "First-Class GPU & AI Scheduling",
        desc: "AI training and LLM serving behave differently than stateless web APIs. We configure Dynamic Resource Allocation (DRA), Kueue job queues, and gang scheduling so multi-GPU jobs place cleanly—and separate prefill/decode inference pools scale independently.",
        img: "/images/services/genai/private-models.jpg"
      },
      {
        num: "05",
        title: "Minimal, Non-Root Container Images",
        desc: "Bloated container images carry hundreds of unnecessary vulnerabilities and slow down autoscaling. We optimize multi-stage builds on distroless or Alpine bases running non-root with strict seccomp profiles and resource limits.",
        img: "/images/about/integrity.jpg"
      },
      {
        num: "06",
        title: "AI-Aware Cluster Telemetry",
        desc: "CPU and memory charts miss the real bottlenecks in modern apps. Alongside pod health and Hubble network traces, we wire NVIDIA DCGM exporters to track GPU utilization, memory bandwidth, tokens-per-second, and Time-to-First-Token (TTFT).",
        img: "/images/services/genai/llmops-evals.jpg"
      },
      {
        num: "07",
        title: "Safe Upgrades & Disaster Recovery",
        desc: "Clusters fall behind when upgrades feel risky. We pair Pod Disruption Budgets, automated backup schedules, and repeatable staging dry-runs so Kubernetes version upgrades and node rotations happen routinely without customer downtime.",
        img: "/images/services/cloud-devops.jpg"
      }
    ]
  },
  {
    id: "infrastructure-as-code",
    slug: "infrastructure-as-code",
    title: "Infrastructure as Code (IaC)",
    shortDescription: "OpenTofu, Pulumi, Crossplane control planes, policy-as-code, and continuous drift detection.",
    fullDescription: "Manual cloud console changes break reproducibility and create invisible security holes. We codify networks, databases, IAM roles, and Kubernetes resources with OpenTofu, Terraform, Pulumi, or Crossplane—guarded by shift-left Policy-as-Code checks, isolated remote state, zero hardcoded secrets, and automated drift alerts.",
    iconName: "CloudCog",
    image: "/images/about/cloud-infrastructure.jpg",
    features: [
      "OpenTofu, Terraform & Pulumi",
      "Policy-as-Code Guardrails",
      "Continuous Drift Detection",
      "Isolated Remote State & Secrets",
      "Crossplane Control Planes",
      "Clean Modular Blueprints"
    ],
    capabilities: [
      "HCL & TypeScript/Python Infrastructure Suites",
      "OPA/Rego, Checkov & Cost-Guardrail PR Checks",
      "Nightly Plan Scans & Out-of-Band Drift Alerts",
      "Encrypted Remote Backends & Vault/KMS Secrets",
      "Kubernetes-Native Self-Service Platform APIs",
      "Automated Tagging for FinOps Cost Attribution"
    ],
    deliverables: [
      "Modular IaC repository with environment isolation",
      "CI plan-review pipeline with OPA and Checkov gates",
      "Encrypted remote state and secret-manager wiring",
      "Scheduled drift-detection alerts and recovery guides"
    ],
    mosaicHeading: "Our Infrastructure as Code Services",
    mosaicCards: [
      {
        num: "01",
        title: "OpenTofu, Terraform & Pulumi",
        desc: "Pick the right engine for your team—open-source OpenTofu/Terraform HCL or strongly typed Pulumi in TypeScript, Python, or Go.",
        img: "/images/about/cloud-infrastructure.jpg"
      },
      {
        num: "02",
        title: "Policy-as-Code Guardrails",
        desc: "Scan every execution plan with OPA/Rego and Checkov to block public buckets, missing encryption, or expensive instance types before apply.",
        img: "/images/services/cybersecurity.jpg"
      },
      {
        num: "03",
        title: "Continuous Drift Detection",
        desc: "Catch emergency console hotfixes and out-of-band API changes automatically with scheduled plan scans and Slack/PagerDuty alerts.",
        img: "/images/services/genai/llmops-evals.jpg"
      },
      {
        num: "04",
        title: "Isolated Remote State & Secrets",
        desc: "Lock encrypted remote state per environment and pull every secret from Vault or cloud secret managers—never hardcoded in Git.",
        img: "/images/about/integrity.jpg"
      },
      {
        num: "05",
        title: "Crossplane Control Planes",
        desc: "Expose self-service infrastructure APIs inside Kubernetes with continuous reconciliation for internal developer platforms.",
        img: "/images/services/api-microservices.jpg"
      },
      {
        num: "06",
        title: "Clean Modular Blueprints",
        desc: "Compose clear VPC, database, and cluster modules without over-abstraction, complete with enforced FinOps cost tags.",
        img: "/images/services/cloud-devops.jpg"
      }
    ],
    whyChooseHeading: "Why Choose ROACS for Infrastructure as Code",
    whyChooseDescription: "Predictable, policy-checked infrastructure that prevents manual drift and scales cleanly across teams and environments.",
    whyChooseSlides: [
      {
        num: "01",
        title: "Right-Fit Engine: OpenTofu, Terraform or Pulumi",
        desc: "Not every team thinks the same way. We build with open-source OpenTofu or Terraform when HCL fits your ops culture, and Pulumi when engineering teams prefer TypeScript, Python, or Go with native unit tests—always keeping module interfaces clean and AI-reviewable.",
        img: "/images/about/cloud-infrastructure.jpg"
      },
      {
        num: "02",
        title: "Shift-Left Policy-as-Code Gates",
        desc: "Catching misconfigurations after deployment wastes incident time. Our pull-request pipelines run Checkov, tflint, and OPA/Rego policies directly against JSON plans—blocking public storage, unencrypted disks, overly open IAM roles, and unapproved GPU spend before apply.",
        img: "/images/services/cybersecurity.jpg"
      },
      {
        num: "03",
        title: "Scheduled Drift Detection Without Blind Deletes",
        desc: "Console hotfixes inevitably cause live cloud state to diverge from Git. We schedule automated plan scans to surface exact diffs immediately while reserving automatic reconciliation for stateless components—never risking blind destructive overwrites on live databases.",
        img: "/images/services/genai/llmops-evals.jpg"
      },
      {
        num: "04",
        title: "Hardened State & Zero Git Secrets",
        desc: "Local state files and committed API keys are common breach vectors. We isolate encrypted remote backends with state locking per environment, enforce strict IAM access, and inject credentials solely from AWS Secrets Manager, Key Vault, or SOPS/Vault.",
        img: "/images/about/integrity.jpg"
      },
      {
        num: "05",
        title: "Crossplane for Self-Service Platforms",
        desc: "Growing engineering orgs stall when every database or queue needs a ticket. Using Crossplane, we turn approved cloud recipes into Kubernetes-native APIs with continuous reconciliation so product teams self-serve safely inside guardrails.",
        img: "/images/services/api-microservices.jpg"
      },
      {
        num: "06",
        title: "Clear Modules & Built-In FinOps Tags",
        desc: "Over-abstracted mega-modules hide cloud behavior and slow down debugging. We build small, readable domain modules with enforced tagging schemas so finance and ops can attribute every dollar by team, environment, and customer.",
        img: "/images/services/cloud-devops.jpg"
      }
    ]
  },
  {
    id: "cloud-security-governance",
    slug: "cloud-security-governance",
    title: "Cloud Security & Governance",
    shortDescription: "Zero-trust IAM, unified CNAPP posture, AI-SPM guardrails, and automated SOC 2 / ISO compliance.",
    fullDescription: "Annual screenshot audits and disconnected security tools no longer protect modern multi-cloud and AI environments. We unify code-to-cloud posture management (CNAPP), least-privilege Zero Trust IAM with Just-in-Time access, AI Security Posture Management (AI-SPM), and continuous Compliance-as-Code mapped directly to SOC 2 and ISO 27001 controls.",
    iconName: "CloudCog",
    image: "/images/services/cybersecurity.jpg",
    features: [
      "Unified CNAPP Posture",
      "Zero-Trust IAM & JIT Access",
      "AI Security Posture (AI-SPM)",
      "Compliance-as-Code (SOC 2 / ISO)",
      "Machine Identity & Secrets",
      "Attack-Path Prioritization"
    ],
    capabilities: [
      "Code-to-Cloud IaC, Container & Runtime Scanning",
      "Least-Privilege CIEM & Short-Lived Sessions",
      "Shadow AI, Model & Vector Store Discovery",
      "Continuous CIS, SOC 2 & ISO 27001 Evidence",
      "Centralized Vault & Key Rotation Policies",
      "Automated Incident Triage & Drift Alerts"
    ],
    deliverables: [
      "Zero-trust IAM architecture and JIT access policies",
      "Unified CNAPP and AI-SPM baseline configuration",
      "Continuous Compliance-as-Code evidence dashboards",
      "Security hardening report and incident runbooks"
    ],
    mosaicHeading: "Our Cloud Security & Governance Services",
    mosaicCards: [
      {
        num: "01",
        title: "Unified CNAPP Posture",
        desc: "Cover IaC, container images, and runtime workloads in one workflow instead of juggling fragmented security dashboards.",
        img: "/images/services/cybersecurity.jpg"
      },
      {
        num: "02",
        title: "Zero-Trust IAM & JIT Access",
        desc: "Eliminate standing admin privileges using Just-in-Time elevation, continuous context checks, and strict least-privilege roles.",
        img: "/images/about/integrity.jpg"
      },
      {
        num: "03",
        title: "AI Security Posture (AI-SPM)",
        desc: "Inventory models, vector stores, and third-party AI APIs while guarding against data leakage and prompt-injection paths.",
        img: "/images/services/genai/llm-gateway.jpg"
      },
      {
        num: "04",
        title: "Compliance-as-Code (SOC 2 / ISO)",
        desc: "Map live cloud telemetry continuously to SOC 2, ISO 27001, and CIS controls to replace frantic annual screenshot audits.",
        img: "/images/about/quality.jpg"
      },
      {
        num: "05",
        title: "Machine Identity & Secrets",
        desc: "Lock down API keys, service accounts, and workloads with centralized secret managers, OIDC federation, and auto-rotation.",
        img: "/images/about/cloud-infrastructure.jpg"
      },
      {
        num: "06",
        title: "Attack-Path Prioritization",
        desc: "Cut alert fatigue by focusing remediation on real, exploitable exposure paths rather than thousands of low-risk warnings.",
        img: "/images/services/genai/llmops-evals.jpg"
      }
    ],
    whyChooseHeading: "Why Choose ROACS for Cloud Security & Governance",
    whyChooseDescription: "Continuous, identity-first cloud security built to stop real attack paths and keep audits calm year-round.",
    whyChooseSlides: [
      {
        num: "01",
        title: "Identity-First Zero Trust & JIT Access",
        desc: "In the cloud, identity is the real perimeter. We strip out long-standing admin privileges and replace them with Just-In-Time (JIT) elevation, hardware-backed MFA, and continuous session checks so compromised credentials never become company-wide breaches.",
        img: "/images/about/integrity.jpg"
      },
      {
        num: "02",
        title: "Unified Code-to-Cloud CNAPP",
        desc: "Running separate CSPM, container, and runtime tools floods engineers with duplicate alerts. We consolidate scanning across IaC pull requests, container registries, and live clusters so teams fix root misconfigurations once before they reach production.",
        img: "/images/services/cybersecurity.jpg"
      },
      {
        num: "03",
        title: "AI Security Posture Management (AI-SPM)",
        desc: "Unmonitored AI integrations create brand-new leakage vectors. We discover where models, training sets, and vector databases live, enforce strict egress and PII policies, and harden RAG and agent pipelines against prompt injection.",
        img: "/images/services/genai/llm-gateway.jpg"
      },
      {
        num: "04",
        title: "Continuous SOC 2 & ISO 27001 Readiness",
        desc: "Point-in-time audit prep drains weeks of engineering focus every year. We automate evidence collection with Compliance-as-Code rules mapped to CIS, SOC 2, and ISO 27001 Annex A controls—so posture stays verifiable every single day.",
        img: "/images/about/quality.jpg"
      },
      {
        num: "05",
        title: "Machine-to-Machine Secret Hygiene",
        desc: "Service accounts and stale API keys quietly accumulate over-broad permissions. We centralize secrets inside KMS or Vault, swap static keys for short-lived OIDC tokens, and automate rotation schedules with zero downtime.",
        img: "/images/about/cloud-infrastructure.jpg"
      },
      {
        num: "06",
        title: "Exposure-Driven Prioritization",
        desc: "Teams cannot fix 5,000 medium alerts at once. Using contextual exposure graphs, we isolate the tiny fraction of vulnerabilities that are actually internet-reachable, unpatched, and attached to sensitive data—so security work delivers immediate risk reduction.",
        img: "/images/services/genai/llmops-evals.jpg"
      },
      {
        num: "07",
        title: "Security Drift Alerts & Fast Response",
        desc: "An open security group created during an incident should never stay open for months. We monitor configuration drift continuously and wire concise, actionable alerts and containment playbooks straight into your engineering channels.",
        img: "/images/services/cloud-devops.jpg"
      }
    ]
  },
  {
    id: "sre-observability",
    slug: "sre-observability",
    title: "24/7 SRE & Observability",
    shortDescription: "OpenTelemetry instrumentation, eBPF visibility, SLO burn-rate alerts, and AI-assisted incident triage.",
    fullDescription: "Collecting endless dashboards and waking engineers up for noisy CPU spikes burns teams out. Modern SRE combines vendor-neutral OpenTelemetry instrumentation, zero-code eBPF kernel tracing, multi-window SLO error-budget alerts, and MCP-connected AI triage agents—cutting mean time to resolution (MTTR) while keeping reliability aligned with release speed.",
    iconName: "CloudCog",
    image: "/images/services/genai/llmops-evals.jpg",
    features: [
      "OpenTelemetry (OTel) Native",
      "eBPF Zero-Code Visibility",
      "SLOs & Error Budget Policies",
      "AIOps & Agentic Triage",
      "Continuous CPU & Memory Profiling",
      "Automated Incident Enrichment"
    ],
    capabilities: [
      "Edge OTel Collectors & Cost-Controlled Sampling",
      "Kernel Socket, TCP & Syscall Latency Tracing",
      "Multi-Window, Multi-Burn-Rate Pager Alerts",
      "MCP-Connected Diagnostic Agents With Guardrails",
      "Git-Commit & Config-Change Incident Context",
      "On-Call Runbooks & Blameless Postmortems"
    ],
    deliverables: [
      "Vendor-neutral OpenTelemetry collector and SDK setup",
      "User-centric SLO dashboards and burn-rate alerting",
      "eBPF kernel and network visibility across clusters",
      "Incident response playbooks and enrichment automation"
    ],
    mosaicHeading: "Our 24/7 SRE & Observability Services",
    mosaicCards: [
      {
        num: "01",
        title: "OpenTelemetry (OTel) Native",
        desc: "Instrument apps once using vendor-neutral OTel SDKs and Collectors—filtering, sampling, and batching telemetry to control storage costs.",
        img: "/images/services/genai/llmops-evals.jpg"
      },
      {
        num: "02",
        title: "eBPF Zero-Code Visibility",
        desc: "Capture TCP retransmits, socket latency, and legacy service flows straight from the Linux kernel without rewriting app code.",
        img: "/images/services/cybersecurity.jpg"
      },
      {
        num: "03",
        title: "SLOs & Error Budget Policies",
        desc: "Alert on user-facing latency and error-budget burn rates instead of noisy static CPU thresholds.",
        img: "/images/services/rag/rag-evaluation.jpg"
      },
      {
        num: "04",
        title: "AIOps & Agentic Triage",
        desc: "Correlate traces, logs, and recent deploys automatically to surface root-cause hypotheses before paging an engineer.",
        img: "/images/services/genai/llm-gateway.jpg"
      },
      {
        num: "05",
        title: "Continuous Profiling",
        desc: "Tie flamegraphs directly to distributed traces so engineers pinpoint exact slow functions and memory leaks in production.",
        img: "/images/services/api-microservices.jpg"
      },
      {
        num: "06",
        title: "Automated Incident Enrichment",
        desc: "Attach recent commits, Kubernetes events, and related alerts straight to Slack or PagerDuty tickets to cut MTTR.",
        img: "/images/services/cloud-devops.jpg"
      }
    ],
    whyChooseHeading: "Why Choose ROACS for 24/7 SRE & Observability",
    whyChooseDescription: "Quiet pagers, open telemetry standards, and faster root-cause isolation across your entire production stack.",
    whyChooseSlides: [
      {
        num: "01",
        title: "Vendor-Neutral OpenTelemetry",
        desc: "Proprietary monitoring agents lock your telemetry into one expensive contract. We instrument services natively with OpenTelemetry and place edge OTel Collectors to filter, sample, and route traces, metrics, and logs—keeping full portability and predictable storage bills.",
        img: "/images/services/genai/llmops-evals.jpg"
      },
      {
        num: "02",
        title: "Zero-Code eBPF Kernel Tracing",
        desc: "Legacy binaries and black-box containers rarely emit clean traces. Deploying lightweight eBPF agents across your clusters captures network hops, DNS delays, TCP retransmits, and syscall latency straight from the kernel with minimal overhead.",
        img: "/images/services/cybersecurity.jpg"
      },
      {
        num: "03",
        title: "User-Centric SLOs & Burn-Rate Alerts",
        desc: "High CPU rarely means customers are broken, while silent 500 errors always do. We define Service Level Indicators around real user journeys and replace single-threshold alarms with multi-window burn-rate alerts—drastically cutting false-positive pages.",
        img: "/images/services/rag/rag-evaluation.jpg"
      },
      {
        num: "04",
        title: "Actionable Error Budgets",
        desc: "Reliability fights vanish when product and ops share one clear contract. We wire automated error-budget policies so teams ship confidently while budgets are healthy and pause risky releases cleanly if reliability dips too fast.",
        img: "/images/about/quality.jpg"
      },
      {
        num: "05",
        title: "Context-Engineered AIOps Triage",
        desc: "Engineers waste the first 20 minutes of an outage hunting across four tabs. We connect diagnostic AI agents via MCP to correlated OTel traces, metrics, logs, and eBPF maps—proposing grounded root causes while keeping humans in charge of remediation.",
        img: "/images/services/genai/llm-gateway.jpg"
      },
      {
        num: "06",
        title: "Continuous Profiling Linked to Traces",
        desc: "Knowing an endpoint took 900ms is only half the story. Linking continuous CPU and memory profiling to distributed traces lets engineers jump straight from a slow request to the exact code path causing contention or leaks.",
        img: "/images/services/api-microservices.jpg"
      },
      {
        num: "07",
        title: "Rich Incident Context & Clean Runbooks",
        desc: "Every alert we ship includes recent Git commits, config diffs, cluster events, and a concise recovery checklist right inside the incident channel—turning 2 a.m. guesswork into calm, repeatable troubleshooting.",
        img: "/images/services/cloud-devops.jpg"
      }
    ]
  },
  {
    id: "technology-architecture-review",
    slug: "technology-architecture-review",
    title: "Technology Architecture Review",
    shortDescription: "Well-Architected audits, SPOF blast-radius mapping, automated fitness functions, and AI readiness.",
    fullDescription: "Periodic slide-deck reviews cannot keep up with rapid shipping and AI-assisted code generation. Our architecture reviews audit your live systems across reliability, security, cost, and AI readiness—exposing hidden Single Points of Failure (SPOFs), mapping blast radius, and introducing automated fitness functions so architectural rules hold on every pull request.",
    iconName: "Compass",
    image: "/images/services/it-strategy-consultancy.jpg",
    features: [
      "Well-Architected Pillar Audits",
      "SPOF & Blast-Radius Mapping",
      "Automated Fitness Functions",
      "AI-Readiness Data & API Audit",
      "Cost-Aware Topology Review",
      "Prioritized Remediation Plan"
    ],
    capabilities: [
      "Reliability, Security & Performance Evaluations",
      "Chaos & Failure-Injection Verification",
      "PR-Level ArchUnit / Boundary Enforcement Rules",
      "Deterministic Auth vs. Prompt Guardrail Checks",
      "Data-Transfer, Egress & Compute Trade-off Analysis",
      "Executive Risk Report & ADR Documentation"
    ],
    deliverables: [
      "Scored Well-Architected review report with severity tiers",
      "SPOF and cascading-failure dependency map",
      "Starter suite of automated architecture fitness functions",
      "Sequenced 90-day remediation roadmap and ADRs"
    ],
    mosaicHeading: "Our Technology Architecture Review Services",
    mosaicCards: [
      {
        num: "01",
        title: "Well-Architected Pillar Audits",
        desc: "Evaluate live systems across reliability, security, performance, cost, and operational excellence—backed by real telemetry, not checklists.",
        img: "/images/services/it-strategy-consultancy.jpg"
      },
      {
        num: "02",
        title: "SPOF & Blast-Radius Mapping",
        desc: "Find hidden single points of failure and prove whether a non-critical vendor outage can cascade into core checkout or auth paths.",
        img: "/images/services/cybersecurity.jpg"
      },
      {
        num: "03",
        title: "Automated Fitness Functions",
        desc: "Codify boundary rules (ArchUnit / AST checks) that run on every pull request to stop circular imports and architectural decay.",
        img: "/images/services/genai/mcp-tools.jpg"
      },
      {
        num: "04",
        title: "AI-Readiness Data & API Audit",
        desc: "Check data lineage, API composability, and hard authorization boundaries required before scaling RAG or autonomous agents.",
        img: "/images/services/rag/hybrid-search.jpg"
      },
      {
        num: "05",
        title: "Cost-Aware Topology Review",
        desc: "Spot avoidable cross-zone egress, over-provisioned databases, and uncached inference calls inflating your monthly cloud bill.",
        img: "/images/services/genai/semantic-cache.jpg"
      },
      {
        num: "06",
        title: "Prioritized Remediation Plan",
        desc: "Turn findings into a ranked 90-day action list separating quick high-impact wins from deeper structural refactors.",
        img: "/images/about/quality.jpg"
      }
    ],
    whyChooseHeading: "Why Choose ROACS for Technology Architecture Review",
    whyChooseDescription: "Honest, telemetry-backed architecture reviews that turn hidden risks into enforceable rules and clear next steps.",
    whyChooseSlides: [
      {
        num: "01",
        title: "Telemetry-Backed Well-Architected Reviews",
        desc: "Filling out a self-reported questionnaire rarely catches real production bottlenecks. We pair cloud Well-Architected pillars with live traces, database metrics, and IAM posture to surface the issues actually slowing down or exposing your platform.",
        img: "/images/services/it-strategy-consultancy.jpg"
      },
      {
        num: "02",
        title: "Concrete SPOF & Failure-Path Audits",
        desc: "Every architecture looks resilient on a clean whiteboard diagram. We trace real synchronous dependencies, primary database replication gaps, and third-party APIs to expose single points of failure and verify circuit breakers through targeted failure tests.",
        img: "/images/services/cybersecurity.jpg"
      },
      {
        num: "03",
        title: "Automated Fitness Functions Over Memory",
        desc: "With AI coding tools and fast release cycles, manual reviews cannot stop structural drift alone. We help introduce automated fitness functions in CI that block circular dependencies, forbidden imports, and broken domain boundaries automatically.",
        img: "/images/services/genai/mcp-tools.jpg"
      },
      {
        num: "04",
        title: "Practical AI-Readiness Checks",
        desc: "Before plugging agents or LLMs into legacy APIs, systems need clean contracts, reliable data lineage, and hard service-level permissions. We audit where data silos or prompt-only checks would stall AI initiatives—before budgets are spent.",
        img: "/images/services/rag/hybrid-search.jpg"
      },
      {
        num: "05",
        title: "Cost & Egress Trade-Off Clarity",
        desc: "Many performance fixes also cut infrastructure spend dramatically. We inspect cross-region data transfer, idle compute, unindexed queries, and uncached model calls so architectural decisions improve both speed and unit margins.",
        img: "/images/services/genai/semantic-cache.jpg"
      },
      {
        num: "06",
        title: "Actionable Roadmaps, Not 200-Page PDFs",
        desc: "You receive a ranked remediation plan, concise Architecture Decision Records (ADRs), and clear effort-vs-risk scores—so leadership and engineers agree immediately on what to fix this week, this quarter, and next year.",
        img: "/images/about/quality.jpg"
      }
    ]
  },
  {
    id: "digital-transformation-roadmap",
    slug: "digital-transformation-roadmap",
    title: "Digital Transformation Roadmap",
    shortDescription: "Phased execution tied to hard business KPIs, clean data foundations, and workforce adoption.",
    fullDescription: "Most transformation initiatives stall not because of bad software, but because teams jump straight into flashy AI pilots over fragmented data and unclear ownership. Our roadmaps anchor every phase to measurable business outcomes—fixing data foundations first, proving ROI in targeted sandboxes, redesigning workflows around human-AI collaboration, and supporting real team adoption.",
    iconName: "Compass",
    image: "/images/services/it-strategy-consultancy.jpg",
    features: [
      "Outcome-Anchored KPIs",
      "Data Foundation First",
      "Phased Execution Waves",
      "AI-First Operating Model",
      "Cross-Functional Squads",
      "Change & Team Enablement"
    ],
    capabilities: [
      "Value-Mapping & Capability Audits",
      "Quick-Win Pilot Sandbox Design",
      "Human-in-the-Loop Process Redesign",
      "Decision-Rights & AI Trust Governance",
      "Role-Specific Digital Upskilling Plans",
      "Quarterly Value Realization Reviews"
    ],
    deliverables: [
      "Four-phase digital transformation roadmap with KPIs",
      "Data-readiness and legacy bottleneck assessment",
      "Pilot-to-production governance and risk checklist",
      "Change-management and workforce training playbook"
    ],
    mosaicHeading: "Our Digital Transformation Roadmap Services",
    mosaicCards: [
      {
        num: "01",
        title: "Outcome-Anchored KPIs",
        desc: "Tie every roadmap item to a measurable target—faster cycle times, lower churn, or reduced carrying costs—with clear business owners.",
        img: "/images/services/it-strategy-consultancy.jpg"
      },
      {
        num: "02",
        title: "Data Foundation First",
        desc: "Unify siloed records and clean core pipelines before scaling analytics, automation, or AI agents across departments.",
        img: "/images/about/cloud-infrastructure.jpg"
      },
      {
        num: "03",
        title: "Phased Execution Waves",
        desc: "Move methodically from discovery and quick wins into isolated pilots, workflow integration, and ongoing optimization.",
        img: "/images/services/api-microservices.jpg"
      },
      {
        num: "04",
        title: "AI-First Operating Model",
        desc: "Redesign processes so intelligent systems handle repetitive volume while experienced staff focus on judgment and exceptions.",
        img: "/images/services/genai/llm-gateway.jpg"
      },
      {
        num: "05",
        title: "Cross-Functional Squads",
        desc: "Pair engineering, ops, finance, and domain leads in short delivery cycles to break down slow departmental handoffs.",
        img: "/images/highlights/highlight-team-v2.png"
      },
      {
        num: "06",
        title: "Change & Team Enablement",
        desc: "Support adoption with role-specific training, transparent communication, and practical guidelines so new tools actually get used.",
        img: "/images/about/customer-focus.jpg"
      }
    ],
    whyChooseHeading: "Why Choose ROACS for Digital Transformation",
    whyChooseDescription: "Realistic, phased transformation plans grounded in clean data, measurable ROI, and teams ready to adopt change.",
    whyChooseSlides: [
      {
        num: "01",
        title: "Business Outcomes Before Tools",
        desc: "Technology for its own sake drains budgets and loses executive patience. We tie every milestone to a concrete operational metric and assign direct business-unit ownership—so progress is measured in real savings, speed, or revenue impact.",
        img: "/images/services/it-strategy-consultancy.jpg"
      },
      {
        num: "02",
        title: "Fix Data Foundations First",
        desc: "AI and automation only amplify the data sitting underneath them. Before recommending complex generative tools, we identify fragmented spreadsheets, broken schemas, and duplicate master records so core pipelines are trustworthy first.",
        img: "/images/about/cloud-infrastructure.jpg"
      },
      {
        num: "03",
        title: "Controlled Four-Phase Execution",
        desc: "Big-bang rollouts overwhelm teams and hide failures until too late. We structure execution into four clear waves: discovery and quick wins, foundation modernization and sandbox pilots, scaled workflow integration, and continuous quarterly tuning.",
        img: "/images/services/api-microservices.jpg"
      },
      {
        num: "04",
        title: "Operating Model & Decision Rights",
        desc: "Moving from rigid rules to probabilistic AI changes how teams approve work. We clarify human-in-the-loop review gates, explainability expectations, and who owns final sign-off whenever an automated system flags or recommends action.",
        img: "/images/services/genai/llm-gateway.jpg"
      },
      {
        num: "05",
        title: "Embedded Cross-Functional Teams",
        desc: "Transformation stalls when IT ships systems in isolation from daily operators. We bring engineers, process owners, and compliance reviewers into tight iteration loops so edge cases surface early and solutions match reality.",
        img: "/images/highlights/highlight-team-v2.png"
      },
      {
        num: "06",
        title: "Adoption & Role-Specific Upskilling",
        desc: "Even great software fails if staff avoid using it. We pair launches with honest communication, practical hands-on training, and clear day-to-day playbooks so teams feel confident reviewing, auditing, and benefiting from new digital tools.",
        img: "/images/about/customer-focus.jpg"
      }
    ]
  },
  {
    id: "startup-mvp-consulting",
    slug: "startup-mvp-consulting",
    title: "Startup & MVP Consulting",
    shortDescription: "Lean scope discipline, AI-first product engineering, and scalable foundations built to launch fast.",
    fullDescription: "Today, writing boilerplate code is cheap—shipping the right product without accumulating fatal technical or AI-cost debt is the real challenge. We help founders isolate one high-pain workflow, avoid thin-wrapper traps, build on clean TypeScript/serverless foundations, and ship a reliable MVP wired with structured outputs, cost budgets, and real retention telemetry.",
    iconName: "Compass",
    image: "/images/about/innovation.jpg",
    features: [
      "Lean Scope & Anti-Demo Focus",
      "Serverless Edge-First Stack",
      "Structured AI & Guardrails",
      "Token-Cost & Latency Budgets",
      "Human-in-the-Loop Co-Pilots",
      "Golden Evals & Retention Metrics"
    ],
    capabilities: [
      "Single-Workflow Product Discovery & Non-Goals",
      "Next.js, TypeScript & Managed Postgres Foundations",
      "Provider-Agnostic LLM Service Wrappers",
      "Zod / JSON Schema Output Enforcement",
      "Graceful Fallbacks & Rate-Limit Protection",
      "Behavioral Analytics & 20–50 Case Eval Sets"
    ],
    deliverables: [
      "Scoped MVP blueprint with explicit v1 non-goals",
      "Clean, scalable production codebase in your repo",
      "LLM observability, cost-per-task, and latency tracking",
      "Golden test dataset for safe prompt and model updates"
    ],
    mosaicHeading: "Our Startup & MVP Consulting Services",
    mosaicCards: [
      {
        num: "01",
        title: "Lean Scope & Anti-Demo Focus",
        desc: "Target one painful workflow—input, processing, review, outcome—and write explicit non-goals so your v1 ships in weeks, not quarters.",
        img: "/images/about/innovation.jpg"
      },
      {
        num: "02",
        title: "Serverless Edge-First Stack",
        desc: "Move fast with zero DevOps drag using Next.js, TypeScript, and managed Postgres that handle early traffic spikes effortlessly.",
        img: "/images/services/web-app-development.jpg"
      },
      {
        num: "03",
        title: "Structured AI & Guardrails",
        desc: "Avoid fragile free-text parsing by enforcing strict Zod/JSON schemas, clean provider wrappers, and safe timeout fallbacks.",
        img: "/images/services/genai/mcp-tools.jpg"
      },
      {
        num: "04",
        title: "Token-Cost & Latency Budgets",
        desc: "Track cost-per-task and p95 latency from day one, caching common queries and routing routine tasks to fast, affordable models.",
        img: "/images/services/genai/semantic-cache.jpg"
      },
      {
        num: "05",
        title: "Human-in-the-Loop Co-Pilots",
        desc: "Keep users reviewing and approving high-impact outputs—building early trust while collecting real corrections for future tuning.",
        img: "/images/services/ui-ux-options/option-3-isometric-layers.jpg"
      },
      {
        num: "06",
        title: "Golden Evals & Retention Metrics",
        desc: "Measure real workflow completion and repeat usage—not vanity sign-ups—paired with a 20–50 case regression suite for prompt changes.",
        img: "/images/services/genai/llmops-evals.jpg"
      }
    ],
    whyChooseHeading: "Why Choose ROACS for Startup & MVP Consulting",
    whyChooseDescription: "Built for founders who want fast real-world validation without waking up to a messy rewrite three months after launch.",
    whyChooseSlides: [
      {
        num: "01",
        title: "Avoid the Thin-Wrapper Trap",
        desc: "A single prompt inside a generic chat screen is easy to copy and hard to sell. We help founders focus on proprietary workflow loops, deep data integrations, domain guardrails, and user trust that create lasting value beyond the underlying model.",
        img: "/images/about/innovation.jpg"
      },
      {
        num: "02",
        title: "Disciplined v1 Scope & Non-Goals",
        desc: "Fast AI prototyping makes it dangerously easy to bloat an MVP with premature SSO, complex billing tiers, and ten half-finished screens. We lock down one clear user profile, one core loop, and explicit non-goals so you learn from real users quickly.",
        img: "/images/services/it-strategy-consultancy.jpg"
      },
      {
        num: "03",
        title: "Clean, Swappable Foundations",
        desc: "You do not need Kubernetes on day one—you need clean boundaries. We ship on modern TypeScript and serverless Postgres with provider-agnostic wrappers around AI APIs so swapping models or scaling databases later takes hours, not a rewrite.",
        img: "/images/services/web-app-development.jpg"
      },
      {
        num: "04",
        title: "Variable AI Unit Economics Early",
        desc: "Unlike classic SaaS, every AI action carries real marginal cost. We bake cost-per-completed-task tracking, semantic caching, and p95 latency targets into the MVP so margins stay healthy as early adoption grows.",
        img: "/images/services/genai/semantic-cache.jpg"
      },
      {
        num: "05",
        title: "Co-Pilot UX & Safe Fallbacks",
        desc: "Models occasionally time out, hit rate limits, or guess wrong. Positioning v1 as a reviewable co-pilot with strict schema validation and graceful fallbacks protects user trust on day one and captures clean feedback data.",
        img: "/images/services/ui-ux-options/option-3-isometric-layers.jpg"
      },
      {
        num: "06",
        title: "Retention & Golden Eval Tracking",
        desc: "Sign-up spikes hide weak product fit. We instrument real completion rates, repeat usage, and a lightweight golden evaluation dataset so every prompt edit or feature tweak is checked against real user expectations.",
        img: "/images/services/genai/llmops-evals.jpg"
      }
    ]
  },
  {
    id: "legacy-system-modernization",
    slug: "legacy-system-modernization",
    title: "Legacy System Modernization",
    shortDescription: "Strangler-fig migrations, CDC zero-downtime data sync, and AI-assisted refactoring with zero outages.",
    fullDescription: "Multi-year big-bang rewrites rarely finish on schedule and put core revenue at risk. Modern legacy transformation replaces monoliths slice by slice—using the Strangler Fig pattern, Anti-Corruption Layers, real-time Change Data Capture (CDC), expand-and-contract database migrations, and characterization test nets so daily operations never stop.",
    iconName: "Code2",
    image: "/images/about/cloud-infrastructure.jpg",
    features: [
      "Strangler Fig Pattern",
      "Zero-Downtime CDC Sync",
      "Anti-Corruption Layers (ACL)",
      "AI-Assisted Code Discovery",
      "Characterization Test Nets",
      "Expand-and-Contract Schemas"
    ],
    capabilities: [
      "Natural Seam & Call-Graph Dependency Mapping",
      "Debezium / Streaming Log Database Replication",
      "Dual-Write Validation & Instant Gateway Rollback",
      "AI-Drafted Refactoring With Human Review",
      "Dead-Code Removal & Hidden Rule Extraction",
      "Shadow Traffic & Progressive Canary Cutovers"
    ],
    deliverables: [
      "Dependency map and incremental strangler-fig roadmap",
      "Characterization test suite locking down legacy behavior",
      "CDC replication and expand-and-contract migration scripts",
      "Gateway cutover switches with instant fallback controls"
    ],
    mosaicHeading: "Our Legacy System Modernization Services",
    mosaicCards: [
      {
        num: "01",
        title: "Strangler Fig Pattern",
        desc: "Place an API gateway in front of your legacy monolith and replace isolated business capabilities incrementally—never all at once.",
        img: "/images/about/cloud-infrastructure.jpg"
      },
      {
        num: "02",
        title: "Zero-Downtime CDC Sync",
        desc: "Stream live inserts, updates, and deletes via Change Data Capture (Debezium/Kafka) to keep old and new databases synchronized.",
        img: "/images/services/cloud-devops.jpg"
      },
      {
        num: "03",
        title: "Anti-Corruption Layers (ACL)",
        desc: "Translate data models cleanly between old and new systems so legacy quirks never bleed into your modern architecture.",
        img: "/images/services/api-microservices.jpg"
      },
      {
        num: "04",
        title: "AI-Assisted Code Discovery",
        desc: "Use code-intelligence graphs and AI agents to map call paths, spot dead code, and surface hidden business rules fast.",
        img: "/images/services/rag/graph-rag.jpg"
      },
      {
        num: "05",
        title: "Characterization Test Nets",
        desc: "Lock down current inputs and outputs with approval tests before refactoring so subtle edge cases never break silently.",
        img: "/images/services/rag/rag-evaluation.jpg"
      },
      {
        num: "06",
        title: "Expand-and-Contract Schemas",
        desc: "Roll out non-breaking database changes in safe phases—add, dual-write, backfill, switch reads, and drop old columns later.",
        img: "/images/services/rag/contextual-chunking.jpg"
      },
      {
        num: "07",
        title: "Shadow Traffic & Canary Cutovers",
        desc: "Mirror real production requests against modernized slices to verify matching results and latency before flipping live traffic.",
        img: "/images/services/genai/llmops-evals.jpg",
        colSpan: 2
      },
      {
        num: "08",
        title: "Instant Config-Flag Rollbacks",
        desc: "Every migrated slice keeps a fail-safe gateway toggle so traffic snaps straight back to legacy if an unexpected issue appears.",
        img: "/images/services/cybersecurity.jpg",
        colSpan: 2
      }
    ],
    whyChooseHeading: "Why Choose ROACS for Legacy System Modernization",
    whyChooseDescription: "Zero-downtime, slice-by-slice modernization that retires technical risk without betting the company on a rewrite.",
    whyChooseSlides: [
      {
        num: "01",
        title: "Incremental Strangler Fig Delivery",
        desc: "Rewriting an entire core system behind closed doors for two years leaves the business frozen. We isolate natural seams—like billing, reporting, or catalog lookups—and replace them one bounded slice at a time while delivering immediate value.",
        img: "/images/about/cloud-infrastructure.jpg"
      },
      {
        num: "02",
        title: "Zero-Downtime Data Sync via CDC",
        desc: "Splitting legacy databases is usually the riskiest part of modernization. We stream live row changes with Change Data Capture (CDC), verify state alignment in parallel, and flip primary writes cleanly without weekend maintenance windows.",
        img: "/images/services/cloud-devops.jpg"
      },
      {
        num: "03",
        title: "Clean Anti-Corruption Layers",
        desc: "Connecting shiny new services directly to messy legacy tables spreads old constraints everywhere. Our Anti-Corruption Layers translate schemas and semantics at the boundary so new modules stay clean and easy to evolve.",
        img: "/images/services/api-microservices.jpg"
      },
      {
        num: "04",
        title: "AI-Accelerated Discovery, Human Review",
        desc: "Undocumented monoliths hide years of critical rules inside sprawling files. We combine code-intelligence tools and AI analysis to map call graphs, flag dead code, and draft initial refactors—with senior engineers reviewing all concurrency and security logic.",
        img: "/images/services/rag/graph-rag.jpg"
      },
      {
        num: "05",
        title: "Characterization Tests Before Touching Code",
        desc: "Legacy code rarely ships with reliable unit tests. Before modifying a workflow, we record real input/output behavior into automated characterization tests so any accidental change in edge-case rules fails immediately in CI.",
        img: "/images/services/rag/rag-evaluation.jpg"
      },
      {
        num: "06",
        title: "Non-Breaking Expand-and-Contract Migrations",
        desc: "Dropping or renaming columns while old code is still live causes instant outages. We apply strict expand-and-contract sequencing—adding new structures, dual-writing, backfilling, switching reads, and cleaning up only after old paths are retired.",
        img: "/images/services/rag/contextual-chunking.jpg"
      },
      {
        num: "07",
        title: "Fail-Safe Rollback Toggles",
        desc: "Confidence comes from reversibility. Every modernized component ships behind shadow testing and a gateway routing switch so if an edge case surfaces under live load, traffic flips back safely in seconds without a stressful redeployment.",
        img: "/images/services/cybersecurity.jpg"
      }
    ]
  },
  {
    id: "private-llm-development",
    slug: "private-llm-development",
    title: "Private LLM Development Services",
    seoTitle: "Private LLM Development Services",
    metaDescription:
      "Private LLM development with secure RAG over your company data, on-premise or VPC deployment, access control, audit logs and human review.",
    shortDescription: "Deploy private language models and permission-aware RAG systems inside your own VPC or on-premise GPUs.",
    fullDescription:
      "Public AI tools expose sensitive files, source code, and customer data outside your security perimeter. We engineer private LLM deployments and permission-aware RAG pipelines inside your own cloud VPC or on-premise GPU servers—so every answer is grounded in verified internal documents with inline citations, role-based access control, and immutable audit logs.",
    iconName: "BrainCircuit",
    image: "/images/services/genai/private-models.jpg",
    features: [
      "VPC & Air-Gapped On-Prem Deployment",
      "Hybrid Vector + Keyword Enterprise RAG",
      "Document-Level RBAC & ACL Enforcement",
      "Inline Page-Level Source Citations",
      "PII Redaction & Prompt Guardrails",
      "Golden Eval Suites & Token Budgets",
    ],
    capabilities: [
      "vLLM & TGI Private Model Serving",
      "SharePoint, Drive & SQL Incremental Ingestion",
      "Cross-Encoder Semantic Re-Ranking",
      "Zero External Data Retention Architecture",
      "Human-in-the-Loop Verification Queues",
      "Latency, Cost & Groundedness Telemetry",
    ],
    deliverables: [
      "Private VPC or on-premise LLM inference stack",
      "Permission-aware RAG ingestion and citation pipeline",
      "Automated evaluation suite and security audit logs",
      "Architecture diagrams, runbooks, and team handover",
    ],
    mosaicHeading: "Our Private LLM Development Capabilities",
    mosaicCards: [
      {
        num: "01",
        title: "VPC & Air-Gapped Deployment",
        desc: "Run open-weight or private cloud models entirely inside your network boundary with zero external training retention.",
        img: "/images/services/genai/private-models.jpg",
      },
      {
        num: "02",
        title: "Hybrid Enterprise RAG",
        desc: "Combine dense vector search with BM25 keyword matching and cross-encoder re-ranking across PDFs, DOCX, and SQL.",
        img: "/images/services/rag/contextual-chunking.jpg",
      },
      {
        num: "03",
        title: "Permission-Aware Retrieval",
        desc: "Mirror SharePoint, Active Directory, and database ACLs so employees only retrieve answers from documents they can access.",
        img: "/images/services/cybersecurity.jpg",
      },
      {
        num: "04",
        title: "Verifiable Source Citations",
        desc: "Every generated answer links directly to the exact document title, section, and page number for instant human verification.",
        img: "/images/services/rag/rag-evaluation.jpg",
      },
      {
        num: "05",
        title: "PII Redaction & Guardrails",
        desc: "Scrub sensitive identifiers before inference and enforce structured output schemas with prompt-injection defenses.",
        img: "/images/services/genai/llmops-evals.jpg",
      },
      {
        num: "06",
        title: "Golden Evaluation & Cost Control",
        desc: "Benchmark groundedness against curated test sets and monitor token budgets, latency, and GPU utilization continuously.",
        img: "/images/services/genai/mcp-tools.jpg",
      },
    ],
    whyChooseHeading: "Why Choose ROACS for Private LLM Development",
    whyChooseDescription: "Sovereign AI engineered for verifiable accuracy, strict access control, and predictable infrastructure cost.",
    whyChooseSlides: [
      {
        num: "01",
        title: "Zero Public Model Exposure",
        desc: "Your proprietary documents, contracts, and code stay inside your private VPC or on-premise GPU environment—never sent to public AI training pipelines.",
        img: "/images/services/genai/private-models.jpg",
      },
      {
        num: "02",
        title: "Citations Built Into Every Reply",
        desc: "We eliminate blind trust by pairing every generated statement with clickable source citations and confidence checks.",
        img: "/images/services/rag/rag-evaluation.jpg",
      },
      {
        num: "03",
        title: "Mirrors Your Existing Permissions",
        desc: "Document-level RBAC ensures finance, HR, legal, and engineering teams only query records they are authorized to view.",
        img: "/images/services/cybersecurity.jpg",
      },
      {
        num: "04",
        title: "Full Ownership & Maintainability",
        desc: "You own all ingestion pipelines, prompt templates, evaluation datasets, and deployment scripts in your repositories.",
        img: "/images/about/integrity.jpg",
      },
    ],
  },
  {
    id: "ai-automation",
    slug: "ai-automation",
    title: "AI Automation Services",
    seoTitle: "AI Automation Services",
    metaDescription:
      "AI automation services for document processing, approvals, support and operations workflows, integrated with ERP, CRM and existing business systems.",
    shortDescription: "Eliminate manual data entry, document triage, and cross-system handoffs with human-in-the-loop AI automation.",
    fullDescription:
      "Repetitive document intake, invoice matching, ticket triage, and manual ERP updates slow down operations and introduce costly errors. We combine deterministic workflow orchestration with AI document extraction and human-in-the-loop review queues—plugging cleanly into your existing ERP, CRM, and messaging tools.",
    iconName: "Zap",
    image: "/images/services/ai-solutions.jpg",
    features: [
      "Invoice, PO & Customs Document OCR",
      "Email & Support Ticket Triage",
      "Confidence-Based Human Review Queues",
      "Strict JSON Schema Validation",
      "SAP, Tally, Zoho & CRM Integration",
      "Execution Audit Logs & Cost Telemetry",
    ],
    capabilities: [
      "Deterministic + AI Hybrid Orchestration",
      "3-Way PO / GRN Variance Matching",
      "Slack & Microsoft Teams Approval Cards",
      "Idempotent Webhook & Queue Pipelines",
      "Legacy SFTP & Database Adapter Bridges",
      "Automated Exception Escalation",
    ],
    deliverables: [
      "Production-connected workflow automation pipeline",
      "Side-by-side human review console for exceptions",
      "ERP/CRM API integration adapters and retry queues",
      "Accuracy benchmarks, runbooks, and team training",
    ],
    mosaicHeading: "Our AI Automation Capabilities",
    mosaicCards: [
      {
        num: "01",
        title: "Document & Invoice Extraction",
        desc: "Parse multi-page PDFs, purchase orders, bills of lading, and scanned forms into validated JSON records.",
        img: "/images/services/rag/multimodal-ingestion.jpg",
      },
      {
        num: "02",
        title: "Support & Order Triage",
        desc: "Classify inbound requests, enrich tickets with CRM/order context, and route urgent issues automatically.",
        img: "/images/services/ai-solutions.jpg",
      },
      {
        num: "03",
        title: "Human-in-the-Loop Queues",
        desc: "Auto-approve high-confidence items while routing edge cases to staff with highlighted source previews.",
        img: "/images/services/rag/rag-evaluation.jpg",
      },
      {
        num: "04",
        title: "ERP & Accounting Sync",
        desc: "Push verified entries straight into SAP, Tally, Zoho Books, or custom SQL databases with audit trails.",
        img: "/images/services/api-microservices.jpg",
      },
    ],
    whyChooseHeading: "Why Choose ROACS for AI Automation",
    whyChooseDescription: "Practical automation that uses deterministic code for rules and AI only where unstructured data requires it.",
    whyChooseSlides: [
      {
        num: "01",
        title: "No Brittle RPA Scripts",
        desc: "Layout-aware document AI and typed API connectors handle unseen vendor formats without breaking on minor template changes.",
        img: "/images/services/ai-solutions.jpg",
      },
      {
        num: "02",
        title: "Human Control on Critical Actions",
        desc: "Confidence thresholds and approval gates ensure financial postings and customer-facing actions stay accurate.",
        img: "/images/services/cybersecurity.jpg",
      },
      {
        num: "03",
        title: "Fast 4–6 Week Pilots",
        desc: "Start with one high-volume bottleneck—such as AP invoices or ticket triage—and measure cycle-time savings before scaling.",
        img: "/images/highlights/highlight-team-v2.png",
      },
    ],
  },
  {
    id: "enterprise-software-development",
    slug: "enterprise-software-development",
    title: "Enterprise Software Development Services",
    seoTitle: "Enterprise Software Development Services",
    metaDescription:
      "Enterprise software development and legacy modernisation for secure, scalable ERP, CRM and workflow platforms integrated with your existing systems.",
    shortDescription: "Mission-critical ERP, CRM, operations portals, and legacy modernizations built for security and full ownership.",
    fullDescription:
      "Growing enterprises outgrow brittle spreadsheets and rigid off-the-shelf suites. We architect and modernize core ERP, CRM, multi-entity approval portals, and high-volume integration backbones—combining clean modular boundaries, role-based access control, immutable audit trails, and 100% source code ownership.",
    iconName: "Layers",
    image: "/images/services/custom-software.avif",
    features: [
      "Custom ERP & Multi-Site Inventory",
      "Enterprise CRM & Partner Portals",
      "Strangler-Fig Legacy Modernization",
      "SSO / SAML / OAuth2 & RBAC",
      "Immutable Compliance Audit Trails",
      "Zero-Downtime CDC Data Sync",
    ],
    capabilities: [
      "Java Spring Boot, .NET Core & Node.js",
      "PostgreSQL, SQL Server & Event Buses",
      "SAP, Tally & Salesforce Integrations",
      "Automated CI/CD & Security Scanning",
      "Multi-Entity Reporting & Approvals",
      "AWS, Azure & Kubernetes Hosting",
    ],
    deliverables: [
      "Modular enterprise application in your Git repositories",
      "API contracts, database schemas, and migration scripts",
      "Automated test suites and CI/CD pipelines",
      "Operations runbooks and internal team handover",
    ],
    mosaicHeading: "Our Enterprise Software Capabilities",
    mosaicCards: [
      {
        num: "01",
        title: "Custom ERP & Workflow Cores",
        desc: "Procurement, inventory, finance approvals, and multi-entity reporting tailored to your exact business rules.",
        img: "/images/services/custom-software.avif",
      },
      {
        num: "02",
        title: "Safe Legacy Modernization",
        desc: "Replace aging monoliths incrementally behind clean APIs so daily operations continue without big-bang risk.",
        img: "/images/about/cloud-infrastructure.jpg",
      },
      {
        num: "03",
        title: "Enterprise Security & SSO",
        desc: "Enforce SAML/OIDC single sign-on, granular role permissions, and immutable audit logs across every module.",
        img: "/images/services/cybersecurity.jpg",
      },
      {
        num: "04",
        title: "Partner & Customer Portals",
        desc: "High-concurrency self-service portals synced directly with back-office ERPs and billing systems.",
        img: "/images/services/web-app-development.jpg",
      },
    ],
    whyChooseHeading: "Why Choose ROACS for Enterprise Software",
    whyChooseDescription: "Built for multi-year maintainability, clean integrations, and complete intellectual property ownership.",
    whyChooseSlides: [
      {
        num: "01",
        title: "Zero Vendor Lock-In",
        desc: "Every line of code, schema, and infrastructure script lives in your organization's repositories from commit one.",
        img: "/images/about/integrity.jpg",
      },
      {
        num: "02",
        title: "Incremental Cutovers",
        desc: "Strangler-fig migrations and CDC database sync let you retire legacy bottlenecks safely without halting teams.",
        img: "/images/about/cloud-infrastructure.jpg",
      },
      {
        num: "03",
        title: "Co-Delivery With Internal IT",
        desc: "We collaborate seamlessly with your internal architects, security leads, and product owners.",
        img: "/images/highlights/highlight-team-v2.png",
      },
    ],
  },
  {
    id: "saas-product-development",
    slug: "saas-product-development",
    title: "SaaS Product Development Company",
    seoTitle: "SaaS Product Development Company",
    metaDescription:
      "SaaS product development from MVP to scale: multi-tenant architecture, billing, analytics, security and cloud operations by Roacs Corporation.",
    shortDescription: "From focused v1 MVPs to multi-tenant enterprise SaaS platforms with billing, RBAC, and AI workflows.",
    fullDescription:
      "Building a lasting SaaS product requires more than shipping screens fast—it demands clean tenant isolation, reliable subscription billing, extensible APIs, and observability from day one. We partner with founders and product teams from MVP launch through enterprise scale-up.",
    iconName: "Rocket",
    image: "/images/industries/ind-saas.jpg",
    features: [
      "Multi-Tenant Data Isolation & RBAC",
      "Subscription & Usage-Based Billing",
      "Design Systems & Onboarding UX",
      "SAML SSO & Enterprise Audit Logs",
      "Background Queues & Webhooks",
      "AI-Ready Copilots & Telemetry",
    ],
    capabilities: [
      "Next.js, TypeScript & Node.js / Python",
      "PostgreSQL Row-Level Security (RLS)",
      "Stripe Billing, Seats & Metering",
      "CI/CD Preview Environments",
      "API Keys & Rate Limiting",
      "Product Analytics & Error Tracking",
    ],
    deliverables: [
      "Production multi-tenant SaaS application",
      "Billing, tenant onboarding, and admin console",
      "Automated test suite and preview/prod CI/CD",
      "Full source code and infrastructure ownership",
    ],
    mosaicHeading: "Our SaaS Product Engineering Services",
    mosaicCards: [
      {
        num: "01",
        title: "Tenant Isolation & RBAC",
        desc: "Strict PostgreSQL RLS and scoped middleware preventing cross-organization data leaks.",
        img: "/images/services/cybersecurity.jpg",
      },
      {
        num: "02",
        title: "Subscription & Usage Billing",
        desc: "Automated plan upgrades, seat quotas, metered events, and invoice webhooks via Stripe.",
        img: "/images/industries/ind-saas.jpg",
      },
      {
        num: "03",
        title: "Clean Design Systems",
        desc: "Token-driven UI components and guided onboarding flows that accelerate feature velocity.",
        img: "/images/services/ui-ux-options/option-1-figma-workspace.jpg",
      },
      {
        num: "04",
        title: "AI-Ready SaaS Workflows",
        desc: "Embed private RAG search and document automation cleanly with per-tenant usage caps.",
        img: "/images/services/genai/mcp-tools.jpg",
      },
    ],
    whyChooseHeading: "Why Choose ROACS for SaaS Product Development",
    whyChooseDescription: "Launch fast without accumulating fragile architecture that forces a costly rewrite at Series A.",
    whyChooseSlides: [
      {
        num: "01",
        title: "6–10 Week Focused MVPs",
        desc: "Validate core user workflows and paying pilots quickly with clean, modular foundations.",
        img: "/images/industries/ind-saas.jpg",
      },
      {
        num: "02",
        title: "Enterprise-Ready When You Grow",
        desc: "Add SAML SSO, audit logs, and custom roles cleanly when larger B2B buyers demand them.",
        img: "/images/services/cybersecurity.jpg",
      },
      {
        num: "03",
        title: "Full Ownership & Clean Handover",
        desc: "Scale with a dedicated Roacs pod or transition smoothly to your internal engineering team.",
        img: "/images/about/integrity.jpg",
      },
    ],
  },
  {
    id: "flutter-app-development",
    slug: "flutter-app-development",
    title: "Flutter App Development Company",
    seoTitle: "Flutter App Development Company",
    metaDescription:
      "Flutter app development company building cross-platform iOS and Android apps from one Dart codebase, with secure APIs, offline sync and store release support.",
    shortDescription: "Cross-platform iOS, Android, and web apps from a single Dart codebase with offline sync and store release support.",
    fullDescription:
      "Maintain one high-velocity Dart codebase without sacrificing native 60/120fps responsiveness. We build production Flutter applications with clean Riverpod/Bloc architecture, offline-first SQLite/Drift sync, Arabic RTL & multilingual support, hardware/payment integrations, and automated App Store and Play Store releases.",
    iconName: "Smartphone",
    image: "/images/services/mobile-development.webp",
    features: [
      "Flutter 3.x & Impeller Rendering",
      "Clean Riverpod / Bloc Architecture",
      "Offline-First SQLite / Drift Sync",
      "Native Swift & Kotlin Channels",
      "RTL (Arabic) & Multilingual Support",
      "App Store & Play Store Release Ops",
    ],
    capabilities: [
      "Single Dart Codebase (iOS, Android & Web)",
      "Maps, GPS, Camera & Barcode Scanning",
      "Stripe, Razorpay & Biometric Auth",
      "FCM / APNs Push Notifications",
      "Unit, Widget & Golden Test Suites",
      "Fastlane & Codemagic CI/CD",
    ],
    deliverables: [
      "Production Flutter codebase in your Git repository",
      "Signed iOS & Android store builds and CI/CD pipelines",
      "Offline sync, crash telemetry, and API integration",
      "Store metadata handover and post-launch support",
    ],
    mosaicHeading: "Our Flutter App Development Services",
    mosaicCards: [
      {
        num: "01",
        title: "Single Dart Codebase",
        desc: "Ship consistent, brand-accurate iOS and Android experiences faster with one shared engineering team.",
        img: "/images/services/mobile-development.webp",
      },
      {
        num: "02",
        title: "Offline-First Field & Fleet Apps",
        desc: "Queue-backed mutations and local Drift/SQLite storage keep field, warehouse, and driver apps working without signal.",
        img: "/images/services/material-management.jpg",
      },
      {
        num: "03",
        title: "Clean State & Native Bridges",
        desc: "Modular Riverpod/Bloc state management paired with Swift/Kotlin platform channels whenever hardware APIs demand it.",
        img: "/images/services/api-microservices.jpg",
      },
      {
        num: "04",
        title: "Automated Store Releases",
        desc: "TestFlight, Play Console tracks, Fastlane signing, and Crashlytics monitoring handled end to end.",
        img: "/images/services/cloud-devops.jpg",
      },
    ],
    whyChooseHeading: "Why Choose ROACS for Flutter Development",
    whyChooseDescription: "Production Flutter engineering tested on real devices—from consumer booking apps to rugged field operations.",
    whyChooseSlides: [
      {
        num: "01",
        title: "Pragmatic Flutter vs. Native Advice",
        desc: "We recommend Flutter where shared UI and speed shine, and add native Swift/Kotlin channels for deep device SDKs.",
        img: "/images/services/mobile-development.webp",
      },
      {
        num: "02",
        title: "Built for Low-Connectivity Reality",
        desc: "Offline queues, conflict resolution, and compressed media uploads keep field teams productive anywhere.",
        img: "/images/services/material-management.jpg",
      },
      {
        num: "03",
        title: "Scale With Dedicated Flutter Devs",
        desc: "Transition seamlessly after launch or add vetted engineers via our Hire Flutter Developers engagement model.",
        img: "/images/highlights/highlight-team-v2.png",
      },
    ],
  },
  {
    id: "multilingual-ecommerce-development",
    slug: "multilingual-ecommerce-development",
    title: "Multilingual E-commerce Development",
    seoTitle: "Multilingual E-commerce Development",
    metaDescription:
      "Multilingual e-commerce development with localised catalogues, multi-currency checkout, hreflang SEO, RTL support and ERP and inventory integration.",
    shortDescription: "Cross-border storefronts with localized catalogs, Arabic RTL UX, multi-currency checkout, and hreflang SEO.",
    fullDescription:
      "Expanding internationally shouldn't require managing separate websites for every country. We build unified multilingual e-commerce platforms with clean locale subdirectories, reciprocal hreflang SEO, Arabic RTL and multi-script layouts, regional currencies and payment gateways, and centralized multi-warehouse ERP inventory sync.",
    iconName: "Globe",
    image: "/images/services/web-app-development.jpg",
    features: [
      "Arabic RTL & Multi-Script Storefronts",
      "Multi-Currency & Regional Tax Rules",
      "Automated Reciprocal hreflang SEO",
      "Local Payment Gateway Integrations",
      "Unified Multi-Warehouse Inventory",
      "B2B & D2C Localized Catalogs",
    ],
    capabilities: [
      "Next.js Headless Commerce Architecture",
      "Shopify Plus, Medusa & Custom APIs",
      "VAT / GST & Cross-Border Shipping",
      "SAP, Tally & PIM Synchronization",
      "Edge Caching & Core Web Vitals",
      "Localized JSON-LD Product Schema",
    ],
    deliverables: [
      "Multi-locale storefront with RTL/LTR support",
      "Multi-currency checkout and regional payment connectors",
      "Hreflang sitemap and localized structured data",
      "Centralized ERP inventory and order sync",
    ],
    mosaicHeading: "Our Multilingual E-commerce Capabilities",
    mosaicCards: [
      {
        num: "01",
        title: "True RTL & Multi-Script UX",
        desc: "Bidirectional layouts, regional typography, and localized product attributes tailored for Arabic, Spanish, French, and English buyers.",
        img: "/images/services/web-app-development.jpg",
      },
      {
        num: "02",
        title: "Multi-Currency & Local Payments",
        desc: "Present local currencies, VAT/GST rules, and regional gateways cleanly without duplicating your backend.",
        img: "/images/industries/ind-saas.jpg",
      },
      {
        num: "03",
        title: "International Hreflang SEO",
        desc: "Clean subdirectory routing, reciprocal hreflang tags, and localized metadata so each market ranks properly.",
        img: "/images/services/rag/rag-evaluation.jpg",
      },
      {
        num: "04",
        title: "Unified Multi-Hub Fulfillment",
        desc: "Keep regional warehouse stock, pricing, and orders synchronized through one ERP integration layer.",
        img: "/images/services/material-management.jpg",
      },
    ],
    whyChooseHeading: "Why Choose ROACS for Global E-commerce",
    whyChooseDescription: "One scalable commerce platform engineered to sell cleanly across the Middle East, LatAm, North America, and APAC.",
    whyChooseSlides: [
      {
        num: "01",
        title: "One Codebase, Every Market",
        desc: "Manage catalogs, promotions, and inventory centrally while presenting authentic local experiences in each country.",
        img: "/images/services/web-app-development.jpg",
      },
      {
        num: "02",
        title: "Search-Ready Localization",
        desc: "Reciprocal hreflang pairs and localized product schema ensure Google serves the right regional URL to every buyer.",
        img: "/images/services/rag/rag-evaluation.jpg",
      },
      {
        num: "03",
        title: "Connected to Your Back Office",
        desc: "Direct ERP and warehouse synchronization prevents overselling across cross-border channels.",
        img: "/images/services/material-management.jpg",
      },
    ],
  },
  {
    id: "ecommerce-development",
    slug: "ecommerce-development",
    title: "E-commerce Development Company",
    seoTitle: "E-commerce Development Company",
    metaDescription:
      "E-commerce development company building custom, headless and B2B commerce platforms with payments, inventory, order management and analytics.",
    shortDescription: "Custom D2C storefronts, B2B ordering portals, and headless commerce platforms integrated with your ERP.",
    fullDescription:
      "When template stores hit limits on B2B contract pricing, multi-warehouse inventory, or checkout speed, custom commerce engineering pays off. We build headless Next.js storefronts, B2B dealer ordering portals, and omnichannel order management systems connected cleanly to your ERP and payment stack.",
    iconName: "Globe",
    image: "/images/industries/ind-saas.jpg",
    features: [
      "Headless Next.js Storefronts",
      "B2B Dealer & Contract Portals",
      "Fast Search & Faceted Filtering",
      "Omnichannel Order & Returns Flow",
      "Multi-Warehouse Stock Sync",
      "Payment Gateways & Tax Automation",
    ],
    capabilities: [
      "Custom Commerce & Medusa / Shopify Plus",
      "RFQ-to-Order & Net Terms Workflows",
      "Algolia / Meilisearch Instant Catalogs",
      "SAP, Tally & Zoho Two-Way Sync",
      "Webhook Bus & Carrier Integrations",
      "Conversion & Core Web Vitals Tuning",
    ],
    deliverables: [
      "Custom or headless e-commerce web platform",
      "Admin order, catalog, and pricing management",
      "ERP, payment, and shipping carrier integrations",
      "Performance audit and full source code ownership",
    ],
    mosaicHeading: "Our E-commerce Development Services",
    mosaicCards: [
      {
        num: "01",
        title: "Headless Storefront Speed",
        desc: "Sub-second Next.js product browsing, instant search, and SEO-ready structured data out of the box.",
        img: "/images/industries/ind-saas.jpg",
      },
      {
        num: "02",
        title: "B2B Self-Service Portals",
        desc: "Tiered contract pricing, bulk SKU ordering, credit limits, and RFQ-to-order workflows for dealers.",
        img: "/images/services/custom-software.avif",
      },
      {
        num: "03",
        title: "Omnichannel Inventory Control",
        desc: "Synchronize online orders, physical outlets, and warehouse stock in real time to prevent overselling.",
        img: "/images/services/material-management.jpg",
      },
      {
        num: "04",
        title: "ERP & Payment Integration",
        desc: "Reliable two-way sync for SKUs, invoices, tax lines, and multi-gateway checkouts.",
        img: "/images/services/api-microservices.jpg",
      },
    ],
    whyChooseHeading: "Why Choose ROACS for E-commerce",
    whyChooseDescription: "Commerce engineering built for speed, complex pricing rules, and clean operational integration.",
    whyChooseSlides: [
      {
        num: "01",
        title: "Built Beyond Template Limits",
        desc: "Support custom bundles, dealer tiers, and complex shipping logic without fragile plugin chains.",
        img: "/images/industries/ind-saas.jpg",
      },
      {
        num: "02",
        title: "Real-Time ERP Synchronization",
        desc: "Keep prices, stock levels, and invoices accurate across online and offline channels.",
        img: "/images/services/material-management.jpg",
      },
      {
        num: "03",
        title: "Ready for Global Expansion",
        desc: "Multi-currency and multi-language capabilities built cleanly into the core architecture.",
        img: "/images/services/web-app-development.jpg",
      },
    ],
  },
  {
    "id": "staff-augmentation",
    "slug": "staff-augmentation",
    "title": "IT Staff Augmentation Services in India",
    "seoTitle": "IT Staff Augmentation Services India | Roacs Corporation",
    "metaDescription": "IT staff augmentation services in India: vetted full stack, Java, .NET, Flutter and AWS engineers, fast onboarding, timezone overlap and replacement support.",
    "shortDescription": "Extend your engineering team with vetted Full Stack, Java, .NET, Flutter, and AWS developers from India—with real timezone overlap, full IP ownership, and rapid onboarding.",
    "fullDescription": "Extend your engineering team with vetted Full Stack, Java, .NET, Flutter, and AWS developers from India—with real timezone overlap, full IP ownership, and rapid onboarding. Individual Dedicated Engineer: Works directly inside your Slack, Jira, and Git repositories on a monthly allocation with full overlap hours. Managed Engineering Pod: A cross-functional squad led by a technical lead delivering sprint milestones with Roacs delivery governance. Scale-Up / Long-Term Extension: Predictable long-term engineering capacity with transparent billing, IP protection, and seamless knowledge retention.",
    "iconName": "Users",
    "image": "/images/highlights/highlight-team-v2.png",
    "features": [
      "TypeScript & Next.js",
      "React & Node.js",
      "PostgreSQL & Redis",
      "GraphQL & REST APIs",
      "Java & Spring Boot",
      ".NET & ASP.NET Core"
    ],
    "capabilities": [
      "Technical Architecture & Coding Review — Every candidate completes practical system design and live code review with Roacs senior engineers—no generic multiple-choice screening.",
      "Production Readiness & Security Hygiene — We verify Git workflow discipline, automated testing habits, API error handling, and secure credential practices on real workloads.",
      "Timezone Overlap & Communication Fit — Engineers are matched to your collaboration hours across USA, Canada, UAE, Singapore, Malaysia, Africa, or async LatAm workflows.",
      "Fast Onboarding & Replacement Guarantee — Start with vetted profiles within days, backed by NDA/IP assignment and replacement support if project needs shift."
    ],
    "deliverables": [
      "Individual Dedicated Engineer (Teams needing 1–3 specialists embedded in daily standups)",
      "Managed Engineering Pod (Product roadmaps needing frontend, backend, QA & DevOps together)",
      "Scale-Up / Long-Term Extension (Growing enterprises expanding capacity without local hiring delays)"
    ],
    "mosaicHeading": "Core Engineering Roles Available",
    "mosaicCards": [
      {
        "num": "01",
        "title": "Application & Web Engineering",
        "desc": "TypeScript & Next.js · React & Node.js · PostgreSQL & Redis · GraphQL & REST APIs",
        "img": "/images/highlights/highlight-team-v2.png"
      },
      {
        "num": "02",
        "title": "Enterprise Backend Systems",
        "desc": "Java & Spring Boot · .NET & ASP.NET Core · Microservices & Kafka · SQL Server & Oracle",
        "img": "/images/services/web-app-development.jpg"
      },
      {
        "num": "03",
        "title": "Mobile & Cross-Platform",
        "desc": "Flutter & Dart · Riverpod & Bloc · iOS & Android Release · Offline-First Sync",
        "img": "/images/services/api-microservices.jpg"
      },
      {
        "num": "04",
        "title": "Cloud & DevOps",
        "desc": "AWS Architecture · Terraform & OpenTofu · Docker & Kubernetes · CI/CD & Observability",
        "img": "/images/services/cloud-devops.jpg"
      }
    ],
    "whyChooseHeading": "Why Choose ROACS for IT Staff Augmentation Services in India",
    "whyChooseDescription": "Works directly inside your Slack, Jira, and Git repositories on a monthly allocation with full overlap hours.",
    "whyChooseSlides": [
      {
        "num": "01",
        "title": "Senior Full Stack Engineer",
        "desc": "6+ Years Production Experience — Built multi-tenant B2B portals, Stripe billing, and high-throughput API gateways.",
        "img": "/images/services/web-app-development.jpg"
      },
      {
        "num": "02",
        "title": "Lead Java & Spring Boot Architect",
        "desc": "8+ Years Enterprise Experience — Led core banking/ERP API modernization and event-driven microservice cutovers.",
        "img": "/images/services/api-microservices.jpg"
      },
      {
        "num": "03",
        "title": "Senior Flutter Mobile Developer",
        "desc": "5+ Years Mobile Experience — Shipped cross-platform iOS/Android field apps with offline sync, maps, and payments.",
        "img": "/images/services/cloud-devops.jpg"
      }
    ]
  },
  {
    "id": "hire-full-stack-developers",
    "slug": "hire-full-stack-developers",
    "title": "Hire Full Stack Developers in India",
    "seoTitle": "Hire Full Stack Developers India | Roacs Corporation",
    "metaDescription": "Hire dedicated full stack developers in India skilled in modern frontend, backend APIs, databases and cloud deployment, with fast, managed onboarding.",
    "shortDescription": "Dedicated TypeScript, React, Next.js, Node.js, and Python full stack engineers who ship end-to-end features—from responsive UI to relational databases and cloud CI/CD.",
    "fullDescription": "Dedicated TypeScript, React, Next.js, Node.js, and Python full stack engineers who ship end-to-end features—from responsive UI to relational databases and cloud CI/CD. Individual Dedicated Engineer: Works directly inside your Slack, Jira, and Git repositories on a monthly allocation with full overlap hours. Managed Engineering Pod: A cross-functional squad led by a technical lead delivering sprint milestones with Roacs delivery governance. Scale-Up / Long-Term Extension: Predictable long-term engineering capacity with transparent billing, IP protection, and seamless knowledge retention.",
    "iconName": "Users",
    "image": "/images/highlights/highlight-team-v2.png",
    "features": [
      "React 19 & Next.js",
      "TypeScript",
      "Tailwind & Design Systems",
      "Accessible WCAG UI",
      "Node.js & NestJS",
      "Python & FastAPI"
    ],
    "capabilities": [
      "Technical Architecture & Coding Review — Every candidate completes practical system design and live code review with Roacs senior engineers—no generic multiple-choice screening.",
      "Production Readiness & Security Hygiene — We verify Git workflow discipline, automated testing habits, API error handling, and secure credential practices on real workloads.",
      "Timezone Overlap & Communication Fit — Engineers are matched to your collaboration hours across USA, Canada, UAE, Singapore, Malaysia, Africa, or async LatAm workflows.",
      "Fast Onboarding & Replacement Guarantee — Start with vetted profiles within days, backed by NDA/IP assignment and replacement support if project needs shift."
    ],
    "deliverables": [
      "Individual Dedicated Engineer (Teams needing 1–3 specialists embedded in daily standups)",
      "Managed Engineering Pod (Product roadmaps needing frontend, backend, QA & DevOps together)",
      "Scale-Up / Long-Term Extension (Growing enterprises expanding capacity without local hiring delays)"
    ],
    "mosaicHeading": "Full Stack Technology Matrix",
    "mosaicCards": [
      {
        "num": "01",
        "title": "Frontend & UI Systems",
        "desc": "React 19 & Next.js · TypeScript · Tailwind & Design Systems · Accessible WCAG UI",
        "img": "/images/highlights/highlight-team-v2.png"
      },
      {
        "num": "02",
        "title": "Backend & APIs",
        "desc": "Node.js & NestJS · Python & FastAPI · REST, GraphQL & WebSockets · OAuth2 / RBAC Auth",
        "img": "/images/services/web-app-development.jpg"
      },
      {
        "num": "03",
        "title": "Data & Persistence",
        "desc": "PostgreSQL & Prisma · MySQL & SQL Tuning · MongoDB & Redis · Queue & Worker Jobs",
        "img": "/images/services/api-microservices.jpg"
      },
      {
        "num": "04",
        "title": "Cloud & Quality",
        "desc": "Docker & GitHub Actions · AWS / Vercel Deployments · Playwright & Vitest · OpenTelemetry Logging",
        "img": "/images/services/cloud-devops.jpg"
      }
    ],
    "whyChooseHeading": "Why Choose ROACS for Hire Full Stack Developers in India",
    "whyChooseDescription": "Works directly inside your Slack, Jira, and Git repositories on a monthly allocation with full overlap hours.",
    "whyChooseSlides": [
      {
        "num": "01",
        "title": "Senior Next.js & Node.js Engineer",
        "desc": "6+ Years Experience — Architected SaaS customer portals, SSR SEO optimization, and Stripe subscription billing.",
        "img": "/images/services/web-app-development.jpg"
      },
      {
        "num": "02",
        "title": "Full Stack Python & React Developer",
        "desc": "5+ Years Experience — Delivered internal operations dashboards, RAG integrations, and automated E2E test suites.",
        "img": "/images/services/api-microservices.jpg"
      }
    ]
  },
  {
    "id": "hire-java-developers",
    "slug": "hire-java-developers",
    "title": "Hire Java Developers in India",
    "seoTitle": "Hire Java Developers India | Roacs Corporation",
    "metaDescription": "Hire dedicated Java and Spring Boot developers in India for enterprise APIs, microservices and modernisation, vetted and ready to onboard quickly.",
    "shortDescription": "Vetted Java 17/21, Spring Boot, microservices, and enterprise database engineers ready to modernize core APIs and build high-throughput backend systems.",
    "fullDescription": "Vetted Java 17/21, Spring Boot, microservices, and enterprise database engineers ready to modernize core APIs and build high-throughput backend systems. Individual Dedicated Engineer: Works directly inside your Slack, Jira, and Git repositories on a monthly allocation with full overlap hours. Managed Engineering Pod: A cross-functional squad led by a technical lead delivering sprint milestones with Roacs delivery governance. Scale-Up / Long-Term Extension: Predictable long-term engineering capacity with transparent billing, IP protection, and seamless knowledge retention.",
    "iconName": "Users",
    "image": "/images/highlights/highlight-team-v2.png",
    "features": [
      "Java 17 / 21 LTS",
      "Spring Boot 3 & Spring Security",
      "Hibernate / JPA",
      "Maven & Gradle",
      "REST & gRPC Services",
      "Apache Kafka & RabbitMQ"
    ],
    "capabilities": [
      "Technical Architecture & Coding Review — Every candidate completes practical system design and live code review with Roacs senior engineers—no generic multiple-choice screening.",
      "Production Readiness & Security Hygiene — We verify Git workflow discipline, automated testing habits, API error handling, and secure credential practices on real workloads.",
      "Timezone Overlap & Communication Fit — Engineers are matched to your collaboration hours across USA, Canada, UAE, Singapore, Malaysia, Africa, or async LatAm workflows.",
      "Fast Onboarding & Replacement Guarantee — Start with vetted profiles within days, backed by NDA/IP assignment and replacement support if project needs shift."
    ],
    "deliverables": [
      "Individual Dedicated Engineer (Teams needing 1–3 specialists embedded in daily standups)",
      "Managed Engineering Pod (Product roadmaps needing frontend, backend, QA & DevOps together)",
      "Scale-Up / Long-Term Extension (Growing enterprises expanding capacity without local hiring delays)"
    ],
    "mosaicHeading": "Java & Backend Ecosystem",
    "mosaicCards": [
      {
        "num": "01",
        "title": "Core Java & Frameworks",
        "desc": "Java 17 / 21 LTS · Spring Boot 3 & Spring Security · Hibernate / JPA · Maven & Gradle",
        "img": "/images/highlights/highlight-team-v2.png"
      },
      {
        "num": "02",
        "title": "Distributed Systems",
        "desc": "REST & gRPC Services · Apache Kafka & RabbitMQ · Resilience4j & Circuit Breakers · OAuth2 / Keycloak",
        "img": "/images/services/web-app-development.jpg"
      },
      {
        "num": "03",
        "title": "Databases & Caching",
        "desc": "PostgreSQL & Oracle · SQL Query Optimization · Redis Distributed Cache · Flyway / Liquibase",
        "img": "/images/services/api-microservices.jpg"
      },
      {
        "num": "04",
        "title": "Testing & Containers",
        "desc": "JUnit 5 & Mockito · Testcontainers · Docker & Kubernetes · OpenTelemetry Tracing",
        "img": "/images/services/cloud-devops.jpg"
      }
    ],
    "whyChooseHeading": "Why Choose ROACS for Hire Java Developers in India",
    "whyChooseDescription": "Works directly inside your Slack, Jira, and Git repositories on a monthly allocation with full overlap hours.",
    "whyChooseSlides": [
      {
        "num": "01",
        "title": "Senior Java Spring Boot Engineer",
        "desc": "7+ Years Experience — Built multi-currency payment & booking APIs with idempotency and sub-50ms p95 latency.",
        "img": "/images/services/web-app-development.jpg"
      },
      {
        "num": "02",
        "title": "Lead Java Modernization Architect",
        "desc": "9+ Years Experience — Migrated monolithic ERP modules into fault-tolerant microservices via Strangler Fig.",
        "img": "/images/services/api-microservices.jpg"
      }
    ]
  },
  {
    "id": "hire-dotnet-developers",
    "slug": "hire-dotnet-developers",
    "title": "Hire .NET Developers in India",
    "seoTitle": "Hire .NET Developers India | Roacs Corporation",
    "metaDescription": "Hire dedicated .NET and ASP.NET Core developers in India for enterprise web apps, APIs and Azure-ready systems, with managed onboarding and support.",
    "shortDescription": "Experienced C#, .NET 8, ASP.NET Core, Entity Framework, SQL Server, and Azure engineers for enterprise applications, API integrations, and legacy .NET Framework upgrades.",
    "fullDescription": "Experienced C#, .NET 8, ASP.NET Core, Entity Framework, SQL Server, and Azure engineers for enterprise applications, API integrations, and legacy .NET Framework upgrades. Individual Dedicated Engineer: Works directly inside your Slack, Jira, and Git repositories on a monthly allocation with full overlap hours. Managed Engineering Pod: A cross-functional squad led by a technical lead delivering sprint milestones with Roacs delivery governance. Scale-Up / Long-Term Extension: Predictable long-term engineering capacity with transparent billing, IP protection, and seamless knowledge retention.",
    "iconName": "Users",
    "image": "/images/highlights/highlight-team-v2.png",
    "features": [
      "C# & .NET 8 LTS",
      "ASP.NET Core Web API",
      "Blazor & Razor Pages",
      "gRPC & SignalR",
      "SQL Server (T-SQL)",
      "Entity Framework Core & Dapper"
    ],
    "capabilities": [
      "Technical Architecture & Coding Review — Every candidate completes practical system design and live code review with Roacs senior engineers—no generic multiple-choice screening.",
      "Production Readiness & Security Hygiene — We verify Git workflow discipline, automated testing habits, API error handling, and secure credential practices on real workloads.",
      "Timezone Overlap & Communication Fit — Engineers are matched to your collaboration hours across USA, Canada, UAE, Singapore, Malaysia, Africa, or async LatAm workflows.",
      "Fast Onboarding & Replacement Guarantee — Start with vetted profiles within days, backed by NDA/IP assignment and replacement support if project needs shift."
    ],
    "deliverables": [
      "Individual Dedicated Engineer (Teams needing 1–3 specialists embedded in daily standups)",
      "Managed Engineering Pod (Product roadmaps needing frontend, backend, QA & DevOps together)",
      "Scale-Up / Long-Term Extension (Growing enterprises expanding capacity without local hiring delays)"
    ],
    "mosaicHeading": ".NET & Microsoft Stack Expertise",
    "mosaicCards": [
      {
        "num": "01",
        "title": ".NET & Web Frameworks",
        "desc": "C# & .NET 8 LTS · ASP.NET Core Web API · Blazor & Razor Pages · gRPC & SignalR",
        "img": "/images/highlights/highlight-team-v2.png"
      },
      {
        "num": "02",
        "title": "Data & Persistence",
        "desc": "SQL Server (T-SQL) · Entity Framework Core & Dapper · PostgreSQL on .NET · Azure Service Bus",
        "img": "/images/services/web-app-development.jpg"
      },
      {
        "num": "03",
        "title": "Frontend & Enterprise Integration",
        "desc": "React / Angular + .NET · Microsoft Entra ID / SAML · SAP / ERP Connectors · Background Workers",
        "img": "/images/services/api-microservices.jpg"
      },
      {
        "num": "04",
        "title": "Testing & Cloud",
        "desc": "xUnit & Integration Tests · Azure DevOps & GitHub CI · Docker & AKS · Application Insights",
        "img": "/images/services/cloud-devops.jpg"
      }
    ],
    "whyChooseHeading": "Why Choose ROACS for Hire .NET Developers in India",
    "whyChooseDescription": "Works directly inside your Slack, Jira, and Git repositories on a monthly allocation with full overlap hours.",
    "whyChooseSlides": [
      {
        "num": "01",
        "title": "Senior .NET & SQL Server Engineer",
        "desc": "7+ Years Experience — Delivered high-volume logistics, invoicing, and multi-tenant ERP portals on Azure.",
        "img": "/images/services/web-app-development.jpg"
      },
      {
        "num": "02",
        "title": "Full Stack .NET & React Developer",
        "desc": "5+ Years Experience — Modernized legacy .NET Framework applications to clean .NET Core APIs + React UI.",
        "img": "/images/services/api-microservices.jpg"
      }
    ]
  },
  {
    "id": "hire-aws-engineers",
    "slug": "hire-aws-engineers",
    "title": "Hire AWS Engineers in India",
    "seoTitle": "Hire AWS Engineers India | Roacs Corporation",
    "metaDescription": "Hire dedicated AWS and DevOps engineers in India for cloud migration, Kubernetes, CI/CD, security and cost optimisation, with flexible engagement models.",
    "shortDescription": "Dedicated AWS cloud, Infrastructure as Code, Kubernetes, CI/CD, and FinOps engineers who harden production infrastructure, cut cloud waste, and automate zero-downtime releases.",
    "fullDescription": "Dedicated AWS cloud, Infrastructure as Code, Kubernetes, CI/CD, and FinOps engineers who harden production infrastructure, cut cloud waste, and automate zero-downtime releases. Individual Dedicated Engineer: Works directly inside your Slack, Jira, and Git repositories on a monthly allocation with full overlap hours. Managed Engineering Pod: A cross-functional squad led by a technical lead delivering sprint milestones with Roacs delivery governance. Scale-Up / Long-Term Extension: Predictable long-term engineering capacity with transparent billing, IP protection, and seamless knowledge retention.",
    "iconName": "Cloud",
    "image": "/images/services/cloud-devops.jpg",
    "features": [
      "VPC, EC2, ECS & Lambda",
      "RDS PostgreSQL & Aurora",
      "S3, CloudFront & WAF",
      "IAM & KMS Governance",
      "Amazon EKS & Karpenter",
      "Terraform & OpenTofu"
    ],
    "capabilities": [
      "Technical Architecture & Coding Review — Every candidate completes practical system design and live code review with Roacs senior engineers—no generic multiple-choice screening.",
      "Production Readiness & Security Hygiene — We verify Git workflow discipline, automated testing habits, API error handling, and secure credential practices on real workloads.",
      "Timezone Overlap & Communication Fit — Engineers are matched to your collaboration hours across USA, Canada, UAE, Singapore, Malaysia, Africa, or async LatAm workflows.",
      "Fast Onboarding & Replacement Guarantee — Start with vetted profiles within days, backed by NDA/IP assignment and replacement support if project needs shift."
    ],
    "deliverables": [
      "Individual Dedicated Engineer (Teams needing 1–3 specialists embedded in daily standups)",
      "Managed Engineering Pod (Product roadmaps needing frontend, backend, QA & DevOps together)",
      "Scale-Up / Long-Term Extension (Growing enterprises expanding capacity without local hiring delays)"
    ],
    "mosaicHeading": "AWS & Cloud Engineering Capabilities",
    "mosaicCards": [
      {
        "num": "01",
        "title": "Core AWS Services",
        "desc": "VPC, EC2, ECS & Lambda · RDS PostgreSQL & Aurora · S3, CloudFront & WAF · IAM & KMS Governance",
        "img": "/images/highlights/highlight-team-v2.png"
      },
      {
        "num": "02",
        "title": "Containers & IaC",
        "desc": "Amazon EKS & Karpenter · Terraform & OpenTofu · Docker & Helm · Crossplane & GitOps",
        "img": "/images/services/web-app-development.jpg"
      },
      {
        "num": "03",
        "title": "CI/CD & Automation",
        "desc": "GitHub Actions & GitLab CI · CodePipeline & ArgoCD · OIDC Workload Identity · Blue/Green Deployments",
        "img": "/images/services/api-microservices.jpg"
      },
      {
        "num": "04",
        "title": "Security & Observability",
        "desc": "CloudWatch & OpenTelemetry · Prometheus & Grafana · GuardDuty & Security Hub · FinOps Cost Controls",
        "img": "/images/services/cloud-devops.jpg"
      }
    ],
    "whyChooseHeading": "Why Choose ROACS for Hire AWS Engineers in India",
    "whyChooseDescription": "Works directly inside your Slack, Jira, and Git repositories on a monthly allocation with full overlap hours.",
    "whyChooseSlides": [
      {
        "num": "01",
        "title": "Senior AWS & Terraform Engineer",
        "desc": "6+ Years Cloud Experience — Designed multi-account AWS landing zones, automated CI/CD, and zero-downtime RDS cutovers.",
        "img": "/images/services/web-app-development.jpg"
      },
      {
        "num": "02",
        "title": "Cloud FinOps & SRE Specialist",
        "desc": "7+ Years DevOps Experience — Reduced compute/egress overhead with Karpenter autoscaling and SLO burn-rate alerting.",
        "img": "/images/services/api-microservices.jpg"
      }
    ]
  },
  {
    "id": "hire-flutter-developers",
    "slug": "hire-flutter-developers",
    "title": "Hire Flutter Developers in India",
    "seoTitle": "Hire Flutter Developers India | Roacs Corporation",
    "metaDescription": "Hire dedicated Flutter developers in India for cross-platform iOS and Android apps, vetted for Dart, state management and API integration, ready to onboard.",
    "shortDescription": "Vetted Dart and Flutter engineers skilled in Riverpod/Bloc architecture, offline-first sync, native platform channels, payments, maps, and smooth Play Store & App Store releases.",
    "fullDescription": "Vetted Dart and Flutter engineers skilled in Riverpod/Bloc architecture, offline-first sync, native platform channels, payments, maps, and smooth Play Store & App Store releases. Individual Dedicated Engineer: Works directly inside your Slack, Jira, and Git repositories on a monthly allocation with full overlap hours. Managed Engineering Pod: A cross-functional squad led by a technical lead delivering sprint milestones with Roacs delivery governance. Scale-Up / Long-Term Extension: Predictable long-term engineering capacity with transparent billing, IP protection, and seamless knowledge retention.",
    "iconName": "Smartphone",
    "image": "/images/services/mobile-development.webp",
    "features": [
      "Flutter 3.x & Impeller",
      "Dart 3 Null-Safe Patterns",
      "Riverpod, Bloc & Provider",
      "Clean Feature Modules",
      "Drift / SQLite Local DB",
      "Background Queue Sync"
    ],
    "capabilities": [
      "Technical Architecture & Coding Review — Every candidate completes practical system design and live code review with Roacs senior engineers—no generic multiple-choice screening.",
      "Production Readiness & Security Hygiene — We verify Git workflow discipline, automated testing habits, API error handling, and secure credential practices on real workloads.",
      "Timezone Overlap & Communication Fit — Engineers are matched to your collaboration hours across USA, Canada, UAE, Singapore, Malaysia, Africa, or async LatAm workflows.",
      "Fast Onboarding & Replacement Guarantee — Start with vetted profiles within days, backed by NDA/IP assignment and replacement support if project needs shift."
    ],
    "deliverables": [
      "Individual Dedicated Engineer (Teams needing 1–3 specialists embedded in daily standups)",
      "Managed Engineering Pod (Product roadmaps needing frontend, backend, QA & DevOps together)",
      "Scale-Up / Long-Term Extension (Growing enterprises expanding capacity without local hiring delays)"
    ],
    "mosaicHeading": "Flutter & Dart Technical Matrix",
    "mosaicCards": [
      {
        "num": "01",
        "title": "Dart & Architecture",
        "desc": "Flutter 3.x & Impeller · Dart 3 Null-Safe Patterns · Riverpod, Bloc & Provider · Clean Feature Modules",
        "img": "/images/highlights/highlight-team-v2.png"
      },
      {
        "num": "02",
        "title": "Offline, Maps & Hardware",
        "desc": "Drift / SQLite Local DB · Background Queue Sync · Google Maps & Geolocation · Camera, QR & Biometrics",
        "img": "/images/services/web-app-development.jpg"
      },
      {
        "num": "03",
        "title": "Integrations & Auth",
        "desc": "REST, GraphQL & WebSockets · Firebase Auth & FCM Push · Stripe / Razorpay / Apple Pay · OAuth2 & Secure Storage",
        "img": "/images/services/api-microservices.jpg"
      },
      {
        "num": "04",
        "title": "Testing & App Store Ops",
        "desc": "Widget & Integration Tests · Fastlane & Codemagic CI · Crashlytics & Telemetry · App Store & Play Console",
        "img": "/images/services/cloud-devops.jpg"
      }
    ],
    "whyChooseHeading": "Why Choose ROACS for Hire Flutter Developers in India",
    "whyChooseDescription": "Works directly inside your Slack, Jira, and Git repositories on a monthly allocation with full overlap hours.",
    "whyChooseSlides": [
      {
        "num": "01",
        "title": "Senior Flutter Mobile Architect",
        "desc": "6+ Years Mobile / 5+ Years Flutter — Built offline-capable field dispatch and warehouse scanning apps for Android and iOS.",
        "img": "/images/services/web-app-development.jpg"
      },
      {
        "num": "02",
        "title": "Dedicated Flutter UI & API Engineer",
        "desc": "4+ Years Flutter Experience — Delivered multi-language consumer booking apps with custom animations and automated CI releases.",
        "img": "/images/services/api-microservices.jpg"
      }
    ]
  },
  {
    "id": "travel-software-development",
    "slug": "travel-software-development",
    "title": "Travel Portal Development Company",
    "seoTitle": "Travel Portal Development Company | Roacs Corporation",
    "metaDescription": "Travel portal development company building B2B and B2C flight booking portals with Amadeus, Galileo, LCC and NDC aggregation for travel agents.",
    "shortDescription": "Roacs builds high-conversion B2B and B2C flight booking portals, agent wallet systems, markup engines, and GDS/NDC integrations engineered for travel agencies and OTAs.",
    "fullDescription": "Roacs builds high-conversion B2B and B2C flight booking portals, agent wallet systems, markup engines, and GDS/NDC integrations engineered for travel agencies and OTAs. B2B Sub-Agent Portal: Multi-tier agent hierarchy with credit limits, deposit wallets, custom markups/commissions, and GST/VAT invoice exports. B2C Online Travel Agency (OTA): Fast Next.js or Flutter storefront with instant fare filters, multi-currency checkout, passenger self-service, and mobile tickets. API & Middleware Integration: Standalone booking/aggregation microservice integrating cleanly with your current frontend, CRM, and accounting ERP.",
    "iconName": "Globe",
    "image": "/images/services/travel-healthcare.jpg",
    "features": [
      "Amadeus & Galileo GDS",
      "LCC & NDC Aggregators",
      "Fare Family & Baggage Rules",
      "Multi-City & Calendar Search",
      "Multi-Tier Sub-Agent Hierarchy",
      "Prepaid Wallets & Credit Limits"
    ],
    "capabilities": [
      "GDS Contract & PCC / Office ID Setup — You establish your commercial GDS/aggregator agreement (IATA or consolidator PCC/Office ID). We configure sandbox credentials and API keys cleanly.",
      "Search, Fare Rules & Repricing Flow — We build normalized flight shopping, cabin/baggage parsing, fare-family upsells, and live repricing checks before booking.",
      "PNR, SSR, Payments & Ticketing — Implement passenger PNR creation, meal/seat/baggage SSRs, agent credit wallets or card gateways, and automated e-ticket issuance.",
      "Certification, Refunds & Go-Live — Complete GDS test-case certification, void/cancel/refund/reissue webhooks, queue monitoring, and production cutover."
    ],
    "deliverables": [
      "B2B Sub-Agent Portal (Travel agencies, consolidators & corporate TMCs)",
      "B2C Online Travel Agency (OTA) (Consumer flight & itinerary booking brands)",
      "API & Middleware Integration (Existing travel platforms adding Amadeus, Galileo, or NDC)"
    ],
    "mosaicHeading": "Core Modules in Every Travel Portal",
    "mosaicCards": [
      {
        "num": "01",
        "title": "Flight Content & Aggregation",
        "desc": "Amadeus & Galileo GDS · LCC & NDC Aggregators · Fare Family & Baggage Rules · Multi-City & Calendar Search",
        "img": "/images/services/travel-healthcare.jpg"
      },
      {
        "num": "02",
        "title": "B2B Agent Management",
        "desc": "Multi-Tier Sub-Agent Hierarchy · Prepaid Wallets & Credit Limits · Rule-Based Markups & Commissions · White-Label Agent Microsites",
        "img": "/images/services/api-microservices.jpg"
      },
      {
        "num": "03",
        "title": "Booking & Post-Ticketing",
        "desc": "PNR & SSR Seat/Meal Selection · Automated E-Ticket Issuance · Void, Cancel & Refund Flows · Schedule Change & Queue Alerts",
        "img": "/images/services/web-app-development.jpg"
      },
      {
        "num": "04",
        "title": "Payments & Back Office",
        "desc": "Multi-Currency Checkouts · Automated Ledger & Tax Invoices · MIS Sales & Margin Reports · Role-Based Ops Console",
        "img": "/images/services/cloud-devops.jpg"
      }
    ],
    "whyChooseHeading": "Production Travel Workflows",
    "whyChooseDescription": "Multi-tier agent hierarchy with credit limits, deposit wallets, custom markups/commissions, and GST/VAT invoice exports.",
    "whyChooseSlides": [
      {
        "num": "01",
        "title": "Multi-GDS B2B Agent Consolidation Portal",
        "desc": "High-Throughput Search & Ticketing — Unified B2B flight booking portal with agent wallets, dynamic markups, and automated invoicing.",
        "img": "/images/services/api-microservices.jpg"
      },
      {
        "num": "02",
        "title": "Mobile & Web OTA Booking Experience",
        "desc": "Cross-Platform B2C Storefront — Fast consumer flight search, saved traveler profiles, multi-currency payments, and instant PNR updates.",
        "img": "/images/services/web-app-development.jpg"
      }
    ]
  },
  {
    "id": "gds-api-integration",
    "slug": "gds-api-integration",
    "title": "GDS API Integration Services",
    "seoTitle": "GDS API Integration Services | Roacs Corporation",
    "metaDescription": "GDS API integration services for Amadeus, Galileo and aggregator flight content: search, PNR, ticketing, SSR, cancellation and refund workflows.",
    "shortDescription": "End-to-end engineering for Amadeus, Travelport Galileo, and multi-source flight APIs—covering low-fare shopping, PNR creation, SSRs, e-ticketing, and GDS certification.",
    "fullDescription": "End-to-end engineering for Amadeus, Travelport Galileo, and multi-source flight APIs—covering low-fare shopping, PNR creation, SSRs, e-ticketing, and GDS certification. B2B Sub-Agent Portal: Multi-tier agent hierarchy with credit limits, deposit wallets, custom markups/commissions, and GST/VAT invoice exports. B2C Online Travel Agency (OTA): Fast Next.js or Flutter storefront with instant fare filters, multi-currency checkout, passenger self-service, and mobile tickets. API & Middleware Integration: Standalone booking/aggregation microservice integrating cleanly with your current frontend, CRM, and accounting ERP.",
    "iconName": "Globe",
    "image": "/images/services/travel-healthcare.jpg",
    "features": [
      "Air Shopping & Matrix Search",
      "Fare Family & Cabin Parsing",
      "Baggage & Penalty Rules",
      "Live Repricing Validation",
      "Passenger PNR Creation",
      "Seat Map & Paid Seat SSRs"
    ],
    "capabilities": [
      "GDS Contract & PCC / Office ID Setup — You establish your commercial GDS/aggregator agreement (IATA or consolidator PCC/Office ID). We configure sandbox credentials and API keys cleanly.",
      "Search, Fare Rules & Repricing Flow — We build normalized flight shopping, cabin/baggage parsing, fare-family upsells, and live repricing checks before booking.",
      "PNR, SSR, Payments & Ticketing — Implement passenger PNR creation, meal/seat/baggage SSRs, agent credit wallets or card gateways, and automated e-ticket issuance.",
      "Certification, Refunds & Go-Live — Complete GDS test-case certification, void/cancel/refund/reissue webhooks, queue monitoring, and production cutover."
    ],
    "deliverables": [
      "B2B Sub-Agent Portal (Travel agencies, consolidators & corporate TMCs)",
      "B2C Online Travel Agency (OTA) (Consumer flight & itinerary booking brands)",
      "API & Middleware Integration (Existing travel platforms adding Amadeus, Galileo, or NDC)"
    ],
    "mosaicHeading": "Full GDS Booking & Servicing Lifecycle",
    "mosaicCards": [
      {
        "num": "01",
        "title": "Search & Fare Rules",
        "desc": "Air Shopping & Matrix Search · Fare Family & Cabin Parsing · Baggage & Penalty Rules · Live Repricing Validation",
        "img": "/images/services/travel-healthcare.jpg"
      },
      {
        "num": "02",
        "title": "Booking & SSRs",
        "desc": "Passenger PNR Creation · Seat Map & Paid Seat SSRs · Meal, Baggage & Wheelchairs · Split & Synced PNR Handling",
        "img": "/images/services/api-microservices.jpg"
      },
      {
        "num": "03",
        "title": "Ticketing & Post-Booking",
        "desc": "Automated E-Ticket Issue · Same-Day Void Processing · Cancel, Refund & Exchange · GDS Queue Management",
        "img": "/images/services/web-app-development.jpg"
      },
      {
        "num": "04",
        "title": "Reliability & Certification",
        "desc": "Look-to-Book Ratio Control · Redis Fare Caching · Idempotent Retry Handling · GDS Certification Test Packs",
        "img": "/images/services/cloud-devops.jpg"
      }
    ],
    "whyChooseHeading": "Production GDS Best Practices",
    "whyChooseDescription": "Multi-tier agent hierarchy with credit limits, deposit wallets, custom markups/commissions, and GST/VAT invoice exports.",
    "whyChooseSlides": [
      {
        "num": "01",
        "title": "Look-to-Book & Cache Optimization",
        "desc": "API Quota Protection — Reduces redundant GDS search hits while revalidating live seat availability before PNR commit.",
        "img": "/images/services/api-microservices.jpg"
      },
      {
        "num": "02",
        "title": "Fault-Tolerant Ticketing State Machine",
        "desc": "Zero Orphan PNRs — Guarantees payment capture, PNR creation, and ticket issuance stay strictly synchronized.",
        "img": "/images/services/web-app-development.jpg"
      }
    ]
  },
  {
    "id": "amadeus-api-integration",
    "slug": "amadeus-api-integration",
    "title": "Amadeus API Integration Services",
    "seoTitle": "Amadeus API Integration Services | Roacs Corporation",
    "metaDescription": "Amadeus API integration services for flight search, pricing, PNR creation, ticketing, SSR and refunds in B2B and B2C travel booking portals.",
    "shortDescription": "Specialized engineering for Amadeus Self-Service and Enterprise flight APIs—delivering fast offer search, branded fares, PNR order management, SSRs, and reliable ticketing flows.",
    "fullDescription": "Specialized engineering for Amadeus Self-Service and Enterprise flight APIs—delivering fast offer search, branded fares, PNR order management, SSRs, and reliable ticketing flows. B2B Sub-Agent Portal: Multi-tier agent hierarchy with credit limits, deposit wallets, custom markups/commissions, and GST/VAT invoice exports. B2C Online Travel Agency (OTA): Fast Next.js or Flutter storefront with instant fare filters, multi-currency checkout, passenger self-service, and mobile tickets. API & Middleware Integration: Standalone booking/aggregation microservice integrating cleanly with your current frontend, CRM, and accounting ERP.",
    "iconName": "Globe",
    "image": "/images/services/travel-healthcare.jpg",
    "features": [
      "Flight Offers Search",
      "Flight Offers Price Revalidation",
      "Branded Fares & Upsell",
      "Seatmap Display",
      "Flight Create Orders (PNR)",
      "Passport & SSR Data"
    ],
    "capabilities": [
      "GDS Contract & PCC / Office ID Setup — You establish your commercial GDS/aggregator agreement (IATA or consolidator PCC/Office ID). We configure sandbox credentials and API keys cleanly.",
      "Search, Fare Rules & Repricing Flow — We build normalized flight shopping, cabin/baggage parsing, fare-family upsells, and live repricing checks before booking.",
      "PNR, SSR, Payments & Ticketing — Implement passenger PNR creation, meal/seat/baggage SSRs, agent credit wallets or card gateways, and automated e-ticket issuance.",
      "Certification, Refunds & Go-Live — Complete GDS test-case certification, void/cancel/refund/reissue webhooks, queue monitoring, and production cutover."
    ],
    "deliverables": [
      "B2B Sub-Agent Portal (Travel agencies, consolidators & corporate TMCs)",
      "B2C Online Travel Agency (OTA) (Consumer flight & itinerary booking brands)",
      "API & Middleware Integration (Existing travel platforms adding Amadeus, Galileo, or NDC)"
    ],
    "mosaicHeading": "Amadeus API Capabilities We Implement",
    "mosaicCards": [
      {
        "num": "01",
        "title": "Shopping & Pricing",
        "desc": "Flight Offers Search · Flight Offers Price Revalidation · Branded Fares & Upsell · Seatmap Display",
        "img": "/images/services/travel-healthcare.jpg"
      },
      {
        "num": "02",
        "title": "Booking & Orders",
        "desc": "Flight Create Orders (PNR) · Passport & SSR Data · Payment & Hold PNR Flows · Order Management & Retrieve",
        "img": "/images/services/api-microservices.jpg"
      },
      {
        "num": "03",
        "title": "Ticketing & Servicing",
        "desc": "Automated Ticket Issuance · Cancel & Refund Requests · Queue & Schedule Monitoring · Multi-Currency Pricing",
        "img": "/images/services/web-app-development.jpg"
      },
      {
        "num": "04",
        "title": "Operations & Resilience",
        "desc": "Token Lifecycle & Retries · XML/JSON Audit Logging · Test-to-Prod Certification · Markup & Tax Engine",
        "img": "/images/services/cloud-devops.jpg"
      }
    ],
    "whyChooseHeading": "Reliable Amadeus Booking Architecture",
    "whyChooseDescription": "Multi-tier agent hierarchy with credit limits, deposit wallets, custom markups/commissions, and GST/VAT invoice exports.",
    "whyChooseSlides": [
      {
        "num": "01",
        "title": "Amadeus Enterprise & NDC-Ready Middleware",
        "desc": "High-Availability Booking API — Clean wrapper handling auth tokens, rate limits, repricing errors, and automated PNR audit logs.",
        "img": "/images/services/api-microservices.jpg"
      },
      {
        "num": "02",
        "title": "B2B Agent Ticketing & Wallet Integration",
        "desc": "Agency & Consolidator Ready — Connects Amadeus booking workflows to agent credit controls, markups, and automated ticket PDFs.",
        "img": "/images/services/web-app-development.jpg"
      }
    ]
  },
  {
    "id": "galileo-api-integration",
    "slug": "galileo-api-integration",
    "title": "Galileo API Integration Services",
    "seoTitle": "Galileo API Integration Services | Roacs Corporation",
    "metaDescription": "Galileo and Travelport API integration services for flight search, fares, PNR, ticketing and servicing in travel-agent and consumer booking portals.",
    "shortDescription": "Robust Travelport Galileo Universal API (uAPI) and JSON flight integrations—supporting low-fare shopping, fare rules, PNR creation, ticketing, and travel-agent servicing.",
    "fullDescription": "Robust Travelport Galileo Universal API (uAPI) and JSON flight integrations—supporting low-fare shopping, fare rules, PNR creation, ticketing, and travel-agent servicing. B2B Sub-Agent Portal: Multi-tier agent hierarchy with credit limits, deposit wallets, custom markups/commissions, and GST/VAT invoice exports. B2C Online Travel Agency (OTA): Fast Next.js or Flutter storefront with instant fare filters, multi-currency checkout, passenger self-service, and mobile tickets. API & Middleware Integration: Standalone booking/aggregation microservice integrating cleanly with your current frontend, CRM, and accounting ERP.",
    "iconName": "Globe",
    "image": "/images/services/travel-healthcare.jpg",
    "features": [
      "LowFareSearchReq / Shop",
      "AirPrice & Fare Rules",
      "Branded Fares & Baggage",
      "Multi-Origin / Open-Jaw",
      "UniversalRecord / AirCreate",
      "Traveler Docs & Frequent Flyer"
    ],
    "capabilities": [
      "GDS Contract & PCC / Office ID Setup — You establish your commercial GDS/aggregator agreement (IATA or consolidator PCC/Office ID). We configure sandbox credentials and API keys cleanly.",
      "Search, Fare Rules & Repricing Flow — We build normalized flight shopping, cabin/baggage parsing, fare-family upsells, and live repricing checks before booking.",
      "PNR, SSR, Payments & Ticketing — Implement passenger PNR creation, meal/seat/baggage SSRs, agent credit wallets or card gateways, and automated e-ticket issuance.",
      "Certification, Refunds & Go-Live — Complete GDS test-case certification, void/cancel/refund/reissue webhooks, queue monitoring, and production cutover."
    ],
    "deliverables": [
      "B2B Sub-Agent Portal (Travel agencies, consolidators & corporate TMCs)",
      "B2C Online Travel Agency (OTA) (Consumer flight & itinerary booking brands)",
      "API & Middleware Integration (Existing travel platforms adding Amadeus, Galileo, or NDC)"
    ],
    "mosaicHeading": "Galileo API Workflows We Build",
    "mosaicCards": [
      {
        "num": "01",
        "title": "Air Shopping & Pricing",
        "desc": "LowFareSearchReq / Shop · AirPrice & Fare Rules · Branded Fares & Baggage · Multi-Origin / Open-Jaw",
        "img": "/images/services/travel-healthcare.jpg"
      },
      {
        "num": "02",
        "title": "Reservations & SSRs",
        "desc": "UniversalRecord / AirCreate · Traveler Docs & Frequent Flyer · Seat Maps & Paid Ancillaries · Passive & Queue Sync",
        "img": "/images/services/api-microservices.jpg"
      },
      {
        "num": "03",
        "title": "Ticketing & Exchanges",
        "desc": "AirTicketing Automated Issue · Void & Cancel Segment Flows · Refund & Reissue Handling · EMD Ancillary Issuance",
        "img": "/images/services/web-app-development.jpg"
      },
      {
        "num": "04",
        "title": "Performance & Tracing",
        "desc": "GZIP XML / JSON Optimization · PCC Credential Isolation · Certification Trace Logs · Error & Timeout Recovery",
        "img": "/images/services/cloud-devops.jpg"
      }
    ],
    "whyChooseHeading": "Galileo Integration Architecture",
    "whyChooseDescription": "Multi-tier agent hierarchy with credit limits, deposit wallets, custom markups/commissions, and GST/VAT invoice exports.",
    "whyChooseSlides": [
      {
        "num": "01",
        "title": "Travelport uAPI XML/JSON Adapter",
        "desc": "High-Speed Parsing & Caching — Compresses and parses heavy Galileo XML payloads into fast, clean JSON for web and mobile portals.",
        "img": "/images/services/api-microservices.jpg"
      },
      {
        "num": "02",
        "title": "Multi-PCC Agency Fulfillment Engine",
        "desc": "Regional Consolidator Ready — Routes shopping and ticketing across region-specific PCCs with automated commission calculation.",
        "img": "/images/services/web-app-development.jpg"
      }
    ]
  },
  {
    "id": "flight-booking-engine-development",
    "slug": "flight-booking-engine-development",
    "title": "Flight Booking Engine Development",
    "seoTitle": "Flight Booking Engine Development | Roacs Corporation",
    "metaDescription": "Flight booking engine development with multi-source aggregation, markup and commission rules, agent wallets, payments, ticketing and back-office reporting.",
    "shortDescription": "Launch a complete B2B or B2C flight booking engine featuring multi-GDS aggregation, dynamic markups, agent wallets, payment gateways, automated ticketing, and back-office reporting.",
    "fullDescription": "Launch a complete B2B or B2C flight booking engine featuring multi-GDS aggregation, dynamic markups, agent wallets, payment gateways, automated ticketing, and back-office reporting. B2B Sub-Agent Portal: Multi-tier agent hierarchy with credit limits, deposit wallets, custom markups/commissions, and GST/VAT invoice exports. B2C Online Travel Agency (OTA): Fast Next.js or Flutter storefront with instant fare filters, multi-currency checkout, passenger self-service, and mobile tickets. API & Middleware Integration: Standalone booking/aggregation microservice integrating cleanly with your current frontend, CRM, and accounting ERP.",
    "iconName": "Globe",
    "image": "/images/services/travel-healthcare.jpg",
    "features": [
      "Real-Time Multi-Supplier Search",
      "Airline, Stops & Baggage Filters",
      "Calendar / Flexible Date Grid",
      "Multi-Currency Conversion",
      "Route, Airline & Class Markups",
      "Agent Commission Tiers"
    ],
    "capabilities": [
      "GDS Contract & PCC / Office ID Setup — You establish your commercial GDS/aggregator agreement (IATA or consolidator PCC/Office ID). We configure sandbox credentials and API keys cleanly.",
      "Search, Fare Rules & Repricing Flow — We build normalized flight shopping, cabin/baggage parsing, fare-family upsells, and live repricing checks before booking.",
      "PNR, SSR, Payments & Ticketing — Implement passenger PNR creation, meal/seat/baggage SSRs, agent credit wallets or card gateways, and automated e-ticket issuance.",
      "Certification, Refunds & Go-Live — Complete GDS test-case certification, void/cancel/refund/reissue webhooks, queue monitoring, and production cutover."
    ],
    "deliverables": [
      "B2B Sub-Agent Portal (Travel agencies, consolidators & corporate TMCs)",
      "B2C Online Travel Agency (OTA) (Consumer flight & itinerary booking brands)",
      "API & Middleware Integration (Existing travel platforms adding Amadeus, Galileo, or NDC)"
    ],
    "mosaicHeading": "Everything Inside the Flight Booking Engine",
    "mosaicCards": [
      {
        "num": "01",
        "title": "Search & Fare Display",
        "desc": "Real-Time Multi-Supplier Search · Airline, Stops & Baggage Filters · Calendar / Flexible Date Grid · Multi-Currency Conversion",
        "img": "/images/services/travel-healthcare.jpg"
      },
      {
        "num": "02",
        "title": "Commercial & Markup Rules",
        "desc": "Route, Airline & Class Markups · Agent Commission Tiers · Convenience & Service Fees · Promo Codes & Corporate Caps",
        "img": "/images/services/api-microservices.jpg"
      },
      {
        "num": "03",
        "title": "Wallets & Payments",
        "desc": "Agent Credit & Deposit Wallets · Stripe, Razorpay & Local Gateways · Partial / Split Payment Support · Automated Payment Reconciliation",
        "img": "/images/services/web-app-development.jpg"
      },
      {
        "num": "04",
        "title": "Back-Office & Operations",
        "desc": "PNR & Ticket Management Desk · Cancellation & Refund Queue · GST/VAT Branded Invoices · Margin & Settlement Reports",
        "img": "/images/services/cloud-devops.jpg"
      }
    ],
    "whyChooseHeading": "Built for Travel Businesses Scaling Margins",
    "whyChooseDescription": "Multi-tier agent hierarchy with credit limits, deposit wallets, custom markups/commissions, and GST/VAT invoice exports.",
    "whyChooseSlides": [
      {
        "num": "01",
        "title": "Full-Ownership B2B Travel Agent Engine",
        "desc": "Zero SaaS Per-Booking Tax — Gives travel companies 100% ownership of source code, agent networks, and supplier contracts.",
        "img": "/images/services/api-microservices.jpg"
      },
      {
        "num": "02",
        "title": "Mobile-First Agent & Consumer App",
        "desc": "Web + Flutter Synchronized — Lets agents and travelers search, approve, and manage PNRs from desktop or mobile.",
        "img": "/images/services/web-app-development.jpg"
      }
    ]
  },
  {
    "id": "flight-aggregator-integration",
    "slug": "flight-aggregator-integration",
    "title": "Flight Aggregator API Integration",
    "seoTitle": "Flight Aggregator API Integration | Roacs Corporation",
    "metaDescription": "Flight aggregator API integration combining GDS, LCC, NDC and consolidator content into one deduplicated search, pricing and booking experience.",
    "shortDescription": "Unify GDS, NDC, low-cost carrier (LCC), and consolidator flight feeds into one fast, deduplicated search and booking pipeline with smart supplier routing.",
    "fullDescription": "Unify GDS, NDC, low-cost carrier (LCC), and consolidator flight feeds into one fast, deduplicated search and booking pipeline with smart supplier routing. B2B Sub-Agent Portal: Multi-tier agent hierarchy with credit limits, deposit wallets, custom markups/commissions, and GST/VAT invoice exports. B2C Online Travel Agency (OTA): Fast Next.js or Flutter storefront with instant fare filters, multi-currency checkout, passenger self-service, and mobile tickets. API & Middleware Integration: Standalone booking/aggregation microservice integrating cleanly with your current frontend, CRM, and accounting ERP.",
    "iconName": "Globe",
    "image": "/images/services/travel-healthcare.jpg",
    "features": [
      "Unified Flight Offer Schema",
      "Cabin & Fare-Class Mapping",
      "Baggage Allowance Normalization",
      "Airline & Airport Master Sync",
      "Flight Key Deduplication",
      "Lowest-Cost Supplier Selection"
    ],
    "capabilities": [
      "GDS Contract & PCC / Office ID Setup — You establish your commercial GDS/aggregator agreement (IATA or consolidator PCC/Office ID). We configure sandbox credentials and API keys cleanly.",
      "Search, Fare Rules & Repricing Flow — We build normalized flight shopping, cabin/baggage parsing, fare-family upsells, and live repricing checks before booking.",
      "PNR, SSR, Payments & Ticketing — Implement passenger PNR creation, meal/seat/baggage SSRs, agent credit wallets or card gateways, and automated e-ticket issuance.",
      "Certification, Refunds & Go-Live — Complete GDS test-case certification, void/cancel/refund/reissue webhooks, queue monitoring, and production cutover."
    ],
    "deliverables": [
      "B2B Sub-Agent Portal (Travel agencies, consolidators & corporate TMCs)",
      "B2C Online Travel Agency (OTA) (Consumer flight & itinerary booking brands)",
      "API & Middleware Integration (Existing travel platforms adding Amadeus, Galileo, or NDC)"
    ],
    "mosaicHeading": "How Multi-Source Flight Aggregation Works",
    "mosaicCards": [
      {
        "num": "01",
        "title": "Schema Normalization",
        "desc": "Unified Flight Offer Schema · Cabin & Fare-Class Mapping · Baggage Allowance Normalization · Airline & Airport Master Sync",
        "img": "/images/services/travel-healthcare.jpg"
      },
      {
        "num": "02",
        "title": "Deduplication & Ranking",
        "desc": "Flight Key Deduplication · Lowest-Cost Supplier Selection · Preferred Carrier Pinning · Margin-Aware Ranking Rules",
        "img": "/images/services/api-microservices.jpg"
      },
      {
        "num": "03",
        "title": "Caching & Latency Control",
        "desc": "Parallel Async Fan-Out · Per-Supplier Timeout Guards · Short-TTL Fare Caching · Instant Checkout Revalidation",
        "img": "/images/services/web-app-development.jpg"
      },
      {
        "num": "04",
        "title": "Servicing & Fallback",
        "desc": "Supplier-Specific Booking Handoff · Unified PNR & Ticket Storage · Refund / Void Status Sync · Error Telemetry per Feed",
        "img": "/images/services/cloud-devops.jpg"
      }
    ],
    "whyChooseHeading": "Fast, Deduplicated Search Results",
    "whyChooseDescription": "Multi-tier agent hierarchy with credit limits, deposit wallets, custom markups/commissions, and GST/VAT invoice exports.",
    "whyChooseSlides": [
      {
        "num": "01",
        "title": "Parallel Multi-Supplier Fan-Out Engine",
        "desc": "Sub-3s Unified Search — Queries GDS, NDC, and LCC APIs concurrently with per-provider timeouts so one slow supplier never stalls search.",
        "img": "/images/services/api-microservices.jpg"
      },
      {
        "num": "02",
        "title": "Best-Price Deduplication Layer",
        "desc": "Higher Margin & Conversion — Groups identical flight segments and surfaces the best net-fare or highest-margin supplier automatically.",
        "img": "/images/services/web-app-development.jpg"
      }
    ]
  },
];
