import type { Locale } from "@/lib/i18n";

export interface LocalizedProductMetric {
  label: string;
  value: string;
  detail: string;
}

export interface LocalizedProductModule {
  id: string;
  title: string;
  description: string;
  highlights: string[];
}

export interface LocalizedProductContent {
  name: string;
  shortName: string;
  category: string;
  tagline: string;
  shortDescription: string;
  overview: string;
  badge: string;
  heroHeadline: string;
  heroSubtitle: string;
  metrics: LocalizedProductMetric[];
  modules: LocalizedProductModule[];
  keyBenefits: string[];
  integrations: string[];
  idealFor: string[];
}

export interface MaterialManagementPageCopy {
  badge: string;
  titleLine1: string;
  titleLine2: string;
  subtitle: string;
  exploreModulesBtn: string;
  glanceVal: string;
  glanceLabel: string;
  glanceSub: string;
  subnavSections: {
    overview: string;
    simulator: string;
    modules: string;
    deploy: string;
  };
  overviewLabel: string;
  overviewTitle: string;
  overviewBody: string;
  kpis: { val: string; name: string; detail: string }[];
  labLabel: string;
  labTitle: string;
  deployModes: {
    id: "vpc" | "hybrid" | "onprem";
    label: string;
    latency: string;
    sla: string;
    sync: string;
  }[];
  topoNodes: {
    ingestTitle: string;
    ingestSub: string;
    coreTitle: string;
    auditTitle: string;
    auditSub: string;
    erpTitle: string;
    erpSyncSuffix: string;
  };
  specLatency: string;
  specSla: string;
  specTransport: string;
  roiTag: string;
  roiSkusLabel: string;
  roiHoursLabel: string;
  roiHoursUnit: string;
  roiSavingsLabel: string;
  modulesLabel: string;
  modulesTitle: string;
  moduleReady: string;
  modules: LocalizedProductModule[];
  ctaTitle: string;
  ctaSubtitle: string;
  ctaButton: string;
}

export interface ProductsPageTranslation {
  catalog: {
    sectionTitle: string;
    sectionSubtitle: string;
    exploreLabel: string;
    ctaHeading: string;
    ctaBody: string;
    ctaButton: string;
  };
  detailUi: {
    breadcrumbAria: string;
    breadcrumbRoot: string;
    requestDemo: string;
    exploreArchitecture: string;
    subnavAria: string;
    subnavOverview: string;
    subnavSimulator: string;
    subnavModules: string;
    subnavCapabilities: string;
    subnavRelated: string;
    overviewLabel: string;
    labLabel: string;
    labTitle: string;
    deployModeAria: string;
    deployModes: {
      id: "vpc" | "hybrid" | "onprem";
      label: string;
      latency: string;
      sla: string;
      compliance: string;
    }[];
    topoIngestTitle: string;
    topoIngestSub: string;
    topoAuditTitle: string;
    topoApiTitle: string;
    topoLatencySuffix: string;
    specLatency: string;
    specSla: string;
    specPosture: string;
    roiTag: string;
    roiUsersSuffix: string;
    roiSliderAria: string;
    roiHoursLabel: string;
    roiHoursUnit: string;
    roiGainLabel: string;
    modulesLabel: string;
    modulesTitle: string;
    modulesTabAria: string;
    moduleChipPrefix: string;
    moduleReady: string;
    keyCapabilities: string;
    keyBenefitsTitle: string;
    integrationsTitle: string;
    idealFitTitle: string;
    ecosystemLabel: string;
    relatedTitle: string;
    allPlatforms: string;
    explorePlatform: string;
    ctaTitlePrefix: string;
    ctaTitleSuffix: string;
    ctaSubtitle: string;
    ctaButton: string;
  };
  products: Record<string, LocalizedProductContent>;
  materialManagement: MaterialManagementPageCopy;
}

