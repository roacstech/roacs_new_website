import type { StaffingPageConfig } from "./staffAugmentation";

export const SERVICE_SEO_PAGES: Record<string, StaffingPageConfig> = {
  "enterprise-software-development": {
    slug: "enterprise-software-development",
    path: "/services/enterprise-software-development",
    eyebrow: "Enterprise Software Engineering",
    seoTitle: "Enterprise Software Development Services | Roacs Corporation",
    metaDescription:
      "Enterprise software development and legacy modernisation for secure, scalable ERP, CRM and workflow platforms integrated with your existing systems.",
    h1: "Enterprise Software Development Services",
    lead: "Architect and modernize mission-critical ERP, CRM, operations portals, and high-volume integration backbones—engineered for security, auditability, and full code ownership.",
    ctaLabel: "Discuss Your Enterprise Platform",
    keywords: [
      "enterprise software development services",
      "enterprise application development",
      "legacy system modernisation",
      "custom ERP development",
      "custom CRM development",
    ],
    stackKicker: "Enterprise Architecture",
    stackTitle: "Full-Stack Enterprise Platforms Built to Last",
    stackGroups: [
      {
        group: "Core Systems & ERP/CRM",
        items: [
          "Custom ERP & Inventory",
          "Enterprise CRM Portals",
          "Approval & Finance Workflows",
          "Multi-Entity Reporting",
        ],
      },
      {
        group: "Legacy Modernization",
        items: [
          "Strangler Fig Migrations",
          "Zero-Downtime CDC Sync",
          "API Wrapping & Decoupling",
          "Database Re-Architecture",
        ],
      },
      {
        group: "Security & Governance",
        items: [
          "SSO / SAML / OAuth2",
          "Role-Based Access Control",
          "Immutable Audit Trails",
          "Automated Security Scans",
        ],
      },
      {
        group: "Enterprise Stack",
        items: [
          "Java / Spring Boot & .NET",
          "Node.js, Python & TypeScript",
          "PostgreSQL, SQL Server & Redis",
          "AWS, Azure & Kubernetes",
        ],
      },
    ],
    stepsKicker: "Delivery Methodology",
    stepsTitle: "Predictable Enterprise Modernization & Delivery",
    screeningSteps: [
      {
        step: "01",
        title: "Architecture & Domain Discovery",
        detail:
          "Map legacy bottlenecks, compliance boundaries, and integration dependencies before writing production code.",
      },
      {
        step: "02",
        title: "Modular Design & Clean APIs",
        detail:
          "Define clear domain boundaries, typed contracts, and incremental rollout milestones with zero big-bang risk.",
      },
      {
        step: "03",
        title: "Bi-Weekly Reviewed Increments",
        detail:
          "Deliver working software in your repository every sprint with automated tests, CI/CD, and stakeholder demos.",
      },
      {
        step: "04",
        title: "Cutover, Observability & Handover",
        detail:
          "Execute safe staged cutovers with live telemetry, runbooks, and full source-code ownership.",
      },
    ],
    engagementKicker: "Engagement Models",
    engagementTitle: "Flexible Delivery for Enterprise IT Teams",
    engagementModels: [
      {
        title: "Dedicated Cross-Functional Pod",
        bestFor: "Multi-quarter ERP, CRM, or platform builds",
        detail:
          "Architects, backend/frontend engineers, QA, and DevOps working in your agile cadence.",
      },
      {
        title: "Phased Legacy Modernization",
        bestFor: "Replacing fragile monoliths without downtime",
        detail:
          "Incremental strangler-fig replacement module by module while keeping daily operations uninterrupted.",
      },
      {
        title: "Co-Delivery with Internal IT",
        bestFor: "Enterprises expanding internal engineering capacity",
        detail:
          "Seamless collaboration with your internal architects, security teams, and product owners.",
      },
    ],
    profilesKicker: "Sample Enterprise Blueprints",
    profilesTitle: "Systems We Build & Modernize",
    sampleProfiles: [
      {
        title: "Custom Multi-Site ERP Core",
        experience: "Operations & Finance",
        coreStack: ["Java / .NET", "PostgreSQL", "Event Bus", "Audit Logs"],
        highlights: "Procurement, inventory, billing, and multi-entity approvals tailored to complex business rules.",
      },
      {
        title: "Legacy Monolith Decoupling",
        experience: "Zero-Downtime Migration",
        coreStack: ["Strangler Pattern", "CDC Sync", "REST / GraphQL", "Docker"],
        highlights: "Gradual migration off aging desktop or legacy web systems into maintainable cloud services.",
      },
      {
        title: "Enterprise Partner & Customer Portal",
        experience: "High-Concurrency Web",
        coreStack: ["Next.js", "SSO / RBAC", "SAP / ERP Sync", "Observability"],
        highlights: "Self-service ordering, ticketing, and account analytics integrated straight with back-office ERPs.",
      },
    ],
    faqs: [
      {
        question: "Do we retain full source code and IP ownership?",
        answer:
          "Yes. All code is committed directly to your repositories, and you retain 100% intellectual property ownership with zero proprietary lock-in.",
      },
      {
        question: "How do you modernize legacy enterprise software without halting operations?",
        answer:
          "We use incremental strangler-fig patterns and Change Data Capture (CDC) synchronization so new modules run alongside legacy systems and cut over safely.",
      },
      {
        question: "Can you integrate custom enterprise software with SAP, Tally, Salesforce, or internal ERPs?",
        answer:
          "Yes. We build resilient API bridges, webhook consumers, and batch reconciliation pipelines to keep existing enterprise systems in sync.",
      },
      {
        question: "Which backend technologies do you recommend for enterprise platforms?",
        answer:
          "Depending on your team and ecosystem, we commonly engineer enterprise backends in Java Spring Boot, .NET Core, Node.js/TypeScript, or Python with PostgreSQL.",
      },
    ],
    relatedTitle: "Explore Related Engineering Services",
    relatedLinks: [
      { label: "Custom Software Development", href: "/services/custom-software-development", type: "Pillar" },
      { label: "SaaS Product Development", href: "/services/saas-product-development", type: "Service" },
      { label: "Cloud & DevOps Consulting", href: "/services/cloud-devops", type: "Cloud" },
      { label: "IT Staff Augmentation", href: "/staff-augmentation", type: "Hiring" },
    ],
  },

  "saas-product-development": {
    slug: "saas-product-development",
    path: "/services/saas-product-development",
    eyebrow: "SaaS Product Engineering",
    seoTitle: "SaaS Product Development Company | Roacs Corporation",
    metaDescription:
      "SaaS product development from MVP to scale: multi-tenant architecture, billing, analytics, security and cloud operations by Roacs Corporation.",
    h1: "SaaS Product Development Company",
    lead: "Launch and scale multi-tenant B2B and B2C SaaS products—from rapid MVP validation to enterprise-ready SSO, subscription billing, tenant isolation, and usage analytics.",
    ctaLabel: "Plan Your SaaS Roadmap",
    keywords: [
      "SaaS product development company",
      "SaaS application development",
      "multi-tenant SaaS development",
      "product engineering services",
    ],
    stackKicker: "SaaS Foundations",
    stackTitle: "Everything Required for Production Multi-Tenant SaaS",
    stackGroups: [
      {
        group: "Multi-Tenant Core",
        items: [
          "Row-Level / Schema Isolation",
          "Org Workspaces & RBAC",
          "Custom Subdomains & Branding",
          "Enterprise SSO / SCIM",
        ],
      },
      {
        group: "Billing & Monetization",
        items: [
          "Stripe & Usage Metering",
          "Tiered Seat Subscriptions",
          "Invoicing & Tax Webhooks",
          "Self-Serve Plan Upgrades",
        ],
      },
      {
        group: "Product UX & Frontend",
        items: [
          "Next.js / React App Router",
          "Design System Tokens",
          "Onboarding & Guided Setup",
          "Real-Time Dashboards",
        ],
      },
      {
        group: "Scale & Operations",
        items: [
          "Background Job Queues",
          "Rate Limiting & Quotas",
          "Telemetry & Error Tracking",
          "CI/CD Preview Environments",
        ],
      },
    ],
    stepsKicker: "MVP to Enterprise Scale",
    stepsTitle: "Structured Product Engineering Without Rebuilds",
    screeningSteps: [
      {
        step: "01",
        title: "Product Scope & Tenant Model",
        detail:
          "Validate core user journeys, pricing tiers, and tenant data isolation strategy before sprint one.",
      },
      {
        step: "02",
        title: "Interactive UX & Design System",
        detail:
          "Design clean, fast workflows and reusable UI components that accelerate feature velocity.",
      },
      {
        step: "03",
        title: "Core Platform, Auth & Billing",
        detail:
          "Ship production authentication, permissions, subscriptions, and core domain workflows in tight sprints.",
      },
      {
        step: "04",
        title: "Launch, Telemetry & Iteration",
        detail:
          "Instrument product analytics, automate deployments, and iterate based on real customer usage.",
      },
    ],
    engagementKicker: "Product Stages",
    engagementTitle: "From First Launch to Enterprise Readiness",
    engagementModels: [
      {
        title: "MVP Launch Squad",
        bestFor: "Founders & venture-backed teams shipping v1",
        detail:
          "Focused 6–10 week delivery of a clean, scalable SaaS MVP ready for paying pilot customers.",
      },
      {
        title: "SaaS Scale-Up Engineering",
        bestFor: "Growing SaaS adding enterprise security & AI",
        detail:
          "Add SAML SSO, audit logs, usage billing, API webhooks, and AI copilots to win larger accounts.",
      },
      {
        title: "Dedicated Product Team",
        bestFor: "Ongoing roadmap execution",
        detail:
          "Full-stack engineers, UI/UX designer, and QA shipping features continuously alongside your product lead.",
      },
    ],
    profilesKicker: "SaaS Capabilities",
    profilesTitle: "Built Into Every SaaS Platform We Engineer",
    sampleProfiles: [
      {
        title: "Tenant Isolation & RBAC",
        experience: "Security by Design",
        coreStack: ["PostgreSQL RLS", "JWT / OAuth2", "Audit Trails", "API Keys"],
        highlights: "Strict tenant boundaries preventing cross-organization data leaks at query and API layers.",
      },
      {
        title: "Subscription & Usage Engine",
        experience: "Revenue Ready",
        coreStack: ["Stripe Billing", "Seat Quotas", "Metered Events", "Dunning Hooks"],
        highlights: "Automated plan upgrades, trial expirations, invoice PDFs, and feature entitlement checks.",
      },
      {
        title: "AI-Ready Product Workflows",
        experience: "Modern SaaS UX",
        coreStack: ["Private RAG", "Streaming UI", "Usage Caps", "Human Review"],
        highlights: "Embed practical AI assistants and document automation cleanly into your SaaS workflows.",
      },
    ],
    faqs: [
      {
        question: "How long does it take to build a SaaS MVP?",
        answer:
          "A focused B2B or B2C SaaS MVP typically launches in 6 to 10 weeks, depending on third-party integrations and domain complexity.",
      },
      {
        question: "How do you handle multi-tenant data isolation?",
        answer:
          "We design tenant isolation intentionally—using PostgreSQL row-level security, scoped query middleware, or per-tenant schemas depending on enterprise compliance needs.",
      },
      {
        question: "Can you add AI features to an existing SaaS product?",
        answer:
          "Yes. We integrate private RAG search, document extraction, and workflow copilots with per-tenant permission checks and token cost controls.",
      },
      {
        question: "Do you support ongoing product development after launch?",
        answer:
          "Yes. Most clients continue with a dedicated product engineering pod or transition cleanly to their internal team with full documentation.",
      },
    ],
    relatedTitle: "Related Product & Design Services",
    relatedLinks: [
      { label: "UI/UX Design Services", href: "/services/ui-ux-design", type: "Design" },
      { label: "Enterprise Software Development", href: "/services/enterprise-software-development", type: "Service" },
      { label: "AI Automation Services", href: "/services/ai-automation", type: "AI" },
      { label: "Hire Full Stack Developers", href: "/hire-full-stack-developers", type: "Hiring" },
    ],
  },

  "private-llm-development": {
    slug: "private-llm-development",
    path: "/services/private-llm-development",
    eyebrow: "Sovereign & Enterprise AI",
    seoTitle: "Private LLM Development Services | Roacs Corporation",
    metaDescription:
      "Private LLM development with secure RAG over your company data, on-premise or VPC deployment, access control, audit logs and human review.",
    h1: "Private LLM Development Services",
    lead: "Deploy private language models and permission-aware RAG systems inside your own VPC or on-premise GPUs—so proprietary documents, code, and customer data never train public models.",
    ctaLabel: "Scope Your Private LLM",
    keywords: [
      "private LLM development services",
      "sovereign AI solutions",
      "on-premise LLM deployment",
      "enterprise RAG development",
      "secure AI chatbot development",
    ],
    stackKicker: "Private AI Architecture",
    stackTitle: "Controlled, Cited & Auditable Enterprise LLMs",
    stackGroups: [
      {
        group: "Deployment & Sovereignty",
        items: [
          "VPC & Air-Gapped On-Prem",
          "vLLM / TGI Model Serving",
          "Zero External Retention",
          "GPU Sizing & Quantization",
        ],
      },
      {
        group: "Hybrid Enterprise RAG",
        items: [
          "PDF, DOCX & SQL Ingestion",
          "Vector + BM25 Hybrid Search",
          "Cross-Encoder Re-Ranking",
          "Page-Level Citations",
        ],
      },
      {
        group: "Permissions & Guardrails",
        items: [
          "Document-Level RBAC / ACL",
          "PII Redaction Pipelines",
          "Prompt Injection Defense",
          "Full Query Audit Logs",
        ],
      },
      {
        group: "Evaluation & Ops",
        items: [
          "Golden Eval Datasets",
          "Groundedness Scoring",
          "Latency & Token Budgets",
          "Human Feedback Loops",
        ],
      },
    ],
    stepsKicker: "Private AI Rollout",
    stepsTitle: "From Security Review to Grounded Production AI",
    screeningSteps: [
      {
        step: "01",
        title: "Data Classification & Model Fit",
        detail:
          "Identify sensitive repositories, choose open-weight or private VPC models, and define latency and cost targets.",
      },
      {
        step: "02",
        title: "Permission-Aware RAG Pipeline",
        detail:
          "Build incremental document ingestion that mirrors your existing SharePoint, Drive, or database access controls.",
      },
      {
        step: "03",
        title: "Citation UX & Golden Evals",
        detail:
          "Enforce inline source citations and benchmark answer accuracy against curated test cases before user rollout.",
      },
      {
        step: "04",
        title: "Hardened Deployment & Monitoring",
        detail:
          "Ship inside your cloud VPC or on-prem servers with usage quotas, audit logs, and human review workflows.",
      },
    ],
    engagementKicker: "Deployment Options",
    engagementTitle: "Built for Security-Sensitive Organizations",
    engagementModels: [
      {
        title: "Private Cloud VPC Deployment",
        bestFor: "Enterprises using AWS Bedrock, Azure OpenAI VPC, or GCP",
        detail:
          "Zero-retention model endpoints inside your private network with enterprise SSO and audit logging.",
      },
      {
        title: "On-Premise / Self-Hosted LLM",
        bestFor: "Air-gapped, regulated, or sovereign data environments",
        detail:
          "Serve quantized open-weight models on dedicated NVIDIA GPUs with zero outbound internet traffic.",
      },
      {
        title: "Knowledge AI Copilot Acceleration",
        bestFor: "Teams wanting fast internal Q&A rollout",
        detail:
          "Leverage Roacs Knowledge AI foundations customized to your connectors, taxonomy, and branding.",
      },
    ],
    profilesKicker: "Private LLM Components",
    profilesTitle: "Production Building Blocks",
    sampleProfiles: [
      {
        title: "Permission-Synced RAG",
        experience: "Zero Unauthorized Leaks",
        coreStack: ["ACL Filtering", "Hybrid Search", "Inline Citations", "Incremental Sync"],
        highlights: "Users only retrieve answers from documents they are already authorized to open.",
      },
      {
        title: "Sovereign Model Gateway",
        experience: "Cost & Privacy Control",
        coreStack: ["vLLM / Ollama", "Model Routing", "PII Masking", "Token Quotas"],
        highlights: "Centralized internal gateway enforcing safety policies, rate limits, and audit trails.",
      },
      {
        title: "Automated Eval Harness",
        experience: "Measurable Accuracy",
        coreStack: ["Golden Q&A Sets", "Faithfulness Checks", "Regression CI", "Latency Metrics"],
        highlights: "Continuous quality checks before every prompt, chunking, or model upgrade.",
      },
    ],
    faqs: [
      {
        question: "Will our company documents ever be used to train public AI models?",
        answer:
          "No. Private LLM deployments run inside your own VPC or on-premise servers with zero external data retention or model training.",
      },
      {
        question: "How do you stop a private LLM from hallucinating answers?",
        answer:
          "We pair hybrid retrieval with strict grounding prompts, inline page-level citations, and automated evaluation suites so answers stay anchored to verified source text.",
      },
      {
        question: "Can the system respect user permissions from SharePoint or Google Drive?",
        answer:
          "Yes. Document access-control lists (ACLs) are indexed alongside chunks so retrieval filters out restricted files per user role.",
      },
      {
        question: "Do we need massive GPU clusters to run a private LLM?",
        answer:
          "Not necessarily. Modern quantized open-weight models and right-sized retrieval pipelines run efficiently on modest single-node or VPC GPU instances.",
      },
    ],
    relatedTitle: "Explore Related AI Solutions",
    relatedLinks: [
      { label: "Knowledge AI Product", href: "/products/knowledge-ai", type: "Product" },
      { label: "AI Development Company", href: "/services/ai-solutions", type: "Pillar" },
      { label: "AI Automation Services", href: "/services/ai-automation", type: "Service" },
      { label: "Clinical Document AI", href: "/industries/clinical-document-ai", type: "Healthcare" },
    ],
  },

  "ai-automation": {
    slug: "ai-automation",
    path: "/services/ai-automation",
    eyebrow: "Intelligent Process Automation",
    seoTitle: "AI Automation Services | Roacs Corporation",
    metaDescription:
      "AI automation services for document processing, approvals, support and operations workflows, integrated with ERP, CRM and existing business systems.",
    h1: "AI Automation Services",
    lead: "Eliminate repetitive manual data entry, document triage, and cross-system handoffs—combining deterministic workflow orchestration with AI extraction and human-in-the-loop approvals.",
    ctaLabel: "Automate Your Workflows",
    keywords: [
      "AI automation services",
      "intelligent process automation",
      "workflow automation with AI",
      "document processing automation",
    ],
    stackKicker: "Automation Capabilities",
    stackTitle: "Practical AI Automation Connected to Your Stack",
    stackGroups: [
      {
        group: "Document Intelligence",
        items: [
          "Invoice & PO Extraction",
          "Bill of Lading & Customs OCR",
          "Contract Clause Review",
          "JSON Schema Validation",
        ],
      },
      {
        group: "Operations & Triage",
        items: [
          "Email & Ticket Classification",
          "Auto-Drafted Support Replies",
          "Exception Queue Routing",
          "SLA Escalation Triggers",
        ],
      },
      {
        group: "Human-in-the-Loop",
        items: [
          "Confidence Threshold Routing",
          "Side-by-Side Source Review",
          "One-Click Approve / Edit",
          "Full Decision Audit Trail",
        ],
      },
      {
        group: "ERP & CRM Integration",
        items: [
          "SAP, Tally & Zoho APIs",
          "Salesforce & HubSpot Sync",
          "Slack / Teams Action Cards",
          "Webhook & Queue Pipelines",
        ],
      },
    ],
    stepsKicker: "Automation Delivery",
    stepsTitle: "Measurable ROI Without Brittle Bots",
    screeningSteps: [
      {
        step: "01",
        title: "Process & Bottleneck Audit",
        detail:
          "Identify high-volume manual steps, exception rates, and exact time/error savings before building.",
      },
      {
        step: "02",
        title: "Deterministic + AI Pipeline Design",
        detail:
          "Use deterministic code for rules and math, and AI only where unstructured text or documents require judgment.",
      },
      {
        step: "03",
        title: "Human Review & ERP Integration",
        detail:
          "Route low-confidence items to a clean review queue and push verified outputs straight into your ERP or CRM.",
      },
      {
        step: "04",
        title: "Monitor Accuracy & Expand",
        detail:
          "Track exception rates, processing latency, and cost per transaction as you scale to additional workflows.",
      },
    ],
    engagementKicker: "Engagement Models",
    engagementTitle: "Start With One High-Impact Workflow",
    engagementModels: [
      {
        title: "4-Week Workflow Pilot",
        bestFor: "Proving value on invoices, tickets, or intake forms",
        detail:
          "Ship one production-connected automation with confidence thresholds and accuracy benchmarks.",
      },
      {
        title: "Multi-Department Automation",
        bestFor: "Finance, procurement, logistics & support ops",
        detail:
          "Build a shared orchestration layer connecting documents, approvals, and core business systems.",
      },
      {
        title: "Custom AI Agents & Copilots",
        bestFor: "Complex multi-step research & ops tasks",
        detail:
          "Tool-using AI workflows with strict guardrails, permission checks, and reversible actions.",
      },
    ],
    profilesKicker: "Automation Patterns",
    profilesTitle: "High-ROI Workflows We Ship",
    sampleProfiles: [
      {
        title: "AP Invoice & GRN Matching",
        experience: "Finance Automation",
        coreStack: ["OCR + LLM", "PO Lookup", "Variance Flags", "ERP Push"],
        highlights: "Extracts line items from PDFs, matches against POs/GRNs, and flags discrepancies for review.",
      },
      {
        title: "Support & Order Triage",
        experience: "Customer Operations",
        coreStack: ["Intent Routing", "CRM Enrichment", "Draft Replies", "SLA Alerts"],
        highlights: "Classifies inbound emails, pulls order context, and routes urgent tickets in seconds.",
      },
      {
        title: "Compliance & Intake Parsing",
        experience: "Back-Office Ops",
        coreStack: ["Structured JSON", "Validation Rules", "Review Queue", "Audit Export"],
        highlights: "Converts unstructured forms and attachments into clean, validated database records.",
      },
    ],
    faqs: [
      {
        question: "What processes benefit most from AI automation?",
        answer:
          "High-volume workflows involving unstructured PDFs, emails, invoices, support triage, or manual data entry between disconnected systems.",
      },
      {
        question: "How do you prevent AI automation from making costly errors?",
        answer:
          "We enforce strict JSON schema validation, deterministic business rules, confidence thresholds, and human-in-the-loop approval queues for exceptions.",
      },
      {
        question: "Can it integrate with older ERPs or systems without modern APIs?",
        answer:
          "Yes. We build clean adapters using REST APIs, database views, SFTP batch drops, or webhook bridges depending on your existing infrastructure.",
      },
      {
        question: "How quickly can we see results from a first automation?",
        answer:
          "Focused pilots such as invoice extraction or ticket triage typically go live in 4 to 6 weeks.",
      },
    ],
    relatedTitle: "Explore Related AI & Enterprise Services",
    relatedLinks: [
      { label: "AI Development Company", href: "/services/ai-solutions", type: "Pillar" },
      { label: "Private LLM Development", href: "/services/private-llm-development", type: "Service" },
      { label: "Knowledge AI Product", href: "/products/knowledge-ai", type: "Product" },
      { label: "Custom Software Development", href: "/services/custom-software-development", type: "Core" },
    ],
  },

  "multilingual-ecommerce-development": {
    slug: "multilingual-ecommerce-development",
    path: "/services/multilingual-ecommerce-development",
    eyebrow: "Global & Cross-Border Commerce",
    seoTitle: "Multilingual E-commerce Development | Roacs Corporation",
    metaDescription:
      "Multilingual e-commerce development with localised catalogues, multi-currency checkout, hreflang SEO, RTL support and ERP and inventory integration.",
    h1: "Multilingual E-commerce Development",
    lead: "Sell across borders without fragmented storefronts—combining localized catalogs, Arabic/RTL & multi-script UX, multi-currency checkout, hreflang SEO, and unified ERP inventory.",
    ctaLabel: "Launch Global E-commerce",
    keywords: [
      "multilingual e-commerce development",
      "multi-language online store development",
      "international e-commerce development",
      "multi-currency e-commerce development",
    ],
    stackKicker: "Global Commerce Stack",
    stackTitle: "Engineered for Multi-Region Revenue & SEO",
    stackGroups: [
      {
        group: "Localization & RTL UX",
        items: [
          "Arabic RTL & CJK Support",
          "Regional Copy & Units",
          "Localized Product Attributes",
          "Country Storefront Routing",
        ],
      },
      {
        group: "Multi-Currency & Tax",
        items: [
          "Regional Pricing & FX Rules",
          "Local Payment Methods",
          "VAT / GST Tax Calculation",
          "Cross-Border Shipping Rates",
        ],
      },
      {
        group: "International SEO",
        items: [
          "Clean Subdirectory URLs",
          "Automated hreflang Tags",
          "Localized Schema Markup",
          "Fast Edge Caching",
        ],
      },
      {
        group: "Inventory & ERP Sync",
        items: [
          "Multi-Warehouse Stock",
          "Unified Order Management",
          "PIM & Translation Workflows",
          "ERP & Accounting Connectors",
        ],
      },
    ],
    stepsKicker: "International Rollout",
    stepsTitle: "Expand Into New Regions Without Duplicating Ops",
    screeningSteps: [
      {
        step: "01",
        title: "Market, Currency & URL Architecture",
        detail:
          "Design clean locale subdirectories, currency rules, and tax/shipping logic aligned with your target countries.",
      },
      {
        step: "02",
        title: "RTL-Ready Design & Localized Catalog",
        detail:
          "Build responsive storefronts supporting LTR and RTL layouts, regional typography, and structured translation workflows.",
      },
      {
        step: "03",
        title: "Payment Gateways & ERP Integration",
        detail:
          "Connect regional cards, wallets, and bank transfers while keeping central warehouse stock and orders synchronized.",
      },
      {
        step: "04",
        title: "Technical SEO & Performance QA",
        detail:
          "Verify hreflang pairs, canonical tags, and Core Web Vitals across every locale before launch.",
      },
    ],
    engagementKicker: "Storefront Models",
    engagementTitle: "Built for Global D2C Brands & B2B Distributors",
    engagementModels: [
      {
        title: "Headless Next.js + Commerce",
        bestFor: "Brands needing custom UX, speed & international SEO",
        detail:
          "Sub-second storefronts powered by Next.js paired with Shopify Plus, Medusa, or custom commerce APIs.",
      },
      {
        title: "Regional B2B Ordering Portals",
        bestFor: "Distributors serving multi-country dealers",
        detail:
          "Contract pricing, MOQ rules, credit limits, and localized catalogs in one unified B2B portal.",
      },
      {
        title: "Multi-Market Store Expansion",
        bestFor: "Existing stores adding UAE, LatAm, or APAC locales",
        detail:
          "Add Arabic/Spanish/French storefronts, local gateways, and regional fulfillment rules cleanly.",
      },
    ],
    profilesKicker: "Commerce Capabilities",
    profilesTitle: "Key Features for Cross-Border Stores",
    sampleProfiles: [
      {
        title: "Multi-Currency Checkout",
        experience: "Higher Local Conversion",
        coreStack: ["Stripe / Adyen", "Mada / Apple Pay", "FX Rounding", "Tax Rules"],
        highlights: "Present familiar local currencies and payment methods without separate backend codebases.",
      },
      {
        title: "Hreflang & Locale SEO",
        experience: "Crawlable Architecture",
        coreStack: ["/en/ /es/ /ar/", "Canonical Pairs", "JSON-LD Offers", "Sitemaps"],
        highlights: "Structured URLs and sitemaps so regional buyers find the right language storefront in search.",
      },
      {
        title: "Unified Multi-Hub Fulfillment",
        experience: "Real-Time Stock",
        coreStack: ["Regional Warehouses", "ERP Sync", "Carrier APIs", "Returns Portal"],
        highlights: "Route orders automatically to the nearest regional warehouse with accurate stock counts.",
      },
    ],
    faqs: [
      {
        question: "Do we need separate websites for every country and language?",
        answer:
          "No. We build a single manageable platform using clean locale subdirectories (like /en/, /es/, /ar/) with centralized catalog, inventory, and order operations.",
      },
      {
        question: "Do you support full Arabic RTL layouts and regional payment gateways?",
        answer:
          "Yes. We engineer true bidirectional (LTR/RTL) UI layouts and integrate regional payment providers alongside Stripe and PayPal.",
      },
      {
        question: "How do you protect SEO when launching multiple language versions?",
        answer:
          "We implement reciprocal hreflang tags, locale-specific canonical URLs, translated metadata, and separate XML sitemap entries so search engines index each market cleanly.",
      },
      {
        question: "Can our ERP manage stock across all countries in one place?",
        answer:
          "Yes. We connect storefronts to your ERP or Roacs Material Management so warehouse stock, pricing, and orders stay synchronized.",
      },
    ],
    relatedTitle: "Explore Related Commerce & Web Services",
    relatedLinks: [
      { label: "E-commerce Development Company", href: "/services/ecommerce-development", type: "Service" },
      { label: "Web Application Development", href: "/services/web-development", type: "Core" },
      { label: "UI/UX Design Services", href: "/services/ui-ux-design", type: "Design" },
      { label: "Material Management", href: "/material-management", type: "Inventory" },
    ],
  },

  "ecommerce-development": {
    slug: "ecommerce-development",
    path: "/services/ecommerce-development",
    eyebrow: "Custom & Headless Commerce",
    seoTitle: "E-commerce Development Company | Roacs Corporation",
    metaDescription:
      "E-commerce development company building custom, headless and B2B commerce platforms with payments, inventory, order management and analytics.",
    h1: "E-commerce Development Company",
    lead: "Build high-converting D2C storefronts, B2B ordering portals, and custom headless commerce platforms—engineered for fast page loads, clean checkout, and tight ERP/inventory integration.",
    ctaLabel: "Build Your Commerce Platform",
    keywords: [
      "e-commerce development company",
      "custom e-commerce platform development",
      "headless commerce development",
      "B2B e-commerce development",
    ],
    stackKicker: "Commerce Engineering",
    stackTitle: "Scalable Storefronts, Checkouts & Back-Office Ops",
    stackGroups: [
      {
        group: "Storefront & UX",
        items: [
          "Next.js Headless Storefronts",
          "Fast Faceted Search",
          "Mobile-First Checkout",
          "Core Web Vitals Tuning",
        ],
      },
      {
        group: "B2B & Custom Pricing",
        items: [
          "Customer-Specific Catalogs",
          "Tiered Volume Discounts",
          "Quote-to-Order Workflows",
          "Net-Terms & Purchase Orders",
        ],
      },
      {
        group: "Orders & Fulfillment",
        items: [
          "Real-Time Inventory Lock",
          "Split Shipments & Returns",
          "Shipping Carrier APIs",
          "Automated Invoice PDFs",
        ],
      },
      {
        group: "Integrations & AI",
        items: [
          "ERP, PIM & WMS Sync",
          "Stripe, Razorpay & Gateways",
          "AI Product Search & Q&A",
          "Analytics & Attribution",
        ],
      },
    ],
    stepsKicker: "Commerce Delivery",
    stepsTitle: "From Discovery to High-Converting Launch",
    screeningSteps: [
      {
        step: "01",
        title: "Catalog, Pricing & Integration Mapping",
        detail:
          "Structure SKU variants, B2B/D2C pricing rules, tax logic, and ERP/warehouse touchpoints upfront.",
      },
      {
        step: "02",
        title: "Conversion-Focused Storefront Design",
        detail:
          "Design fast product discovery, clean mobile navigation, and friction-free checkout flows.",
      },
      {
        step: "03",
        title: "Platform Build & Payment/ERP Sync",
        detail:
          "Implement storefront, cart, checkout, order management, and real-time inventory synchronization.",
      },
      {
        step: "04",
        title: "Load Testing, SEO & Launch",
        detail:
          "Validate peak-traffic performance, structured product schema, and payment edge cases before go-live.",
      },
    ],
    engagementKicker: "Platform Approaches",
    engagementTitle: "Right-Sized Architecture for Your Business Model",
    engagementModels: [
      {
        title: "Custom B2B Commerce Portals",
        bestFor: "Wholesalers, manufacturers & distributors",
        detail:
          "Account-specific pricing, bulk CSV ordering, reorder templates, and ERP-synced invoicing.",
      },
      {
        title: "Headless D2C Storefronts",
        bestFor: "Growing brands outgrowing rigid templates",
        detail:
          "Custom Next.js frontend delivering instant page transitions, editorial storytelling, and flexible promotions.",
      },
      {
        title: "Multi-Vendor & Marketplace",
        bestFor: "B2B/B2C marketplaces with split payouts",
        detail:
          "Vendor onboarding, catalog moderation, commission rules, and automated settlement workflows.",
      },
    ],
    profilesKicker: "Commerce Modules",
    profilesTitle: "Built for Speed, Reliability & Growth",
    sampleProfiles: [
      {
        title: "B2B Self-Service Portal",
        experience: "Dealer Ordering",
        coreStack: ["Custom Price Lists", "Quick Reorder", "Credit Limits", "ERP Sync"],
        highlights: "Replace phone/email dealer orders with 24/7 self-service ordering and live stock visibility.",
      },
      {
        title: "Headless Storefront Core",
        experience: "Sub-Second Speed",
        coreStack: ["Next.js", "Edge Caching", "Algolia / Meilisearch", "Product Schema"],
        highlights: "Fast browsing, rich product filtering, and SEO-ready structured data out of the box.",
      },
      {
        title: "Omnichannel Inventory Hub",
        experience: "Zero Overselling",
        coreStack: ["Multi-Warehouse", "Order Routing", "Returns Flow", "Webhook Bus"],
        highlights: "Synchronize online orders, physical stores, and warehouse stock in real time.",
      },
    ],
    faqs: [
      {
        question: "When should we choose custom or headless e-commerce over a basic template?",
        answer:
          "Custom or headless builds pay off when you have complex B2B pricing rules, multi-warehouse ERP integration, high traffic, or strict UX/performance goals.",
      },
      {
        question: "Can you integrate our e-commerce store with SAP, Tally, or warehouse systems?",
        answer:
          "Yes. We build reliable two-way integrations for SKU updates, stock levels, customer accounts, orders, and invoices.",
      },
      {
        question: "Do you build B2B ordering portals with net terms and quote workflows?",
        answer:
          "Yes. We build B2B portals supporting RFQ-to-order conversion, tiered contract pricing, bulk SKU upload, and approval hierarchies.",
      },
      {
        question: "Can we expand the store internationally later?",
        answer:
          "Yes. Our commerce architectures support multi-currency, localized catalogs, and hreflang SEO from day one.",
      },
    ],
    relatedTitle: "Related Commerce & Platform Services",
    relatedLinks: [
      { label: "Multilingual E-commerce", href: "/services/multilingual-ecommerce-development", type: "Global" },
      { label: "Mobile App Development", href: "/services/mobile-development", type: "Mobile" },
      { label: "Material Management", href: "/material-management", type: "Inventory" },
      { label: "Contact Roacs", href: "/contact", type: "Enquiry" },
    ],
  },

  "healthcare-ai-solutions": {
    slug: "healthcare-ai-solutions",
    path: "/industries/healthcare-ai-solutions",
    eyebrow: "Healthcare AI Engineering",
    seoTitle: "AI Solutions For Healthcare | Roacs Corporation",
    metaDescription:
      "AI solutions for healthcare: clinical document intelligence, patient engagement and operations automation with privacy, access control and human review.",
    h1: "AI Solutions for Healthcare",
    lead: "Reduce administrative burden across clinics, hospitals, and health-tech platforms with privacy-first document intelligence, intake triage, and human-in-the-loop AI workflows.",
    ctaLabel: "Discuss Healthcare AI",
    keywords: [
      "AI solutions for healthcare",
      "healthcare AI development company",
      "AI in healthcare software",
      "clinical AI solutions",
    ],
    stackKicker: "Healthcare AI Capabilities",
    stackTitle: "Practical AI Designed Around Clinical Safety & Privacy",
    stackGroups: [
      {
        group: "Clinical Document AI",
        items: [
          "Lab & Discharge Summarization",
          "Referral & Intake Extraction",
          "Source-Linked Citations",
          "Clinician Review Queues",
        ],
      },
      {
        group: "Patient & Front-Desk Ops",
        items: [
          "Appointment & FAQ Assistants",
          "Pre-Visit Form Structuring",
          "Multilingual Patient Portals",
          "Escalation to Care Staff",
        ],
      },
      {
        group: "Privacy & Governance",
        items: [
          "VPC / On-Premise Models",
          "Role-Based Access Control",
          "PII Redaction & Masking",
          "Immutable Audit Logging",
        ],
      },
      {
        group: "Health-Tech Integration",
        items: [
          "HL7 / FHIR API Bridges",
          "EHR & Lab System Sync",
          "Structured JSON Outputs",
          "Confidence Thresholds",
        ],
      },
    ],
    stepsKicker: "Responsible Rollout",
    stepsTitle: "Human Oversight Built Into Every Healthcare Workflow",
    screeningSteps: [
      {
        step: "01",
        title: "Use-Case & Privacy Scoping",
        detail:
          "Target high-friction admin or document workflows and establish data-residency and access boundaries upfront.",
      },
      {
        step: "02",
        title: "Grounded Retrieval & Citations",
        detail:
          "Anchor every AI summary or extraction directly to source paragraphs so clinicians can verify in seconds.",
      },
      {
        step: "03",
        title: "Human-in-the-Loop Validation",
        detail:
          "Keep clinicians and care coordinators in control with reviewable drafts and clear approval audit logs.",
      },
      {
        step: "04",
        title: "Private Deployment & Monitoring",
        detail:
          "Deploy inside your private VPC or on-premise infrastructure with continuous quality and latency monitoring.",
      },
    ],
    engagementKicker: "Healthcare Focus",
    engagementTitle: "Built for Clinics, Diagnostic Networks & Health-Tech",
    engagementModels: [
      {
        title: "Document & Intake Automation",
        bestFor: "Reducing manual chart & referral processing",
        detail:
          "Extract structured fields from scanned PDFs, lab reports, and referrals with clinician sign-off.",
      },
      {
        title: "Private Healthcare Knowledge Copilot",
        bestFor: "SOPs, care protocols & internal staff Q&A",
        detail:
          "Instant cited answers from approved clinical guidelines and operational manuals inside your VPC.",
      },
      {
        title: "Custom Health-Tech Product AI",
        bestFor: "Digital health & wellness SaaS platforms",
        detail:
          "Embed posture tracking, care-plan assistance, or multilingual patient guidance into your app.",
      },
    ],
    profilesKicker: "Solution Patterns",
    profilesTitle: "Healthcare AI Modules We Deliver",
    sampleProfiles: [
      {
        title: "Referral & Intake Triage",
        experience: "Admin Time Saver",
        coreStack: ["OCR + Extraction", "FHIR Mapping", "Staff Review", "Audit Trail"],
        highlights: "Turns multi-page referral packets into structured intake records for front-desk verification.",
      },
      {
        title: "Clinician Report Summarizer",
        experience: "Cited Summaries",
        coreStack: ["Private LLM", "Source Links", "Side-by-Side UI", "Zero Retention"],
        highlights: "Summarizes longitudinal notes and test reports with clickable links back to original pages.",
      },
      {
        title: "Posture & Rehab Vision",
        experience: "Wellness & Physio",
        coreStack: ["Pose Estimation", "Joint Angles", "Progress Logs", "Edge Privacy"],
        highlights: "Tracks alignment and mobility progress for physiotherapy and digital wellness programs.",
      },
    ],
    faqs: [
      {
        question: "How does Roacs protect sensitive patient data in healthcare AI?",
        answer:
          "We deploy models inside your private cloud VPC or on-premise servers with zero external training retention, role-based access control, PII masking, and full audit logs.",
      },
      {
        question: "Does the AI make autonomous clinical decisions?",
        answer:
          "No. Our healthcare AI workflows are designed for administrative automation and clinician-reviewed decision support with mandatory human oversight and source citations.",
      },
      {
        question: "Can you integrate with existing EHR or hospital management systems?",
        answer:
          "Yes. We build API and HL7/FHIR integration layers to exchange structured records with your existing clinical or scheduling platforms.",
      },
      {
        question: "Where should a hospital or health-tech team start with AI?",
        answer:
          "Administrative document intake, referral processing, and internal SOP search typically deliver fast, measurable time savings with low operational risk.",
      },
    ],
    relatedTitle: "Explore Healthcare & AI Solutions",
    relatedLinks: [
      { label: "Clinical Document AI", href: "/industries/clinical-document-ai", type: "Service" },
      { label: "Healthcare Software Development", href: "/industries/healthcare-software-development", type: "Service" },
      { label: "Private LLM Development", href: "/services/private-llm-development", type: "AI" },
      { label: "Posture AI Product", href: "/products/posture-ai", type: "Product" },
    ],
  },

  "healthcare-software-development": {
    slug: "healthcare-software-development",
    path: "/industries/healthcare-software-development",
    eyebrow: "Healthcare Software Engineering",
    seoTitle: "Healthcare Software Development Company | Roacs Corporation",
    metaDescription:
      "Healthcare software development for patient portals, hospital workflows and telehealth, built with privacy, audit trails and EHR integration in mind.",
    h1: "Healthcare Software Development Company",
    lead: "Engineer reliable patient portals, scheduling and telehealth apps, diagnostic workflows, and hospital operations platforms—built with privacy-by-design, audit trails, and clean APIs.",
    ctaLabel: "Discuss Your Healthcare Build",
    keywords: [
      "healthcare software development company",
      "custom healthcare software",
      "hospital management software development",
      "patient portal development",
    ],
    stackKicker: "Healthcare Platforms",
    stackTitle: "End-to-End Digital Health & Clinic Systems",
    stackGroups: [
      {
        group: "Patient-Facing Apps",
        items: [
          "Patient Portals & Mobile Apps",
          "Appointment & Telehealth",
          "Lab Report & Care Access",
          "Multilingual Accessibility",
        ],
      },
      {
        group: "Clinic & Hospital Ops",
        items: [
          "OPD / Ward Workflows",
          "Diagnostic & Lab Queues",
          "Pharmacy & Medical Inventory",
          "Billing & Claims Exports",
        ],
      },
      {
        group: "Interoperability",
        items: [
          "HL7 / FHIR Data Exchange",
          "Lab Device & LIS Bridges",
          "Payment & Insurance APIs",
          "Single Sign-On (SSO)",
        ],
      },
      {
        group: "Security & Auditability",
        items: [
          "Encrypted Data at Rest & Transit",
          "Granular Role Permissions",
          "Access & Change Audit Logs",
          "Automated Backup & DR",
        ],
      },
    ],
    stepsKicker: "Engineering Process",
    stepsTitle: "Built for Reliability & Clinical Usability",
    screeningSteps: [
      {
        step: "01",
        title: "Clinical Workflow & Privacy Mapping",
        detail:
          "Shadow real staff and patient journeys to remove clicks while defining strict data-access boundaries.",
      },
      {
        step: "02",
        title: "Accessible Web & Mobile UX",
        detail:
          "Design clear, WCAG-conscious interfaces that work smoothly for patients, nurses, and physicians.",
      },
      {
        step: "03",
        title: "Modular Build & Integration",
        detail:
          "Engineer backend services, audit trails, and EHR/LIS integrations with thorough automated testing.",
      },
      {
        step: "04",
        title: "Secure Rollout & Support",
        detail:
          "Deploy into your cloud or on-premise environment with monitoring, documentation, and ongoing maintenance.",
      },
    ],
    engagementKicker: "Who We Build For",
    engagementTitle: "Supporting Providers, Labs & Health-Tech Founders",
    engagementModels: [
      {
        title: "Custom Patient & Telehealth Platforms",
        bestFor: "Clinics, specialty networks & digital health startups",
        detail:
          "Web and Flutter mobile apps for booking, video consults, care plans, and secure messaging.",
      },
      {
        title: "Clinic & Diagnostic Operations",
        bestFor: "Hospitals & lab networks replacing legacy tools",
        detail:
          "Streamlined scheduling, sample tracking, reporting, and medical supply inventory.",
      },
      {
        title: "Dedicated Healthcare Engineering Pod",
        bestFor: "Health-tech teams scaling product velocity",
        detail:
          "Senior full-stack, mobile, and QA engineers embedded directly in your roadmap.",
      },
    ],
    profilesKicker: "Healthcare Builds",
    profilesTitle: "Core Modules We Deliver",
    sampleProfiles: [
      {
        title: "Patient Portal & Mobile App",
        experience: "iOS, Android & Web",
        coreStack: ["Flutter / Next.js", "Bookings", "Report Vault", "Notifications"],
        highlights: "Accessible self-service scheduling, visit summaries, and secure patient-clinic communication.",
      },
      {
        title: "Diagnostic & Lab Workflow",
        experience: "High-Throughput Ops",
        coreStack: ["Sample Barcodes", "LIS Sync", "Doctor Sign-Off", "PDF Reports"],
        highlights: "End-to-end sample tracking from collection to verified diagnostic report delivery.",
      },
      {
        title: "Medical Supply & Pharmacy Stock",
        experience: "FEFO Inventory Control",
        coreStack: ["Batch Expiry", "Reorder Alerts", "Multi-Branch", "Audit Logs"],
        highlights: "Powered by Roacs Material Management for pharmacy, consumables, and multi-clinic stock.",
      },
    ],
    faqs: [
      {
        question: "How do you approach data privacy and security in healthcare software?",
        answer:
          "We design with encryption in transit and at rest, strict role-based access control, immutable audit logs, and private VPC/on-premise hosting aligned with your regional regulatory requirements.",
      },
      {
        question: "Can you build both web portals and mobile apps for patients?",
        answer:
          "Yes. We frequently pair a Next.js web portal for clinic staff with cross-platform Flutter iOS and Android apps for patients.",
      },
      {
        question: "Can you integrate with our existing EHR, LIS, or billing software?",
        answer:
          "Yes. We build HL7/FHIR and REST API integrations to sync appointments, orders, and reports cleanly.",
      },
      {
        question: "Do we own the source code of our custom healthcare platform?",
        answer:
          "Yes. You retain 100% ownership of the codebase, data schemas, and infrastructure configurations.",
      },
    ],
    relatedTitle: "Related Healthcare & Platform Services",
    relatedLinks: [
      { label: "AI Solutions for Healthcare", href: "/industries/healthcare-ai-solutions", type: "AI" },
      { label: "Clinical Document AI", href: "/industries/clinical-document-ai", type: "AI" },
      { label: "Flutter App Development", href: "/services/flutter-app-development", type: "Mobile" },
      { label: "Healthcare Industry Solutions", href: "/industries/healthcare", type: "Industry" },
    ],
  },

  "clinical-document-ai": {
    slug: "clinical-document-ai",
    path: "/industries/clinical-document-ai",
    eyebrow: "Healthcare Document Intelligence",
    seoTitle: "Clinical Document AI Software | Roacs Corporation",
    metaDescription:
      "Clinical document AI that summarises medical reports and extracts structured data with clinician review, citations and full audit trails.",
    h1: "Clinical Document AI Software",
    lead: "Transform unstructured referral packets, lab reports, discharge summaries, and clinical notes into structured, source-cited summaries—reviewed and approved by your clinical team.",
    ctaLabel: "Request a Document AI Demo",
    keywords: [
      "clinical document AI software",
      "medical report summarisation software",
      "healthcare document automation",
      "clinical note AI",
    ],
    stackKicker: "Document AI Pipeline",
    stackTitle: "Verifiable Medical Document Extraction & Summarization",
    stackGroups: [
      {
        group: "Multi-Format Ingestion",
        items: [
          "Scanned PDFs & Faxes",
          "Lab & Pathology Reports",
          "Discharge & Consult Notes",
          "Handwritten Form OCR",
        ],
      },
      {
        group: "Structured Extraction",
        items: [
          "Patient & Visit Metadata",
          "Medication & Dosage Lists",
          "Key Findings & Timeline",
          "FHIR / JSON Schema Mapping",
        ],
      },
      {
        group: "Clinician Verification UX",
        items: [
          "Page-Level Source Citations",
          "Side-by-Side PDF Viewer",
          "Confidence Highlighting",
          "One-Click Edit & Sign-Off",
        ],
      },
      {
        group: "Security & Auditability",
        items: [
          "VPC / On-Prem Processing",
          "Zero Public Model Training",
          "Reviewer Action Logs",
          "EHR / Queue Integration",
        ],
      },
    ],
    stepsKicker: "Verification Workflow",
    stepsTitle: "Built for Accuracy, Traceability & Clinician Trust",
    screeningSteps: [
      {
        step: "01",
        title: "Document Ingestion & OCR",
        detail:
          "Accept multi-page PDFs, scans, and clinical attachments from email, fax servers, or EHR queues.",
      },
      {
        step: "02",
        title: "Structured Parsing & Summarization",
        detail:
          "Extract key clinical entities and generate concise summaries anchored to exact source page coordinates.",
      },
      {
        step: "03",
        title: "Side-by-Side Clinician Review",
        detail:
          "Staff verify extracted fields against highlighted source text in seconds before anything enters the record.",
      },
      {
        step: "04",
        title: "Audited EHR / Database Sync",
        detail:
          "Push approved structured data into your EHR or internal workflow while preserving full provenance logs.",
      },
    ],
    engagementKicker: "Deployment Options",
    engagementTitle: "Private Document Processing Under Your Control",
    engagementModels: [
      {
        title: "Referral & Intake Queue Pilot",
        bestFor: "Clinics drowning in manual PDF intake",
        detail:
          "Automate extraction and triage of incoming referrals with a side-by-side staff approval screen.",
      },
      {
        title: "Longitudinal Record Summarizer",
        bestFor: "Specialists reviewing multi-document histories",
        detail:
          "Generate chronological, citation-linked patient history briefs before appointments.",
      },
      {
        title: "On-Premise / VPC Engine",
        bestFor: "Hospital groups with strict data residency",
        detail:
          "Run OCR and private LLM inference entirely inside your controlled infrastructure.",
      },
    ],
    profilesKicker: "Verification Features",
    profilesTitle: "Every Summary Traceable to the Source Page",
    sampleProfiles: [
      {
        title: "Citation-Linked Summary",
        experience: "Zero Blind Trust",
        coreStack: ["Bounding Boxes", "Page Deep Links", "Exact Quotes", "Edit History"],
        highlights: "Click any bullet in a summary to jump straight to the supporting line in the original PDF.",
      },
      {
        title: "FHIR & Structured JSON",
        experience: "EHR Interoperable",
        coreStack: ["Schema Validation", "Code Mapping", "Exception Flags", "REST Push"],
        highlights: "Cleanly normalizes dates, units, and key findings ready for downstream clinical systems.",
      },
      {
        title: "Immutable Audit Ledger",
        experience: "Full Provenance",
        coreStack: ["User Sign-Off", "Diff Logs", "Access Control", "Retention Rules"],
        highlights: "Records who reviewed, edited, and approved every extracted document summary.",
      },
    ],
    faqs: [
      {
        question: "How do clinicians verify that a summary hasn't missed or altered details?",
        answer:
          "Every extracted field and summary point includes a clickable citation linking directly to the exact page and passage in the original document for side-by-side review.",
      },
      {
        question: "Can it handle messy scanned PDFs and multi-page fax packets?",
        answer:
          "Yes. Our pipeline combines layout-aware OCR with document segmentation to split, classify, and extract multi-page clinical packets.",
      },
      {
        question: "Where is the document processing hosted?",
        answer:
          "Inside your own private cloud VPC or on-premise servers, with zero data sent to public AI training pipelines.",
      },
      {
        question: "Can approved outputs flow directly into our EHR or database?",
        answer:
          "Yes. Once a reviewer approves the extracted data, it pushes via FHIR, HL7, or REST APIs into your target system.",
      },
    ],
    relatedTitle: "Explore Related Healthcare & AI Solutions",
    relatedLinks: [
      { label: "AI Solutions for Healthcare", href: "/industries/healthcare-ai-solutions", type: "Pillar" },
      { label: "Healthcare Software Development", href: "/industries/healthcare-software-development", type: "Service" },
      { label: "Private LLM Development", href: "/services/private-llm-development", type: "AI" },
      { label: "Knowledge AI Product", href: "/products/knowledge-ai", type: "Product" },
    ],
  },
};
