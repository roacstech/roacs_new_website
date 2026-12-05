export type ProductIconName = "boxes" | "calendar-check" | "wrench";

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