export const PRODUCTS_TRANSLATIONS: Record<Locale, ProductsPageTranslation> = {
  en: {
    catalog: {
      sectionTitle: "Nine Specialized Software & AI Platforms",
      sectionSubtitle:
        "Creating business value at the intersection of enterprise workflows and modern AI engineering.",
      exploreLabel: "Explore",
      ctaHeading: "Need a tailored multi-product deployment?",
      ctaBody:
        "Speak with our solution architects to configure cloud hosting, custom ERP integrations, or dedicated enterprise licensing across departments.",
      ctaButton: "Request Enterprise Consultation",
    },
    detailUi: {
      breadcrumbAria: "Breadcrumb",
      breadcrumbRoot: "Products",
      requestDemo: "Request Live Demo",
      exploreArchitecture: "Explore Architecture",
      subnavAria: "Product sections",
      subnavOverview: "Overview",
      subnavSimulator: "Architecture Lab",
      subnavModules: "Core Modules",
      subnavCapabilities: "Outcomes & Stack",
      subnavRelated: "Related Platforms",
      overviewLabel: "EXECUTIVE OVERVIEW",
      labLabel: "INTERACTIVE ARCHITECTURE LAB",
      labTitle: "Simulate Deployment & Impact",
      deployModeAria: "Deployment mode",
      deployModes: [
        { id: "vpc", label: "Private VPC", latency: "Low-Latency", sla: "High Availability", compliance: "RBAC + Audit Logs" },
        { id: "hybrid", label: "Hybrid Cloud", latency: "Multi-Region", sla: "Multi-Zone HA", compliance: "Multi-Region Active" },
        { id: "onprem", label: "Air-Gapped On-Prem", latency: "Local LAN", sla: "Multi-Zone HA", compliance: "Zero External Egress" },
      ],
      topoIngestTitle: "Data & Sensors",
      topoIngestSub: "Encrypted Ingest",
      topoAuditTitle: "RBAC & Audit",
      topoApiTitle: "Enterprise API",
      topoLatencySuffix: "Latency",
      specLatency: "Target Latency:",
      specSla: "Availability SLA:",
      specPosture: "Posture:",
      roiTag: "EFFICIENCY SIMULATOR",
      roiUsersSuffix: "Active Users / Workflows",
      roiSliderAria: "Simulated team or workflow volume",
      roiHoursLabel: "Est. Monthly Hours Saved",
      roiHoursUnit: "hrs",
      roiGainLabel: "Est. Annual Value Gain",
      modulesLabel: "MODULAR ARCHITECTURE",
      modulesTitle: "Core Platform Modules",
      modulesTabAria: "Platform modules",
      moduleChipPrefix: "MODULE",
      moduleReady: "Production Ready",
      keyCapabilities: "Key Capabilities",
      keyBenefitsTitle: "Key Business Benefits",
      integrationsTitle: "Ecosystem Integrations",
      idealFitTitle: "Ideal Deployment Fit",
      ecosystemLabel: "ROACS ECOSYSTEM",
      relatedTitle: "Explore Related Platforms",
      allPlatforms: "All Platforms",
      explorePlatform: "Explore Platform",
      ctaTitlePrefix: "Ready to deploy",
      ctaTitleSuffix: "?",
      ctaSubtitle:
        "Schedule a tailored architecture walkthrough with our engineering team to review security, VPC deployment, and custom integrations.",
      ctaButton: "Schedule Technical Demo",
    },
    products: {
      "knowledge-ai": {
        name: "Knowledge AI — Enterprise RAG Copilot",
        shortName: "Knowledge AI",
        category: "Generative AI & Enterprise RAG",
        tagline: "Private enterprise LLM, semantic search & cited Q&A",
        shortDescription:
          "Deploy a private, permission-aware AI copilot over your SOPs, engineering docs, contracts, and internal wikis with verifiable source citations.",
        overview:
          "Roacs Knowledge AI connects securely to your SharePoint, Google Drive, Confluence, Notion, and SQL databases. Teams get instant, citation-backed answers without exposing proprietary data to public foundation models.",
        badge: "Enterprise RAG & Private LLM",
        heroHeadline: "PRIVATE ENTERPRISE RAG & KNOWLEDGE AI",
        heroSubtitle:
          "Turn scattered internal documents, SOPs, and databases into an instant, role-aware AI assistant with full source citations.",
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
      "ppe-detection": {
        name: "AI PPE Detection System",
        shortName: "PPE Detection",
        category: "Computer Vision Safety AI",
        tagline: "Real-time AI detection for helmets, vests, gloves & zones",
        shortDescription:
          "Real-time computer-vision monitoring across site cameras to detect missing helmets, safety vests, goggles, gloves, and restricted-zone breaches.",
        overview:
          "Roacs AI PPE Detection transforms existing CCTV and edge camera feeds into continuous workplace safety guardians. Automatically verify hard hats, high-visibility vests, eye protection, gloves, safety boots, and restricted danger-zone boundaries in real time.",
        badge: "Computer Vision Safety AI",
        heroHeadline: "REAL-TIME AI PPE DETECTION & ZONE SAFETY",
        heroSubtitle:
          "Detect missing hard hats, vests, gloves, and restricted-zone entries automatically across live camera streams with instant supervisor alerts.",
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
      accupose: {
        name: "Posture AI — Clinical Posture & Alignment",
        shortName: "Posture AI",
        category: "Wellness & Biomechanics AI",
        tagline: "AI-guided alignment & clinical posture analytics",
        shortDescription:
          "Real-time computer-vision pose alignment, biomechanical joint angle tracking, guided mobility flows, and longitudinal recovery insights.",
        overview:
          "Posture AI combines vision-based skeletal pose estimation with intuitive yoga and physical wellness coaching. Practitioners, yoga studios, and physiotherapy clinics receive instant posture alignment cues, symmetry scoring, and multi-week mobility progress analytics.",
        badge: "AI Yoga & Posture Suite",
        heroHeadline: "AI-POWERED YOGA & POSTURE PRECISION",
        heroSubtitle:
          "Transform every yoga practice and rehabilitation session with real-time skeletal alignment feedback, joint-angle telemetry, and guided recovery flows.",
        metrics: [
          { label: "Pose Alignment Accuracy", value: "33-Point", detail: "33-point skeletal landmark tracking" },
          { label: "Assessment Speed", value: "Automated", detail: "Automated biomechanical session reports" },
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
      "material-management": {
        name: "Material Management",
        shortName: "Material Management",
        category: "Supply Chain & Logistics",
        tagline: "Cloud ERP & industrial inventory platform",
        shortDescription:
          "Multi-warehouse inventory control, automated PO routing, RFID/barcode gate logistics, and real-time supplier scorecards.",
        overview:
          "Engineered for high-throughput manufacturing plants, warehouses, and multi-site enterprises. Unify bin-level stock visibility, rule-based procurement approvals, vendor lead-time tracking, and predictive reorder thresholds inside one sub-second cloud control tower.",
        badge: "Flagship Industrial Suite",
        heroHeadline: "REVOLUTIONIZE ENTERPRISE MATERIAL MANAGEMENT",
        heroSubtitle:
          "Optimize global supply chains, track industrial materials, and scale manufacturing operations with real-time bin-level visibility.",
        metrics: [
          { label: "Inventory Tracking", value: "Live Parity", detail: "Bin-level RFID & barcode visibility" },
          { label: "Stock-Out Reduction", value: "Proactive", detail: "Predictive minimum threshold alerts" },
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
      lms: {
        name: "Leave Management System (LMS)",
        shortName: "Leave Management (LMS)",
        category: "Workforce & Leave Operations",
        tagline: "Automated leave policies, approvals & absence tracking",
        shortDescription:
          "Streamline employee leave applications, multi-tier manager approvals, accrual rules, holiday calendars, and payroll sync across branches.",
        overview:
          "Roacs Leave Management System (LMS) eliminates email bottlenecks and manual spreadsheet trackers. Configure custom accrual rules by grade or location, give managers live team-coverage calendars, and keep payroll and attendance records 100% synchronized.",
        badge: "Enterprise Leave Cloud",
        heroHeadline: "INTELLIGENT ENTERPRISE LEAVE MANAGEMENT",
        heroSubtitle:
          "Automate employee leave requests, multi-tier manager approvals, accrual balances, and regional holiday calendars across your organization.",
        metrics: [
          { label: "Approval Turnaround", value: "< 2 Hrs", detail: "Instant mobile, web & email sign-offs" },
          { label: "Policy Compliance", value: "100%", detail: "Automated accruals & carry-forward rules" },
          { label: "Payroll Sync Accuracy", value: "Real-Time", detail: "Zero manual LOP or balance errors" },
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
      "asset-management": {
        name: "Enterprise Asset Management (EAM)",
        shortName: "Asset Management",
        category: "Fixed Assets & Maintenance",
        tagline: "QR/RFID lifecycle tracking, PM schedules & depreciation",
        shortDescription:
          "Track high-value machinery, IT hardware, fleet assets, preventive maintenance schedules, and automated depreciation end-to-end.",
        overview:
          "Gain total control over every physical and IT asset across plants, offices, and field sites. Roacs Asset Management pairs mobile QR/RFID custody audits with preventive maintenance ticketing, warranty alerts, and accounting-ready depreciation schedules.",
        badge: "IoT & Lifecycle Control",
        heroHeadline: "END-TO-END ENTERPRISE ASSET LIFECYCLE CONTROL",
        heroSubtitle:
          "Eliminate ghost assets, cut unplanned equipment downtime, and automate maintenance work orders across every branch and facility.",
        metrics: [
          { label: "Unplanned Downtime", value: "Scheduled", detail: "Preventive maintenance calendars" },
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
      "doc-ocr-ai": {
        name: "AI Document & OCR Engine",
        shortName: "AI Document & OCR",
        category: "Intelligent Document Processing",
        tagline: "Automated invoice, contract & KYC data extraction",
        shortDescription:
          "Extract structured line items, tables, signatures, and tax fields from scanned PDFs, invoices, purchase orders, and IDs with human-in-the-loop validation.",
        overview:
          "Roacs AI Document & OCR eliminates manual data entry across finance, procurement, and onboarding teams. Automatically classify incoming documents, validate totals against POs, and push clean JSON straight into your ERP.",
        badge: "Intelligent Document AI",
        heroHeadline: "AI DOCUMENT EXTRACTION & INTELLIGENT OCR",
        heroSubtitle:
          "Convert messy PDFs, invoices, bills of lading, and KYC forms into validated, ERP-ready structured data in seconds.",
        metrics: [
          { label: "Data Extraction", value: "Verified", detail: "Layout-aware vision & human review" },
          { label: "Processing Speed", value: "10x Faster", detail: "Sub-3s per multi-page document" },
          { label: "Manual Entry Cut", value: "Automated", detail: "Confidence-scored auto-approval" },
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
      "ai-agents": {
        name: "AI Agent & Workflow Studio",
        shortName: "AI Agent Studio",
        category: "Autonomous AI Workflows",
        tagline: "Autonomous multi-step agents for support & operations",
        shortDescription:
          "Orchestrate tool-using AI agents that triage tickets, qualify leads, update CRM records, and trigger multi-step business approvals safely.",
        overview:
          "Roacs AI Agent Studio lets enterprises deploy reliable, guardrail-enforced AI agents across customer support, sales ops, and internal IT helpdesks—with full human approval checkpoints and execution traces.",
        badge: "Agentic AI Automation",
        heroHeadline: "AUTONOMOUS AI AGENTS FOR ENTERPRISE OPS",
        heroSubtitle:
          "Move beyond basic chatbots with tool-connected AI agents that execute multi-step workflows across your CRM, ERP, and ticketing tools.",
        metrics: [
          { label: "Ticket Auto-Resolution", value: "Tier-1", detail: "Tier-1 support & IT requests" },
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
      "predictive-bi": {
        name: "Predictive Analytics & BI",
        shortName: "Predictive BI",
        category: "Decision Intelligence & ML",
        tagline: "Demand forecasting, anomaly alerts & KPI intelligence",
        shortDescription:
          "Unify ERP, CRM, and IoT telemetry into ML-powered demand forecasts, churn prediction, and natural-language executive dashboards.",
        overview:
          "Roacs Predictive BI transforms historical operational data into forward-looking decisions. Ask questions in plain language, detect revenue or supply anomalies early, and simulate what-if scenarios in real time.",
        badge: "ML Forecasting & BI",
        heroHeadline: "PREDICTIVE ANALYTICS & AI DECISION INTELLIGENCE",
        heroSubtitle:
          "Forecast demand, spot operational anomalies before they impact margins, and query live KPIs in natural language.",
        metrics: [
          { label: "Forecast Accuracy", value: "ML-Driven", detail: "Time-series ML demand models" },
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
    },
    materialManagement: {
      badge: "ENTERPRISE INVENTORY & SUPPLY ERP",
      titleLine1: "Material Management",
      titleLine2: "Supply Chain Control Tower",
      subtitle:
        "Unified multi-warehouse stock telemetry, RFID gate verification, automated procurement hierarchies, and predictive reorder intelligence.",
      exploreModulesBtn: "Explore 6 Core Modules",
      glanceVal: "Live",
      glanceLabel: "Intake Error Reduction",
      glanceSub: "Automated Barcode & RFID gate verification",
      subnavSections: {
        overview: "Overview",
        simulator: "Supply Lab",
        modules: "6 Core Modules",
        deploy: "Enterprise Consultation",
      },
      overviewLabel: "SUPPLY CHAIN EXCELLENCE",
      overviewTitle: "Engineered to solve the most demanding supply chain bottlenecks.",
      overviewBody:
        "Built modularly so your operations can deploy real-time stock control immediately and scale into RFID gate automation, vendor scorecards, and predictive procurement as transaction volume grows.",
      kpis: [
        { val: "Barcode", name: "Intake Error Rate", detail: "Handheld barcode & RFID dock verification" },
        { val: "Lot-Level", name: "Stock Ledger Accuracy", detail: "Immutable lot-level audit traceability" },
        { val: "Multi-Tier", name: "Faster PO Approvals", detail: "Automated multi-tier authority routing" },
      ],
      labLabel: "SUPPLY CHAIN LAB",
      labTitle: "Simulate Warehouse Sync & ROI",
      deployModes: [
        { id: "vpc", label: "Private Cloud VPC", latency: "Low-Latency", sla: "High Availability", sync: "Real-Time WebSockets" },
        { id: "hybrid", label: "Multi-Plant Hybrid", latency: "Edge-to-Cloud", sla: "Multi-Zone HA", sync: "Edge-to-Cloud Sync" },
        { id: "onprem", label: "On-Premise ERP", latency: "Local LAN", sla: "Multi-Zone HA", sync: "Local LAN / Air-Gapped" },
      ],
      topoNodes: {
        ingestTitle: "RFID & Scanners",
        ingestSub: "Dock Gate Capture",
        coreTitle: "Control Tower",
        auditTitle: "PO & Audit",
        auditSub: "3-Way Match",
        erpTitle: "SAP / Tally ERP",
        erpSyncSuffix: "Sync",
      },
      specLatency: "Sync Latency:",
      specSla: "Uptime SLA:",
      specTransport: "Transport:",
      roiTag: "INVENTORY ROI ESTIMATOR",
      roiSkusLabel: "Active SKUs Managed",
      roiHoursLabel: "Est. Monthly Hours Saved",
      roiHoursUnit: "hrs",
      roiSavingsLabel: "Est. Annual Savings",
      modulesLabel: "ENTERPRISE MODULES",
      modulesTitle: "Six Specialized Supply Chain Engines",
      moduleReady: "Enterprise Ready",
      modules: [
        {
          id: "multi-warehouse",
          title: "Real-Time Multi-Warehouse Stock",
          description:
            "Unified visibility across regional distribution centers, production floors, and staging hubs with bin-level precision.",
          highlights: [
            "Live bin, aisle, and pallet-level stock ledger",
            "Cross-facility transfer orders & reservations",
            "Real-time low-stock & expiry alerts",
          ],
        },
        {
          id: "approval-hierarchies",
          title: "Automated Approval Hierarchies",
          description:
            "Dynamic rule-based purchase order routing with multi-tiered authority approvals and digital sign-offs.",
          highlights: [
            "Configurable spend-threshold escalation rules",
            "Mobile & email one-click executive sign-off",
            "Full PO-to-GRN three-way matching",
          ],
        },
        {
          id: "vendor-scorecards",
          title: "Vendor Lead-Time & Scorecards",
          description:
            "Automated tracking of supplier delivery fulfillment, pricing volatility, quality rejection rates, and compliance.",
          highlights: [
            "Automated OTIF (On-Time In-Full) scoring",
            "Historical unit-price variance analytics",
            "Supplier SLA & compliance document vault",
          ],
        },
        {
          id: "rfid-gate",
          title: "Barcode & RFID Gate Logistics",
          description:
            "Rapid goods receipt and dispatch verification through mobile handheld scanners, reducing intake errors by 98%.",
          highlights: [
            "Zebra & Honeywell handheld scanner ready",
            "Automated dock-door RFID portal triggers",
            "Instant discrepancy photo & exception logs",
          ],
        },
        {
          id: "audit-compliance",
          title: "Audit & Compliance Readiness",
          description:
            "Immutable transactional event logs, lot traceability, and automated discrepancy reporting for financial auditing.",
          highlights: [
            "End-to-end batch & serial lot genealogy",
            "Tamper-evident user action audit trail",
            "Automated ERP & general ledger reconciliation",
          ],
        },
        {
          id: "smart-reorder",
          title: "Smart Reorder Thresholds",
          description:
            "Predictive minimum stock calculations that trigger automated purchase requisitions before stock-outs occur.",
          highlights: [
            "Seasonal demand & lead-time forecasting",
            "Auto-generated RFQ drafts to preferred vendors",
            "Safety-stock buffer optimization",
          ],
        },
      ],
      ctaTitle: "Ready to modernize your material & inventory operations?",
      ctaSubtitle:
        "Schedule a personalized technical demonstration with Roacs solution architects to explore deployment options for your enterprise.",
      ctaButton: "Request Enterprise Consultation",
    },
  },

  fr: {
    catalog: {
      sectionTitle: "Neuf plateformes logicielles et IA spécialisées",
      sectionSubtitle:
        "Créer de la valeur métier à la croisée des workflows d'entreprise et de l'ingénierie IA moderne.",
      exploreLabel: "Découvrir",
      ctaHeading: "Besoin d'un déploiement multi-produits sur mesure ?",
      ctaBody:
        "Échangez avec nos architectes solutions pour configurer l'hébergement cloud, les intégrations ERP personnalisées ou des licences d'entreprise dédiées.",
      ctaButton: "Demander une consultation",
    },
    detailUi: {
      breadcrumbAria: "Fil d'Ariane",
      breadcrumbRoot: "Produits",
      requestDemo: "Demander une démo",
      exploreArchitecture: "Explorer l'architecture",
      subnavAria: "Sections du produit",
      subnavOverview: "Aperçu",
      subnavSimulator: "Labo d'architecture",
      subnavModules: "Modules clés",
      subnavCapabilities: "Bénéfices & Stack",
      subnavRelated: "Autres plateformes",
      overviewLabel: "APERÇU EXÉCUTIF",
      labLabel: "LABO D'ARCHITECTURE INTERACTIF",
      labTitle: "Simuler le déploiement et l'impact",
      deployModeAria: "Mode de déploiement",
      deployModes: [
        { id: "vpc", label: "VPC Privé", latency: "Low-Latency", sla: "99,98%", compliance: "RBAC + Audit Logs" },
        { id: "hybrid", label: "Cloud Hybride", latency: "Multi-Region", sla: "99,99%", compliance: "Actif Multi-Régions" },
        { id: "onprem", label: "Sur Site Isolé (On-Prem)", latency: "Local LAN", sla: "99,99%", compliance: "Zéro sortie externe" },
      ],
      topoIngestTitle: "Données & Capteurs",
      topoIngestSub: "Ingestion chiffrée",
      topoAuditTitle: "RBAC & Audit",
      topoApiTitle: "API Entreprise",
      topoLatencySuffix: "Latence",
      specLatency: "Latence cible :",
      specSla: "SLA de disponibilité :",
      specPosture: "Conformité :",
      roiTag: "SIMULATEUR D'EFFICACITÉ",
      roiUsersSuffix: "Utilisateurs / Flux actifs",
      roiSliderAria: "Volume simulé d'équipe ou de flux",
      roiHoursLabel: "Heures économisées / mois (est.)",
      roiHoursUnit: "h",
      roiGainLabel: "Gain annuel estimé",
      modulesLabel: "ARCHITECTURE MODULAIRE",
      modulesTitle: "Modules principaux de la plateforme",
      modulesTabAria: "Modules de la plateforme",
      moduleChipPrefix: "MODULE",
      moduleReady: "Prêt pour la production",
      keyCapabilities: "Capacités clés",
      keyBenefitsTitle: "Avantages métier clés",
      integrationsTitle: "Intégrations écosystème",
      idealFitTitle: "Secteurs et usages idéaux",
      ecosystemLabel: "ÉCOSYSTÈME ROACS",
      relatedTitle: "Explorer les plateformes associées",
      allPlatforms: "Toutes les plateformes",
      explorePlatform: "Découvrir la plateforme",
      ctaTitlePrefix: "Prêt à déployer",
      ctaTitleSuffix: " ?",
      ctaSubtitle:
        "Planifiez une présentation technique avec notre équipe d'ingénierie pour examiner la sécurité, le déploiement VPC et vos intégrations sur mesure.",
      ctaButton: "Planifier une démo technique",
    },
    products: {
      "knowledge-ai": {
        name: "IA de Connaissances — Copilote RAG d'Entreprise",
        shortName: "IA de Connaissances",
        category: "IA Générative & RAG d'Entreprise",
        tagline: "LLM privé d'entreprise, recherche sémantique et Q&R sourcées",
        shortDescription:
          "Déployez un copilote IA privé et géré par permissions sur vos procédures, documents techniques, contrats et wikis avec citations vérifiables.",
        overview:
          "Roacs IA de Connaissances se connecte en toute sécurité à SharePoint, Google Drive, Confluence, Notion et vos bases SQL. Vos équipes obtiennent des réponses instantanées et sourcées sans exposer vos données sensibles à des modèles publics.",
        badge: "RAG d'Entreprise & LLM Privé",
        heroHeadline: "RAG D'ENTREPRISE PRIVÉ & IA DE CONNAISSANCES",
        heroSubtitle:
          "Transformez vos documents internes, procédures et bases de données en un assistant IA instantané, respectueux des droits d'accès et sourcé.",
        metrics: [
          { label: "Recherche", value: "Instantanée", detail: "Réponses sourcées sur vos documents" },
          { label: "Confidentialité des données", value: "100%", detail: "Déploiement VPC / sur site avec RBAC" },
          { label: "Fiabilité des réponses", value: "Sourcé", detail: "Liens directs vers chaque page source" },
        ],
        modules: [
          {
            id: "hybrid-rag-index",
            title: "Indexation Hybride Vectorielle & Mots-Clés",
            description:
              "Ingère PDF, DOCX, tableurs et wikis avec métadonnées fines et reclassement sémantique haute précision.",
            highlights: ["Ingestion multi-formats", "Synchronisation incrémentale", "Recherche haute précision"],
          },
          {
            id: "rbac-governance",
            title: "Contrôle d'Accès RBAC & Garde-Fous",
            description:
              "Applique les permissions documentaires afin que chaque collaborateur n'interroge que les fichiers autorisés.",
            highlights: ["Synchro SSO / Active Directory", "Masquage des données PII", "Journaux d'audit complets"],
          },
          {
            id: "verifiable-citations",
            title: "Citations en Ligne & Aperçus Sources",
            description:
              "Chaque réponse synthétisée renvoie directement aux paragraphes et numéros de page exacts pour vérification immédiate.",
            highlights: ["Liens profonds par page", "Garde-fous anti-hallucination", "Score de confiance"],
          },
          {
            id: "private-llm-gateway",
            title: "Passerelle LLM Privée & Modèles VPC",
            description:
              "Acheminez vos requêtes vers des modèles souverains ou hébergés en VPC privé sans aucune rétention externe.",
            highlights: ["Compatible GPU isolé", "Zéro rétention de données", "Télémétrie et quotas"],
          },
        ],
        keyBenefits: [
          "Aucun entraînement externe sur vos données propriétaires",
          "Réduit fortement le temps d'intégration et de recherche support",
          "Déployable sur votre cloud privé ou cluster GPU sur site",
        ],
        integrations: ["SharePoint & Google Drive", "Confluence & Notion", "Slack & Microsoft Teams", "PostgreSQL / API REST"],
        idealFor: ["Équipes Ingénierie & Ops", "Juridique & Conformité", "Support Client", "IT d'Entreprise"],
      },
      "ppe-detection": {
        name: "Système de Détection IA des EPI",
        shortName: "Détection EPI",
        category: "Sécurité par Vision IA",
        tagline: "Détection IA temps réel des casques, gilets, gants et zones",
        shortDescription:
          "Surveillance vidéo temps réel par vision par ordinateur pour détecter l'absence de casques, gilets, lunettes, gants et les intrusions en zones restreintes.",
        overview:
          "Roacs Détection EPI transforme vos caméras CCTV existantes en gardiens continus de la sécurité industrielle. Vérifiez automatiquement le port des casques, gilets haute visibilité, lunettes, gants, chaussures et le respect des zones de danger en temps réel.",
        badge: "Sécurité Industrielle par Vision IA",
        heroHeadline: "DÉTECTION IA DES EPI & SÉCURITÉ DES ZONES",
        heroSubtitle:
          "Détectez automatiquement l'absence de casques, gilets, gants et les entrées en zone dangereuse sur vos flux caméras en direct.",
        metrics: [
          { label: "Précision de détection", value: "99,1%", detail: "Inférence multi-classes casques et équipements" },
          { label: "Alertes Sécurité", value: "Temps Réel", detail: "Rappels de conformité en temps réel" },
          { label: "Latence d'inférence", value: "< 45ms", detail: "Prêt pour RTSP sur site & GPU edge" },
        ],
        modules: [
          {
            id: "multi-ppe-vision",
            title: "Vision IA Multi-Équipements EPI",
            description:
              "Vérifie simultanément casques, gilets haute visibilité, lunettes, gants, masques et harnais sous divers éclairages.",
            highlights: ["Détection casque & gilet", "Contrôle gants & lunettes", "Fiabilité faible luminosité"],
          },
          {
            id: "danger-zone-fencing",
            title: "Zones de Danger Virtuelles & Chariots",
            description:
              "Tracez des périmètres d'exclusion virtuels autour des machines lourdes et quais avec alertes de franchissement.",
            highlights: ["Règles de zones polygonales", "Distance homme-machine", "Plages horaires d'équipes"],
          },
          {
            id: "instant-supervisor-alerts",
            title: "Clips d'Alertes & Dispatch Instantané",
            description:
              "Déclenchez des alertes mobiles, tableau de bord, Teams ou sirènes avec captures floutées respectueuses de la vie privée.",
            highlights: ["Alertes sans délai", "Preuves par captures", "Création auto de tickets"],
          },
          {
            id: "compliance-analytics",
            title: "Tableaux de Bord de Conformité Site",
            description:
              "Suivez les taux de conformité par usine, équipe, sous-traitant et zone caméra pour cibler les briefings sécurité.",
            highlights: ["Tendances par zone", "Comparaison par équipe", "Synchro edge & cloud"],
          },
        ],
        keyBenefits: [
          "Fonctionne sur vos caméras IP RTSP existantes sans remplacer le matériel",
          "Préserve la confidentialité grâce à l'inférence locale et au floutage des visages",
          "Relie directement les alertes aux processus HSE et registres d'incidents",
        ],
        integrations: ["Caméras IP RTSP / ONVIF", "NVIDIA Jetson & GPU Edge", "ERP & Journaux d'incidents", "Teams / Slack / Webhooks"],
        idealFor: ["Usines & Lignes d'assemblage", "Chantiers BTP", "Ports & Plateformes logistiques", "Mines & Industrie lourde"],
      },
      accupose: {
        name: "Posture AI — Alignement & Posturologie Clinique",
        shortName: "Posture AI",
        category: "IA Bien-Être & Biomécanique",
        tagline: "Alignement guidé par IA et analyse posturale clinique",
        shortDescription:
          "Alignement postural par vision par ordinateur en temps réel, mesure des angles articulaires, séances guidées et suivi longitudinal.",
        overview:
          "Posture AI associe l'estimation squelettique par vision IA à un coaching intuitif de yoga et de rééducation. Studios, praticiens et cliniques reçoivent des corrections posturales en direct, des scores de symétrie et des analyses de mobilité multi-semaines.",
        badge: "Suite IA Yoga & Posture",
        heroHeadline: "PRÉCISION POSTURALE & BIOMÉCANIQUE PAR IA",
        heroSubtitle:
          "Transformez chaque séance de yoga ou de rééducation avec un retour d'alignement squelettique en direct et des mesures d'angles articulaires.",
        metrics: [
          { label: "Précision d'alignement", value: "98,2%", detail: "Suivi squelettique sur 33 points clés" },
          { label: "Vitesse d'évaluation", value: "+45%", detail: "Rapports biomécaniques automatisés" },
          { label: "Assiduité de pratique", value: "2,4x", detail: "Suivi visuel des progrès et séries" },
        ],
        modules: [
          {
            id: "real-time-pose-ai",
            title: "Alignement Postural IA en Temps Réel",
            description:
              "Détection caméra en direct des repères squelettiques mesurant colonne, épaules, hanches et genoux avec corrections douces.",
            highlights: ["Détection sous 30ms", "Guidage vocal & visuel", "Traitement local confidentiel"],
          },
          {
            id: "biomechanical-scoring",
            title: "Analyse de Symétrie & Souplesse",
            description:
              "Quantifie la stabilité du maintien, les gains d'amplitude articulaire et les déséquilibres posturaux.",
            highlights: ["Courbes d'angles articulaires", "Bilans de séance", "Comparaison côte à côte"],
          },
          {
            id: "guided-yoga-programs",
            title: "Parcours Adaptatifs de Mobilité",
            description:
              "Séquences progressives et routines de correction posturale adaptées au niveau de souplesse de chacun.",
            highlights: ["Éditeur de séquences", "Parcours récupération & mobilité", "Rythme respiratoire"],
          },
          {
            id: "studio-clinician-portal",
            title: "Portail Studios & Praticiens",
            description:
              "Gérez les profils membres, assignez des exercices à domicile et exportez des rapports posturaux chiffrés.",
            highlights: ["Confidentialité par rôle", "Historique de progression", "Accès multi-instructeurs"],
          },
        ],
        keyBenefits: [
          "Réduit les risques de blessure en pratique autonome grâce aux retours immédiats",
          "Traduit les coordonnées squelettiques complexes en indicateurs visuels clairs",
          "Permet aux studios et cliniques de développer l'accompagnement à distance",
        ],
        integrations: ["SDK Caméra WebRTC / Mobile", "Apple Health & Google Fit", "Profils Cloud Chiffrés"],
        idealFor: ["Studios de Yoga & Bien-être", "Cliniques de Kinésithérapie", "Ergonomie d'Entreprise", "Applications Fitness"],
      },
      "material-management": {
        name: "Gestion des Matériaux",
        shortName: "Gestion des Matériaux",
        category: "Chaîne Logistique & Stocks",
        tagline: "ERP cloud et plateforme d'inventaire industriel",
        shortDescription:
          "Contrôle multi-entrepôts des stocks, routage automatisé des commandes, logistique RFID/code-barres et fiches d'évaluation fournisseurs.",
        overview:
          "Conçue pour les usines à haut débit, entrepôts et groupes multi-sites. Unifiez la visibilité par emplacement, les circuits d'approbation d'achats, le suivi des délais fournisseurs et les seuils de réapprovisionnement prédictifs.",
        badge: "Suite Industrielle Phare",
        heroHeadline: "RÉVOLUTIONNEZ LA GESTION DES MATÉRIAUX",
        heroSubtitle:
          "Optimisez vos chaînes d'approvisionnement, suivez vos matières industrielles et pilotez vos opérations à la parcelle près en temps réel.",
        metrics: [
          { label: "Précision d'inventaire", value: "99,4%", detail: "Parité RFID & code-barres par bac" },
          { label: "Réduction des ruptures", value: "Proactive", detail: "Alertes prédictives de seuil minimum" },
          { label: "Vitesse d'achat", value: "3,2x", detail: "Validation multi-niveaux automatisée" },
        ],
        modules: [
          {
            id: "multi-warehouse",
            title: "Stock Multi-Entrepôts en Temps Réel",
            description:
              "Registre unifié entre plateformes régionales, ateliers de production et zones sous douane.",
            highlights: ["Traçabilité par bac & lot", "Bons de transfert inter-sites", "Synchro sous la seconde"],
          },
          {
            id: "approval-workflows",
            title: "Hiérarchies d'Approbation Automatisées",
            description:
              "Routage dynamique des bons de commande selon les plafonds budgétaires avec signature mobile et piste d'audit.",
            highlights: ["Contrôles budgétaires", "Escalades multi-niveaux", "Émission digitale de BC"],
          },
          {
            id: "rfid-gate-logistics",
            title: "Logistique Portique RFID & Code-Barres",
            description:
              "Vérification par terminaux mobiles et portiques lors des réceptions, expéditions et retours.",
            highlights: ["Rapprochement GRN sans erreur", "Impression d'étiquettes QR/RFID", "Alertes d'écart"],
          },
          {
            id: "vendor-scorecards",
            title: "Délais & Scoring Fournisseurs",
            description:
              "Suivi continu des livraisons à l'heure, taux de non-conformité et écarts tarifaires contractuels.",
            highlights: ["Scores de respect SLA", "Comparateur RFQ automatisé", "Alertes de révision tarifaire"],
          },
        ],
        keyBenefits: [
          "Supprime les rapprochements manuels sur tableurs entre sites",
          "Évite les arrêts de ligne grâce aux déclencheurs de stock de sécurité",
          "Conformité fiscale et piste d'audit financière prêtes à l'emploi",
        ],
        integrations: ["SAP / Tally ERP", "Terminaux Zebra & Honeywell", "API REST & Webhooks"],
        idealFor: ["Industrie manufacturière", "BTP & Ingénierie EPC", "Distribution & Logistique", "Santé & Approvisionnement"],
      },
      lms: {
        name: "Système de Gestion des Congés (LMS)",
        shortName: "Gestion des Congés (LMS)",
        category: "Opérations RH & Absences",
        tagline: "Politiques de congés automatisées, validations et suivi",
        shortDescription:
          "Fluidifiez les demandes de congés, circuits d'approbation multi-niveaux, règles d'acquisition, calendriers fériés et synchronisation paie.",
        overview:
          "Roacs LMS élimine les fils d'e-mails et les tableurs manuels. Paramétrez vos règles d'acquisition par statut ou agence, offrez aux managers un calendrier d'équipe en direct et synchronisez automatiquement la paie.",
        badge: "Cloud RH & Congés",
        heroHeadline: "GESTION INTELLIGENTE DES CONGÉS D'ENTREPRISE",
        heroSubtitle:
          "Automatisez demandes de congés, validations hiérarchiques multi-niveaux, soldes acquis et jours fériés régionaux dans toute votre organisation.",
        metrics: [
          { label: "Délai d'approbation", value: "< 2 h", detail: "Validation instantanée web, mobile et e-mail" },
          { label: "Conformité politiques", value: "100%", detail: "Acquisitions et reports automatisés" },
          { label: "Fiabilité synchro paie", value: "99,9%", detail: "Zéro erreur manuelle sur les soldes" },
        ],
        modules: [
          {
            id: "leave-policies-accruals",
            title: "Politiques & Acquisitions Sur Mesure",
            description:
              "Définissez congés payés, maladie, parentalité et RTT par service, rôle ou site avec report et indemnisation automatisés.",
            highlights: ["Jours fériés par agence", "Acquisitions mensuelles auto", "Règles de report annuel"],
          },
          {
            id: "multi-tier-approvals",
            title: "Circuits d'Approbation Multi-Niveaux",
            description:
              "Acheminez automatiquement les demandes vers managers et RH avec délégation d'absence et rappels SLA.",
            highlights: ["Validation en 1 clic", "Délégation de valideur", "Alertes de délai SLA"],
          },
          {
            id: "team-availability-calendar",
            title: "Calendrier d'Équipe & Conflits",
            description:
              "Prévenez les sous-effectifs grâce aux plannings partagés en direct et aux alertes de chevauchement avant validation.",
            highlights: ["Alertes de chevauchement", "Vue couverture service", "Visibilité des rotations"],
          },
          {
            id: "audit-payroll-exports",
            title: "Grand Livre d'Audit & Synchro Paie",
            description:
              "Conservez un historique immuable des soldes, absences non rémunérées et exports mensuels prêts pour la paie.",
            highlights: ["Calcul auto des retenues", "Historique auditable", "Exports CSV & API Paie"],
          },
        ],
        keyBenefits: [
          "Remplace les échanges d'e-mails dispersés par un portail libre-service clair",
          "Protège la continuité opérationnelle en signalant les absences simultanées",
          "Offre aux collaborateurs une visibilité en direct sur leurs soldes web et mobile",
        ],
        integrations: ["Pointage & Biométrie", "Flux Paie & ERP", "Microsoft Teams & Slack", "SSO / Active Directory"],
        idealFor: ["Entreprises Multi-Sites", "Sites Industriels", "ESN & Cabinets Conseil", "Santé & Hôtellerie"],
      },
      "asset-management": {
        name: "Gestion des Actifs d'Entreprise (EAM)",
        shortName: "Gestion des Actifs",
        category: "Immobilisations & Maintenance",
        tagline: "Suivi QR/RFID, maintenance préventive et amortissement",
        shortDescription:
          "Suivez machines industrielles, matériel IT, flottes de véhicules, plans de maintenance préventive et amortissements de bout en bout.",
        overview:
          "Gardez le contrôle total sur chaque actif physique et informatique de vos usines, bureaux et chantiers. Roacs EAM associe inventaires mobiles QR/RFID, ordres de maintenance préventive, alertes de garantie et plans d'amortissement comptables.",
        badge: "Contrôle IoT & Cycle de Vie",
        heroHeadline: "CONTRÔLE COMPLET DU CYCLE DE VIE DES ACTIFS",
        heroSubtitle:
          "Éliminez les actifs fantômes, réduisez les pannes imprévues et automatisez les interventions de maintenance sur tous vos sites.",
        metrics: [
          { label: "Arrêts imprévus", value: "Scheduled", detail: "Calendriers de maintenance préventive" },
          { label: "Temps d'audit", value: "5x Plus rapide", detail: "Inventaire physique mobile QR & RFID" },
          { label: "Récupération d'actifs", value: "99,1%", detail: "Chaîne de responsabilité nominative" },
        ],
        modules: [
          {
            id: "asset-registry",
            title: "Registre Unifié d'Actifs Fixes & IT",
            description:
              "Jumeau numérique pour chaque machine, serveur, véhicule et équipement, de l'acquisition jusqu'à la cession.",
            highlights: ["Suivi N° série & MAC", "Impression étiquettes QR/NFC", "Journaux d'affectation"],
          },
          {
            id: "preventive-maintenance",
            title: "Maintenance Préventive & Ordres",
            description:
              "Déclenchez les révisions récurrentes selon le calendrier, les heures moteur ou des seuils capteurs IoT.",
            highlights: ["App mobile technicien", "Consommation pièces détachées", "Chronos SLA de panne"],
          },
          {
            id: "depreciation-finance",
            title: "Amortissement & Valorisation Auto",
            description:
              "Calculs intégrés linéaire et dégressif alignés sur les exigences d'audit comptable et financier.",
            highlights: ["Imputation par centre de coût", "Journaux de sortie/rebut", "Suivi écarts CapEx"],
          },
          {
            id: "warranty-amc-radar",
            title: "Alertes Garanties, Contrats & Étalonnage",
            description:
              "Ne manquez plus aucun renouvellement de maintenance constructeur, assurance ou certificat d'étalonnage ISO.",
            highlights: ["Alertes à 60/30/7 jours", "Historique SLA vendeurs", "Coffre-fort justificatifs"],
          },
        ],
        keyBenefits: [
          "Évite les achats CapEx en double en révélant les équipements inutilisés",
          "Prolonge la durée de vie des machines critiques grâce au préventif",
          "Rapports d'inventaire physique prêts pour l'audit en quelques minutes",
        ],
        integrations: ["Lecteurs QR / RFID", "Capteurs IoT MQTT", "SAP / Zoho Books", "Active Directory"],
        idealFor: ["Usines & Sites Industriels", "IT & Data Centers", "Hôpitaux & Laboratoires", "Immobilier & Facilities"],
      },
      "doc-ocr-ai": {
        name: "Moteur IA Documents & OCR",
        shortName: "IA Documents & OCR",
        category: "Traitement Intelligent de Documents",
        tagline: "Extraction automatisée de factures, contrats et KYC",
        shortDescription:
          "Extrayez lignes d'articles, tableaux, signatures et taxes depuis vos PDF scannés, factures, bons de commande et pièces d'identité.",
        overview:
          "Roacs IA Documents & OCR supprime la saisie manuelle en finance, achats et conformité. Classez automatiquement les flux entrants, contrôlez les montants face aux bons de commande et injectez un JSON propre dans votre ERP.",
        badge: "IA Documentaire Intelligente",
        heroHeadline: "EXTRACTION DOCUMENTAIRE IA & OCR INTELLIGENT",
        heroSubtitle:
          "Convertissez PDF complexes, factures, connaissements et dossiers KYC en données structurées vérifiées en quelques secondes.",
        metrics: [
          { label: "Précision d'extraction", value: "99,2%", detail: "Vérification par vision et LLM" },
          { label: "Vitesse de traitement", value: "10x Plus rapide", detail: "Moins de 3s par document multi-pages" },
          { label: "Saisie manuelle évitée", value: "Automated", detail: "Validation auto selon score de confiance" },
        ],
        modules: [
          {
            id: "layout-ocr",
            title: "Extraction Tableaux & Multi-Pages",
            description:
              "Analysez fidèlement tableaux complexes, annotations manuscrites, tampons et factures multidevises.",
            highlights: ["Analyse sans gabarit fixe", "Rapprochement par ligne", "OCR manuscrit & tampons"],
          },
          {
            id: "hitl-review",
            title: "Routage de Confiance & Synchro ERP",
            description:
              "Validez automatiquement les documents fiables et orientez les cas limites vers une file de contrôle visuel.",
            highlights: ["Rapprochement 3 voies", "Contrôle par zones encadrées", "Export Webhook & ERP"],
          },
          {
            id: "kyc-contract-parsing",
            title: "IA Pièces KYC & Clauses Contractuelles",
            description:
              "Vérifiez pièces d'identité, attestations fiscales et contrats avec alertes d'expiration, signature et clauses à risque.",
            highlights: ["Lecture multi-alphabets", "Contrôle signatures & cachets", "Détection de clauses"],
          },
          {
            id: "duplicate-fraud-shield",
            title: "Détection Doublons & Contrôle Fiscal",
            description:
              "Repérez factures fournisseurs en double, erreurs de TVA et écarts de totaux avant mise en paiement.",
            highlights: ["Contrôle doublons par empreinte", "Validation taxes & totaux", "Piste d'audit immuable"],
          },
        ],
        keyBenefits: [
          "Traite de nouveaux formats fournisseurs sans configuration rigide de modèles",
          "Signale automatiquement doublons, écarts de taxes et références manquantes",
          "S'intègre à SAP, Tally, Zoho Books et vos API REST internes",
        ],
        integrations: ["Ingestion E-mail & S3", "SAP / Zoho / Tally", "Webhooks REST & GraphQL", "SSO / RBAC"],
        idealFor: ["Équipes Finance & Comptabilité", "Logistique & Douanes", "Banque & FinTech KYC", "Gestion Santé & Sinistres"],
      },
      "ai-agents": {
        name: "Studio d'Agents IA & Workflows",
        shortName: "Studio d'Agents IA",
        category: "Workflows IA Autonomes",
        tagline: "Agents autonomes multi-étapes pour le support et les opérations",
        shortDescription:
          "Orchestrez des agents IA connectés à vos outils pour trier les tickets, qualifier les prospects, mettre à jour le CRM et déclencher des validations.",
        overview:
          "Roacs Studio d'Agents IA permet aux entreprises de déployer des agents fiables et encadrés pour le support client, les ventes et le helpdesk IT — avec points de validation humaine et traçabilité complète.",
        badge: "Automatisation Agentique",
        heroHeadline: "AGENTS IA AUTONOMES POUR LES OPÉRATIONS",
        heroSubtitle:
          "Dépassez les simples chatbots grâce à des agents connectés à vos outils capables d'exécuter des workflows complets dans vos CRM et ERP.",
        metrics: [
          { label: "Résolution auto tickets", value: "Tier-1", detail: "Demandes support N1 et IT internes" },
          { label: "Temps de réponse SLA", value: "< 5s", detail: "Triage omnicanal 24/7" },
          { label: "Traçabilité", value: "100%", detail: "Traces complètes de chaque appel outil" },
        ],
        modules: [
          {
            id: "tool-orchestration",
            title: "Connecteurs API & Bases de Données",
            description:
              "Connectez les agents à vos API internes, suivi de commandes et files de tickets avec validation stricte de schémas.",
            highlights: ["Schémas d'outils typés", "Reprises & secours auto", "Limites de débit et budget"],
          },
          {
            id: "human-in-the-loop",
            title: "Portes d'Approbation & Escalade",
            description:
              "Exigez une validation humaine avant toute action sensible comme un remboursement, contrat ou modification de compte.",
            highlights: ["Validations Slack / Teams", "Escalade contextualisée", "Relecture de trace en direct"],
          },
          {
            id: "multi-agent-routing",
            title: "Planificateur Multi-Agents & Mémoire",
            description:
              "Coordonnez des agents spécialisés de triage, recherche et exécution avec mémoire cloisonnée et états déterministes.",
            highlights: ["Routage en graphe de tâches", "Mémoire de session isolée", "Garde-fous anti-boucle"],
          },
          {
            id: "agent-observability",
            title: "Suite d'Évaluation & Garde-Fous",
            description:
              "Surveillez en continu sécurité des prompts, précision des outils, coût des jetons et latence SLA.",
            highlights: ["Filtres PII & conformité", "Télémétrie coûts & jetons", "Tests de non-régression"],
          },
        ],
        keyBenefits: [
          "Automatise des tâches transverses répétitives sans scripts RPA fragiles",
          "Les garde-fous intégrés bloquent les actions non autorisées ou hors politique",
          "Observabilité complète sur chaque prompt, outil appelé et latence",
        ],
        integrations: ["Zendesk & Freshdesk", "Salesforce & HubSpot", "Slack & WhatsApp", "API Internes Sur Mesure"],
        idealFor: ["Centres de Support Client", "Services Desk IT", "Équipes Ventes & RevOps", "Opérations e-Commerce"],
      },
      "predictive-bi": {
        name: "Analytique Prédictive & BI",
        shortName: "BI Prédictive",
        category: "Décisionnel & Machine Learning",
        tagline: "Prévision de la demande, alertes d'anomalies et KPI",
        shortDescription:
          "Unifiez télémétrie ERP, CRM et IoT dans des modèles de prévision de la demande, détection d'attrition et tableaux de bord en langage naturel.",
        overview:
          "Roacs BI Prédictive transforme vos historiques opérationnels en décisions proactives. Posez vos questions en langage naturel, détectez tôt les dérives de marge ou de stock et simulez vos scénarios en temps réel.",
        badge: "Prévision ML & BI",
        heroHeadline: "ANALYTIQUE PRÉDICTIVE & INTELLIGENCE DÉCISIONNELLE",
        heroSubtitle:
          "Anticipez la demande, repérez les anomalies opérationnelles avant qu'elles n'affectent vos marges et interrogez vos KPI en langage naturel.",
        metrics: [
          { label: "Précision prévisionnelle", value: "ML-Driven", detail: "Modèles temporels ML de demande" },
          { label: "Détection d'anomalies", value: "Temps réel", detail: "Alertes automatisées de dérive KPI" },
          { label: "Vitesse de reporting", value: "Instantané", detail: "SQL et graphiques en langage naturel" },
        ],
        modules: [
          {
            id: "ml-forecasting",
            title: "Prévision de Demande & des Stocks",
            description:
              "Prédisez la demande par SKU, les pics saisonniers et la trésorerie grâce à des modèles d'ensemble temporels.",
            highlights: ["Modélisation saisonnière", "Simulations what-if", "Intervalles de confiance"],
          },
          {
            id: "nl-bi",
            title: "Copilote KPI en Langage Naturel",
            description:
              "Permettez aux dirigeants de poser leurs questions librement et d'obtenir des graphiques vérifiés sur vues SQL gouvernées.",
            highlights: ["Garde-fous Text-to-SQL", "Synthèses exécutives planifiées", "Alertes Slack / E-mail"],
          },
          {
            id: "anomaly-drift-radar",
            title: "Alertes Automatiques Marges & Churn",
            description:
              "Analysez en continu chiffre d'affaires, taux de défaut et rétention client pour détecter les signaux faibles.",
            highlights: ["Scoring d'attrition cohorte", "Exploration des causes racines", "Routage d'alertes seuils"],
          },
          {
            id: "governed-semantic-layer",
            title: "Couche Sémantique Gouvernée",
            description:
              "Standardisez les formules de KPI entre finance, ventes et opérations afin d'aligner toute l'entreprise sur une seule vérité.",
            highlights: ["Définitions KPI versionnées", "Sécurité par ligne", "Synchro multi-entrepôts"],
          },
        ],
        keyBenefits: [
          "Remplace les tableurs hebdomadaires figés par une visibilité prédictive en direct",
          "Alerte automatiquement les équipes dès qu'une marge, un stock ou un SLA dérive",
          "La couche sémantique garantit des indicateurs cohérents dans chaque service",
        ],
        integrations: ["BigQuery & Snowflake", "PostgreSQL & MySQL", "Flux SAP / ERP", "Synthèses Slack & E-mail"],
        idealFor: ["Chaîne Logistique & Retail", "SaaS & FinTech", "Opérations Industrielles", "Direction Générale"],
      },
    },
    materialManagement: {
      badge: "ERP INVENTAIRE & APPROVISIONNEMENT",
      titleLine1: "Gestion des Matériaux",
      titleLine2: "Tour de Contrôle Logistique",
      subtitle:
        "Télémétrie multi-entrepôts unifiée, vérification par portique RFID, circuits d'achat automatisés et réapprovisionnement prédictif.",
      exploreModulesBtn: "Explorer les 6 modules clés",
      glanceVal: "Live",
      glanceLabel: "Baisse des erreurs de réception",
      glanceSub: "Vérification automatisée par code-barres et RFID",
      subnavSections: {
        overview: "Aperçu",
        simulator: "Labo Logistique",
        modules: "6 Modules Clés",
        deploy: "Consultation Entreprise",
      },
      overviewLabel: "EXCELLENCE SUPPLY CHAIN",
      overviewTitle: "Conçu pour lever les goulets d'étranglement logistiques les plus critiques.",
      overviewBody:
        "Architecture modulaire permettant de déployer immédiatement le contrôle des stocks en temps réel et d'évoluer vers l'automatisation RFID, le scoring fournisseurs et les achats prédictifs.",
      kpis: [
        { val: "Barcode", name: "Taux d'erreur en réception", detail: "Contrôle quai par terminaux code-barres & RFID" },
        { val: "Lot-Level", name: "Fiabilité du registre stock", detail: "Traçabilité immuable par lot et audit" },
        { val: "Multi-Tier", name: "Validations BC plus rapides", detail: "Routage multi-niveaux automatisé" },
      ],
      labLabel: "LABO SUPPLY CHAIN",
      labTitle: "Simuler la synchronisation et le ROI",
      deployModes: [
        { id: "vpc", label: "Cloud Privé VPC", latency: "Low-Latency", sla: "99,98%", sync: "WebSockets Temps Réel" },
        { id: "hybrid", label: "Hybride Multi-Usines", latency: "Edge-to-Cloud", sla: "99,99%", sync: "Synchro Edge-to-Cloud" },
        { id: "onprem", label: "ERP Sur Site", latency: "Local LAN", sla: "99,99%", sync: "LAN Local / Isolé" },
      ],
      topoNodes: {
        ingestTitle: "RFID & Scanners",
        ingestSub: "Capture au quai",
        coreTitle: "Tour de Contrôle",
        auditTitle: "BC & Audit",
        auditSub: "Contrôle 3 voies",
        erpTitle: "SAP / Tally ERP",
        erpSyncSuffix: "Synchro",
      },
      specLatency: "Latence synchro :",
      specSla: "SLA disponibilité :",
      specTransport: "Transport :",
      roiTag: "ESTIMATEUR ROI INVENTAIRE",
      roiSkusLabel: "Références SKU actives gérées",
      roiHoursLabel: "Heures économisées / mois (est.)",
      roiHoursUnit: "h",
      roiSavingsLabel: "Économies annuelles estimées",
      modulesLabel: "MODULES ENTREPRISE",
      modulesTitle: "Six moteurs spécialisés pour la chaîne logistique",
      moduleReady: "Prêt pour l'entreprise",
      modules: [
        {
          id: "multi-warehouse",
          title: "Stock Multi-Entrepôts en Temps Réel",
          description:
            "Visibilité unifiée sur vos centres de distribution régionaux, ateliers et zones de transit à l'emplacement près.",
          highlights: [
            "Registre en direct par bac, allée et palette",
            "Ordres de transfert et réservations inter-sites",
            "Alertes temps réel de seuil bas et péremption",
          ],
        },
        {
          id: "approval-hierarchies",
          title: "Hiérarchies d'Approbation Automatisées",
          description:
            "Routage dynamique des bons de commande par seuils de montant avec validation mobile et signature numérique.",
          highlights: [
            "Règles d'escalade configurables par budget",
            "Validation dirigeant en un clic par e-mail ou mobile",
            "Rapprochement complet BC-BL-Facture à 3 voies",
          ],
        },
        {
          id: "vendor-scorecards",
          title: "Délais & Scoring Fournisseurs",
          description:
            "Suivi automatisé du taux de livraison à l'heure, de la volatilité des prix, des rebuts qualité et de la conformité.",
          highlights: [
            "Calcul automatique OTIF (On-Time In-Full)",
            "Analyse historique des écarts de prix unitaires",
            "Coffre documentaire SLA et conformité fournisseurs",
          ],
        },
        {
          id: "rfid-gate",
          title: "Logistique Portique Code-Barres & RFID",
          description:
            "Réception et expédition ultra-rapides par terminaux mobiles réduisant les erreurs d'entrée de 98 %.",
          highlights: [
            "Compatible terminaux Zebra & Honeywell",
            "Déclencheurs automatiques aux portiques RFID",
            "Journaux instantanés d'écarts avec photos",
          ],
        },
        {
          id: "audit-compliance",
          title: "Préparation Audit & Conformité",
          description:
            "Journaux transactionnels immuables, traçabilité des lots et rapports d'écarts automatisés pour l'audit financier.",
          highlights: [
            "Généalogie complète par lot et numéro de série",
            "Piste d'audit infalsifiable des actions utilisateurs",
            "Réconciliation automatisée ERP et grand livre",
          ],
        },
        {
          id: "smart-reorder",
          title: "Seuils de Réapprovisionnement Intelligents",
          description:
            "Calculs prédictifs des stocks minimums générant des demandes d'achat avant toute rupture.",
          highlights: [
            "Prévision saisonnière de la demande et des délais",
            "Brouillons de demandes de devis auto aux fournisseurs",
            "Optimisation dynamique des stocks de sécurité",
          ],
        },
      ],
      ctaTitle: "Prêt à moderniser la gestion de vos matériaux et stocks ?",
      ctaSubtitle:
        "Planifiez une démonstration technique personnalisée avec les architectes Roacs pour définir la meilleure option de déploiement.",
      ctaButton: "Demander une consultation",
    },
  },

  es: {
    catalog: {
      sectionTitle: "Nueve plataformas especializadas de software e IA",
      sectionSubtitle:
        "Generando valor empresarial en la intersección de los flujos operativos y la ingeniería moderna de IA.",
      exploreLabel: "Explorar",
      ctaHeading: "¿Necesitas un despliegue multipunto a medida?",
      ctaBody:
        "Habla con nuestros arquitectos de soluciones para configurar alojamiento cloud, integraciones ERP personalizadas o licenciamiento corporativo.",
      ctaButton: "Solicitar consultoría empresarial",
    },
    detailUi: {
      breadcrumbAria: "Ruta de navegación",
      breadcrumbRoot: "Productos",
      requestDemo: "Solicitar demo en vivo",
      exploreArchitecture: "Explorar arquitectura",
      subnavAria: "Secciones del producto",
      subnavOverview: "Resumen",
      subnavSimulator: "Laboratorio",
      subnavModules: "Módulos clave",
      subnavCapabilities: "Resultados y Stack",
      subnavRelated: "Otras plataformas",
      overviewLabel: "RESUMEN EJECUTIVO",
      labLabel: "LABORATORIO INTERACTIVO DE ARQUITECTURA",
      labTitle: "Simula despliegue e impacto",
      deployModeAria: "Modo de despliegue",
      deployModes: [
        { id: "vpc", label: "VPC Privada", latency: "Low-Latency", sla: "99,98%", compliance: "RBAC + Audit Logs" },
        { id: "hybrid", label: "Nube Híbrida", latency: "Multi-Region", sla: "99,99%", compliance: "Activo Multirregión" },
        { id: "onprem", label: "On-Premise Aislado", latency: "Local LAN", sla: "99,99%", compliance: "Cero salida externa" },
      ],
      topoIngestTitle: "Datos y Sensores",
      topoIngestSub: "Ingesta cifrada",
      topoAuditTitle: "RBAC y Auditoría",
      topoApiTitle: "API Empresarial",
      topoLatencySuffix: "Latencia",
      specLatency: "Latencia objetivo:",
      specSla: "SLA de disponibilidad:",
      specPosture: "Postura:",
      roiTag: "SIMULADOR DE EFICIENCIA",
      roiUsersSuffix: "Usuarios / Flujos activos",
      roiSliderAria: "Volumen simulado de equipo o flujos",
      roiHoursLabel: "Horas ahorradas / mes (est.)",
      roiHoursUnit: "h",
      roiGainLabel: "Valor anual estimado",
      modulesLabel: "ARQUITECTURA MODULAR",
      modulesTitle: "Módulos principales de la plataforma",
      modulesTabAria: "Módulos de la plataforma",
      moduleChipPrefix: "MÓDULO",
      moduleReady: "Listo para producción",
      keyCapabilities: "Capacidades clave",
      keyBenefitsTitle: "Beneficios clave de negocio",
      integrationsTitle: "Integraciones del ecosistema",
      idealFitTitle: "Despliegue ideal para",
      ecosystemLabel: "ECOSISTEMA ROACS",
      relatedTitle: "Explorar plataformas relacionadas",
      allPlatforms: "Todas las plataformas",
      explorePlatform: "Explorar plataforma",
      ctaTitlePrefix: "¿Listo para desplegar",
      ctaTitleSuffix: "?",
      ctaSubtitle:
        "Agenda un recorrido técnico con nuestro equipo de ingeniería para revisar seguridad, despliegue VPC e integraciones personalizadas.",
      ctaButton: "Programar demo técnica",
    },
    products: {
      "knowledge-ai": {
        name: "IA de Conocimiento — Copiloto RAG Empresarial",
        shortName: "IA de Conocimiento",
        category: "IA Generativa y RAG Empresarial",
        tagline: "LLM privado empresarial, búsqueda semántica y citas",
        shortDescription:
          "Despliega un copiloto de IA privado con control de permisos sobre tus manuales, documentación técnica, contratos y wikis con citas verificables.",
        overview:
          "Roacs IA de Conocimiento se conecta de forma segura a SharePoint, Google Drive, Confluence, Notion y bases SQL. Tus equipos obtienen respuestas instantáneas con citas exactas sin exponer datos confidenciales a modelos públicos.",
        badge: "RAG Empresarial y LLM Privado",
        heroHeadline: "RAG EMPRESARIAL PRIVADO E IA DE CONOCIMIENTO",
        heroSubtitle:
          "Convierte documentos internos, procedimientos y bases de datos dispersos en un asistente de IA instantáneo, con permisos por rol y citas completas.",
        metrics: [
          { label: "Búsqueda", value: "Instantánea", detail: "Respuestas con citas en documentos internos" },
          { label: "Privacidad de datos", value: "100%", detail: "Despliegue VPC / local con RBAC" },
          { label: "Respaldo de respuestas", value: "Citado", detail: "Enlaces a página exacta en cada respuesta" },
        ],
        modules: [
          {
            id: "hybrid-rag-index",
            title: "Indexación Híbrida Vectorial y Léxica",
            description:
              "Ingiere PDFs, DOCX, hojas de cálculo y wikis con metadatos por fragmento y reordenamiento semántico.",
            highlights: ["Ingesta multiformato", "Sincronización incremental", "Recuperación de alta precisión"],
          },
          {
            id: "rbac-governance",
            title: "Control de Acceso RBAC y Reglas",
            description:
              "Aplica permisos por documento para que cada usuario solo consulte registros autorizados.",
            highlights: ["Sincronización SSO / AD", "Enmascarado de datos PII", "Registros de auditoría"],
          },
          {
            id: "verifiable-citations",
            title: "Citas en Línea y Vistas Previas",
            description:
              "Cada respuesta generada enlaza directamente con los párrafos y páginas exactas del documento fuente.",
            highlights: ["Enlaces por número de página", "Control antialucinaciones", "Puntuación de confianza"],
          },
          {
            id: "private-llm-gateway",
            title: "Pasarela LLM Privada y VPC",
            description:
              "Enruta consultas entre modelos soberanos o en nube privada sin retención ni entrenamiento externo.",
            highlights: ["Listo para GPU local", "Cero retención de datos", "Telemetría y cuotas"],
          },
        ],
        keyBenefits: [
          "Cero entrenamiento externo con tus datos corporativos",
          "Reduce drásticamente los tiempos de incorporación y soporte",
          "Desplegable en nube privada o clúster GPU propio",
        ],
        integrations: ["SharePoint y Google Drive", "Confluence y Notion", "Slack y Microsoft Teams", "PostgreSQL / APIs REST"],
        idealFor: ["Equipos de Ingeniería y Ops", "Legal y Cumplimiento", "Soporte al Cliente", "TI Empresarial"],
      },
      "ppe-detection": {
        name: "Sistema de Detección de EPP con IA",
        shortName: "Detección de EPP",
        category: "Seguridad Industrial con Visión IA",
        tagline: "IA en tiempo real para cascos, chalecos, guantes y zonas",
        shortDescription:
          "Supervisión por visión por computadora en tiempo real sobre cámaras de planta para detectar falta de cascos, chalecos, gafas, guantes e intrusiones.",
        overview:
          "Roacs Detección de EPP transforma tus cámaras CCTV existentes en guardianes continuos de seguridad laboral. Verifica automáticamente cascos, chalecos de alta visibilidad, gafas, guantes, botas y zonas restringidas en tiempo real.",
        badge: "Seguridad con Visión IA",
        heroHeadline: "DETECCIÓN DE EPP CON IA Y ZONAS SEGURAS",
        heroSubtitle:
          "Detecta automáticamente la falta de cascos, chalecos, guantes y accesos a zonas peligrosas en cámaras en vivo con alertas inmediatas.",
        metrics: [
          { label: "Precisión de detección", value: "99,1%", detail: "Inferencia multiclase de cascos y equipo" },
          { label: "Alertas EPP", value: "Tiempo Real", detail: "Avisos de cumplimiento en planta y accesos" },
          { label: "Latencia de inferencia", value: "< 45ms", detail: "Listo para RTSP local y GPU edge" },
        ],
        modules: [
          {
            id: "multi-ppe-vision",
            title: "Visión IA Multiequipo de EPP",
            description:
              "Verifica simultáneamente cascos, chalecos, gafas de seguridad, guantes, mascarillas y arneses en diversas condiciones de luz.",
            highlights: ["Detección casco y chaleco", "Control de guantes y gafas", "Robustez con baja luz"],
          },
          {
            id: "danger-zone-fencing",
            title: "Zonas de Peligro Virtuales y Montacargas",
            description:
              "Dibuja perímetros virtuales de exclusión alrededor de maquinaria pesada y muelles de carga con alertas al instante.",
            highlights: ["Reglas poligonales de zona", "Distancia persona-máquina", "Reglas por turno"],
          },
          {
            id: "instant-supervisor-alerts",
            title: "Clips de Infracción y Despacho en Vivo",
            description:
              "Envía notificaciones inmediatas a móviles, panel, Teams/WhatsApp o sirenas con capturas difuminadas para privacidad.",
            highlights: ["Alertas sin retraso", "Evidencia con capturas", "Sincronización de incidentes"],
          },
          {
            id: "compliance-analytics",
            title: "Paneles de Cumplimiento por Planta",
            description:
              "Analiza tasas de cumplimiento por planta, turno, contratista y cámara para orientar las charlas de seguridad.",
            highlights: ["Tendencias por zona", "Comparativa de turnos", "Sincronización edge y nube"],
          },
        ],
        keyBenefits: [
          "Funciona con tus cámaras IP RTSP actuales sin reemplazar hardware costoso",
          "Protege la privacidad laboral con procesamiento local y difuminado facial opcional",
          "Conecta los eventos directamente con flujos de seguridad y reportes de incidentes",
        ],
        integrations: ["Cámaras IP RTSP / ONVIF", "NVIDIA Jetson y GPU Edge", "ERP y Registro de Incidentes", "Teams / Slack / Webhooks"],
        idealFor: ["Fábricas y Líneas de Ensamble", "Obras de Construcción", "Puertos y Patios Logísticos", "Minería e Industria Pesada"],
      },
      accupose: {
        name: "Posture AI — Postura Clínica y Alineación",
        shortName: "Posture AI",
        category: "IA de Bienestar y Biomecánica",
        tagline: "Alineación con IA y análisis postural clínico",
        shortDescription:
          "Alineación postural en tiempo real por visión por computadora, seguimiento biomecánico de ángulos articulares, rutinas guiadas y evolución clínica.",
        overview:
          "Posture AI combina estimación esquelética por visión con acompañamiento intuitivo de yoga y rehabilitación física. Instructores, estudios y clínicas de fisioterapia obtienen correcciones instantáneas, índices de simetría y métricas de movilidad.",
        badge: "Suite IA de Yoga y Postura",
        heroHeadline: "PRECISIÓN POSTURAL Y YOGA CON IA",
        heroSubtitle:
          "Transforma cada práctica de yoga o rehabilitación con retroalimentación esquelética en tiempo real, telemetría articular y flujos guiados.",
        metrics: [
          { label: "Precisión de alineación", value: "98,2%", detail: "Seguimiento esquelético de 33 puntos" },
          { label: "Velocidad de evaluación", value: "Automatizado", detail: "Informes biomecánicos automatizados" },
          { label: "Adherencia a la práctica", value: "2,4x", detail: "Progreso visual y rachas posturales" },
        ],
        modules: [
          {
            id: "real-time-pose-ai",
            title: "Alineación Postural IA en Tiempo Real",
            description:
              "Detección de puntos esqueléticos por cámara midiendo columna, hombros, cadera y rodillas con indicaciones suaves.",
            highlights: ["Detección bajo 30ms", "Guía por voz y visual", "Procesamiento local privado"],
          },
          {
            id: "biomechanical-scoring",
            title: "Analítica de Simetría y Flexibilidad",
            description:
              "Cuantifica estabilidad de postura, mejoras en rango de movimiento y tendencias de desequilibrio postural.",
            highlights: ["Gráficos de ángulos", "Tarjetas por sesión", "Comparativa lado a lado"],
          },
          {
            id: "guided-yoga-programs",
            title: "Flujos Adaptativos de Movilidad",
            description:
              "Secuencias de nivel inicial a avanzado y rutinas correctivas adaptadas a la flexibilidad de cada persona.",
            highlights: ["Constructor de secuencias", "Rutas de recuperación", "Guía de respiración"],
          },
          {
            id: "studio-clinician-portal",
            title: "Portal para Estudios y Clínicas",
            description:
              "Gestiona perfiles, asigna planes de práctica en casa y exporta informes posturales cifrados.",
            highlights: ["Privacidad por rol", "Historial de progreso", "Acceso multi-instructor"],
          },
        ],
        keyBenefits: [
          "Reduce el riesgo de lesiones en práctica individual con corrección inmediata",
          "Convierte coordenadas esqueléticas complejas en métricas visuales claras",
          "Permite a estudios y clínicas escalar el seguimiento guiado a distancia",
        ],
        integrations: ["SDK Cámara WebRTC / Móvil", "Apple Health y Google Fit", "Perfiles Cifrados en Nube"],
        idealFor: ["Estudios de Yoga y Bienestar", "Clínicas de Fisioterapia", "Ergonomía Corporativa", "Apps de Fitness Digital"],
      },
      "material-management": {
        name: "Gestión de Materiales",
        shortName: "Gestión de Materiales",
        category: "Cadena de Suministro y Logística",
        tagline: "ERP en la nube e inventario industrial",
        shortDescription:
          "Control de inventario multialmacén, flujo automatizado de órdenes de compra, logística RFID/código de barras y evaluación de proveedores.",
        overview:
          "Diseñado para plantas manufactureras de alto volumen, almacenes y empresas multisede. Unifica visibilidad por ubicación, aprobaciones de compra basadas en reglas, tiempos de entrega de proveedores y reposición predictiva.",
        badge: "Suite Industrial Insignia",
        heroHeadline: "REVOLUCIONA LA GESTIÓN DE MATERIALES",
        heroSubtitle:
          "Optimiza cadenas de suministro globales, rastrea materiales industriales y escala operaciones con visibilidad por ubicación en tiempo real.",
        metrics: [
          { label: "Precisión de inventario", value: "99,4%", detail: "Control RFID y código de barras por ubicación" },
          { label: "Reducción de quiebres", value: "Proactive", detail: "Alertas predictivas de stock mínimo" },
          { label: "Velocidad de compras", value: "3,2x", detail: "Aprobación multinivel automatizada" },
        ],
        modules: [
          {
            id: "multi-warehouse",
            title: "Stock Multialmacén en Tiempo Real",
            description:
              "Libro mayor de inventario unificado entre centros de distribución, líneas de producción y almacenes.",
            highlights: ["Trazabilidad por lote y ubicación", "Transferencias entre sedes", "Sincronización subsegundo"],
          },
          {
            id: "approval-workflows",
            title: "Jerarquías de Aprobación Automatizadas",
            description:
              "Enrutamiento dinámico de órdenes de compra por límites de gasto con firma móvil y auditoría completa.",
            highlights: ["Límites presupuestarios", "Escalamiento multinivel", "Emisión digital de OC"],
          },
          {
            id: "rfid-gate-logistics",
            title: "Logística de Puerta RFID y Códigos",
            description:
              "Verificación con lectores portátiles y arcos para recepciones, despachos y devoluciones sin errores.",
            highlights: ["Cotejo automático GRN", "Impresión de etiquetas QR/RFID", "Alertas de discrepancia"],
          },
          {
            id: "vendor-scorecards",
            title: "Evaluación y Tiempos de Proveedores",
            description:
              "Seguimiento continuo de entregas a tiempo, tasas de rechazo y variaciones de precios contractuales.",
            highlights: ["Métricas de cumplimiento SLA", "Comparativa automatizada RFQ", "Alertas de tarifa"],
          },
        ],
        keyBenefits: [
          "Elimina conciliaciones manuales en hojas de cálculo entre plantas",
          "Evita paradas de producción con alertas automáticas de stock de seguridad",
          "Listo para auditorías fiscales y financieras desde el primer día",
        ],
        integrations: ["SAP / Tally ERP", "Escáneres Zebra y Honeywell", "APIs REST y Webhooks"],
        idealFor: ["Manufactura", "Construcción e Ingeniería EPC", "Distribución y Logística", "Suministro Sanitario"],
      },
      lms: {
        name: "Sistema de Gestión de Permisos (LMS)",
        shortName: "Gestión de Permisos (LMS)",
        category: "Operaciones de Personal y Ausencias",
        tagline: "Políticas de ausencias, aprobaciones y seguimiento",
        shortDescription:
          "Agiliza solicitudes de vacaciones y permisos, aprobaciones multinivel, reglas de devengo, calendarios festivos y sincronización con nómina.",
        overview:
          "Roacs LMS elimina cadenas interminables de correos y hojas de cálculo manuales. Configura reglas de devengo por sede o categoría, ofrece calendarios de disponibilidad en vivo a los responsables y sincroniza la nómina al 100 %.",
        badge: "Nube Empresarial de Ausencias",
        heroHeadline: "GESTIÓN INTELIGENTE DE PERMISOS Y AUSENCIAS",
        heroSubtitle:
          "Automatiza solicitudes de permisos, aprobaciones jerárquicas multinivel, saldos acumulados y calendarios festivos por sucursal.",
        metrics: [
          { label: "Tiempo de aprobación", value: "< 2 h", detail: "Firmas al instante desde web, móvil y correo" },
          { label: "Cumplimiento de políticas", value: "100%", detail: "Devengos y traspasos automatizados" },
          { label: "Precisión con nómina", value: "99,9%", detail: "Cero errores manuales de saldos o faltas" },
        ],
        modules: [
          {
            id: "leave-policies-accruals",
            title: "Políticas y Devengos Personalizados",
            description:
              "Define permisos por vacaciones, enfermedad, maternidad o compensatorios por sede o puesto con traspaso automático.",
            highlights: ["Festivos por sucursal", "Devengo mensual automático", "Reglas de cierre anual"],
          },
          {
            id: "multi-tier-approvals",
            title: "Flujos de Aprobación Multinivel",
            description:
              "Enruta solicitudes automáticamente a responsables y RR. HH. con delegados suplentes y recordatorios SLA.",
            highlights: ["Aprobar o rechazar en 1 clic", "Reglas de delegación", "Alertas de escalamiento"],
          },
          {
            id: "team-availability-calendar",
            title: "Calendario de Equipo y Conflictos",
            description:
              "Evita vacíos operativos con calendarios compartidos en vivo y avisos de solapamiento antes de aprobar.",
            highlights: ["Alertas de solapamiento", "Vista de cobertura por área", "Visibilidad de turnos"],
          },
          {
            id: "audit-payroll-exports",
            title: "Libro de Auditoría y Nómina",
            description:
              "Mantén un historial inmutable de saldos, descuentos por ausencia y exportaciones listas para el cierre mensual.",
            highlights: ["Cálculo automático de descuentos", "Historial auditable", "Exportación CSV y API"],
          },
        ],
        keyBenefits: [
          "Sustituye correos dispersos y planillas manuales por autoservicio transparente",
          "Protege la continuidad operativa al detectar ausencias simultáneas antes de aprobar",
          "Brinda visibilidad de saldos en tiempo real desde web y aplicación móvil",
        ],
        integrations: ["Asistencia y Biometría", "Nómina y ERP", "Microsoft Teams y Slack", "SSO / Active Directory"],
        idealFor: ["Empresas Multisede", "Plantas Industriales", "Consultoras y TI", "Salud y Hostelería"],
      },
      "asset-management": {
        name: "Gestión de Activos Empresariales (EAM)",
        shortName: "Gestión de Activos",
        category: "Activos Fijos y Mantenimiento",
        tagline: "Seguimiento QR/RFID, mantenimiento y depreciación",
        shortDescription:
          "Controla maquinaria de alto valor, equipos de TI, flotas, planes de mantenimiento preventivo y depreciación automatizada de principio a fin.",
        overview:
          "Obtén control total sobre cada activo físico y tecnológico en plantas, oficinas y campo. Roacs EAM combina auditorías móviles QR/RFID con órdenes de mantenimiento preventivo, alertas de garantía y libros contables de depreciación.",
        badge: "Control IoT y Ciclo de Vida",
        heroHeadline: "CONTROL INTEGRAL DEL CICLO DE VIDA DE ACTIVOS",
        heroSubtitle:
          "Elimina activos fantasma, reduce paradas imprevistas de maquinaria y automatiza órdenes de mantenimiento en todas tus sedes.",
        metrics: [
          { label: "Paradas no planificadas", value: "Scheduled", detail: "Calendarios de mantenimiento preventivo" },
          { label: "Tiempo de auditoría", value: "5x Más rápido", detail: "Verificación física móvil QR y RFID" },
          { label: "Recuperación de activos", value: "99,1%", detail: "Registro de cadena de custodia" },
        ],
        modules: [
          {
            id: "asset-registry",
            title: "Registro Unificado de Activos Fijos y TI",
            description:
              "Gemelo digital para cada máquina, servidor, vehículo y mobiliario desde su compra hasta su baja.",
            highlights: ["Control de serie y MAC", "Etiquetas QR/NFC", "Historial de custodios"],
          },
          {
            id: "preventive-maintenance",
            title: "Mantenimiento Preventivo y Órdenes",
            description:
              "Programa revisiones periódicas por fechas, horas de uso o umbrales de sensores IoT.",
            highlights: ["App móvil para técnicos", "Consumo de repuestos", "Tiempos SLA de averías"],
          },
          {
            id: "depreciation-finance",
            title: "Depreciación y Valoración Automática",
            description:
              "Cálculos integrados de depreciación lineal y acelerada alineados con auditorías financieras.",
            highlights: ["Centros de costo", "Actas de baja y retiro", "Control de CapEx"],
          },
          {
            id: "warranty-amc-radar",
            title: "Alertas de Garantía, Contratos y Calibración",
            description:
              "No pierdas nunca una renovación de contrato de mantenimiento, póliza o certificado de calibración ISO.",
            highlights: ["Avisos a 60/30/7 días", "Historial SLA de proveedores", "Archivo de reclamos"],
          },
        ],
        keyBenefits: [
          "Evita compras CapEx duplicadas al detectar activos ociosos entre sedes",
          "Prolonga la vida útil de maquinaria crítica con mantenimiento a tiempo",
          "Informes de inventario físico listos para auditoría en minutos",
        ],
        integrations: ["Escáneres QR / RFID", "Sensores IoT MQTT", "SAP / Zoho Books", "Active Directory"],
        idealFor: ["Fábricas y Plantas", "Centros de Datos y TI", "Hospitales y Laboratorios", "Inmobiliaria e Instalaciones"],
      },
      "doc-ocr-ai": {
        name: "Motor IA Documental y OCR",
        shortName: "IA Documental y OCR",
        category: "Procesamiento Inteligente de Documentos",
        tagline: "Extracción automatizada de facturas, contratos y KYC",
        shortDescription:
          "Extrae partidas, tablas, firmas e impuestos desde PDFs escaneados, facturas, órdenes de compra e identificaciones con validación asistida.",
        overview:
          "Roacs IA Documental y OCR elimina la captura manual en finanzas, compras y altas de clientes. Clasifica documentos entrantes, valida totales contra órdenes de compra y envía JSON limpio directo a tu ERP.",
        badge: "IA Documental Inteligente",
        heroHeadline: "EXTRACCIÓN DOCUMENTAL IA Y OCR INTELIGENTE",
        heroSubtitle:
          "Convierte PDFs complejos, facturas, conocimientos de embarque y formularios KYC en datos estructurados listos para tu ERP en segundos.",
        metrics: [
          { label: "Precisión de extracción", value: "99,2%", detail: "Visión de diseño y verificación LLM" },
          { label: "Velocidad de proceso", value: "10x Más rápido", detail: "Menos de 3s por documento multipágina" },
          { label: "Reducción captura manual", value: "Automated", detail: "Autoaprobación por nivel de confianza" },
        ],
        modules: [
          {
            id: "layout-ocr",
            title: "Extracción de Tablas y Multipágina",
            description:
              "Interpreta con precisión tablas de líneas detalladas, notas manuscritas, sellos y facturas multidivisa.",
            highlights: ["Lectura sin plantillas rígidas", "Cotejo por línea", "OCR manuscrito y sellos"],
          },
          {
            id: "hitl-review",
            title: "Enrutamiento por Confianza y ERP",
            description:
              "Aprueba automáticamente documentos de alta confianza y envía casos dudosos a revisión visual lado a lado.",
            highlights: ["Validación 3 vías OC", "Auditoría por recuadros", "Exportación Webhook y ERP"],
          },
          {
            id: "kyc-contract-parsing",
            title: "IA para Identidad KYC y Contratos",
            description:
              "Verifica identificaciones, constancias fiscales y contratos con alertas de vigencia, firmas y cláusulas de riesgo.",
            highlights: ["Lectura multialfabeto", "Verificación de firmas y sellos", "Detección de cláusulas"],
          },
          {
            id: "duplicate-fraud-shield",
            title: "Control de Duplicados e Impuestos",
            description:
              "Detecta facturas repetidas, discrepancias de IVA/impuestos y diferencias de totales antes del pago.",
            highlights: ["Detección por huella hash", "Validación de impuestos", "Pista de auditoría inmutable"],
          },
        ],
        keyBenefits: [
          "Funciona con formatos nuevos de proveedores sin plantillas rígidas",
          "Detecta automáticamente facturas duplicadas, errores fiscales y órdenes faltantes",
          "Se integra con SAP, Tally, Zoho Books y endpoints REST propios",
        ],
        integrations: ["Ingesta Email y S3", "SAP / Zoho / Tally", "Webhooks REST y GraphQL", "SSO / RBAC"],
        idealFor: ["Equipos Financieros y AP", "Logística y Aduanas", "Banca y FinTech KYC", "Reclamaciones de Salud"],
      },
      "ai-agents": {
        name: "Estudio de Agentes IA y Flujos",
        shortName: "Estudio de Agentes IA",
        category: "Flujos Autónomos de IA",
        tagline: "Agentes autónomos de varios pasos para soporte y ops",
        shortDescription:
          "Orquesta agentes de IA con herramientas para clasificar tickets, calificar leads, actualizar registros CRM y ejecutar aprobaciones de negocio.",
        overview:
          "Roacs Estudio de Agentes IA permite desplegar agentes fiables y gobernados para atención al cliente, ventas y mesas de ayuda TI — con puntos de aprobación humana y trazas completas de ejecución.",
        badge: "Automatización Agéntica",
        heroHeadline: "AGENTES DE IA AUTÓNOMOS PARA OPERACIONES",
        heroSubtitle:
          "Ve más allá de los chatbots básicos con agentes conectados a tus herramientas que ejecutan flujos complejos en CRM, ERP y soporte.",
        metrics: [
          { label: "Resolución automática", value: "Tier-1", detail: "Solicitudes soporte N1 y TI internas" },
          { label: "SLA de respuesta", value: "< 5s", detail: "Clasificación omnicanal 24/7" },
          { label: "Trazabilidad", value: "100%", detail: "Registro paso a paso de cada llamada" },
        ],
        modules: [
          {
            id: "tool-orchestration",
            title: "Conectores API y Bases de Datos",
            description:
              "Conecta agentes a APIs internas, consulta de pedidos y colas de tickets con validación estricta de esquemas.",
            highlights: ["Esquemas tipados", "Reintentos y respaldo", "Límites de tasa y presupuesto"],
          },
          {
            id: "human-in-the-loop",
            title: "Puertas de Aprobación y Escalamiento",
            description:
              "Exige validación humana antes de acciones de alto impacto como reembolsos, cambios de contrato o cuenta.",
            highlights: ["Aprobaciones en Slack / Teams", "Escalamiento con contexto", "Repetición de traza en vivo"],
          },
          {
            id: "multi-agent-routing",
            title: "Planificador Multiagente y Memoria",
            description:
              "Coordina agentes especializados de clasificación, consulta y ejecución con memoria acotada y estado determinista.",
            highlights: ["Grafos de tareas", "Memoria de sesión aislada", "Protección contra bucles"],
          },
          {
            id: "agent-observability",
            title: "Suite de Evaluación y Guardrails",
            description:
              "Supervisa de forma continua seguridad de prompts, precisión de herramientas, costo de tokens y latencia SLA.",
            highlights: ["Filtros PII y políticas", "Telemetría de costo y tokens", "Pruebas de regresión"],
          },
        ],
        keyBenefits: [
          "Automatiza tareas transversales repetitivas sin frágiles scripts RPA",
          "Las barreras integradas evitan acciones no autorizadas o fuera de política",
          "Observabilidad total sobre cada prompt, herramienta y métrica de latencia",
        ],
        integrations: ["Zendesk y Freshdesk", "Salesforce y HubSpot", "Slack y WhatsApp", "APIs Internas a Medida"],
        idealFor: ["Centros de Soporte", "Mesas de Ayuda TI", "Ventas y RevOps", "Operaciones eCommerce"],
      },
      "predictive-bi": {
        name: "Analítica Predictiva y BI",
        shortName: "BI Predictiva",
        category: "Inteligencia de Decisiones y ML",
        tagline: "Pronóstico de demanda, alertas y métricas KPI",
        shortDescription:
          "Unifica telemetría ERP, CRM e IoT en pronósticos de demanda con ML, predicción de abandono y tableros ejecutivos en lenguaje natural.",
        overview:
          "Roacs BI Predictiva transforma datos históricos en decisiones anticipadas. Haz preguntas en lenguaje natural, detecta anomalías de ingresos o suministro a tiempo y simula escenarios en tiempo real.",
        badge: "Pronóstico ML y BI",
        heroHeadline: "ANALÍTICA PREDICTIVA E INTELIGENCIA DE DECISIONES",
        heroSubtitle:
          "Pronostica la demanda, detecta anomalías antes de que afecten los márgenes y consulta KPIs en vivo en lenguaje natural.",
        metrics: [
          { label: "Precisión de pronóstico", value: "ML-Driven", detail: "Modelos temporales ML de demanda" },
          { label: "Detección de anomalías", value: "Tiempo real", detail: "Alertas automáticas de desvío KPI" },
          { label: "Velocidad de reporte", value: "Instantáneo", detail: "SQL y gráficos en lenguaje natural" },
        ],
        modules: [
          {
            id: "ml-forecasting",
            title: "Pronóstico de Demanda e Inventario",
            description:
              "Predice demanda por SKU, picos estacionales y flujo de caja con modelos combinados de series temporales.",
            highlights: ["Modelado estacional", "Simulaciones what-if", "Intervalos de confianza"],
          },
          {
            id: "nl-bi",
            title: "Copiloto de KPI en Lenguaje Natural",
            description:
              "Permite a la dirección formular preguntas y recibir gráficos verificados desde vistas SQL gobernadas.",
            highlights: ["Text-to-SQL seguro", "Resúmenes ejecutivos programados", "Alertas Slack / Email"],
          },
          {
            id: "anomaly-drift-radar",
            title: "Alertas de Margen y Abandono",
            description:
              "Analiza ingresos, tasas de defectos y retención de clientes para detectar señales tempranas de riesgo.",
            highlights: ["Scoring de churn por cohorte", "Análisis de causa raíz", "Enrutamiento por umbrales"],
          },
          {
            id: "governed-semantic-layer",
            title: "Capa Semántica de Métricas Gobernada",
            description:
              "Estandariza fórmulas de KPI entre finanzas, ventas y operaciones para garantizar una única fuente de verdad.",
            highlights: ["KPIs versionados", "Seguridad por fila", "Sincronización multialmacén"],
          },
        ],
        keyBenefits: [
          "Sustituye hojas semanales estáticas por visibilidad predictiva en vivo",
          "Alerta automáticamente cuando se desvían márgenes, stock o SLAs",
          "La capa semántica asegura definiciones consistentes en toda la empresa",
        ],
        integrations: ["BigQuery y Snowflake", "PostgreSQL y MySQL", "Flujos SAP / ERP", "Resúmenes Slack y Email"],
        idealFor: ["Cadena de Suministro y Retail", "SaaS y FinTech", "Operaciones Industriales", "Dirección Ejecutiva"],
      },
    },
    materialManagement: {
      badge: "ERP DE INVENTARIO Y SUMINISTROS",
      titleLine1: "Gestión de Materiales",
      titleLine2: "Torre de Control Logístico",
      subtitle:
        "Telemetría de stock multialmacén unificada, verificación en puerta RFID, jerarquías de compra automatizadas y reposición predictiva.",
      exploreModulesBtn: "Explorar 6 módulos clave",
      glanceVal: "Live",
      glanceLabel: "Reducción de errores de ingreso",
      glanceSub: "Verificación automatizada por código de barras y RFID",
      subnavSections: {
        overview: "Resumen",
        simulator: "Laboratorio",
        modules: "6 Módulos Clave",
        deploy: "Consultoría Empresarial",
      },
      overviewLabel: "EXCELENCIA EN CADENA DE SUMINISTRO",
      overviewTitle: "Diseñado para resolver los cuellos de botella logísticos más exigentes.",
      overviewBody:
        "Construido de forma modular para desplegar control de stock en tiempo real de inmediato y escalar hacia automatización RFID, evaluación de proveedores y compras predictivas.",
      kpis: [
        { val: "Barcode", name: "Tasa de error en recepción", detail: "Verificación en muelle con códigos de barras y RFID" },
        { val: "Lot-Level", name: "Precisión del libro de stock", detail: "Trazabilidad inmutable por lote para auditoría" },
        { val: "Multi-Tier", name: "Aprobación más rápida de OC", detail: "Enrutamiento multinivel automatizado" },
      ],
      labLabel: "LABORATORIO LOGÍSTICO",
      labTitle: "Simula sincronización de almacén y ROI",
      deployModes: [
        { id: "vpc", label: "Nube Privada VPC", latency: "Low-Latency", sla: "99,98%", sync: "WebSockets en Tiempo Real" },
        { id: "hybrid", label: "Híbrido Multiplanta", latency: "Edge-to-Cloud", sla: "99,99%", sync: "Sincronización Edge-to-Cloud" },
        { id: "onprem", label: "ERP On-Premise", latency: "Local LAN", sla: "99,99%", sync: "LAN Local / Aislado" },
      ],
      topoNodes: {
        ingestTitle: "RFID y Escáneres",
        ingestSub: "Captura en muelle",
        coreTitle: "Torre de Control",
        auditTitle: "OC y Auditoría",
        auditSub: "Cotejo 3 vías",
        erpTitle: "SAP / Tally ERP",
        erpSyncSuffix: "Sincronía",
      },
      specLatency: "Latencia de sincronía:",
      specSla: "SLA de disponibilidad:",
      specTransport: "Transporte:",
      roiTag: "ESTIMADOR DE ROI DE INVENTARIO",
      roiSkusLabel: "SKUs activos gestionados",
      roiHoursLabel: "Horas ahorradas / mes (est.)",
      roiHoursUnit: "h",
      roiSavingsLabel: "Ahorro anual estimado",
      modulesLabel: "MÓDULOS EMPRESARIALES",
      modulesTitle: "Seis motores especializados para la cadena de suministro",
      moduleReady: "Listo para empresa",
      modules: [
        {
          id: "multi-warehouse",
          title: "Stock Multialmacén en Tiempo Real",
          description:
            "Visibilidad unificada entre centros de distribución regionales, líneas de producción y zonas de tránsito al nivel de ubicación.",
          highlights: [
            "Registro en vivo por estante, pasillo y palé",
            "Órdenes de transferencia y reservas entre sedes",
            "Alertas en tiempo real de stock bajo y caducidad",
          ],
        },
        {
          id: "approval-hierarchies",
          title: "Jerarquías de Aprobación Automatizadas",
          description:
            "Enrutamiento dinámico de órdenes de compra basado en reglas con aprobaciones multinivel y firma digital.",
          highlights: [
            "Reglas de escalamiento configurables por monto",
            "Aprobación ejecutiva en un clic por móvil o correo",
            "Cotejo completo de 3 vías entre OC y recepción",
          ],
        },
        {
          id: "vendor-scorecards",
          title: "Tiempos y Evaluación de Proveedores",
          description:
            "Seguimiento automatizado de cumplimiento de entregas, volatilidad de precios, rechazos de calidad y contratos.",
          highlights: [
            "Cálculo automático OTIF (On-Time In-Full)",
            "Analítica histórica de variación de precios",
            "Repositorio documental SLA y de cumplimiento",
          ],
        },
        {
          id: "rfid-gate",
          title: "Logística de Puerta con Código y RFID",
          description:
            "Verificación ultrarrápida de entradas y despachos con lectores portátiles reduciendo los errores en un 98 %.",
          highlights: [
            "Compatible con escáneres Zebra y Honeywell",
            "Lectura automática en portones RFID de muelle",
            "Registro inmediato de discrepancias con foto",
          ],
        },
        {
          id: "audit-compliance",
          title: "Preparación para Auditoría y Cumplimiento",
          description:
            "Registros transaccionales inmutables, trazabilidad de lotes y reportes automáticos de diferencias para auditoría.",
          highlights: [
            "Genealogía completa por lote y número de serie",
            "Pista de auditoría inalterable de usuarios",
            "Conciliación automatizada con ERP y contabilidad",
          ],
        },
        {
          id: "smart-reorder",
          title: "Umbrales Inteligentes de Reposición",
          description:
            "Cálculos predictivos de stock mínimo que generan solicitudes de compra automáticas antes de agotarse.",
          highlights: [
            "Pronóstico estacional de demanda y plazos",
            "Borradores automáticos de RFQ a proveedores",
            "Optimización dinámica de stock de seguridad",
          ],
        },
      ],
      ctaTitle: "¿Listo para modernizar tus operaciones de materiales e inventario?",
      ctaSubtitle:
        "Programa una demostración técnica personalizada con los arquitectos de Roacs para explorar opciones de despliegue.",
      ctaButton: "Solicitar consultoría empresarial",
    },
  },

  ar: {
    catalog: {
      sectionTitle: "تسع منصات متخصصة للبرمجيات والذكاء الاصطناعي",
      sectionSubtitle:
        "تحقيق قيمة حقيقية للأعمال عند تقاطع سير العمل المؤسسي وهندسة الذكاء الاصطناعي الحديثة.",
      exploreLabel: "استكشف",
      ctaHeading: "هل تحتاج إلى نشر مخصص لعدة منتجات؟",
      ctaBody:
        "تحدث مع مهندسي الحلول لدينا لتهيئة الاستضافة السحابية، أو التكامل المخصص مع أنظمة ERP، أو التراخيص المؤسسية عبر الإدارات.",
      ctaButton: "اطلب استشارة مؤسسية",
    },
    detailUi: {
      breadcrumbAria: "مسار التنقل",
      breadcrumbRoot: "المنتجات",
      requestDemo: "اطلب عرضاً مباشراً",
      exploreArchitecture: "استكشف البنية الهندسية",
      subnavAria: "أقسام المنتج",
      subnavOverview: "نظرة عامة",
      subnavSimulator: "مختبر البنية",
      subnavModules: "الوحدات الأساسية",
      subnavCapabilities: "النتائج والتقنيات",
      subnavRelated: "منصات ذات صلة",
      overviewLabel: "نظرة تنفيذية عامة",
      labLabel: "مختبر البنية التفاعلي",
      labTitle: "محاكاة النشر والأثر التشغيلي",
      deployModeAria: "وضع النشر",
      deployModes: [
        { id: "vpc", label: "سحابة VPC خاصة", latency: "Low-Latency", sla: "High Availability", compliance: "RBAC + Audit Logs" },
        { id: "hybrid", label: "سحابة هجينة", latency: "Multi-Region", sla: "Multi-Zone HA", compliance: "نشط متعدد المناطق" },
        { id: "onprem", label: "محلي معزول (On-Prem)", latency: "Local LAN", sla: "Multi-Zone HA", compliance: "صفر تسرب خارجي" },
      ],
      topoIngestTitle: "البيانات والمستشعرات",
      topoIngestSub: "استيعاب مشفر",
      topoAuditTitle: "الصلاحيات والتدقيق",
      topoApiTitle: "واجهة API المؤسسية",
      topoLatencySuffix: "زمن الاستجابة",
      specLatency: "زمن الاستجابة المستهدف:",
      specSla: "اتفاقية التوافر SLA:",
      specPosture: "الامتثال والأمان:",
      roiTag: "محاكي الكفاءة والعائد",
      roiUsersSuffix: "مستخدم / مسار عمل نشط",
      roiSliderAria: "حجم الفريق أو مسارات العمل المحاكاة",
      roiHoursLabel: "توفير الساعات الشهري التقديري",
      roiHoursUnit: "ساعة",
      roiGainLabel: "العائد السنوي التقديري",
      modulesLabel: "بنية معيارية مرنة",
      modulesTitle: "الوحدات الأساسية للمنصة",
      modulesTabAria: "وحدات المنصة",
      moduleChipPrefix: "الوحدة",
      moduleReady: "جاهز للإنتاج",
      keyCapabilities: "القدرات الرئيسية",
      keyBenefitsTitle: "المزايا التجارية الرئيسية",
      integrationsTitle: "التكامل مع الأنظمة",
      idealFitTitle: "القطاعات المثالية للنشر",
      ecosystemLabel: "منظومة روكس",
      relatedTitle: "استكشف المنصات ذات الصلة",
      allPlatforms: "جميع المنصات",
      explorePlatform: "استكشف المنصة",
      ctaTitlePrefix: "هل أنت مستعد لنشر",
      ctaTitleSuffix: "؟",
      ctaSubtitle:
        "احجز جولة معمارية مخصصة مع فريقنا الهندسي لمراجعة الأمان، والنشر في سحابة VPC الخاصة، والتكاملات المخصصة.",
      ctaButton: "جدولة عرض تقني",
    },
    products: {
      "knowledge-ai": {
        name: "ذكاء المعرفة — مساعد RAG للمؤسسات",
        shortName: "ذكاء المعرفة",
        category: "الذكاء الاصطناعي التوليدي و RAG",
        tagline: "نموذج لغة خاص وبحث دلالي وإجابات موثقة بالمصادر",
        shortDescription:
          "انشر مساعد ذكاء اصطناعي خاصاً يتحقق من الصلاحيات عبر إجراءات العمل، والوثائق الهندسية، والعقود، وقواعد المعرفة مع استشهادات موثقة.",
        overview:
          "يتصل ذكاء المعرفة من روكس بأمان مع SharePoint وGoogle Drive وConfluence وNotion وقواعد بيانات SQL. تحصل فرقك على إجابات فورية مدعومة بالمصادر دون كشف البيانات الحساسة لنماذج عامة.",
        badge: "RAG مؤسسي ونموذج خاص",
        heroHeadline: "ذكاء معرفي خاص وأنظمة RAG للمؤسسات",
        heroSubtitle:
          "حوّل المستندات الداخلية المبعثرة وإجراءات العمل وقواعد البيانات إلى مساعد ذكاء اصطناعي فوري يراعي الصلاحيات ومزود بمصادر موثقة.",
        metrics: [
          { label: "سرعة البحث", value: "فوري", detail: "إجابات موثقة عبر المستندات الداخلية" },
          { label: "خصوصية البيانات", value: "100%", detail: "نشر VPC أو محلي مع التحكم بالصلاحيات" },
          { label: "توثيق الإجابات", value: "موثق", detail: "روابط لصفحة المصدر في كل إجابة" },
        ],
        modules: [
          {
            id: "hybrid-rag-index",
            title: "فهرسة هجينة متجهة ونصية",
            description:
              "استيعاب ملفات PDF وDOCX وجداول البيانات والويكي مع بيانات وصفية دقيقة وإعادة ترتيب دلالي.",
            highlights: ["استيعاب متعدد الصيغ", "مزامنة تزايدية", "استرجاع عالي الدقة"],
          },
          {
            id: "rbac-governance",
            title: "التحكم بالصلاحيات والحوكمة",
            description:
              "فرض صلاحيات الوصول على مستوى المستند بحيث يستعلم كل موظف عن السجلات المصرح له بها فقط.",
            highlights: ["مزامنة SSO و Active Directory", "إخفاء البيانات الشخصية", "سجلات تدقيق كاملة"],
          },
          {
            id: "verifiable-citations",
            title: "استشهادات مباشرة ومعاينة المصادر",
            description:
              "يربط كل رد منظم مباشرة بالفقرات وأرقام الصفحات الدقيقة للتحقق الفوري.",
            highlights: ["روابط عميقة للصفحات", "ضوابط منع الهلوسة", "تقييم مستوى الثقة"],
          },
          {
            id: "private-llm-gateway",
            title: "بوابة نماذج خاصة وسحابة VPC",
            description:
              "توجيه الطلبات عبر نماذج سيادية أو سحابية خاصة دون أي احتفاظ خارجي بالبيانات.",
            highlights: ["جاهز لخوادم GPU المعزولة", "عدم الاحتفاظ بالبيانات", "مراقبة الأداء والحصص"],
          },
        ],
        keyBenefits: [
          "عدم تدريب أي نماذج خارجية على بيانات شركتك الخاصة",
          "يقلل بشكل كبير وقت تأهيل الموظفين والبحث عن حلول الدعم",
          "قابل للنشر في سحابتك الخاصة أو على خوادم GPU المحلية",
        ],
        integrations: ["SharePoint و Google Drive", "Confluence و Notion", "Slack و Microsoft Teams", "PostgreSQL / REST APIs"],
        idealFor: ["فرق الهندسة والعمليات", "الشؤون القانونية والامتثال", "دعم العملاء", "تقنية المعلومات المؤسسية"],
      },
      "ppe-detection": {
        name: "نظام كشف معدات السلامة بالذكاء الاصطناعي",
        shortName: "كشف معدات السلامة",
        category: "سلامة المواقع بالرؤية الحاسوبية",
        tagline: "كشف فوري للخوذ والسترات والقفازات والمناطق المحظورة",
        shortDescription:
          "مراقبة فورية بالرؤية الحاسوبية عبر كاميرات الموقع لرصد غياب الخوذ والسترات الواقية والنظارات والقفازات وتجاوز المناطق الخطرة.",
        overview:
          "يحوّل نظام روكس كاميرات المراقبة الحالية إلى حراس سلامة مستمرين في بيئة العمل. تحقق تلقائياً من ارتداء الخوذ، والسترات العاكسة، ونظارات الحماية، والقفازات، وحدود مناطق الخطر في الوقت الفعلي.",
        badge: "سلامة المواقع بالرؤية الذكية",
        heroHeadline: "كشف فوري لمعدات السلامة وأمان المناطق",
        heroSubtitle:
          "اكتشف غياب الخوذ والسترات والقفازات والدخول إلى المناطق المحظورة تلقائياً عبر البث المباشر مع تنبيهات فورية للمشرفين.",
        metrics: [
          { label: "نطاق الكشف", value: "متعدد الفئات", detail: "تعرّف للخوذ والسترات ومعدات الوقاية" },
          { label: "تنبيهات السلامة", value: "لحظي", detail: "تنبيهات امتثال فورية عند البوابات والممرات" },
          { label: "زمن الاستجابة", value: "< 45ms", detail: "جاهز لكاميرات RTSP ومعالجات الحافة" },
        ],
        modules: [
          {
            id: "multi-ppe-vision",
            title: "رؤية ذكية متعددة لمعدات الوقاية",
            description:
              "يتحقق في آنٍ واحد من الخوذ، والسترات العاكسة، والنظارات، والقفازات، والأحزمة في مختلف ظروف الإضاءة.",
            highlights: ["كشف الخوذة والسترة", "فحص القفازات والنظارات", "أداء ثابت في الإضاءة المنخفضة"],
          },
          {
            id: "danger-zone-fencing",
            title: "المناطق الخطرة الافتراضية والرافعات",
            description:
              "ارسم حدوداً افتراضية محظورة حول الآلات الثقيلة وأرصفة التحميل مع تنبيهات فورية عند التجاوز.",
            highlights: ["قواعد مناطق متعددة الأضلاع", "قياس المسافة عن الآلات", "قواعد حسب الورديات"],
          },
          {
            id: "instant-supervisor-alerts",
            title: "مقاطع المخالفات والتنبيه الفوري",
            description:
              "إرسال إشعارات فورية للجوال ولوحة التحكم أو Teams مع لقطات مموهة الهوية لحماية الخصوصية.",
            highlights: ["تنبيهات دون تأخير", "سجلات أدلة مصورة", "إنشاء تذاكر حوادث تلقائياً"],
          },
          {
            id: "compliance-analytics",
            title: "لوحات امتثال السلامة للموقع",
            description:
              "تابع نسب الالتزام حسب المصنع والوردية وفريق المقاولين ومنطقة الكاميرا لتوجيه إرشادات السلامة.",
            highlights: ["اتجاهات الامتثال بالمناطق", "مقارنة بين الورديات", "مزامنة الحافة والسحابة"],
          },
        ],
        keyBenefits: [
          "يعمل بسلاسة على كاميرات IP RTSP الحالية دون استبدال مكلف للأجهزة",
          "يحمي خصوصية العمال عبر المعالجة المحلية وإخفاء الوجوه الاختياري",
          "يربط أحداث المخالفات مباشرة بسير عمل السلامة وسجلات الحوادث",
        ],
        integrations: ["كاميرات RTSP / ONVIF", "NVIDIA Jetson ومعالجات الحافة", "أنظمة ERP وسجلات الحوادث", "Teams / Slack / Webhooks"],
        idealFor: ["المصانع وخطوط التجميع", "مواقع البناء والإنشاءات", "الموانئ وساحات اللوجستيات", "التعدين والصناعات الثقيلة"],
      },
      accupose: {
        name: "تحليل الوضعية بالذكاء الاصطناعي — المحاذاة السريرية",
        shortName: "تحليل الوضعية AI",
        category: "الذكاء الاصطناعي للصحة والميكانيكا الحيوية",
        tagline: "تحليل الوضعية السريرية والمحاذاة بالذكاء الاصطناعي",
        shortDescription:
          "محاذاة الوضعية بالرؤية الحاسوبية في الوقت الفعلي، وتتبع زوايا المفاصل الحيوية، وبرامج المرونة الموجهة، وتقارير التعافي.",
        overview:
          "يجمع نظام تحليل الوضعية بين تقدير الهيكل العظمي بالذكاء الاصطناعي والتدريب الذكي على اليوغا والعلاج الطبيعي. يحصل الممارسون والعيادات على توجيهات فورية للمحاذاة ودرجات التماثل وتحليلات التقدم الحركي.",
        badge: "منصة اليوغا والوضعية الذكية",
        heroHeadline: "دقة الوضعية والتأهيل الحركي بالذكاء الاصطناعي",
        heroSubtitle:
          "ارتقِ بكل جلسة يوغا أو تأهيل طبيعي مع ملاحظات فورية لمحاذاة العمود الفقري وقياس زوايا المفاصل ومسارات التعافي.",
        metrics: [
          { label: "دقة محاذاة الوضعية", value: "33-Point", detail: "تتبع 33 نقطة هيكلية دقيقة" },
          { label: "سرعة التقييم", value: "تلقائي", detail: "تقارير ميكانيكية حيوية تلقائية" },
          { label: "الالتزام بالتمارين", value: "2.4x", detail: "تتبع مرئي للتقدم وسلاسل الإنجاز" },
        ],
        modules: [
          {
            id: "real-time-pose-ai",
            title: "محاذاة الوضعية بالذكاء الاصطناعي الفوري",
            description:
              "رصد مباشر عبر الكاميرا لنقاط الهيكل العظمي لقياس زوايا العمود الفقري والكتفين والوركين والركبتين.",
            highlights: ["كشف أسرع من 30ms", "توجيه صوتي ومرئي", "معالجة محلية تحفظ الخصوصية"],
          },
          {
            id: "biomechanical-scoring",
            title: "تحليلات التماثل والمرونة",
            description:
              "قياس ثبات الوضعية، وتحسن نطاق الحركة، ومؤشرات عدم التوازن العضلي عبر الجلسات.",
            highlights: ["رسوم زوايا المفاصل", "بطاقات تقييم الجلسة", "مقارنة جنباً إلى جنب"],
          },
          {
            id: "guided-yoga-programs",
            title: "مسارات المرونة والتعافي التكيفية",
            description:
              "سلاسل تمارين متدرجة وبرامج تصحيح القوام مصممة وفق مستوى مرونة كل متدرب.",
            highlights: ["منشئ تسلسلات مخصص", "مسارات الاستشفاء والمرونة", "إرشادات تنظيم التنفس"],
          },
          {
            id: "studio-clinician-portal",
            title: "بوابة الاستوديوهات والأطباء",
            description:
              "إدارة ملفات المتدربين، وتعيين خطط التمرين المنزلي، وتصدير تقارير وضعية مشفرة طويلة المدى.",
            highlights: ["خصوصية حسب الدور", "سجل تطور العميل", "وصول متعدد المدربين"],
          },
        ],
        keyBenefits: [
          "يقلل مخاطر الإصابات أثناء التدريب الفردي عبر التصحيح الفوري",
          "يحوّل إحداثيات الهيكل العظمي المعقدة إلى مؤشرات مرئية واضحة",
          "يمكّن العيادات والاستوديوهات من توسيع التدريب الموجه عن بُعد",
        ],
        integrations: ["حزمة كاميرا WebRTC / الجوال", "Apple Health و Google Fit", "ملفات سحابية مشفرة"],
        idealFor: ["استوديوهات اليوغا والعافية", "عيادات العلاج الطبيعي", "بيئة العمل المريحة", "تطبيقات اللياقة الرقمية"],
      },
      "material-management": {
        name: "إدارة المواد والمخزون",
        shortName: "إدارة المواد",
        category: "سلاسل الإمداد واللوجستيات",
        tagline: "منصة ERP سحابية وإدارة مخزون صناعي",
        shortDescription:
          "تحكم بالمخزون متعدد المستودعات، وتوجيه آلي لأوامر الشراء، ولوجستيات البوابات بـ RFID والباركود، وتقييم الموردين.",
        overview:
          "مصمم لمصانع الإنتاج عالية الكثافة والمستودعات والمؤسسات متعددة المواقع. وحّد رؤية المخزون على مستوى الرف، وموافقات الشراء الآلية، وتتبع مواعيد الموردين، وحدود إعادة الطلب التنبؤية في منصة واحدة.",
        badge: "المنصة الصناعية الرائدة",
        heroHeadline: "طوّر إدارة المواد وسلاسل الإمداد المؤسسية",
        heroSubtitle:
          "حسّن سلاسل الإمداد العالمية، وتابع المواد الصناعية، ووسّع عمليات التصنيع برؤية لحظية على مستوى الرف والمخزن.",
        metrics: [
          { label: "تتبع المخزون", value: "تطابق لحظي", detail: "رؤية RFID والباركود على مستوى الرف" },
          { label: "تقليل نفاد المخزون", value: "Proactive", detail: "تنبيهات تنبؤية للحد الأدنى" },
          { label: "سرعة المشتريات", value: "3.2x", detail: "اعتماد أوامر الشراء متعدد المستويات" },
        ],
        modules: [
          {
            id: "multi-warehouse",
            title: "مخزون فوري متعدد المستودعات",
            description:
              "سجل مخزون موحد عبر مراكز التوزيع الإقليمية وخطوط الإنتاج والمستودعات المبردة والجمركية.",
            highlights: ["تتبع الرفوف والدفعات", "أذونات التحويل بين المواقع", "مزامنة لحظية فائقة السرعة"],
          },
          {
            id: "approval-workflows",
            title: "تسلسلات اعتماد آلية للمشتريات",
            description:
              "توجيه ديناميكي لأوامر الشراء حسب حدود الصرف مع اعتماد فوري عبر الجوال وسجل تدقيق كامل.",
            highlights: ["ضوابط الميزانية", "تصعيد متعدد المستويات", "إصدار رقمي لأمر الشراء"],
          },
          {
            id: "rfid-gate-logistics",
            title: "لوجستيات البوابات بـ RFID والباركود",
            description:
              "التحقق عبر الماسحات المحمولة وبوابات الأرصفة لاستلام البضائع وصرفها والمرتجعات.",
            highlights: ["مطابقة GRN تلقائية", "طباعة ملصقات QR و RFID", "تنبيهات الفروقات"],
          },
          {
            id: "vendor-scorecards",
            title: "بطاقات أداء ومواعيد الموردين",
            description:
              "تتبع مستمر للالتزام بالتسليم في الموعد، ونسب العيوب، وفروقات أسعار العقود.",
            highlights: ["تقييم الالتزام بـ SLA", "مقارنة عروض الأسعار آلياً", "تنبيهات تثبيت الأسعار"],
          },
        ],
        keyBenefits: [
          "يلغي المطابقات اليدوية في جداول البيانات عبر المصانع",
          "يمنع توقف الإنتاج بفضل تنبيهات مخزون الأمان التلقائية",
          "جاهزية كاملة للتدقيق الضريبي والمالي منذ اليوم الأول",
        ],
        integrations: ["أنظمة SAP و Tally ERP", "ماسحات Zebra و Honeywell", "واجهات REST و Webhooks"],
        idealFor: ["التصنيع والإنتاج", "الإنشاءات والمقاولات EPC", "التوزيع واللوجستيات", "إمدادات الرعاية الصحية"],
      },
      lms: {
        name: "نظام إدارة الإجازات (LMS)",
        shortName: "إدارة الإجازات (LMS)",
        category: "عمليات القوى العاملة والإجازات",
        tagline: "سياسات الإجازات الآلية والموافقات وتتبع الغياب",
        shortDescription:
          "بسّط طلبات إجازات الموظفين، والموافقات متعددة المستويات، وقواعد الاستحقاق، وتقويمات العطلات، والمزامنة مع الرواتب عبر الفروع.",
        overview:
          "يقضي نظام إدارة الإجازات من روكس على اختناقات البريد الإلكتروني والجداول اليدوية. اضبط قواعد الاستحقاق حسب الدرجة أو الفرع، وامنح المديرين تقاويم توافر فورية، وحافظ على تطابق الرواتب والحضور بنسبة 100%.",
        badge: "سحابة الإجازات المؤسسية",
        heroHeadline: "إدارة ذكية لإجازات الموظفين في المؤسسات",
        heroSubtitle:
          "أتمت طلبات الإجازات، وموافقات المديرين متعددة المستويات، وأرصدة الاستحقاق، وتقويمات العطلات الإقليمية عبر مؤسستك.",
        metrics: [
          { label: "سرعة الاعتماد", value: "< ساعتين", detail: "اعتماد فوري عبر الجوال والويب والبريد" },
          { label: "الامتثال للسياسات", value: "100%", detail: "استحقاقات وترحيل رصيد تلقائي" },
          { label: "دقة مزامنة الرواتب", value: "Real-Time", detail: "صفر أخطاء في الخصومات أو الأرصدة" },
        ],
        modules: [
          {
            id: "leave-policies-accruals",
            title: "سياسات واستحقاقات إجازات مخصصة",
            description:
              "عرّف الإجازات السنوية والمرضية والطارئة والتعويضية حسب القسم أو الدور أو الفرع مع ترحيل وتسوية تلقائية.",
            highlights: ["قوائم عطلات لكل فرع", "استحقاق شهري تلقائي", "قواعد ترحيل نهاية العام"],
          },
          {
            id: "multi-tier-approvals",
            title: "سير عمل موافقات متعدد المستويات",
            description:
              "وجّه الطلبات تلقائياً إلى المديرين والموارد البشرية مع بدلاء مفوضين وتنبيهات تصعيد حسب SLA.",
            highlights: ["موافقة أو رفض بنقرة واحدة", "قواعد تفويض البدلاء", "تنبيهات مهلة الاعتماد"],
          },
          {
            id: "team-availability-calendar",
            title: "تقويم توافر الفريق وتعارض الإجازات",
            description:
              "امنع نقص التغطية في الورديات أو المشاريع عبر تقاويم الأقسام المشتركة وتنبيهات التداخل قبل الاعتماد.",
            highlights: ["تنبيهات تداخل الإجازات", "عرض تغطية القسم", "رؤية جداول الورديات"],
          },
          {
            id: "audit-payroll-exports",
            title: "سجل التدقيق ومزامنة الرواتب",
            description:
              "احتفظ بسجل تاريخي غير قابل للتعديل لأرصدة الإجازات والخصومات وتصديرات شهرية جاهزة للمالية والرواتب.",
            highlights: ["حساب الخصومات تلقائياً", "سجل جاهز للتدقيق", "تصدير CSV و API للرواتب"],
          },
        ],
        keyBenefits: [
          "يستبدل رسائل البريد المتفرقة والجداول اليدوية ببوابة خدمة ذاتية واضحة",
          "يحمي استمرارية العمل عبر كشف تداخل غيابات الفريق قبل الموافقة",
          "يمنح الموظفين رؤية فورية لأرصدتهم وحالة طلباتهم على الويب والجوال",
        ],
        integrations: ["أنظمة الحضور والبصمة", "أنظمة الرواتب و ERP", "Microsoft Teams و Slack", "SSO / Active Directory"],
        idealFor: ["المؤسسات متعددة الفروع", "المصانع والمنشآت", "شركات التقنية والاستشارات", "الرعاية الصحية والضيافة"],
      },
      "asset-management": {
        name: "إدارة الأصول المؤسسية (EAM)",
        shortName: "إدارة الأصول",
        category: "الأصول الثابتة والصيانة",
        tagline: "تتبع QR/RFID وجداول الصيانة الوقائية والإهلاك",
        shortDescription:
          "تتبع المعدات عالية القيمة، وأجهزة تقنية المعلومات، والأسطول، وجداول الصيانة الوقائية، والإهلاك المحاسبي من البداية إلى النهاية.",
        overview:
          "احصل على تحكم كامل في كل أصل مادي وتقني عبر المصانع والمكاتب والمواقع الميدانية. يجمع نظام روكس لإدارة الأصول بين الجرد عبر QR/RFID وتذاكر الصيانة الوقائية وتنبيهات الضمان وجداول الإهلاك.",
        badge: "تحكم IoT ودورة حياة الأصول",
        heroHeadline: "تحكم متكامل في دورة حياة الأصول المؤسسية",
        heroSubtitle:
          "اقضِ على الأصول الوهمية، وقلل الأعطال المفاجئة للمعدات، وأتمت أوامر الصيانة عبر كل فرع ومنشأة.",
        metrics: [
          { label: "الأعطال غير المخططة", value: "Scheduled", detail: "جداول صيانة وقائية منتظمة" },
          { label: "سرعة الجرد والتدقيق", value: "أسرع 5 مرات", detail: "تحقق ميداني عبر QR و RFID بالجوال" },
          { label: "عهدة الأصول", value: "موثق", detail: "سجلات تسلسل العهدة والمسؤولية" },
        ],
        modules: [
          {
            id: "asset-registry",
            title: "سجل موحد للأصول الثابتة والتقنية",
            description:
              "سجل رقمي شامل لكل آلة وخادم ومركبة وتجهيز مكتبي منذ الشراء وحتى الاستبعاد.",
            highlights: ["تتبع الرقم التسلسلي و MAC", "إصدار ملصقات QR/NFC", "سجلات تسليم العهدة"],
          },
          {
            id: "preventive-maintenance",
            title: "الصيانة الوقائية وأوامر العمل",
            description:
              "جدولة الصيانة الدورية حسب التقويم الزمني أو ساعات التشغيل أو قراءات مستشعرات IoT.",
            highlights: ["تطبيق فني الصيانة", "صرف قطع الغيار", "مؤقتات SLA للأعطال"],
          },
          {
            id: "depreciation-finance",
            title: "الإهلاك التلقائي والتقييم المالي",
            description:
              "طرق القسط الثابت والمتناقص مدمجة ومتوافقة مع متطلبات التدقيق المالي والمحاسبي.",
            highlights: ["التوزيع على مراكز التكلفة", "سجلات الاستبعاد والشطب", "متابعة انحرافات CapEx"],
          },
          {
            id: "warranty-amc-radar",
            title: "تنبيهات الضمان والعقود والمعايرة",
            description:
              "لا تفوّت تجديد عقود الصيانة السنوية أو وثائق التأمين أو شهادات المعايرة ISO مرة أخرى.",
            highlights: ["تنبيهات قبل 60/30/7 أيام", "سجل أداء الموردين", "حفظ مرفقات المطالبات"],
          },
        ],
        keyBenefits: [
          "يمنع الإنفاق الرأسمالي المكرر عبر كشف الأصول غير المستغلة بالمواقع",
          "يطيل العمر التشغيلي للمعدات الحيوية عبر الصيانة الوقائية في وقتها",
          "تقارير جرد فعلي جاهزة للتدقيق في دقائق بدلاً من أسابيع",
        ],
        integrations: ["ماسحات QR / RFID", "مستشعرات IoT MQTT", "SAP و Zoho Books", "Active Directory"],
        idealFor: ["المصانع والمنشآت", "تقنية المعلومات ومراكز البيانات", "المستشفيات والمختبرات", "العقارات وإدارة المرافق"],
      },
      "doc-ocr-ai": {
        name: "محرك ذكاء المستندات و OCR",
        shortName: "ذكاء المستندات و OCR",
        category: "المعالجة الذكية للمستندات",
        tagline: "استخراج آلي لبيانات الفواتير والعقود و KYC",
        shortDescription:
          "استخرج بنود الفواتير والجداول والتوقيعات والحقول الضريبية من ملفات PDF الممسوحة والفواتير وأوامر الشراء والهويات مع مراجعة بشرية عند الحاجة.",
        overview:
          "يقضي محرك روكس لذكاء المستندات و OCR على الإدخال اليدوي للبيانات في فرق المالية والمشتريات والتسجيل. صنّف المستندات الواردة تلقائياً، وطابق الإجماليات مع أوامر الشراء، وأرسل JSON نظيفاً مباشرة إلى ERP.",
        badge: "ذكاء المستندات المتقدم",
        heroHeadline: "استخراج المستندات بالذكاء الاصطناعي و OCR الذكي",
        heroSubtitle:
          "حوّل ملفات PDF المعقدة والفواتير وبوالص الشحن ونماذج KYC إلى بيانات مهيكلة معتمدة وجاهزة لنظام ERP في ثوانٍ.",
        metrics: [
          { label: "استخراج البيانات", value: "مُتحقق منه", detail: "رؤية ذكية ومراجعة بشرية" },
          { label: "سرعة المعالجة", value: "أسرع 10 مرات", detail: "أقل من 3 ثوانٍ للمستند متعدد الصفحات" },
          { label: "تقليل الإدخال اليدوي", value: "Automated", detail: "اعتماد تلقائي حسب درجة الثقة" },
        ],
        modules: [
          {
            id: "layout-ocr",
            title: "استخراج الجداول والمستندات متعددة الصفحات",
            description:
              "قراءة دقيقة لجداول البنود المعقدة، والملاحظات المكتوبة بخط اليد، والأختام، والفواتير متعددة العملات.",
            highlights: ["تحليل دون قوالب ثابتة", "مطابقة بنود الفاتورة", "قراءة الخط اليدوي والأختام"],
          },
          {
            id: "hitl-review",
            title: "التوجيه حسب الثقة والمزامنة مع ERP",
            description:
              "اعتماد تلقائي للمستندات عالية الثقة وتوجيه الحالات الاستثنائية إلى واجهة مراجعة بصرية بمربعات التحديد.",
            highlights: ["مطابقة ثلاثية لأوامر الشراء", "تدقيق بمربعات التحديد", "تصدير Webhook و ERP"],
          },
          {
            id: "kyc-contract-parsing",
            title: "تحليل هويات KYC وبنود العقود",
            description:
              "التحقق من الهويات والشهادات الضريبية والعقود التجارية مع تنبيهات انتهاء الصلاحية والتوقيعات والمخاطر.",
            highlights: ["دعم لغات وخطوط متعددة", "فحص التوقيعات والأختام", "تنبيهات البنود الحساسة"],
          },
          {
            id: "duplicate-fraud-shield",
            title: "كشف التكرار والتحقق الضريبي",
            description:
              "رصد فواتير الموردين المكررة، وأخطاء نسب الضريبة، وفروقات الإجماليات قبل الصرف.",
            highlights: ["فحص التكرار بالبصمة الرقمية", "التحقق من الضرائب والمجاميع", "سجل تدقيق غير قابل للتعديل"],
          },
        ],
        keyBenefits: [
          "يعمل على نماذج فواتير موردين جديدة دون الحاجة لقوالب جامدة",
          "يرصد تلقائياً الفواتير المكررة والأخطاء الضريبية وأوامر الشراء المفقودة",
          "يتكامل مع SAP و Tally و Zoho Books وواجهات REST المخصصة",
        ],
        integrations: ["استيراد البريد و S3", "SAP / Zoho / Tally", "واجهات REST و GraphQL", "SSO / RBAC"],
        idealFor: ["فرق المالية والحسابات الدائنة", "اللوجستيات والجمارك", "البنوك والتحقق KYC", "مطالبات الرعاية الصحية"],
      },
      "ai-agents": {
        name: "استوديو وكلاء الذكاء وسير العمل",
        shortName: "استوديو وكلاء الذكاء",
        category: "سير العمل الذاتي بالذكاء الاصطناعي",
        tagline: "وكلاء مستقلون متعددو الخطوات للدعم والعمليات",
        shortDescription:
          "نسّق وكلاء ذكاء اصطناعي يستخدمون الأدوات لفرز التذاكر، وتأهيل العملاء المحتملين، وتحديث CRM، وتنفيذ الموافقات متعددة الخطوات بأمان.",
        overview:
          "يمكّن استوديو وكلاء الذكاء من روكس المؤسسات من نشر وكلاء موثوقين ومحكومين بضوابط أمان عبر دعم العملاء والمبيعات ومكاتب مساعدة تقنية المعلومات — مع نقاط اعتماد بشرية وسجلات تنفيذ كاملة.",
        badge: "أتمتة الوكلاء الذكيين",
        heroHeadline: "وكلاء ذكاء اصطناعي مستقلون لعمليات المؤسسات",
        heroSubtitle:
          "تجاوز روبوتات الدردشة التقليدية نحو وكلاء متصلين بأدواتك ينفذون مهام متعددة الخطوات عبر CRM و ERP وأنظمة التذاكر.",
        metrics: [
          { label: "الحل التلقائي للتذاكر", value: "Tier-1", detail: "طلبات الدعم الأولي وخدمة IT" },
          { label: "سرعة الاستجابة SLA", value: "< 5 ثوانٍ", detail: "فرز فوري على مدار الساعة" },
          { label: "قابلية التدقيق", value: "100%", detail: "تتبع كامل لكل خطوة واستدعاء أداة" },
        ],
        modules: [
          {
            id: "tool-orchestration",
            title: "موصلات الـ API وقواعد البيانات",
            description:
              "اربط الوكلاء بواجهات البرمجة الداخلية وأنظمة الطلبات والتذاكر مع تحقق صارم من بنية البيانات.",
            highlights: ["مخططات أدوات محددة", "إعادة المحاولة والبدائل", "حدود المعدل والميزانية"],
          },
          {
            id: "human-in-the-loop",
            title: "بوابات الاعتماد البشري والتصعيد",
            description:
              "اشترط موافقة بشرية قبل الإجراءات الحساسة مثل الاستردادات المالية أو تعديل العقود والحسابات.",
            highlights: ["اعتمادات عبر Slack و Teams", "تصعيد سلس مع السياق", "إعادة عرض مسار التنفيذ"],
          },
          {
            id: "multi-agent-routing",
            title: "تخطيط متعدد الوكلاء وذاكرة محكومة",
            description:
              "تنسيق وكلاء متخصصين للفرز والبحث والتنفيذ مع ذاكرة جلسة محددة النطاق وحالة حتمية.",
            highlights: ["توجيه رسوم المهام", "ذاكرة جلسة معزولة", "حماية من الحلقات المفرغة"],
          },
          {
            id: "agent-observability",
            title: "مجموعة التقييم وضوابط السياسات",
            description:
              "مراقبة مستمرة لأمان التعليمات، ودقة الأدوات، وتكلفة الرموز، وزمن الاستجابة عبر كل عملية.",
            highlights: ["مرشحات PII والسياسات", "قياس التكلفة والاستهلاك", "اختبارات تراجع آلية"],
          },
        ],
        keyBenefits: [
          "يؤتمت المهام المتكررة عبر الأنظمة دون برمجيات RPA هشة",
          "تمنع الضوابط المدمجة أي إجراءات غير مصرح بها أو ردود خارجة عن السياسة",
          "رؤية ومراقبة شاملة لكل أمر واستدعاء أداة وزمن استجابة",
        ],
        integrations: ["Zendesk و Freshdesk", "Salesforce و HubSpot", "Slack و WhatsApp", "واجهات API داخلية مخصصة"],
        idealFor: ["مراكز دعم العملاء", "مكاتب خدمة IT", "المبيعات وعمليات الإيرادات", "عمليات التجارة الإلكترونية"],
      },
      "predictive-bi": {
        name: "التحليلات التنبؤية وذكاء الأعمال",
        shortName: "ذكاء الأعمال التنبؤي",
        category: "ذكاء القرار والتعلم الآلي",
        tagline: "التنبؤ بالطلب وتنبيهات الشذوذ ومؤشرات الأداء",
        shortDescription:
          "وحّد بيانات ERP و CRM و IoT في نماذج تعلم آلي للتنبؤ بالطلب، واكتشاف تسرب العملاء، ولوحات تنفيذية باللغة الطبيعية.",
        overview:
          "يحوّل ذكاء الأعمال التنبؤي من روكس البيانات التشغيلية التاريخية إلى قرارات استباقية. اطرح الأسئلة بلغة طبيعية، واكتشف انحرافات الإيرادات أو الإمدادات مبكراً، وحاكِ السيناريوهات في الوقت الفعلي.",
        badge: "تنبؤ ML وذكاء الأعمال",
        heroHeadline: "التحليلات التنبؤية وذكاء اتخاذ القرار",
        heroSubtitle:
          "تنبأ بالطلب، واكتشف الاختلالات التشغيلية قبل تأثيرها على الهوامش، واستعلم عن مؤشرات الأداء الحية بلغة طبيعية.",
        metrics: [
          { label: "دقة التنبؤ", value: "ML-Driven", detail: "نماذج سلاسل زمنية ML للطلب" },
          { label: "كشف الشذوذ", value: "لحظي", detail: "تنبيهات تلقائية لانحراف المؤشرات" },
          { label: "سرعة التقارير", value: "فوري", detail: "استعلامات SQL ورسوم بلغة طبيعية" },
        ],
        modules: [
          {
            id: "ml-forecasting",
            title: "التنبؤ بالطلب والمخزون",
            description:
              "توقع الطلب على مستوى الصنف، والذروات الموسمية، والتدفقات النقدية عبر نماذج زمنية مجمعة.",
            highlights: ["نمذجة الموسمية", "محاكاة سيناريوهات ماذا لو", "نطاقات الثقة الإحصائية"],
          },
          {
            id: "nl-bi",
            title: "مساعد مؤشرات الأداء باللغة الطبيعية",
            description:
              "مكّن الإدارة من طرح أسئلة فورية والحصول على رسوم بيانية موثقة من عروض SQL محكومة.",
            highlights: ["ضوابط Text-to-SQL", "ملخصات تنفيذية مجدولة", "تنبيهات Slack والبريد"],
          },
          {
            id: "anomaly-drift-radar",
            title: "تنبيهات آلية للهوامش والتسرب",
            description:
              "فحص مستمر للإيرادات ونسب العيوب واستبقاء العملاء لاكتشاف مؤشرات الخطر المبكرة.",
            highlights: ["تقييم احتمالية التسرب", "تحليل الأسباب الجذرية", "توجيه تنبيهات الحدود"],
          },
          {
            id: "governed-semantic-layer",
            title: "طبقة دلالية محكومة للمؤشرات",
            description:
              "توحيد معادلات مؤشرات الأداء بين المالية والمبيعات والعمليات لضمان مصدر حقيقة واحد للجميع.",
            highlights: ["تعريفات KPI بإصدارات", "أمان على مستوى الصف", "مزامنة متعددة المستودعات"],
          },
        ],
        keyBenefits: [
          "يستبدل الجداول الأسبوعية الثابتة برؤية تنبؤية حية",
          "ينبه الفرق تلقائياً عند انحراف الهوامش أو المخزون أو اتفاقيات SLA",
          "تضمن الطبقة الدلالية المحكومة تطابق تعريفات الأداء لدى كل قسم",
        ],
        integrations: ["BigQuery و Snowflake", "PostgreSQL و MySQL", "بيانات SAP و ERP", "ملخصات Slack والبريد"],
        idealFor: ["سلاسل الإمداد والتجزئة", "SaaS والتقنية المالية", "العمليات الصناعية", "الإدارة التنفيذية"],
      },
    },
    materialManagement: {
      badge: "نظام ERP للمخزون وسلاسل الإمداد",
      titleLine1: "إدارة المواد",
      titleLine2: "برج مراقبة سلاسل الإمداد",
      subtitle:
        "تتبع موحد للمخزون متعدد المستودعات، وتحقق بالبوابات RFID، وتسلسلات اعتماد المشتريات، وإعادة الطلب التنبؤية.",
      exploreModulesBtn: "استكشف 6 وحدات أساسية",
      glanceVal: "Live",
      glanceLabel: "خفض أخطاء الاستلام",
      glanceSub: "تحقق آلي بالباركود وبوابات RFID",
      subnavSections: {
        overview: "نظرة عامة",
        simulator: "مختبر الإمداد",
        modules: "6 وحدات أساسية",
        deploy: "استشارة مؤسسية",
      },
      overviewLabel: "التميز في سلاسل الإمداد",
      overviewTitle: "مصمم لحل أعقد اختناقات سلاسل الإمداد والتوريد.",
      overviewBody:
        "بنية معيارية تتيح لعملياتك تفعيل التحكم اللحظي بالمخزون فوراً والتوسع نحو أتمتة RFID وتقييم الموردين والمشتريات التنبؤية مع نمو حجم المعاملات.",
      kpis: [
        { val: "Barcode", name: "نسبة أخطاء الاستلام", detail: "تحقق بالأرصفة عبر ماسحات الباركود و RFID" },
        { val: "Lot-Level", name: "دقة سجل المخزون", detail: "تتبع غير قابل للتعديل على مستوى الدفعة" },
        { val: "Multi-Tier", name: "اعتماد أسرع لأوامر الشراء", detail: "توجيه صلاحيات متعدد المستويات آلياً" },
      ],
      labLabel: "مختبر سلاسل الإمداد",
      labTitle: "محاكاة مزامنة المستودعات والعائد",
      deployModes: [
        { id: "vpc", label: "سحابة VPC خاصة", latency: "Low-Latency", sla: "High Availability", sync: "WebSockets لحظي" },
        { id: "hybrid", label: "هجين متعدد المصانع", latency: "Edge-to-Cloud", sla: "Multi-Zone HA", sync: "مزامنة الحافة والسحابة" },
        { id: "onprem", label: "ERP محلي", latency: "Local LAN", sla: "Multi-Zone HA", sync: "شبكة محلية / معزول" },
      ],
      topoNodes: {
        ingestTitle: "RFID والماسحات",
        ingestSub: "رصد بوابة الرصيف",
        coreTitle: "برج المراقبة",
        auditTitle: "الأوامر والتدقيق",
        auditSub: "مطابقة ثلاثية",
        erpTitle: "SAP / Tally ERP",
        erpSyncSuffix: "مزامنة",
      },
      specLatency: "زمن المزامنة:",
      specSla: "اتفاقية التشغيل:",
      specTransport: "النقل:",
      roiTag: "حاسبة عائد المخزون",
      roiSkusLabel: "صنف SKU نشط مُدار",
      roiHoursLabel: "توفير الساعات الشهري التقديري",
      roiHoursUnit: "ساعة",
      roiSavingsLabel: "التوفير السنوي التقديري",
      modulesLabel: "وحدات المؤسسة",
      modulesTitle: "ستة محركات متخصصة لسلاسل الإمداد",
      moduleReady: "جاهز للمؤسسات",
      modules: [
        {
          id: "multi-warehouse",
          title: "مخزون فوري متعدد المستودعات",
          description:
            "رؤية موحدة عبر مراكز التوزيع الإقليمية وخطوط الإنتاج ومناطق التجهيز بدقة مستوى الرف.",
          highlights: [
            "سجل مخزون مباشر بالرف والممر والطبلية",
            "أوامر التحويل والحجوزات بين المواقع",
            "تنبيهات لحظية لنقص المخزون وانتهاء الصلاحية",
          ],
        },
        {
          id: "approval-hierarchies",
          title: "تسلسلات اعتماد آلية",
          description:
            "توجيه ديناميكي لأوامر الشراء وفق القواعد مع موافقات الصلاحيات متعددة المستويات والتوقيع الرقمي.",
          highlights: [
            "قواعد تصعيد قابلة للتهيئة حسب سقف الإنفاق",
            "اعتماد إداري بنقرة واحدة عبر الجوال والبريد",
            "مطابقة ثلاثية كاملة بين أمر الشراء والاستلام",
          ],
        },
        {
          id: "vendor-scorecards",
          title: "بطاقات أداء ومواعيد الموردين",
          description:
            "تتبع آلي لالتزام الموردين بالتسليم، وتقلب الأسعار، ونسب الرفض، والامتثال التعاقدي.",
          highlights: [
            "تقييم OTIF الآلي للتسليم الكامل في الموعد",
            "تحليلات تاريخية لتباين أسعار الوحدة",
            "خزنة مستندات SLA وامتثال الموردين",
          ],
        },
        {
          id: "rfid-gate",
          title: "لوجستيات البوابات بالباركود و RFID",
          description:
            "تحقق فائق السرعة عند الاستلام والصرف عبر الماسحات المحمولة مما يقلل أخطاء الإدخال بنسبة 98%.",
          highlights: [
            "جاهز لأجهزة Zebra و Honeywell المحمولة",
            "تشغيل تلقائي لبوابات RFID عند الأرصفة",
            "سجلات فورية للفروقات مدعومة بالصور",
          ],
        },
        {
          id: "audit-compliance",
          title: "الجاهزية للتدقيق والامتثال",
          description:
            "سجلات معاملات غير قابلة للتعديل، وتتبّع للدفعات، وتقارير فروقات آلية للتدقيق المالي.",
          highlights: [
            "تتبّع شامل لنسب الدفعات والأرقام التسلسلية",
            "مسار تدقيق محمي لإجراءات المستخدمين",
            "مطابقة تلقائية مع ERP ودفتر الأستاذ",
          ],
        },
        {
          id: "smart-reorder",
          title: "حدود إعادة الطلب الذكية",
          description:
            "حسابات تنبؤية للحد الأدنى من المخزون تُطلق طلبات شراء آلية قبل حدوث أي نفاد.",
          highlights: [
            "تنبؤ موسمي بالطلب ومهل التوريد",
            "مسودات RFQ تلقائية للموردين المفضلين",
            "تحسين ديناميكي لمخزون الأمان",
          ],
        },
      ],
      ctaTitle: "هل أنت مستعد لتحديث عمليات المواد والمخزون؟",
      ctaSubtitle:
        "احجز عرضاً تقنياً مخصصاً مع مهندسي الحلول في روكس لاستكشاف خيارات النشر لمؤسستك.",
      ctaButton: "اطلب استشارة مؤسسية",
    },
  },
};
