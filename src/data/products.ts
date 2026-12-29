export type ProductIconName =
  | "boxes"
  | "calendar-check"
  | "wrench"
  | "activity"
  | "shield-check"
  | "scan-eye"
  | "sparkles"
  | "file-scan"
  | "bot"
  | "bar-chart-3";

export interface ProductModule {
  id: string;
  title: string;
  description: string;
  highlights: string[];
}

export interface ProductMetric {
  label: string;
  value: string;
  detail: string;
}

export interface ProductItem {
  slug: string;
  name: string;
  shortName: string;
  href: string;
  category: string;
  tagline: string;
  shortDescription: string;
  seoTitle?: string;
  metaDescription?: string;
  overview: string;
  icon: ProductIconName;
  badge: string;
  heroHeadline: string;
  heroSubtitle: string;
  heroImage: string;
  accentColor: string;
  metrics: ProductMetric[];
  modules: ProductModule[];
  keyBenefits: string[];
  integrations: string[];
  idealFor: string[];
}

export const productsData: ProductItem[] = [
  {
    slug: "knowledge-ai",
    name: "Knowledge AI — Enterprise RAG Copilot",
    shortName: "Knowledge AI",
    href: "/products/knowledge-ai",
    category: "Generative AI & Enterprise RAG",
    tagline: "Private enterprise LLM, semantic search & cited Q&A",
    shortDescription:
      "Deploy a private, permission-aware AI copilot over your SOPs, engineering docs, contracts, and internal wikis with verifiable source citations.",
    seoTitle: "Enterprise Knowledge AI Software",
    metaDescription:
      "Enterprise knowledge AI software that answers from your documents with citations, permissions and audit trails for support, sales and operations teams.",
    overview:
      "Roacs Knowledge AI connects securely to your SharePoint, Google Drive, Confluence, Notion, and SQL databases. Teams get instant, citation-backed answers without exposing proprietary data to public foundation models.",
    icon: "sparkles",
    badge: "Enterprise RAG & Private LLM",
    heroHeadline: "PRIVATE ENTERPRISE RAG & KNOWLEDGE AI",
    heroSubtitle:
      "Turn scattered internal documents, SOPs, and databases into an instant, role-aware AI assistant with full source citations.",
    heroImage: "/images/services/genai/private-models.jpg",
    accentColor: "#A81010",
    metrics: [
      { label: "Search Retrieval", value: "Instant", detail: "Cited answers across internal docs" },
      { label: "Data Privacy", value: "100%", detail: "VPC / on-prem deployment with RBAC" },
      { label: "Answer Grounding", value: "Cited", detail: "Page-level source links on every reply" },
    ],
    modules: [
      {
        id: "hybrid-rag-index",
        title: "Hybrid Vector & Keyword Indexing",
        description:
          "Ingests PDFs, DOCX, spreadsheets, and wikis with chunk-level metadata and semantic re-ranking.",
        highlights: ["Multi-format ingestion", "Incremental sync", "High-precision retrieval"],
      },
      {
        id: "rbac-governance",
        title: "Role-Based Access & Guardrails",
        description:
          "Enforce document-level permissions so employees only query records they are authorized to view.",
        highlights: ["SSO / AD sync", "PII redaction", "Audit query logs"],
      },
      {
        id: "verifiable-citations",
        title: "Inline Source Citations & Previews",
        description:
          "Every synthesized response links directly to exact document paragraphs and page numbers for instant verification.",
        highlights: ["Page-level deep links", "Hallucination guardrails", "Confidence scoring"],
      },
      {
        id: "private-llm-gateway",
        title: "Private LLM & VPC Model Gateway",
        description:
          "Route prompts across sovereign open-weight or private cloud models with zero external training retention.",
        highlights: ["Air-gapped GPU ready", "Zero data retention", "Prompt telemetry & quotas"],
      },
    ],
    keyBenefits: [
      "Zero training on your proprietary company data",
      "Cuts employee onboarding and support lookup times dramatically",
      "Deployable in your private cloud or on-premise GPU cluster",
    ],
    integrations: ["SharePoint & Google Drive", "Confluence & Notion", "Slack & Microsoft Teams", "PostgreSQL / REST APIs"],
    idealFor: ["Engineering & Ops Teams", "Legal & Compliance", "Customer Support", "Enterprise IT"],
  },
  {
    slug: "ppe-detection-software",
    name: "AI PPE Detection System",
    shortName: "PPE Detection",
    href: "/products/ppe-detection-software",
    category: "Computer Vision Safety AI",
    tagline: "Real-time AI detection for helmets, vests, gloves & zones",
    shortDescription:
      "Real-time computer-vision monitoring across site cameras to detect missing helmets, safety vests, goggles, gloves, and restricted-zone breaches.",
    seoTitle: "PPE Detection Software",
    metaDescription:
      "PPE detection software using computer vision to spot missing helmets, vests and gloves in real time, with alerts, evidence clips and safety analytics.",
    overview:
      "Roacs AI PPE Detection transforms existing CCTV and edge camera feeds into continuous workplace safety guardians. Automatically verify hard hats, high-visibility vests, eye protection, gloves, safety boots, and restricted danger-zone boundaries in real time.",
    icon: "scan-eye",
    badge: "Computer Vision Safety AI",
    heroHeadline: "REAL-TIME AI PPE DETECTION & ZONE SAFETY",
    heroSubtitle:
      "Detect missing hard hats, vests, gloves, and restricted-zone entries automatically across live camera streams with instant supervisor alerts.",
    heroImage: "/images/industries/ind-manufacturing-v2.jpg",
    accentColor: "#A81010",
    metrics: [
      { label: "Detection Scope", value: "Multi-Class", detail: "Helmet, vest, gloves & zone inference" },
      { label: "Safety Alerts", value: "Real-Time", detail: "Automated gate & floor nudges" },
      { label: "Inference Latency", value: "< 45ms", detail: "On-premise RTSP & edge GPU ready" },
    ],
    modules: [
      {
        id: "multi-ppe-vision",
        title: "Multi-Gear PPE Computer Vision",
        description:
          "Simultaneously verifies hard hats, high-vis vests, safety goggles, gloves, masks, and harnesses across diverse lighting and angles.",
        highlights: ["Helmet & vest detection", "Gloves & goggles checks", "Low-light robustness"],
      },
      {
        id: "danger-zone-fencing",
        title: "Virtual Danger Zones & Forklift Proximity",
        description:
          "Draw virtual exclusion boundaries around heavy machinery, loading bays, and crane corridors with instant crossing alerts.",
        highlights: ["Polygon zone rules", "Person-machine distance", "Shift schedule rules"],
      },
      {
        id: "instant-supervisor-alerts",
        title: "Real-Time Violation Clips & Dispatch",
        description:
          "Trigger instant mobile, dashboard, WhatsApp/Teams, or gate-siren notifications with privacy-blurred snapshots for rapid action.",
        highlights: ["Zero-delay alerts", "Snapshot evidence logs", "Auto incident ticket sync"],
      },
      {
        id: "compliance-analytics",
        title: "Site-Wide PPE Compliance Dashboards",
        description:
          "Track compliance rates by plant, shift, contractor team, and camera zone to guide targeted safety briefings.",
        highlights: ["Zone compliance trends", "Shift comparison charts", "Edge & cloud sync"],
      },
    ],
    keyBenefits: [
      "Runs cleanly on existing RTSP IP cameras without costly hardware replacement",
      "Protects worker privacy with on-premise edge inference and optional face blurring",
      "Connects violation events straight into plant safety & incident workflows",
    ],
    integrations: ["RTSP / ONVIF IP Cameras", "NVIDIA Jetson & Edge GPU", "ERP & Incident Logs", "Teams / Slack / Webhooks"],
    idealFor: ["Factories & Assembly Lines", "Construction Sites", "Ports & Logistics Yards", "Mining & Heavy Industry"],
  },
  {
    slug: "posture-ai",
    name: "Posture AI — Clinical Posture & Alignment",
    shortName: "Posture AI",
    href: "/products/posture-ai",
    category: "Wellness & Biomechanics AI",
    tagline: "AI-guided alignment & clinical posture analytics",
    shortDescription:
      "Real-time computer-vision pose alignment, biomechanical joint angle tracking, guided mobility flows, and longitudinal recovery insights.",
    seoTitle: "Posture Detection AI Software",
    metaDescription:
      "Posture detection AI software for workplace ergonomics and wellness, with privacy-conscious camera analytics and actionable posture insights.",
    overview:
      "Posture AI combines vision-based skeletal pose estimation with intuitive yoga and physical wellness coaching. Practitioners, yoga studios, and physiotherapy clinics receive instant posture alignment cues, symmetry scoring, and multi-week mobility progress analytics.",
    icon: "activity",
    badge: "AI Yoga & Posture Suite",
    heroHeadline: "AI-POWERED YOGA & POSTURE PRECISION",
    heroSubtitle:
      "Transform every yoga practice and rehabilitation session with real-time skeletal alignment feedback, joint-angle telemetry, and guided recovery flows.",
    heroImage: "/images/industries/ind-ai-v2.jpg",
    accentColor: "#A81010",
    metrics: [
      { label: "Pose Alignment Tracking", value: "33-Point", detail: "Skeletal landmark tracking" },
      { label: "Assessment Reports", value: "Automated", detail: "Biomechanical session summaries" },
      { label: "Practice Adherence", value: "2.4x", detail: "Visual progress & posture streaks" },
    ],
    modules: [
      {
        id: "real-time-pose-ai",
        title: "Real-Time Pose Alignment AI",
        description:
          "Live camera-based skeletal landmark detection measuring spine, shoulder, hip, and knee angles with gentle corrective cues.",
        highlights: ["Sub-30ms pose detection", "Voice & visual cues", "Privacy-first edge processing"],
      },
      {
        id: "biomechanical-scoring",
        title: "Symmetry & Flexibility Analytics",
        description:
          "Quantifies hold stability, range-of-motion improvements, and postural imbalance trends across sessions.",
        highlights: ["Joint angle charts", "Session scorecards", "Side-by-side comparison"],
      },
      {
        id: "guided-yoga-programs",
        title: "Adaptive Mobility & Recovery Flows",
        description:
          "Curated beginner-to-advanced sequences and posture correction routines tailored to individual flexibility baselines.",
        highlights: ["Custom sequence builder", "Restorative & mobility tracks", "Breath pacing cues"],
      },
      {
        id: "studio-clinician-portal",
        title: "Studio & Wellness Clinician Portal",
        description:
          "Manage member profiles, assign home practice plans, and export encrypted longitudinal posture reports.",
        highlights: ["Role-based privacy", "Client progress timelines", "Multi-instructor access"],
      },
    ],
    keyBenefits: [
      "Reduces injury risk during solo practice with instant alignment feedback",
      "Turns complex skeletal posture coordinates into clear, actionable visual metrics",
      "Empowers studios and physiotherapy clinics to scale remote guided coaching",
    ],
    integrations: ["WebRTC / Mobile Camera SDK", "Apple Health & Google Fit", "Encrypted Cloud Profiles"],
    idealFor: ["Yoga & Wellness Studios", "Physiotherapy Clinics", "Corporate Ergonomics", "Digital Fitness Apps"],
  },
  {
    slug: "material-management",
    name: "Material Management",
    shortName: "Material Management",
    href: "/material-management",
    category: "Supply Chain & Logistics",
    tagline: "Cloud ERP & industrial inventory platform",
    shortDescription:
      "Multi-warehouse inventory control, automated PO routing, RFID/barcode gate logistics, and real-time supplier scorecards.",
    overview:
      "Engineered for high-throughput manufacturing plants, warehouses, and multi-site enterprises. Unify bin-level stock visibility, rule-based procurement approvals, vendor lead-time tracking, and predictive reorder thresholds inside one sub-second cloud control tower.",
    icon: "boxes",
    badge: "Flagship Industrial Suite",
    heroHeadline: "REVOLUTIONIZE ENTERPRISE MATERIAL MANAGEMENT",
    heroSubtitle:
      "Optimize global supply chains, track industrial materials, and scale manufacturing operations with real-time bin-level visibility.",
    heroImage: "/images/products/material-management-o2.1.jpg",
    accentColor: "#A81010",
    metrics: [
      { label: "Inventory Tracking", value: "Live Parity", detail: "Bin-level RFID & barcode visibility" },
      { label: "Stock-Out Prevention", value: "Proactive", detail: "Minimum threshold & reorder alerts" },
      { label: "Procurement Speed", value: "3.2x", detail: "Automated multi-tier PO sign-off" },
    ],
    modules: [
      {
        id: "multi-warehouse",
        title: "Real-Time Multi-Warehouse Stock",
        description:
          "Unified stock ledger across regional distribution hubs, production floors, and cold/bonded yards.",
        highlights: ["Bin & lot traceability", "Inter-hub transfer slips", "Sub-second stock sync"],
      },
      {
        id: "approval-workflows",
        title: "Automated Approval Hierarchies",
        description:
          "Dynamic spend-limit PO routing with instant mobile sign-offs and complete audit trails.",
        highlights: ["Budget guardrails", "Multi-tier escalations", "Digital PO release"],
      },
      {
        id: "rfid-gate-logistics",
        title: "Barcode & RFID Gate Logistics",
        description:
          "Handheld & gate-scanner verification for goods receipt (GRN), dispatch, and returns.",
        highlights: ["Zero-touch GRN matching", "QR/RFID tag printing", "Discrepancy flags"],
      },
      {
        id: "vendor-scorecards",
        title: "Vendor Lead-Time & Scorecards",
        description:
          "Continuous tracking of on-time delivery, defect rates, and contract pricing variances.",
        highlights: ["SLA compliance scores", "Automated RFQ comparison", "Rate lock alerts"],
      },
    ],
    keyBenefits: [
      "Eliminates manual spreadsheet reconciliations across plants",
      "Prevents production halts with automated safety-stock triggers",
      "Full tax and financial audit readiness out of the box",
    ],
    integrations: ["SAP / Tally ERP", "Zebra & Honeywell Scanners", "REST & Webhook APIs"],
    idealFor: ["Manufacturing", "Construction & EPC", "Distribution & Logistics", "Healthcare Supply"],
  },
  {
    slug: "lms",
    name: "Leave Management System (LMS)",
    shortName: "Leave Management (LMS)",
    href: "/products/lms",
    category: "Workforce & Leave Operations",
    tagline: "Automated leave policies, approvals & absence tracking",
    shortDescription:
      "Streamline employee leave applications, multi-tier manager approvals, accrual rules, holiday calendars, and payroll sync across branches.",
    overview:
      "Roacs Leave Management System (LMS) eliminates email bottlenecks and manual spreadsheet trackers. Configure custom accrual rules by grade or location, give managers live team-coverage calendars, and keep payroll and attendance records 100% synchronized.",
    icon: "calendar-check",
    badge: "Enterprise Leave Cloud",
    heroHeadline: "INTELLIGENT ENTERPRISE LEAVE MANAGEMENT",
    heroSubtitle:
      "Automate employee leave requests, multi-tier manager approvals, accrual balances, and regional holiday calendars across your organization.",
    heroImage: "/images/solutions/platforms-pro.png",
    accentColor: "#A81010",
    metrics: [
      { label: "Approval Turnaround", value: "< 2 Hrs", detail: "Instant mobile, web & email sign-offs" },
      { label: "Policy Compliance", value: "100%", detail: "Automated accruals & carry-forward rules" },
      { label: "Payroll Sync", value: "Real-Time", detail: "Automated LOP and balance updates" },
    ],
    modules: [
      {
        id: "leave-policies-accruals",
        title: "Custom Leave Policies & Accruals",
        description:
          "Define earned, casual, sick, parental, and comp-off policies by department, role, or branch with automated carry-forward and encashment.",
        highlights: ["Branch-wise holiday lists", "Automated monthly accruals", "Year-end rollover rules"],
      },
      {
        id: "multi-tier-approvals",
        title: "Multi-Tier Approval Workflows",
        description:
          "Route leave requests automatically to reporting managers and HR leads with delegate backups and SLA escalation reminders.",
        highlights: ["1-click approve or reject", "Delegate approver rules", "SLA escalation alerts"],
      },
      {
        id: "team-availability-calendar",
        title: "Team Availability & Conflict Calendar",
        description:
          "Prevent shift or project coverage gaps with live shared department calendars and threshold overlap warnings before approval.",
        highlights: ["Overlap warning alerts", "Department coverage view", "Shift roster visibility"],
      },
      {
        id: "audit-payroll-exports",
        title: "Audit Ledger & Payroll Sync",
        description:
          "Maintain immutable leave balance histories, LOP deductions, and instant monthly exports ready for finance and payroll runs.",
        highlights: ["LOP auto-calculation", "Audit-ready history", "CSV & API payroll sync"],
      },
    ],
    keyBenefits: [
      "Replaces scattered email threads and manual leave spreadsheets with self-service clarity",
      "Protects operational continuity by highlighting overlapping team absences before sign-off",
      "Gives employees live balance visibility and instant status updates on web and mobile",
    ],
    integrations: ["Attendance & Biometrics", "Payroll & ERP Feeds", "Microsoft Teams & Slack", "SSO / Active Directory"],
    idealFor: ["Multi-Branch Enterprises", "Manufacturing Plants", "IT & Consulting Firms", "Healthcare & Hospitality"],
  },
  {
    slug: "asset-management",
    name: "Enterprise Asset Management (EAM)",
    shortName: "Asset Management",
    href: "/products/asset-management",
    category: "Fixed Assets & Maintenance",
    tagline: "QR/RFID lifecycle tracking, PM schedules & depreciation",
    shortDescription:
      "Track high-value machinery, IT hardware, fleet assets, preventive maintenance schedules, and automated depreciation end-to-end.",
    overview:
      "Gain total control over every physical and IT asset across plants, offices, and field sites. Roacs Asset Management pairs mobile QR/RFID custody audits with preventive maintenance ticketing, warranty alerts, and accounting-ready depreciation schedules.",
    icon: "wrench",
    badge: "IoT & Lifecycle Control",
    heroHeadline: "END-TO-END ENTERPRISE ASSET LIFECYCLE CONTROL",
    heroSubtitle:
      "Eliminate ghost assets, cut unplanned equipment downtime, and automate maintenance work orders across every branch and facility.",
    heroImage: "/images/solutions/services-real.png",
    accentColor: "#A81010",
    metrics: [
      { label: "Preventive Maintenance", value: "Scheduled", detail: "Calendar and usage-based service alerts" },
      { label: "Audit Cycle Time", value: "5x Faster", detail: "Mobile QR & RFID physical verification" },
      { label: "Asset Custody", value: "Audited", detail: "Chain-of-custody assignment logs" },
    ],
    modules: [
      {
        id: "asset-registry",
        title: "Unified Fixed & IT Asset Registry",
        description:
          "Digital twin record for every machine, server, vehicle, and office fixture from purchase to disposal.",
        highlights: ["Serial & MAC tracking", "QR/NFC label generation", "Custodian handoff logs"],
      },
      {
        id: "preventive-maintenance",
        title: "Preventive Maintenance & Work Orders",
        description:
          "Trigger recurring servicing by calendar interval, engine hours, or IoT meter thresholds.",
        highlights: ["Technician mobile app", "Spare parts consumption", "SLA breakdown timers"],
      },
      {
        id: "depreciation-finance",
        title: "Automated Depreciation & Valuation",
        description:
          "Built-in Straight-Line (SLM) and Written-Down Value (WDV) books aligned with financial audits.",
        highlights: ["Cost-center allocation", "Disposal & write-off logs", "CapEx variance views"],
      },
      {
        id: "warranty-amc-radar",
        title: "Warranty, AMC & Calibration Alerts",
        description:
          "Never miss vendor AMC renewals, insurance policies, or ISO calibration certificates again.",
        highlights: ["60/30/7-day alerts", "Vendor SLA history", "Claim attachment vault"],
      },
    ],
    keyBenefits: [
      "Stops duplicate CapEx spending by exposing idle assets across locations",
      "Extends critical machinery lifespan through timely preventive maintenance",
      "Audit-ready physical verification reports in minutes instead of weeks",
    ],
    integrations: ["QR / RFID Scanners", "IoT MQTT Sensors", "SAP / Zoho Books", "Active Directory"],
    idealFor: ["Factories & Plants", "IT & Data Centers", "Hospitals & Labs", "Real Estate & Facilities"],
  },
  {
    slug: "doc-ocr-ai",
    name: "AI Document & OCR Engine",
    shortName: "AI Document & OCR",
    href: "/products/doc-ocr-ai",
    category: "Intelligent Document Processing",
    tagline: "Automated invoice, contract & KYC data extraction",
    shortDescription:
      "Extract structured line items, tables, signatures, and tax fields from scanned PDFs, invoices, purchase orders, and IDs with human-in-the-loop validation.",
    overview:
      "Roacs AI Document & OCR eliminates manual data entry across finance, procurement, and onboarding teams. Automatically classify incoming documents, validate totals against POs, and push clean JSON straight into your ERP.",
    icon: "file-scan",
    badge: "Intelligent Document AI",
    heroHeadline: "AI DOCUMENT EXTRACTION & INTELLIGENT OCR",
    heroSubtitle:
      "Convert messy PDFs, invoices, bills of lading, and KYC forms into validated, ERP-ready structured data in seconds.",
    heroImage: "/images/services/rag/multimodal-ingestion.jpg",
    accentColor: "#A81010",
    metrics: [
      { label: "Data Extraction", value: "Verified", detail: "Layout-aware vision & human review" },
      { label: "Processing Speed", value: "10x Faster", detail: "Sub-3s per multi-page document" },
      { label: "Data Extraction", value: "Automated", detail: "Confidence-scored review queues" },
    ],
    modules: [
      {
        id: "layout-ocr",
        title: "Table & Multi-Page Extraction",
        description:
          "Accurately parse complex line-item tables, handwritten notes, stamps, and multi-currency invoices.",
        highlights: ["Zero-template parsing", "Line-item matching", "Handwriting & stamp OCR"],
      },
      {
        id: "hitl-review",
        title: "Confidence Routing & ERP Sync",
        description:
          "Auto-approve high-confidence documents and route edge cases to a side-by-side bounding-box review queue.",
        highlights: ["3-way PO matching", "Bounding-box audit", "Webhook & ERP export"],
      },
      {
        id: "kyc-contract-parsing",
        title: "KYC Identity & Contract Clause AI",
        description:
          "Verify IDs, tax certificates, and commercial contracts with automated expiry, signature, and clause risk flags.",
        highlights: ["Multi-script ID parsing", "Signature & seal checks", "Clause anomaly flags"],
      },
      {
        id: "duplicate-fraud-shield",
        title: "Duplicate & Tax Validation Rules",
        description:
          "Detect duplicate vendor bills, tax-rate discrepancies, and mismatched purchase totals before payout.",
        highlights: ["Hash duplicate checks", "Tax & subtotal validation", "Immutable audit trail"],
      },
    ],
    keyBenefits: [
      "Works on unseen vendor invoice formats without rigid template rules",
      "Flags duplicate invoices, tax mismatches, and missing PO references automatically",
      "Integrates with SAP, Tally, Zoho Books, and custom REST endpoints",
    ],
    integrations: ["Email & S3 Ingestion", "SAP / Zoho / Tally", "REST & GraphQL Webhooks", "SSO / RBAC"],
    idealFor: ["Finance & AP Teams", "Logistics & Customs", "Banking & FinTech KYC", "Healthcare Claims"],
  },
  {
    slug: "ai-agents",
    name: "AI Agent & Workflow Studio",
    shortName: "AI Agent Studio",
    href: "/products/ai-agents",
    category: "Autonomous AI Workflows",
    tagline: "Autonomous multi-step agents for support & operations",
    shortDescription:
      "Orchestrate tool-using AI agents that triage tickets, qualify leads, update CRM records, and trigger multi-step business approvals safely.",
    overview:
      "Roacs AI Agent Studio lets enterprises deploy reliable, guardrail-enforced AI agents across customer support, sales ops, and internal IT helpdesks—with full human approval checkpoints and execution traces.",
    icon: "bot",
    badge: "Agentic AI Automation",
    heroHeadline: "AUTONOMOUS AI AGENTS FOR ENTERPRISE OPS",
    heroSubtitle:
      "Move beyond basic chatbots with tool-connected AI agents that execute multi-step workflows across your CRM, ERP, and ticketing tools.",
    heroImage: "/images/services/genai/mcp-tools.jpg",
    accentColor: "#A81010",
    metrics: [
      { label: "Tier-1 Routing", value: "Automated", detail: "Scoped IT & support workflows" },
      { label: "Response SLA", value: "< 5s", detail: "24/7 omnichannel triage" },
      { label: "Auditability", value: "100%", detail: "Step-by-step tool call traces" },
    ],
    modules: [
      {
        id: "tool-orchestration",
        title: "API & Database Tool Connectors",
        description:
          "Connect agents to internal APIs, order lookup systems, and ticketing queues with strict schema validation.",
        highlights: ["Typed tool schemas", "Retry & fallback logic", "Rate & budget limits"],
      },
      {
        id: "human-in-the-loop",
        title: "Approval Gates & Escalation",
        description:
          "Require human sign-off before high-impact actions like refunds, contract edits, or account changes.",
        highlights: ["Slack / Teams approvals", "Escalation handoff", "Live trace replay"],
      },
      {
        id: "multi-agent-routing",
        title: "Multi-Agent Planner & Memory",
        description:
          "Coordinate specialized triage, lookup, and execution agents with scoped session memory and deterministic state.",
        highlights: ["Task graph routing", "Scoped context memory", "Timeout & loop guards"],
      },
      {
        id: "agent-observability",
        title: "Eval Suite & Policy Guardrails",
        description:
          "Continuously monitor prompt safety, tool accuracy, token cost, and SLA latency across every live agent run.",
        highlights: ["PII & policy filters", "Cost & token telemetry", "Regression eval runs"],
      },
    ],
    keyBenefits: [
      "Automates repetitive cross-system tasks without brittle RPA scripts",
      "Built-in guardrails prevent unauthorized actions or off-policy replies",
      "Full observability into every prompt, tool call, and latency metric",
    ],
    integrations: ["Zendesk & Freshdesk", "Salesforce & HubSpot", "Slack & WhatsApp", "Custom Internal APIs"],
    idealFor: ["Customer Support Centers", "IT Service Desks", "Sales & RevOps", "eCommerce Operations"],
  },
  {
    slug: "predictive-bi",
    name: "Predictive Analytics & BI",
    shortName: "Predictive BI",
    href: "/products/predictive-bi",
    category: "Decision Intelligence & ML",
    tagline: "Demand forecasting, anomaly alerts & KPI intelligence",
    shortDescription:
      "Unify ERP, CRM, and IoT telemetry into ML-powered demand forecasts, churn prediction, and natural-language executive dashboards.",
    overview:
      "Roacs Predictive BI transforms historical operational data into forward-looking decisions. Ask questions in plain language, detect revenue or supply anomalies early, and simulate what-if scenarios in real time.",
    icon: "bar-chart-3",
    badge: "ML Forecasting & BI",
    heroHeadline: "PREDICTIVE ANALYTICS & AI DECISION INTELLIGENCE",
    heroSubtitle:
      "Forecast demand, spot operational anomalies before they impact margins, and query live KPIs in natural language.",
    heroImage: "/images/about/ai-cloud-solutions.jpg",
    accentColor: "#A81010",
    metrics: [
      { label: "Demand Forecasting", value: "ML-Driven", detail: "Time-series models across SKUs" },
      { label: "Anomaly Detection", value: "Real-Time", detail: "Automated KPI drift alerts" },
      { label: "Reporting Speed", value: "Instant", detail: "Natural-language SQL & charts" },
    ],
    modules: [
      {
        id: "ml-forecasting",
        title: "Demand & Inventory Forecasting",
        description:
          "Predict SKU demand, seasonal spikes, and cashflow trends using ensemble time-series models.",
        highlights: ["Seasonality modeling", "What-if simulations", "Confidence intervals"],
      },
      {
        id: "nl-bi",
        title: "Natural-Language KPI Copilot",
        description:
          "Let leadership ask ad-hoc business questions and receive instant, verified charts from governed SQL views.",
        highlights: ["Text-to-SQL guardrails", "Scheduled executive digests", "Slack / Email alerts"],
      },
      {
        id: "anomaly-drift-radar",
        title: "Automated Margin & Churn Alerts",
        description:
          "Continuously scan revenue, defect rates, and customer retention cohorts to surface early warning signals.",
        highlights: ["Cohort churn scoring", "Root-cause drilldowns", "Threshold alert routing"],
      },
      {
        id: "governed-semantic-layer",
        title: "Governed Semantic Metrics Layer",
        description:
          "Standardize KPI formulas across finance, sales, and operations so every department reports from one source of truth.",
        highlights: ["Versioned KPI definitions", "Row-level security", "Multi-warehouse sync"],
      },
    ],
    keyBenefits: [
      "Replaces static weekly spreadsheets with live predictive visibility",
      "Alerts teams automatically when margins, stock, or SLAs drift",
      "Governed semantic layer ensures every team sees the same KPI definitions",
    ],
    integrations: ["BigQuery & Snowflake", "PostgreSQL & MySQL", "SAP / ERP Feeds", "Slack & Email Digests"],
    idealFor: ["Supply Chain & Retail", "SaaS & FinTech", "Manufacturing Ops", "Executive Leadership"],
  },
];

export function getProductBySlug(slug: string): ProductItem | undefined {
  return productsData.find((p) => p.slug === slug);
}
