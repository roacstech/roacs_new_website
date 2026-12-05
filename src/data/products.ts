export type ProductIconName =
  | "boxes"
  | "graduation-cap"
  | "wrench"
  | "users"
  | "trending-up"
  | "receipt";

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
    name: "Learning Management System (LMS)",
    shortName: "LMS",
    href: "/products/lms",
    category: "Workforce & Academic Learning",
    tagline: "AI-driven corporate training, courses & certifications",
    shortDescription:
      "Deliver structured onboarding, compliance training, adaptive assessments, live classrooms, and verifiable digital certificates at scale.",
    overview:
      "Roacs LMS transforms how enterprises, universities, and training academies onboard talent and certify teams. Combine SCORM/xAPI course authoring, proctored assessments, role-based learning paths, and automated compliance renewals in one intuitive portal.",
    icon: "graduation-cap",
    badge: "Enterprise Learning Cloud",
    heroHeadline: "INTELLIGENT ENTERPRISE LEARNING & CERTIFICATION",
    heroSubtitle:
      "Scale employee onboarding, regulatory compliance, and technical upskilling with personalized curricula and automated certification tracking.",
    heroImage: "/images/products/lms-hero.jpg",
    accentColor: "#9E1232",
    metrics: [
      { label: "Course Completion", value: "91%", detail: "With adaptive nudges & micro-modules" },
      { label: "Onboarding Time", value: "-48%", detail: "Role-based automated tracks" },
      { label: "Audit Compliance", value: "100%", detail: "Real-time license & renewal tracking" },
    ],
    modules: [
      {
        id: "course-builder",
        title: "Modular Course & Curriculum Studio",
        description:
          "Drag-and-drop authoring supporting HD video, SCORM 1.2/2004, xAPI, PDFs, and interactive quizzes.",
        highlights: ["Branching learning paths", "Cohort scheduling", "Prerequisite gating"],
      },
      {
        id: "live-virtual-classroom",
        title: "Live Instructor & Hybrid Classrooms",
        description:
          "Schedule webinars, track attendance automatically, and publish recorded replays to learner libraries.",
        highlights: ["Automated attendance logs", "Breakout cohorts", "Session Q&A & polls"],
      },
      {
        id: "assessments-proctoring",
        title: "Adaptive Exams & Skill Assessments",
        description:
          "Randomized question banks, timed assessments, practical rubric grading, and integrity controls.",
        highlights: ["Weighted competency scoring", "Instant feedback keys", "Retake rulebooks"],
      },
      {
        id: "certifications-compliance",
        title: "Automated Certifications & Renewals",
        description:
          "Issue QR-verifiable certificates and trigger automatic refresher enrollments before expiry.",
        highlights: ["Expiring license radar", "Department heatmaps", "One-click audit exports"],
      },
    ],
    keyBenefits: [
      "Centralizes SOPs, safety inductions, and leadership programs in one workspace",
      "Real-time skill-gap dashboards for HR managers and department heads",
      "Mobile-friendly offline sync so field technicians and students can learn anywhere",
    ],
    integrations: ["SAML 2.0 / SSO", "Microsoft Teams & Zoom", "SCORM / xAPI", "HRMS Sync"],
    idealFor: ["Corporate L&D", "Universities & EdTech", "Healthcare Compliance", "Manufacturing Safety"],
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
  {
    slug: "hrms",
    name: "HRMS & Workforce Suite",
    shortName: "HRMS & Payroll",
    href: "/products/hrms",
    category: "People Operations & Payroll",
    tagline: "Biometric attendance, shift rosters, payroll & self-service",
    shortDescription:
      "Streamline employee lifecycles from recruitment and shift scheduling to biometric attendance, tax-compliant payroll, and appraisals.",
    overview:
      "Unify multi-shift workforces, remote teams, and contractors inside a single HR operating system. Automate leave policies, biometric/geo-fenced attendance capture, statutory payroll deductions, and quarterly performance reviews.",
    icon: "users",
    badge: "Workforce Operating System",
    heroHeadline: "UNIFIED HRMS, ATTENDANCE & PAYROLL AUTOMATION",
    heroSubtitle:
      "Empower HR teams and plant supervisors with accurate shift rosters, one-click statutory payroll, and frictionless employee self-service.",
    heroImage: "/images/products/hrms-hero.jpg",
    accentColor: "#9E1232",
    metrics: [
      { label: "Payroll Processing", value: "< 15 Min", detail: "Automated attendance-to-payslip run" },
      { label: "Roster Accuracy", value: "99.7%", detail: "Biometric & geo-fence sync" },
      { label: "Self-Service Adoption", value: "94%", detail: "Leave, claims & tax declarations" },
    ],
    modules: [
      {
        id: "biometric-attendance",
        title: "Shift Rosters & Biometric Sync",
        description:
          "Connect factory biometrics and mobile GPS check-ins to real-time overtime and late rules.",
        highlights: ["Rotating shift templates", "Geo-fenced field check-in", "Comp-off automation"],
      },
      {
        id: "payroll-compliance",
        title: "One-Click Statutory Payroll",
        description:
          "Automated salary structures, PF/ESI/TDS deductions, arrears, and bank disbursement files.",
        highlights: ["Error-free payslips", "Form-16 & tax projections", "Multi-branch pay groups"],
      },
      {
        id: "recruitment-onboarding",
        title: "Applicant Tracking & Digital Onboarding",
        description:
          "Manage job requisitions, interview scorecards, offer letters, and Day-1 KYC collection.",
        highlights: ["Offer letter templates", "Document verification", "IT/Asset provisioning triggers"],
      },
      {
        id: "performance-okr",
        title: "OKRs, Appraisals & Exit Workflows",
        description:
          "Structured 360-degree review cycles, KPI tracking, and clear full-and-final settlement checklists.",
        highlights: ["Quarterly goal check-ins", "Increment modeling", "Clearance sign-off flows"],
      },
    ],
    keyBenefits: [
      "Eliminates payroll calculation errors and manual attendance sheet consolidation",
      "Connects seamlessly with LMS training and Asset Management custody handoffs",
      "Gives executives live headcount, attrition, and overtime cost visibility",
    ],
    integrations: ["ZKTeco / eSSL Biometrics", "Roacs LMS & EAM", "Banking NEFT Exports", "Slack / Teams"],
    idealFor: ["Multi-Shift Factories", "IT & Consulting Firms", "Retail Chains", "Healthcare Networks"],
  },
  {
    slug: "crm",
    name: "Enterprise CRM & Revenue Pipeline",
    shortName: "Smart CRM",
    href: "/products/crm",
    category: "Sales & Customer Intelligence",
    tagline: "Lead automation, omnichannel inbox, quotes & SLA ticketing",
    shortDescription:
      "Capture every inquiry, accelerate B2B deal pipelines, generate branded proposals, and manage post-sale support SLAs in one hub.",
    overview:
      "Built for fast-moving B2B sales and account management teams that need clarity without bloated complexity. Track deal stages, automate follow-up cadences, generate instant CPQ quotations, and hand closed accounts straight into delivery and support.",
    icon: "trending-up",
    badge: "Revenue & Client Engine",
    heroHeadline: "ACCELERATE PIPELINES & CLIENT RETENTION",
    heroSubtitle:
      "Convert high-intent leads faster with automated routing, interactive deal forecasting, instant quoting, and SLA-backed account service.",
    heroImage: "/images/products/crm-hero.jpg",
    accentColor: "#ED1918",
    metrics: [
      { label: "Lead Response Time", value: "4x Faster", detail: "Instant round-robin & territory routing" },
      { label: "Quote Turnaround", value: "70% Less", detail: "Rule-based CPQ proposal builder" },
      { label: "Forecast Accuracy", value: "93%", detail: "Weighted stage & activity scoring" },
    ],
    modules: [
      {
        id: "lead-pipeline",
        title: "Visual Deal Pipelines & Forecasting",
        description:
          "Kanban & table views with probability weighting, deal aging alerts, and manager roll-ups.",
        highlights: ["Auto-lead capture forms", "Territory assignment", "Win/loss analytics"],
      },
      {
        id: "cpq-quotations",
        title: "CPQ Proposals & Approval Workflows",
        description:
          "Generate multi-line quotes with margin guardrails, discount approvals, and PDF e-sign.",
        highlights: ["Dynamic pricing tiers", "Tax & currency rules", "1-click invoice handoff"],
      },
      {
        id: "omnichannel-timeline",
        title: "360° Client & Communication Timeline",
        description:
          "Every email, call log, WhatsApp update, and meeting note unified under one account record.",
        highlights: ["Email 2-way sync", "Automated follow-up sequences", "Stakeholder org charts"],
      },
      {
        id: "support-sla",
        title: "Post-Sale Support & AMC Desk",
        description:
          "Convert customer issues into SLA-tracked tickets connected to active contracts and assets.",
        highlights: ["Escalation timers", "CSAT pulse surveys", "Renewal pipeline triggers"],
      },
    ],
    keyBenefits: [
      "Zero dropped leads with automated follow-up reminders and ownership rules",
      "Shorter B2B sales cycles through standardized approval-safe quoting",
      "Seamless handoff from Sales win to ERP invoicing and project delivery",
    ],
    integrations: ["Gmail / Outlook 365", "WhatsApp Business API", "Roacs ERP Billing", "Webhooks"],
    idealFor: ["B2B Sales Teams", "Industrial Distributors", "SaaS & IT Agencies", "Real Estate"],
  },
  {
    slug: "erp-billing",
    name: "Cloud ERP & Automated Billing",
    shortName: "ERP & Billing",
    href: "/products/erp-billing",
    category: "Finance & Operations Core",
    tagline: "Multi-entity invoicing, GST/tax compliance & P&L analytics",
    shortDescription:
      "Automate recurring invoicing, e-way/GST compliance, accounts payable & receivable, multi-currency ledgers, and executive P&L dashboards.",
    overview:
      "Designed as the financial backbone connecting inventory, procurement, projects, and sales. Automate GST/VAT e-invoicing, credit control holds, vendor bill matching, and multi-branch consolidation with live cash-flow visibility.",
    icon: "receipt",
    badge: "Financial Operations Core",
    heroHeadline: "AUTOMATED BILLING, TAX COMPLIANCE & CLOUD ERP",
    heroSubtitle:
      "Unify multi-branch accounting, automated milestone billing, vendor reconciliation, and real-time cash-flow intelligence.",
    heroImage: "/images/products/erp-billing-hero.jpg",
    accentColor: "#9E1232",
    metrics: [
      { label: "Month-End Close", value: "3x Faster", detail: "Automated ledger reconciliation" },
      { label: "DSO Reduction", value: "-26%", detail: "Smart payment reminders & links" },
      { label: "E-Invoice Accuracy", value: "100%", detail: "Built-in GST & tax validation" },
    ],
    modules: [
      {
        id: "smart-invoicing",
        title: "Automated Invoicing & E-Way Compliance",
        description:
          "Generate GST-compliant tax invoices, credit notes, and recurring retainers with one click.",
        highlights: ["IRN & QR e-invoicing", "Subscription billing", "Credit limit enforcement"],
      },
      {
        id: "ap-ar-matching",
        title: "3-Way PO, GRN & Bill Matching",
        description:
          "Eliminate overbilling by matching vendor invoices directly against approved POs and GRNs.",
        highlights: ["Duplicate bill blocker", "TDS/tax auto-compute", "Aging bucket alerts"],
      },
      {
        id: "multi-entity-ledger",
        title: "Multi-Branch & Multi-Currency Ledger",
        description:
          "Consolidate P&L, balance sheets, and cost-center budgets across subsidiaries effortlessly.",
        highlights: ["Real-time FX rates", "Cost-center tagging", "Role-based approvals"],
      },
      {
        id: "cfo-analytics",
        title: "Executive Cash-Flow & Margin Radar",
        description:
          "Track daily receivables, payables, burn rate, and SKU/project profitability in live charts.",
        highlights: ["90-day cash forecast", "Margin variance alerts", "Board-ready exports"],
      },
    ],
    keyBenefits: [
      "Closes the loop between Material Management procurement, CRM sales, and Finance",
      "Prevents leakage via automated 3-way matching and credit-hold controls",
      "Export audit-ready trial balances and tax filings at any moment",
    ],
    integrations: ["GSTN / E-Invoice API", "Roacs Material & CRM", "Payment Gateways", "Tally / CSV Sync"],
    idealFor: ["Mid-to-Large Enterprises", "Manufacturing Groups", "Multi-Branch Retail", "SaaS & Services"],
  },
];

export function getProductBySlug(slug: string): ProductItem | undefined {
  return productsData.find((p) => p.slug === slug);
}
