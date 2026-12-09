export type ProductIconName =
  | "boxes"
  | "calendar-check"
  | "wrench"
  | "activity"
  | "sparkles"
  | "cpu";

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
    slug: "ai-knowledge-copilot",
    name: "Roacs AI Knowledge Copilot",
    shortName: "AI Knowledge Copilot",
    href: "/products/ai-knowledge-copilot",
    category: "Enterprise Generative AI",
    tagline: "Private RAG assistants & enterprise LLM workflows",
    shortDescription:
      "Deploy private, source-cited AI assistants over internal SOPs, engineering docs, contracts, and ERP records with strict role-based security.",
    overview:
      "Turn fragmented PDFs, wikis, tickets, and databases into instant, verifiable answers. Roacs AI Knowledge Copilot delivers enterprise-grade Retrieval-Augmented Generation (RAG) with zero data leakage, granular permissions, and automated workflow agents.",
    icon: "sparkles",
    badge: "Private Enterprise LLM",
    heroHeadline: "PRIVATE ENTERPRISE AI COPILOT & RAG ENGINE",
    heroSubtitle:
      "Empower teams with instant source-cited answers across SOPs, engineering wikis, and operational databases inside your private cloud boundary.",
    heroImage: "/images/products/ai-copilot-hero.jpg",
    accentColor: "#ED1918",
    metrics: [
      { label: "Knowledge Lookup", value: "8x Faster", detail: "Instant cited answers vs manual search" },
      { label: "Citation Precision", value: "97.6%", detail: "Strict grounded retrieval with page links" },
      { label: "Data Isolation", value: "100%", detail: "Zero external model training on your data" },
    ],
    modules: [
      {
        id: "grounded-rag-search",
        title: "Grounded Multi-Document RAG Search",
        description:
          "Indexes PDFs, Confluence pages, spreadsheets, and SOP manuals with hybrid vector + keyword retrieval and exact source citations.",
        highlights: ["Hybrid semantic search", "Inline document citations", "Multi-format ingestion"],
      },
      {
        id: "role-governed-access",
        title: "Permission-Aware AI Guardrails",
        description:
          "Mirrors your SSO and department ACLs so employees only retrieve insights from documents they are authorized to view.",
        highlights: ["SSO / RBAC enforcement", "PII redaction filters", "Full prompt audit trails"],
      },
      {
        id: "workflow-ai-agents",
        title: "Automated Triage & Summarization Agents",
        description:
          "Generate meeting briefs, RFP first drafts, support ticket resolutions, and compliance checklists automatically.",
        highlights: ["RFP & proposal drafting", "Ticket auto-routing", "Executive digest reports"],
      },
      {
        id: "flexible-model-router",
        title: "Multi-Model Cloud & On-Prem Router",
        description:
          "Route tasks intelligently across Gemini, OpenAI, Anthropic, or private VPC-hosted open weights based on latency and cost.",
        highlights: ["Model fallback routing", "Token & cost budgets", "Private VPC deployment"],
      },
    ],
    keyBenefits: [
      "Cuts employee onboarding and SOP lookup times from hours to seconds",
      "Prevents hallucinated answers by enforcing verifiable inline source citations",
      "Connects directly with Slack, Teams, CRM, and internal ticketing queues",
    ],
    integrations: ["Google Workspace & SharePoint", "Slack & MS Teams", "PostgreSQL / pgvector", "SSO / SAML 2.0"],
    idealFor: ["Enterprise Operations", "Engineering & Support Teams", "Legal & Compliance", "Consulting & Finance"],
  },
  {
    slug: "vision-predictive-ai",
    name: "Vision & Predictive Analytics AI",
    shortName: "Vision & Predictive AI",
    href: "/products/vision-predictive-ai",
    category: "Computer Vision & ML",
    tagline: "Real-time inspection AI, safety alerts & demand forecasting",
    shortDescription:
      "Automate visual quality inspection, workplace PPE safety monitoring, telemetry anomaly detection, and demand forecasting with custom ML.",
    overview:
      "Bring real-time visual intelligence and predictive machine learning directly to your operations floor and cloud streams. Detect manufacturing defects, monitor safety compliance, and forecast equipment failures or inventory surges before disruptions happen.",
    icon: "cpu",
    badge: "Industrial Vision & ML",
    heroHeadline: "REAL-TIME COMPUTER VISION & PREDICTIVE AI",
    heroSubtitle:
      "Automate quality inspection, safety hazard detection, and operational forecasting across cameras, sensors, and enterprise telemetry streams.",
    heroImage: "/images/products/vision-analytics-hero.jpg",
    accentColor: "#9E1232",
    metrics: [
      { label: "Defect Catch Rate", value: "99.3%", detail: "Sub-second line inspection inference" },
      { label: "Safety Incidents", value: "-58%", detail: "Automated PPE & zone breach alerts" },
      { label: "Forecast Lift", value: "+34%", detail: "ML demand & maintenance modeling" },
    ],
    modules: [
      {
        id: "visual-defect-inspection",
        title: "Automated Visual Quality Inspection",
        description:
          "High-speed camera inference models engineered to spot surface scratches, assembly misalignments, and packaging defects on the line.",
        highlights: ["Sub-50ms edge inference", "Defect heatmaps", "Automated reject triggers"],
      },
      {
        id: "ehs-safety-vision",
        title: "Workplace Safety & PPE Monitoring",
        description:
          "Privacy-safe CCTV analytics detecting missing helmets/vests, restricted-zone entries, and forklift proximity hazards in real time.",
        highlights: ["Instant alert dispatch", "Zone intrusion rules", "Shift compliance logs"],
      },
      {
        id: "predictive-maintenance-ml",
        title: "Predictive Maintenance & Anomaly ML",
        description:
          "Time-series models analyzing vibration, temperature, and load telemetry to flag component wear days before breakdown.",
        highlights: ["Early failure warnings", "Remaining useful life", "Auto EAM work orders"],
      },
      {
        id: "demand-forecasting",
        title: "Demand & Inventory Forecasting Engine",
        description:
          "Multi-horizon ML forecasting blending historical orders, seasonality, and supplier lead times to optimize stock allocation.",
        highlights: ["SKU-level forecasts", "Safety-stock tuning", "Scenario simulations"],
      },
    ],
    keyBenefits: [
      "Reduces manual quality inspection fatigue and costly downstream scrap",
      "Strengthens OSHA/EHS workplace safety with proactive real-time hazard alerts",
      "Feeds predictions directly into Material Management and Asset Management workflows",
    ],
    integrations: ["RTSP / IP Cameras", "NVIDIA Jetson & Edge Nodes", "IoT MQTT Streams", "Roacs Material & EAM"],
    idealFor: ["Manufacturing & Assembly", "Warehouses & Ports", "Energy & Utilities", "Construction Sites"],
  },
  {
    slug: "accupose",
    name: "Accupose — AI Yoga & Posture Platform",
    shortName: "Accupose",
    href: "/products/accupose",
    category: "Wellness & Biomechanics AI",
    tagline: "AI-guided yoga alignment & clinical posture analytics",
    shortDescription:
      "Real-time computer-vision yoga pose alignment, biomechanical joint angle tracking, guided mobility flows, and longitudinal recovery insights.",
    overview:
      "Accupose combines vision-based skeletal pose estimation with intuitive yoga and physical wellness coaching. Practitioners, yoga studios, and physiotherapy clinics receive instant posture alignment cues, symmetry scoring, and multi-week mobility progress analytics.",
    icon: "activity",
    badge: "AI Yoga & Posture Suite",
    heroHeadline: "AI-POWERED YOGA & POSTURE PRECISION",
    heroSubtitle:
      "Transform every yoga practice and rehabilitation session with real-time skeletal alignment feedback, joint-angle telemetry, and guided recovery flows.",
    heroImage: "/images/products/accupose-hero.jpg",
    accentColor: "#9E1232",
    metrics: [
      { label: "Pose Alignment Accuracy", value: "98.2%", detail: "33-point skeletal landmark tracking" },
      { label: "Assessment Speed", value: "45% Faster", detail: "Automated biomechanical session reports" },
      { label: "Practice Adherence", value: "2.4x", detail: "Visual progress & posture streaks" },
    ],
    modules: [
      {
        id: "real-time-pose-ai",
        title: "Real-Time Yoga Pose Alignment AI",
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
        title: "Adaptive Yoga & Recovery Flows",
        description:
          "Curated beginner-to-advanced asana sequences and posture correction routines tailored to individual flexibility baselines.",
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
      "Reduces injury risk during solo yoga practice with instant alignment feedback",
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
    heroImage: "/images/material/module-1.jpg",
    accentColor: "#ED1918",
    metrics: [
      { label: "Inventory Accuracy", value: "99.4%", detail: "Bin-level RFID & barcode parity" },
      { label: "Stock-Out Reduction", value: "64%", detail: "Predictive minimum threshold alerts" },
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
      "Full GST, tax, and financial audit readiness out of the box",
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
    heroImage: "/images/products/lms-hero.jpg",
    accentColor: "#9E1232",
    metrics: [
      { label: "Approval Turnaround", value: "< 2 Hrs", detail: "Instant mobile, web & email sign-offs" },
      { label: "Policy Compliance", value: "100%", detail: "Automated accruals & carry-forward rules" },
      { label: "Payroll Sync Accuracy", value: "99.9%", detail: "Zero manual LOP or balance errors" },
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
    heroImage: "/images/products/asset-management-hero.jpg",
    accentColor: "#ED1918",
    metrics: [
      { label: "Unplanned Downtime", value: "-42%", detail: "Preventive maintenance calendars" },
      { label: "Audit Cycle Time", value: "5x Faster", detail: "Mobile QR & RFID physical verification" },
      { label: "Asset Recovery", value: "99.1%", detail: "Chain-of-custody assignment logs" },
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
];

export function getProductBySlug(slug: string): ProductItem | undefined {
  return productsData.find((p) => p.slug === slug);
}
