export type ProductIconName =
  | "boxes"
  | "calendar-check"
  | "wrench"
  | "activity"
  | "shield-check"
  | "scan-eye";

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
    slug: "ehs",
    name: "EHS — Environmental, Health & Safety",
    shortName: "EHS",
    href: "/products/ehs",
    category: "Industrial Safety & Compliance AI",
    tagline: "AI hazard monitoring, permits, audits & safety compliance",
    shortDescription:
      "Digitize workplace safety inspections, incident investigations, permit-to-work approvals, environmental telemetry, and OSHA/ISO compliance audits.",
    overview:
      "Roacs EHS unifies environmental, health, and workplace safety governance across plants, construction sites, and warehouses. Automate hazard reporting, digital work permits, corrective and preventive actions (CAPA), and AI-assisted risk scoring inside one real-time compliance hub.",
    icon: "shield-check",
    badge: "Enterprise Safety & Compliance AI",
    heroHeadline: "AI-DRIVEN ENVIRONMENTAL, HEALTH & SAFETY (EHS)",
    heroSubtitle:
      "Eliminate workplace blind spots with automated incident reporting, digital permit-to-work workflows, safety audits, and predictive risk governance.",
    heroImage: "/images/products/ehs-hero.jpg",
    accentColor: "#ED1918",
    metrics: [
      { label: "Incident Reduction", value: "-62%", detail: "Proactive hazard & near-miss resolution" },
      { label: "Audit Readiness", value: "100%", detail: "ISO 45001, ISO 14001 & OSHA logs" },
      { label: "Permit Turnaround", value: "4x Faster", detail: "Mobile digital LOTO & hot-work sign-off" },
    ],
    modules: [
      {
        id: "incident-hazard-mgmt",
        title: "Incident, Near-Miss & CAPA Tracking",
        description:
          "Capture site incidents and near-misses via mobile photo logs with automated root-cause analysis and corrective action closure workflows.",
        highlights: ["Mobile hazard capture", "Root-cause templates", "CAPA SLA escalations"],
      },
      {
        id: "digital-permit-to-work",
        title: "Digital Permit-to-Work & LOTO",
        description:
          "Standardize confined space, hot work, electrical LOTO, and height clearances with multi-level digital checklists and hazard validations.",
        highlights: ["Conflict zone checks", "Contractor sign-offs", "QR permit verification"],
      },
      {
        id: "safety-inspections-audits",
        title: "AI-Assisted Safety Audits & Inspections",
        description:
          "Schedule recurring walkthrough checklists across facilities and turn non-conformities directly into tracked remediation tickets.",
        highlights: ["Custom checklist builder", "Risk score heatmaps", "One-click audit reports"],
      },
      {
        id: "environmental-compliance",
        title: "Environmental Telemetry & Sustainability",
        description:
          "Monitor air emissions, waste disposal manifests, water usage, and energy thresholds against regulatory compliance limits.",
        highlights: ["Threshold alert rules", "ESG regulatory exports", "Sensor & manual logs"],
      },
    ],
    keyBenefits: [
      "Replaces paper safety checklists and scattered incident spreadsheets across sites",
      "Prevents recurring workplace injuries through closed-loop CAPA accountability",
      "Generates regulator-ready OSHA and ISO audit trails in seconds",
    ],
    integrations: ["Roacs PPE Detection", "IoT Environmental Sensors", "HRMS & Access Control", "SSO / Active Directory"],
    idealFor: ["Manufacturing Plants", "Construction & EPC", "Oil, Gas & Energy", "Warehouses & Logistics"],
  },
  {
    slug: "ppe-detection",
    name: "AI PPE Detection System",
    shortName: "PPE Detection",
    href: "/products/ppe-detection",
    category: "Computer Vision Safety AI",
    tagline: "Real-time AI detection for helmets, vests, gloves & zones",
    shortDescription:
      "Real-time computer-vision monitoring across site cameras to detect missing helmets, safety vests, goggles, gloves, and restricted-zone breaches.",
    overview:
      "Roacs AI PPE Detection transforms existing CCTV and edge camera feeds into continuous workplace safety guardians. Automatically verify hard hats, high-visibility vests, eye protection, gloves, safety boots, and restricted danger-zone boundaries in real time.",
    icon: "scan-eye",
    badge: "Computer Vision Safety AI",
    heroHeadline: "REAL-TIME AI PPE DETECTION & ZONE SAFETY",
    heroSubtitle:
      "Detect missing hard hats, vests, gloves, and restricted-zone entries automatically across live camera streams with instant supervisor alerts.",
    heroImage: "/images/products/ppe-detection-hero.jpg",
    accentColor: "#9E1232",
    metrics: [
      { label: "Detection Accuracy", value: "99.1%", detail: "Multi-class helmet, vest & gear inference" },
      { label: "PPE Violations", value: "-74%", detail: "Real-time gate & floor compliance nudges" },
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
        highlights: ["Zero-delay alerts", "Snapshot evidence logs", "Auto EHS ticket sync"],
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
      "Connects violation events straight into Roacs EHS incident workflows",
    ],
    integrations: ["RTSP / ONVIF IP Cameras", "NVIDIA Jetson & Edge GPU", "Roacs EHS Platform", "Teams / Slack / Webhooks"],
    idealFor: ["Factories & Assembly Lines", "Construction Sites", "Ports & Logistics Yards", "Mining & Heavy Industry"],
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
