import type { StaffingPageConfig } from "./staffAugmentation";

export const INDUSTRY_LOCATION_PAGES: Record<string, StaffingPageConfig> = {
  "manufacturing-software-development": {
    slug: "manufacturing-software-development",
    path: "/industries/manufacturing-software-development",
    eyebrow: "Manufacturing Software Engineering",
    seoTitle: "Manufacturing Software Development Company | Roacs Corporation",
    metaDescription:
      "Manufacturing software development for production, inventory, quality, maintenance and safety workflows, integrated with ERP and plant systems.",
    h1: "Manufacturing Software Development Company",
    lead: "Build custom factory operations portals, BOM & raw-material tracking, quality inspection workflows, and plant safety systems—integrated cleanly with your ERP and shop-floor hardware.",
    ctaLabel: "Discuss Manufacturing Software",
    keywords: [
      "manufacturing software development company",
      "custom manufacturing software",
      "factory operations software",
      "ERP for manufacturing",
    ],
    stackKicker: "Plant & Operations Modules",
    stackTitle: "Software Engineered for Discrete & Process Manufacturing",
    stackGroups: [
      {
        group: "Production & Shop Floor",
        items: [
          "Work Order & Shift Tracking",
          "BOM & Kitting Workflows",
          "Downtime & OEE Logs",
          "Operator Tablet Interfaces",
        ],
      },
      {
        group: "Inventory & Traceability",
        items: [
          "Raw Material & WIP Control",
          "Lot, Batch & Serial Genealogy",
          "Barcode & RFID Gate GRN",
          "Cycle Count Reconciliation",
        ],
      },
      {
        group: "Quality & Plant Safety",
        items: [
          "In-Line QC Hold & Release",
          "LOTO & Machine Safety Logs",
          "Incident & CAPA Workflows",
          "AI PPE & Zone Monitoring",
        ],
      },
      {
        group: "ERP & Hardware Sync",
        items: [
          "SAP, Tally & Oracle Connectors",
          "Zebra / Honeywell Scanners",
          "Weighbridge & PLC Bridges",
          "Multi-Plant Executive BI",
        ],
      },
    ],
    stepsKicker: "Factory Rollout",
    stepsTitle: "From Spreadsheets & Legacy Tools to Real-Time Plant Control",
    screeningSteps: [
      {
        step: "01",
        title: "Shop-Floor & ERP Discovery",
        detail:
          "Map receiving, stores, production lines, QC checkpoints, and ERP sync points before scoping modules.",
      },
      {
        step: "02",
        title: "Operator-Friendly UX & Scanners",
        detail:
          "Design fast tablet and handheld barcode screens that floor teams adopt without slowing down shifts.",
      },
      {
        step: "03",
        title: "Incremental Plant Deployment",
        detail:
          "Roll out module by module—stores, production, quality, or EHS—with zero disruption to active lines.",
      },
      {
        step: "04",
        title: "Multi-Plant Scaling & Handover",
        detail:
          "Standardize KPIs across facilities with full source ownership and long-term engineering support.",
      },
    ],
    engagementKicker: "Engagement Options",
    engagementTitle: "Flexible Delivery for Single Plants & Multi-Site Groups",
    engagementModels: [
      {
        title: "Custom Factory Operations Build",
        bestFor: "Plants outgrowing spreadsheets or rigid off-the-shelf ERPs",
        detail:
          "Tailored production, QC, and dispatch portals built around your exact routing and approvals.",
      },
      {
        title: "Material Management + EHS Rollout",
        bestFor: "Manufacturers needing rapid inventory & safety control",
        detail:
          "Deploy Roacs Material Management and EHS AI platforms configured to your plant taxonomy.",
      },
      {
        title: "Dedicated Manufacturing Tech Pod",
        bestFor: "Industrial groups modernizing legacy plant systems",
        detail:
          "Senior full-stack, mobile, and integration engineers working alongside your plant IT leads.",
      },
    ],
    profilesKicker: "Core Capabilities",
    profilesTitle: "Proven Building Blocks for Manufacturers",
    sampleProfiles: [
      {
        title: "Material & BOM Execution",
        experience: "Stores & Production",
        coreStack: ["Barcode / RFID", "FIFO/FEFO", "Lot Traceability", "ERP Sync"],
        highlights: "Real-time raw-material kitting, gate receiving, and work-order issue reconciliation.",
      },
      {
        title: "Plant EHS & Vision Safety",
        experience: "Shop-Floor Safety",
        coreStack: ["LOTO Permits", "Near-Miss App", "CAPA SLA", "AI PPE Vision"],
        highlights: "Unifies shift inspections, machine safety permits, and optional RTSP camera PPE alerts.",
      },
      {
        title: "Multi-Plant Executive Portal",
        experience: "Cross-Site Visibility",
        coreStack: ["Shift Output", "Scrap Variance", "Vendor SLAs", "Audit Exports"],
        highlights: "Consolidates production, inventory, and quality metrics across multiple facilities.",
      },
    ],
    faqs: [
      {
        question: "Can you integrate custom manufacturing software with SAP or Tally?",
        answer:
          "Yes. We build reliable REST, webhook, and batch synchronization bridges so shop-floor execution stays in sync with your financial ERP.",
      },
      {
        question: "Do we need to replace our existing barcode scanners or cameras?",
        answer:
          "No. Our systems work with standard Zebra/Honeywell Android scanners, USB readers, and existing RTSP IP cameras.",
      },
      {
        question: "Can we start with one plant module like inventory or safety before expanding?",
        answer:
          "Yes. Most manufacturers start with material management or EHS inspections at one plant and expand cleanly across lines and sites.",
      },
      {
        question: "Do we retain full ownership of custom software built for our plants?",
        answer:
          "Yes. Custom software is delivered directly to your repository with 100% source code ownership.",
      },
    ],
    relatedTitle: "Related Manufacturing Solutions",
    relatedLinks: [
      {
        label: "Manufacturing Material Management",
        href: "/industries/manufacturing-material-management-software",
        type: "Product",
      },
      {
        label: "EHS Software for Manufacturing",
        href: "/industries/manufacturing-ehs-software",
        type: "Safety",
      },
      {
        label: "Manufacturing Industry Overview",
        href: "/industries/manufacturing-iot",
        type: "Overview",
      },
      {
        label: "Enterprise Software Development",
        href: "/services/enterprise-software-development",
        type: "Service",
      },
    ],
  },

  "construction-software-development": {
    slug: "construction-software-development",
    path: "/industries/construction-software-development",
    eyebrow: "Construction & EPC Engineering",
    seoTitle: "Construction Software Development Company | Roacs Corporation",
    metaDescription:
      "Construction software development for material control, site safety, workforce, equipment and project reporting across distributed construction teams.",
    h1: "Construction Software Development Company",
    lead: "Connect jobsites, central yards, subcontractors, and head-office project controls with offline-ready field apps, BOQ material tracking, equipment logs, and site safety workflows.",
    ctaLabel: "Discuss Construction Software",
    keywords: [
      "construction software development company",
      "custom construction software",
      "construction project management software development",
    ],
    stackKicker: "Jobsite & Head-Office Modules",
    stackTitle: "Digital Infrastructure for Contractors & EPC Teams",
    stackGroups: [
      {
        group: "Site Material & Yards",
        items: [
          "Foreman Mobile Requisitions",
          "Yard-to-Site Transfer Slips",
          "Gate GRN & Photo Proof",
          "BOQ & Cost-Code Allocation",
        ],
      },
      {
        group: "Safety & Subcontractors",
        items: [
          "Offline Daily Site Walks",
          "Permit-to-Work & JSA",
          "Subcontractor Hazard Notices",
          "Gate PPE Camera Alerts",
        ],
      },
      {
        group: "Field & Equipment Ops",
        items: [
          "Daily Progress Reports (DPR)",
          "Plant & Machinery Logs",
          "Crew Attendance & Shifts",
          "Offline-First Mobile Sync",
        ],
      },
      {
        group: "Controls & Accounting",
        items: [
          "BOQ vs. Actual Variance",
          "Subcontractor Billing Bills",
          "Three-Way Invoice Match",
          "ERP & Procore Integrations",
        ],
      },
    ],
    stepsKicker: "Jobsite Delivery",
    stepsTitle: "Built for Intermittent Signal & High Field Adoption",
    screeningSteps: [
      {
        step: "01",
        title: "Field & Head-Office Workflow Audit",
        detail:
          "Map requisitions, DPRs, safety walks, and billing bottlenecks across active jobsites and yards.",
      },
      {
        step: "02",
        title: "Offline-First Mobile Architecture",
        detail:
          "Engineer Flutter mobile apps so superintendents and storekeepers capture data cleanly even underground or in remote zones.",
      },
      {
        step: "03",
        title: "Central Yard & ERP Integration",
        detail:
          "Connect site stock, subcontractor issues, and invoices directly with finance and procurement.",
      },
      {
        step: "04",
        title: "Multi-Project Rollout",
        detail:
          "Clone project templates in minutes as new builds mobilize across regions.",
      },
    ],
    engagementKicker: "Engagement Models",
    engagementTitle: "Tailored for Builders, Contractors & EPCs",
    engagementModels: [
      {
        title: "Custom Construction Platform",
        bestFor: "Contractors replacing WhatsApp & spreadsheet tracking",
        detail:
          "Unified field app and project-control portal built around your exact BOQ, DPR, and billing rules.",
      },
      {
        title: "Construction Material + EHS Suite",
        bestFor: "Rapid jobsite inventory & safety standardization",
        detail:
          "Deploy Roacs Material Management and EHS AI configured for multi-site construction operations.",
      },
      {
        title: "Mobile & Integration Pod",
        bestFor: "Teams extending Procore, Primavera, or accounting ERPs",
        detail:
          "Build custom mobile companions, vendor portals, and automated reporting pipelines.",
      },
    ],
    profilesKicker: "Field Modules",
    profilesTitle: "Connecting Every Active Jobsite",
    sampleProfiles: [
      {
        title: "Jobsite Material & Store App",
        experience: "Zero Site Leakage",
        coreStack: ["Offline QR", "Yard Transfers", "Trade Issue", "BOQ Codes"],
        highlights: "Tracks requisitions, gate deliveries, and subcontractor consumption across every site.",
      },
      {
        title: "Site Safety & Permit Hub",
        experience: "Contractor Governance",
        coreStack: ["Site Walks", "Toolbox Talks", "CAPA Photos", "PPE Vision"],
        highlights: "Standardizes daily safety inspections and subcontractor corrective-action closures.",
      },
      {
        title: "Project Controls Dashboard",
        experience: "Portfolio Visibility",
        coreStack: ["DPR Rollups", "Cost Variance", "Equipment Hours", "ERP Sync"],
        highlights: "Gives directors real-time visibility into progress, material spend, and overdue risks.",
      },
    ],
    faqs: [
      {
        question: "Do your construction field apps work offline on remote jobsites?",
        answer:
          "Yes. Inspections, GRNs, photos, and daily progress logs are stored locally when signal drops and sync automatically once reconnected.",
      },
      {
        question: "Can we track materials across central yards, trucks, and multiple sites?",
        answer:
          "Yes. Every transfer slip, delivery receipt, and subcontractor issue is tracked by site, yard, and cost code.",
      },
      {
        question: "Can subcontractors use the portal without seeing other trades' data?",
        answer:
          "Yes. Role-based access ensures subcontractors only view and respond to their own assigned safety actions, permits, or material records.",
      },
      {
        question: "Does it integrate with accounting and ERP systems?",
        answer:
          "Yes. We integrate cleanly with Tally, SAP, Zoho, QuickBooks, and custom construction ERPs.",
      },
    ],
    relatedTitle: "Related Construction Solutions",
    relatedLinks: [
      {
        label: "Construction Material Management",
        href: "/industries/construction-material-management-software",
        type: "Product",
      },
      {
        label: "EHS Software for Construction",
        href: "/industries/construction-ehs-software",
        type: "Safety",
      },
      {
        label: "Prefab & Smart Housing",
        href: "/industries/smart-housing",
        type: "Overview",
      },
      {
        label: "Flutter App Development",
        href: "/services/flutter-app-development",
        type: "Mobile",
      },
    ],
  },

  "textile-cotton-software": {
    slug: "textile-cotton-software",
    path: "/industries/textile-cotton-software",
    eyebrow: "Textile & Cotton Operations",
    seoTitle: "Textile And Cotton Industry Software | Roacs Corporation",
    metaDescription:
      "Software for textile and cotton businesses: cotton procurement, quality, inventory, ginning and trading workflows with lot traceability and reporting.",
    h1: "Textile and Cotton Industry Software",
    lead: "Digitize cotton procurement, lot quality grading, ginning and spinning inventory, bale/roll traceability, and contract dispatch—built around real textile mill and trading workflows.",
    ctaLabel: "Discuss Textile Software",
    keywords: [
      "textile and cotton industry software",
      "cotton trading software",
      "ginning mill software",
      "textile ERP software",
      "cotton inventory software",
    ],
    stackKicker: "Textile & Cotton Modules",
    stackTitle: "Lot Traceability From Raw Cotton to Finished Dispatch",
    stackGroups: [
      {
        group: "Procurement & Contracts",
        items: [
          "Farmer & Broker Arrivals",
          "Weighbridge & Gate Entry",
          "Purchase Contract Tracking",
          "Moisture & Rate Deductions",
        ],
      },
      {
        group: "Quality & Lot Grading",
        items: [
          "Staple, Mic & Trash Params",
          "Lab Sample Test Logs",
          "Lot Blending & Mixing",
          "Rejection & Claim Notes",
        ],
      },
      {
        group: "Ginning & Mill Inventory",
        items: [
          "Heap, Bale & Yarn Stock",
          "Batch & Lot Traceability",
          "Process Loss & Yield KPIs",
          "Multi-Godown Transfers",
        ],
      },
      {
        group: "Dispatch & Finance Sync",
        items: [
          "Sales Order & Bale Allocation",
          "Packing Lists & Waybills",
          "Brokerage & Commission Logs",
          "Tally / ERP Integration",
        ],
      },
    ],
    stepsKicker: "Mill & Trading Workflow",
    stepsTitle: "Eliminate Manual Registers & Yield Guesswork",
    screeningSteps: [
      {
        step: "01",
        title: "Map Your Mill or Trading Flow",
        detail:
          "Capture exact weighbridge, lab testing, heap/bale tagging, and deduction formulas used by your team.",
      },
      {
        step: "02",
        title: "Digitize Gate, Lab & Godown",
        detail:
          "Replace paper slips with barcode/QR bale tagging and real-time mobile stock movements.",
      },
      {
        step: "03",
        title: "Automate Yield & Contract Math",
        detail:
          "Track lint percentage, seed recovery, yarn output, and quality-adjusted settlements automatically.",
      },
      {
        step: "04",
        title: "Connect Accounting & Reporting",
        detail:
          "Sync invoices, purchase bills, and godown valuations cleanly into Tally or your existing ERP.",
      },
    ],
    engagementKicker: "Built Around Your Operations",
    engagementTitle: "Custom Fit for Ginners, Spinners & Cotton Traders",
    engagementModels: [
      {
        title: "Custom Mill & Ginning Portal",
        bestFor: "Ginning mills, spinning units & textile processors",
        detail:
          "Tailored procurement, lab grading, bale inventory, and yield reporting with full source ownership.",
      },
      {
        title: "Cotton Trading & Contract Suite",
        bestFor: "Merchants managing multi-origin lots & shipments",
        detail:
          "Track contract positions, quality specs, godown stock, and buyer dispatch allocations in real time.",
      },
      {
        title: "Material Management + Tally Bridge",
        bestFor: "Mills digitizing stores, spares & raw-material stock",
        detail:
          "Unify raw cotton lots, mill consumables, and spare parts inventory under one audit-ready ledger.",
      },
    ],
    profilesKicker: "Operational Modules",
    profilesTitle: "Designed for Real Textile & Cotton Teams",
    sampleProfiles: [
      {
        title: "Gate & Weighbridge Intake",
        experience: "Arrival Accuracy",
        coreStack: ["Weight Capture", "Lot Tagging", "Moisture Notes", "Unloading Slips"],
        highlights: "Logs incoming kapas/cotton arrivals with instant lot assignment and photo records.",
      },
      {
        title: "Bale & Yarn Traceability",
        experience: "Barcode / QR Stock",
        coreStack: ["Bale Press IDs", "Quality Specs", "Godown Bins", "FIFO Dispatch"],
        highlights: "Tracks every bale or yarn pallet from lab test to godown bin and final buyer dispatch.",
      },
      {
        title: "Mill Yield & Tally Sync",
        experience: "Financial Clarity",
        coreStack: ["Lint / Seed Ratio", "Broker Splits", "GST Invoices", "Tally Export"],
        highlights: "Surfaces recovery variances early while keeping accounting ledgers synchronized.",
      },
    ],
    faqs: [
      {
        question: "Can the software handle cotton quality parameters and rate deductions?",
        answer:
          "Yes. Lab parameters such as moisture, staple length, micronaire, and trash can be recorded per lot with configurable deduction or premium rules.",
      },
      {
        question: "Does it track individual bales and multi-godown stock?",
        answer:
          "Yes. Each bale or lot carries a barcode/QR identifier so transfers, blending, and sales allocations stay accurate across godowns.",
      },
      {
        question: "Can it integrate with Tally or our existing accounting software?",
        answer:
          "Yes. Purchase entries, sales invoices, and stock summaries can sync with Tally or custom ERP systems.",
      },
      {
        question: "We are based near Tiruppur / Coimbatore—can your team work closely with our mill?",
        answer:
          "Yes. Roacs is headquartered in Coimbatore, Tamil Nadu, making on-site discovery and mill workflow mapping fast and convenient across South India and globally.",
      },
    ],
    relatedTitle: "Explore Related Industrial & Regional Pages",
    relatedLinks: [
      {
        label: "Material Management Software",
        href: "/material-management",
        type: "Product",
      },
      {
        label: "Manufacturing Software",
        href: "/industries/manufacturing-software-development",
        type: "Industry",
      },
      {
        label: "Software Company in Coimbatore",
        href: "/software-development-company-coimbatore",
        type: "HQ",
      },
      {
        label: "Contact Roacs",
        href: "/contact",
        type: "Enquiry",
      },
    ],
  },

  "software-development-company-coimbatore": {
    slug: "software-development-company-coimbatore",
    path: "/software-development-company-coimbatore",
    eyebrow: "Coimbatore Headquarters — Tamil Nadu",
    seoTitle: "Software Development Company In Coimbatore | Roacs Corporation",
    metaDescription:
      "Software development company in Coimbatore building custom software, AI systems and cloud platforms for businesses in Tamil Nadu, India and global markets.",
    h1: "Software Development Company in Coimbatore",
    lead: "Headquartered in Kovilpalayam, Coimbatore, Roacs Corporation engineers custom software, enterprise AI, Flutter mobile apps, and cloud platforms for organizations across Tamil Nadu, India, and international markets.",
    ctaLabel: "Meet Our Coimbatore Team",
    keywords: [
      "software development company in Coimbatore",
      "IT company in Coimbatore",
      "custom software company Coimbatore",
      "AI company in Coimbatore",
    ],
    stackKicker: "Coimbatore Engineering Hub",
    stackTitle: "Full-Cycle Software & AI Delivery From Coimbatore",
    stackGroups: [
      {
        group: "Custom & Enterprise",
        items: [
          "Custom ERP & CRM Systems",
          "B2B & B2C Web Portals",
          "Legacy Modernization",
          "Full Code & IP Ownership",
        ],
      },
      {
        group: "AI & Computer Vision",
        items: [
          "Private LLM & Enterprise RAG",
          "Document & Invoice Automation",
          "AI PPE & Safety Vision",
          "Operational Analytics",
        ],
      },
      {
        group: "Mobile & Product Apps",
        items: [
          "Flutter iOS & Android Apps",
          "Offline-First Field Apps",
          "SaaS MVP Engineering",
          "UI/UX Design Systems",
        ],
      },
      {
        group: "Coimbatore HQ Details",
        items: [
          "82, KRM Residency, Kovilpalayam",
          "Coimbatore, TN 641107",
          "Phone: +91 93632 82216",
          "Email: info@roacs.com",
        ],
      },
    ],
    stepsKicker: "Local & Global Delivery",
    stepsTitle: "Direct Engineering Access in Tamil Nadu With Global Standards",
    screeningSteps: [
      {
        step: "01",
        title: "In-Person or Virtual Discovery",
        detail:
          "Meet our architects at our Coimbatore headquarters or online to scope requirements, timelines, and architecture.",
      },
      {
        step: "02",
        title: "Transparent Sprint Execution",
        detail:
          "See working builds every two weeks directly in your repository with clear milestone sign-offs.",
      },
      {
        step: "03",
        title: "Industry-Ready Platforms",
        detail:
          "Leverage proven experience in manufacturing, textiles, material management, safety AI, and travel tech.",
      },
      {
        step: "04",
        title: "Long-Term Support & Scale",
        detail:
          "Retain full source ownership with ongoing SLA support, cloud ops, or dedicated team expansion.",
      },
    ],
    engagementKicker: "How We Partner",
    engagementTitle: "Serving Coimbatore, Tamil Nadu & Global Clients",
    engagementModels: [
      {
        title: "Turnkey Custom Software Projects",
        bestFor: "Coimbatore manufacturers, textile mills, healthcare & SMEs",
        detail:
          "End-to-end delivery from UI/UX and backend engineering to deployment and staff onboarding.",
      },
      {
        title: "Ready-to-Deploy Roacs Products",
        bestFor: "Fast rollout of Material Management, EHS AI, or Knowledge AI",
        detail:
          "Configure and integrate our flagship platforms with local on-site support across Tamil Nadu.",
      },
      {
        title: "Dedicated Engineering Teams",
        bestFor: "Global companies scaling from our Coimbatore hub",
        detail:
          "Vetted full-stack, Java, .NET, Flutter, and AWS engineers aligned to your timezone and sprint cadence.",
      },
    ],
    profilesKicker: "Local Presence",
    profilesTitle: "Engineering Capabilities at Our Coimbatore HQ",
    sampleProfiles: [
      {
        title: "Custom Software & ERP Squads",
        experience: "Coimbatore HQ",
        coreStack: ["Next.js", "Java / .NET", "PostgreSQL", "AWS"],
        highlights: "Building resilient business platforms, dealer portals, and Tally/SAP-integrated systems.",
      },
      {
        title: "Applied AI & Vision Lab",
        experience: "Practical Enterprise AI",
        coreStack: ["Private RAG", "Document OCR", "PPE Vision", "Automation"],
        highlights: "Shipping cited knowledge copilots, workflow automation, and edge safety monitoring.",
      },
      {
        title: "Mobile & Cloud Engineering",
        experience: "Production Delivery",
        coreStack: ["Flutter", "iOS / Android", "Kubernetes", "CI/CD"],
        highlights: "Cross-platform mobile apps and cloud-native infrastructure engineered for reliability.",
      },
    ],
    faqs: [
      {
        question: "Where is Roacs Corporation located in Coimbatore?",
        answer:
          "Our headquarters is at 82, KRM Residency, Sarcarsamakulam, Kovilpalayam, Coimbatore, Tamil Nadu 641107. You can reach us at +91 93632 82216 or info@roacs.com.",
      },
      {
        question: "Do you work with manufacturing and textile businesses around Coimbatore and Tiruppur?",
        answer:
          "Yes. We build custom ERP, material management, safety/PPE vision, and textile/cotton workflow software tailored for regional industries as well as global clients.",
      },
      {
        question: "Can we meet your engineering team in person before starting a project?",
        answer:
          "Yes. You can schedule an in-person discovery session at our Coimbatore office or connect via video call.",
      },
      {
        question: "What technologies does your Coimbatore team specialize in?",
        answer:
          "Our core stack includes React/Next.js, TypeScript, Flutter, Java Spring Boot, .NET Core, Python AI/RAG, PostgreSQL, and AWS/Kubernetes.",
      },
    ],
    relatedTitle: "Explore Roacs Solutions & Locations",
    relatedLinks: [
      { label: "Software Company in India", href: "/software-development-company-india", type: "India" },
      { label: "Custom Software Development", href: "/services/custom-software-development", type: "Service" },
      { label: "Textile & Cotton Software", href: "/industries/textile-cotton-software", type: "Industry" },
      { label: "Contact Coimbatore HQ", href: "/contact", type: "Contact" },
    ],
  },

  "software-development-company-india": {
    slug: "software-development-company-india",
    path: "/software-development-company-india",
    eyebrow: "India Engineering & Global Delivery",
    seoTitle: "Software Development Company In India | Roacs Corporation",
    metaDescription:
      "Software development company in India for global clients: custom software, AI, cloud and dedicated engineering teams with transparent delivery and support.",
    h1: "Software Development Company in India",
    lead: "Partner with an engineering-first Indian software company delivering custom platforms, private AI systems, Flutter apps, and dedicated developers for clients across India, North America, Europe, the Middle East, LatAm, and APAC.",
    ctaLabel: "Start a Project With Roacs India",
    keywords: [
      "software development company in India",
      "Indian software development company",
      "offshore software development India",
      "IT services company India",
    ],
    stackKicker: "Core Engineering Practice",
    stackTitle: "End-to-End Software, AI & Dedicated Teams From India",
    stackGroups: [
      {
        group: "Custom Software & SaaS",
        items: [
          "Enterprise Web Platforms",
          "Multi-Tenant SaaS Products",
          "Legacy System Modernization",
          "API & ERP Integrations",
        ],
      },
      {
        group: "AI & Intelligent Automation",
        items: [
          "Private LLM & Enterprise RAG",
          "Document & Workflow AI",
          "Computer Vision Safety AI",
          "Human-in-the-Loop Pipelines",
        ],
      },
      {
        group: "Mobile & Travel Tech",
        items: [
          "Flutter iOS & Android Apps",
          "Native & Offline-First Apps",
          "GDS (Amadeus / Galileo) APIs",
          "B2B & B2C Booking Portals",
        ],
      },
      {
        group: "Staff Augmentation",
        items: [
          "Full Stack, Java & .NET",
          "Flutter & AWS Engineers",
          "Timezone Overlap Windows",
          "Full Code & IP Ownership",
        ],
      },
    ],
    stepsKicker: "Global Delivery Model",
    stepsTitle: "Transparent Engineering Without Offshore Friction",
    screeningSteps: [
      {
        step: "01",
        title: "Clear Scope & Architecture",
        detail:
          "Agree on milestones, technical design, security boundaries, and communication cadence before kickoff.",
      },
      {
        step: "02",
        title: "Timezone-Aligned Collaboration",
        detail:
          "Overlap standups and sprint reviews cleanly with USA, Canada, UAE, Europe, Singapore, and LatAm teams.",
      },
      {
        step: "03",
        title: "Repo-First Engineering Transparency",
        detail:
          "All commits, pull requests, automated tests, and CI/CD pipelines live in your repositories from day one.",
      },
      {
        step: "04",
        title: "Production SLA & Handover",
        detail:
          "Launch with observability, documentation, and flexible post-launch support or internal team handover.",
      },
    ],
    engagementKicker: "Engagement Models",
    engagementTitle: "Built for Startups, Mid-Market & Global Enterprises",
    engagementModels: [
      {
        title: "Dedicated Product & Platform Teams",
        bestFor: "End-to-end builds & multi-quarter roadmaps",
        detail:
          "Cross-functional engineering pods managed against clear sprint outcomes and velocity metrics.",
      },
      {
        title: "IT Staff Augmentation",
        bestFor: "Scaling internal engineering capacity fast",
        detail:
          "Embed vetted senior developers directly into your Slack, Jira, and GitHub workflows.",
      },
      {
        title: "Enterprise Product Licensing & Custom",
        bestFor: "Material Management, EHS AI, Towing & Knowledge AI",
        detail:
          "Adopt production-tested Roacs software platforms tailored to your regional workflows.",
      },
    ],
    profilesKicker: "Global Footprint",
    profilesTitle: "Indian Engineering HQ With International Reach",
    sampleProfiles: [
      {
        title: "India Headquarters",
        experience: "Coimbatore, Tamil Nadu",
        coreStack: ["+91 93632 82216", "Engineering HQ", "AI & Cloud Lab", "24/7 SLA"],
        highlights: "Core engineering, QA, UI/UX, and AI research center at 82 KRM Residency, Coimbatore.",
      },
      {
        title: "North America & LatAm Desk",
        experience: "USA & Chile Presence",
        coreStack: ["+1 320-316-2929", "Saint Cloud, MN", "Santiago, Chile", "Overlap Hours"],
        highlights: "Direct regional coordination for USA, Canada, Mexico, and Latin American clients.",
      },
      {
        title: "Middle East, Africa & APAC",
        experience: "Remote Delivery",
        coreStack: ["UAE & Singapore", "Malaysia & Africa", "Multilingual UX", "Cloud VPC"],
        highlights: "Serving enterprises across UAE, APAC, and Africa with localized and scalable platforms.",
      },
    ],
    faqs: [
      {
        question: "How does Roacs handle timezone differences for US, UK, UAE, or Singapore clients?",
        answer:
          "We structure dedicated overlap windows for daily standups, sprint demos, and architecture reviews alongside asynchronous documentation in Slack/Teams and Jira.",
      },
      {
        question: "Do clients get full intellectual property and source code ownership?",
        answer:
          "Yes. Every custom project and staff-augmentation engagement commits directly to your repositories with 100% client IP ownership.",
      },
      {
        question: "Can we start with a small pilot or single developer before scaling?",
        answer:
          "Yes. Many global clients start with a 4–6 week pilot project or 1–2 dedicated engineers and expand once delivery cadence is proven.",
      },
      {
        question: "How do we get in touch with your India team?",
        answer:
          "Call +91 93632 82216 (India) or +1 320-316-2929 (US), email info@roacs.com, or submit an enquiry on our Contact page.",
      },
    ],
    relatedTitle: "Explore Core Services & Regional Pages",
    relatedLinks: [
      { label: "IT Staff Augmentation India", href: "/services/staff-augmentation", type: "Hiring" },
      { label: "Software Company Coimbatore", href: "/software-development-company-coimbatore", type: "HQ" },
      { label: "Custom Software Development", href: "/services/custom-software-development", type: "Service" },
      { label: "Contact Roacs", href: "/contact", type: "Enquiry" },
    ],
  },
};
