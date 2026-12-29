import type { StaffingPageConfig } from "./staffAugmentation";

export const PRODUCT_SEO_PAGES: Record<string, StaffingPageConfig> = {
  "towing-management-software": {
    slug: "towing-management-software",
    path: "/products/towing-management-software",
    eyebrow: "Fleet & Roadside Operations Platform",
    seoTitle: "Towing Management Software | Roacs Corporation",
    metaDescription:
      "Towing management software for dispatch, driver apps, impound and storage, invoicing, payments and motor-club billing in one operations platform.",
    h1: "Towing Management Software",
    lead: "Run dispatch, driver mobile workflows, impound lot intake, storage billing, and motor-club invoicing from one unified platform built for towing and roadside operators.",
    ctaLabel: "Book a Towing Platform Demo",
    schemaType: "SoftwareApplication",
    schemaCategory: "BusinessApplication",
    keywords: [
      "towing management software",
      "tow truck management software",
      "towing software for towing companies",
      "towing billing software",
    ],
    stackKicker: "Core Platform Modules",
    stackTitle: "End-to-End Towing & Roadside Operations",
    stackGroups: [
      {
        group: "Dispatch & Fleet Map",
        items: [
          "Live GPS Truck Map",
          "Smart Job Assignment",
          "ETA Customer Links",
          "Multi-Truck & Heavy Recovery",
        ],
      },
      {
        group: "Driver Mobile App",
        items: [
          "iOS & Android Driver App",
          "Offline Photo Capture",
          "VIN & Plate Scanning",
          "Digital Customer Sign-Off",
        ],
      },
      {
        group: "Impound & Storage",
        items: [
          "Lot & Bay Assignment",
          "Automated Daily Storage",
          "Owner Notification Logs",
          "Lien & Release Paperwork",
        ],
      },
      {
        group: "Billing & Motor Clubs",
        items: [
          "Automated Rate Cards",
          "Motor-Club Billing Sync",
          "Card & Invoice Links",
          "Driver Commission Splits",
        ],
      },
    ],
    stepsKicker: "Operational Workflow",
    stepsTitle: "From Roadside Call to Settled Invoice",
    screeningSteps: [
      {
        step: "01",
        title: "Call Intake & Smart Dispatch",
        detail:
          "Capture caller location, vehicle class, and motor-club PO in seconds, then assign the nearest equipped truck.",
      },
      {
        step: "02",
        title: "Driver App & Photo Proof",
        detail:
          "Drivers log arrival, pre-tow condition photos, VIN scans, and hook/drop timestamps even in low-signal zones.",
      },
      {
        step: "03",
        title: "Yard Intake or Direct Drop",
        detail:
          "Route vehicles to impound bays with automated storage fee clocks or capture digital delivery signatures on site.",
      },
      {
        step: "04",
        title: "Instant Billing & Accounting Sync",
        detail:
          "Generate itemized invoices with mileage, winching, and storage lines and export cleanly to QuickBooks or Xero.",
      },
    ],
    engagementKicker: "Deployment Options",
    engagementTitle: "Built for Single-Yard & Multi-City Fleets",
    engagementModels: [
      {
        title: "Cloud SaaS Fleet Rollout",
        bestFor: "Growing towing & roadside companies",
        detail:
          "Fast onboarding with pre-built rate cards, driver mobile apps, and customer SMS tracking links.",
      },
      {
        title: "Custom Multi-Yard Enterprise",
        bestFor: "Regional operators & police-rotation fleets",
        detail:
          "Custom dispatch rules, municipal rotation logs, dedicated impound compliance reports, and ERP integrations.",
      },
      {
        title: "White-Label & API Platform",
        bestFor: "Motor clubs & fleet aggregators",
        detail:
          "Full source ownership or branded portals connecting partner networks, claims systems, and payment gateways.",
      },
    ],
    profilesKicker: "Platform Capabilities",
    profilesTitle: "Key Modules in the Towing Suite",
    sampleProfiles: [
      {
        title: "Dispatch Console",
        experience: "Real-Time Operations",
        coreStack: ["Live GPS", "Drag-Drop Board", "Truck Spec Match", "ETA SMS"],
        highlights: "Web & Tablet console with live unit status, proximity filtering, and instant driver dispatch.",
      },
      {
        title: "Driver Companion App",
        experience: "iOS & Android",
        coreStack: ["Turn-by-Turn", "Damage Photos", "VIN Scanner", "Offline Queue"],
        highlights: "Flutter mobile app built for low-signal roadside recovery and mandatory photo check-ins.",
      },
      {
        title: "Impound & Lien Manager",
        experience: "Lot Accounting",
        coreStack: ["Yard Zones", "Storage Rules", "Notice Letters", "Release Audit"],
        highlights: "Cloud & print workflows for daily storage clocks, owner notices, and verified gate release.",
      },
    ],
    faqs: [
      {
        question: "What does towing management software include?",
        answer:
          "Roacs Towing Management Software unifies call intake, live GPS dispatch, driver mobile apps, impound lot and storage tracking, rate-card billing, motor-club invoicing, and accounting exports in one system.",
      },
      {
        question: "Does the driver app work in areas with poor cell coverage?",
        answer:
          "Yes. Drivers can capture damage photos, timestamps, VIN details, and signatures offline; records sync automatically once connectivity returns.",
      },
      {
        question: "Can we customize rate cards for police rotation, private property, and motor clubs?",
        answer:
          "Yes. You can configure distinct base hook fees, loaded/unloaded mileage tiers, winching, after-hours surcharges, and daily storage schedules per contract or municipality.",
      },
      {
        question: "Can Roacs integrate towing software with QuickBooks, Xero, or payment gateways?",
        answer:
          "Yes. Invoices, payments, and tax lines sync with standard accounting platforms, and customers can pay release or tow invoices via secure payment links.",
      },
    ],
    relatedTitle: "Explore Towing & Mobile Capabilities",
    relatedLinks: [
      {
        label: "Towing Dispatch Software",
        href: "/products/towing-management-software/dispatch",
        type: "Feature",
      },
      {
        label: "Impound Management Software",
        href: "/products/towing-management-software/impound-management",
        type: "Feature",
      },
      {
        label: "Flutter App Development",
        href: "/services/flutter-app-development",
        type: "Mobile",
      },
      {
        label: "All Roacs Products",
        href: "/products",
        type: "Products",
      },
    ],
  },

  "towing-dispatch-software": {
    slug: "towing-dispatch-software",
    path: "/products/towing-management-software/dispatch",
    eyebrow: "Towing Dispatch & Driver App",
    seoTitle: "Towing Dispatch Software | Roacs Corporation",
    metaDescription:
      "Towing dispatch software with live fleet map, smart job assignment, driver app, ETA updates and digital proof of service for towing operators.",
    h1: "Towing Dispatch Software",
    lead: "Cut call-to-hook response times with a live fleet dispatch board, truck capability matching, automated driver mobile updates, and real-time customer ETA links.",
    ctaLabel: "Schedule a Dispatch Demo",
    schemaType: "SoftwareApplication",
    schemaCategory: "BusinessApplication",
    keywords: [
      "towing dispatch software",
      "tow truck dispatch software",
      "towing dispatch system",
      "driver app for towing companies",
    ],
    stackKicker: "Dispatch Capabilities",
    stackTitle: "Built for High-Volume Roadside Dispatchers",
    stackGroups: [
      {
        group: "Live Fleet Visibility",
        items: [
          "Real-Time GPS Pins",
          "Truck Status Filters",
          "Equipment & Weight Match",
          "Shift & Driver Availability",
        ],
      },
      {
        group: "Call Intake & Routing",
        items: [
          "Pin-Drop Address Lookup",
          "Motor-Club Job Import",
          "Multi-Leg Tow Scheduling",
          "Priority Rotation Queues",
        ],
      },
      {
        group: "Driver Mobile Sync",
        items: [
          "One-Tap Job Accept",
          "En-Route / On-Scene Status",
          "Mandatory Photo Checklists",
          "In-App Dispatcher Chat",
        ],
      },
      {
        group: "Customer Experience",
        items: [
          "Live SMS ETA Tracking",
          "Automated Arrival Alerts",
          "Digital Release Signature",
          "Instant Email Receipt",
        ],
      },
    ],
    stepsKicker: "Dispatch Loop",
    stepsTitle: "Faster Dispatch Without Radio Chaos",
    screeningSteps: [
      {
        step: "01",
        title: "Match Truck to Vehicle",
        detail:
          "Filter available flatbed, wheel-lift, or heavy-duty wreckers based on vehicle type, clearance, and proximity.",
      },
      {
        step: "02",
        title: "Push Job to Driver App",
        detail:
          "Send full pickup coordinates, hazard notes, and drop destination straight to the driver's phone with one click.",
      },
      {
        step: "03",
        title: "Share Live Customer ETA",
        detail:
          "Reduce inbound 'where is my truck?' calls with automated SMS tracking links showing live driver approach.",
      },
      {
        step: "04",
        title: "Verify Proof of Service",
        detail:
          "Review timestamped pre-tow photos, mileage, and customer signatures before closing the ticket to billing.",
      },
    ],
    engagementKicker: "Fleet Fit",
    engagementTitle: "Flexible Dispatch for Any Fleet Size",
    engagementModels: [
      {
        title: "Light & Medium Duty Fleets",
        bestFor: "5–30 truck roadside & motor-club teams",
        detail:
          "Streamlined intake screen, live map, and driver app designed for rapid call turnaround.",
      },
      {
        title: "Heavy Recovery & Commercial",
        bestFor: "Multi-unit crane, rotator & HazMat jobs",
        detail:
          "Assign multiple trucks and operators to a single complex recovery ticket with shared scene photos.",
      },
      {
        title: "Custom Dispatch Integrations",
        bestFor: "Operators with existing telematics or IVR",
        detail:
          "Connect Samsara, Geotab, Verisk, or custom motor-club APIs directly into your dispatch queue.",
      },
    ],
    profilesKicker: "Dispatch Views",
    profilesTitle: "Tools for Dispatchers & Drivers",
    sampleProfiles: [
      {
        title: "Dispatcher Command Board",
        experience: "Multi-Monitor Ready",
        coreStack: ["Queue Split", "Map Overlay", "Late-ETA Alerts", "Hotkeys"],
        highlights: "Browser command view for fast call intake, unit matching, and multi-leg recovery scheduling.",
      },
      {
        title: "Roadside Driver App",
        experience: "Hands-Free Friendly",
        coreStack: ["Status Taps", "4-Corner Photos", "VIN OCR", "Signature Pad"],
        highlights: "iOS & Android app capturing pre-tow condition photos, VINs, and digital signatures offline.",
      },
      {
        title: "Telematics & GPS Bridge",
        experience: "Hardware Agnostic",
        coreStack: ["Mobile GPS", "OBD Trackers", "Geofence Auto-Arrive", "Breadcrumbs"],
        highlights: "API sync connecting truck GPS, geofences, and motor-club portals into one dispatch queue.",
      },
    ],
    faqs: [
      {
        question: "How does towing dispatch software reduce response times?",
        answer:
          "Dispatchers see live truck positions, active job stages, and truck capabilities on one screen, eliminating phone tag and assigning the closest qualified driver in seconds.",
      },
      {
        question: "Can customers track the tow truck without downloading an app?",
        answer:
          "Yes. An automated SMS link opens a mobile web view showing live driver status and estimated arrival time.",
      },
      {
        question: "Does it support multi-truck heavy recovery jobs?",
        answer:
          "Yes. Multiple trucks, equipment add-ons, and operators can be linked to one master incident for unified time and cost tracking.",
      },
      {
        question: "Can we enforce photo capture before a driver closes a tow?",
        answer:
          "Yes. Configurable checklists require pre-hook and drop-off photos plus customer or lot-attendant signatures before job completion.",
      },
    ],
    relatedTitle: "Related Towing Software Pages",
    relatedLinks: [
      {
        label: "Towing Management Software",
        href: "/products/towing-management-software",
        type: "Pillar",
      },
      {
        label: "Impound Management Software",
        href: "/products/towing-management-software/impound-management",
        type: "Feature",
      },
      {
        label: "Custom Software Development",
        href: "/services/custom-software-development",
        type: "Service",
      },
      {
        label: "Contact Roacs",
        href: "/contact",
        type: "Enquiry",
      },
    ],
  },

  "impound-management": {
    slug: "impound-management",
    path: "/products/towing-management-software/impound-management",
    eyebrow: "Impound Lot & Storage Operations",
    seoTitle: "Impound Management Software | Roacs Corporation",
    metaDescription:
      "Impound management software for vehicle intake, storage fees, owner notification, lien workflow, release and audit-ready impound lot records.",
    h1: "Impound Management Software",
    lead: "Keep every impounded vehicle accounted for from gate intake to release or auction—with automated storage fee rules, owner notice tracking, and complete audit trails.",
    ctaLabel: "See Impound Workflow Demo",
    schemaType: "SoftwareApplication",
    schemaCategory: "BusinessApplication",
    keywords: [
      "impound management software",
      "vehicle impound software",
      "impound lot management",
      "storage and lien management software",
    ],
    stackKicker: "Lot Control Modules",
    stackTitle: "Structured Impound Intake, Billing & Compliance",
    stackGroups: [
      {
        group: "Gate Intake & Inventory",
        items: [
          "VIN & Plate Capture",
          "Yard & Stall Mapping",
          "Personal Property Logs",
          "Hold & Police Flags",
        ],
      },
      {
        group: "Storage & Fee Engine",
        items: [
          "Daily / Hourly Rate Tiers",
          "Admin & Gate Fee Rules",
          "After-Hours Release Fees",
          "Live Balance Quotes",
        ],
      },
      {
        group: "Notices & Lien Workflow",
        items: [
          "Scheduled Notice Reminders",
          "Certified Mail Tracking",
          "Lienholder Verification",
          "Auction & Disposal Prep",
        ],
      },
      {
        group: "Release & Audit Trail",
        items: [
          "ID & Title Upload",
          "Split Card / Cash Receipts",
          "Gate Release Sign-Off",
          "Immutable Audit History",
        ],
      },
    ],
    stepsKicker: "Impound Lifecycle",
    stepsTitle: "Audit-Ready Yard Records at Every Step",
    screeningSteps: [
      {
        step: "01",
        title: "Vehicle Check-In & Stall Tagging",
        detail:
          "Import tow job photos and VIN automatically when the truck enters the yard and assign an exact lot zone or row.",
      },
      {
        step: "02",
        title: "Automated Storage Calculation",
        detail:
          "Apply municipal, private-property, or commercial storage rules automatically with zero manual spreadsheet math.",
      },
      {
        step: "03",
        title: "Owner & Lienholder Notices",
        detail:
          "Track statutory notification deadlines, generate notice packets, and store proof-of-mailing receipts on the vehicle file.",
      },
      {
        step: "04",
        title: "Verified Release or Auction",
        detail:
          "Collect payment, scan claimant ID/registration, capture digital release signature, and archive the complete case packet.",
      },
    ],
    engagementKicker: "Lot Configurations",
    engagementTitle: "Designed for Single & Multi-Lot Operators",
    engagementModels: [
      {
        title: "Standard Impound Lot",
        bestFor: "Private property & roadside storage yards",
        detail:
          "Fast intake, live fee calculator, and clean release receipts integrated directly with dispatch.",
      },
      {
        title: "Municipal & Police Impound",
        bestFor: "Contracted law-enforcement storage yards",
        detail:
          "Hold flags, evidence restrictions, agency reporting exports, and strict role-based release permissions.",
      },
      {
        title: "Multi-Yard Enterprise",
        bestFor: "Regional impound & salvage operators",
        detail:
          "Cross-yard search, inter-lot transfers, centralized lien administration, and consolidated financial reporting.",
      },
    ],
    profilesKicker: "Yard Capabilities",
    profilesTitle: "Every Record Tied to the Vehicle File",
    sampleProfiles: [
      {
        title: "Intake & Photo Vault",
        experience: "Chain of Custody",
        coreStack: ["360° Photos", "Property Bag ID", "Condition Notes", "Stall GPS"],
        highlights: "Mobile & desk intake linking tow photos, property logs, and lot stall positions to each VIN.",
      },
      {
        title: "Lien & Notice Tracker",
        experience: "Deadline Alerts",
        coreStack: ["Notice Templates", "Mail Tracking", "DMV/Lookup Log", "Hold Locks"],
        highlights: "Automated queues for statutory owner/lienholder notices, certified mail logs, and police holds.",
      },
      {
        title: "Release Counter POS",
        experience: "Fast Checkout",
        coreStack: ["ID Scan", "Fee Breakdown", "Payment Links", "Signed Receipt"],
        highlights: "Web counter checkout with live storage calculation, ID upload, split payments, and audit receipts.",
      },
    ],
    faqs: [
      {
        question: "How does impound management software calculate storage fees?",
        answer:
          "You define rate cards by tow reason, vehicle class, and yard location. The system calculates daily or calendar-day storage plus admin, gate, and after-hours fees automatically up to the moment of release.",
      },
      {
        question: "Can we prevent accidental release of police-hold vehicles?",
        answer:
          "Yes. Hold flags lock the release button until an authorized supervisor logs the clearance code or agency release document.",
      },
      {
        question: "Does impound software connect directly with dispatch?",
        answer:
          "Yes. Impound Management is part of the same Roacs Towing Management platform, so driver photos, VINs, and tow charges flow straight into the yard file without re-typing.",
      },
      {
        question: "Can we export complete vehicle history for audits or disputes?",
        answer:
          "Yes. Every timestamp, photo, notice log, fee adjustment, ID scan, and payment receipt can be exported as a single chronological packet.",
      },
    ],
    relatedTitle: "Related Towing Software Pages",
    relatedLinks: [
      {
        label: "Towing Management Software",
        href: "/products/towing-management-software",
        type: "Pillar",
      },
      {
        label: "Towing Dispatch Software",
        href: "/products/towing-management-software/dispatch",
        type: "Feature",
      },
      {
        label: "Enterprise Software Development",
        href: "/services/custom-software-development",
        type: "Service",
      },
      {
        label: "Contact Roacs",
        href: "/contact",
        type: "Enquiry",
      },
    ],
  },

  "ehs-ai-software": {
    slug: "ehs-ai-software",
    path: "/products/ehs-ai-software",
    eyebrow: "Environment, Health & Safety AI",
    seoTitle: "EHS AI Software | Roacs Corporation",
    metaDescription:
      "EHS AI software for incident management, audits, inspections, PPE detection and corrective actions, helping safety teams prevent harm and prove compliance.",
    h1: "EHS AI Software",
    lead: "Unify incident reporting, site inspections, permit-to-work, CAPA tracking, and computer-vision PPE monitoring in one AI-assisted safety platform.",
    ctaLabel: "Request an EHS AI Demo",
    schemaType: "SoftwareApplication",
    schemaCategory: "BusinessApplication",
    keywords: [
      "EHS AI software",
      "AI EHS management software",
      "EHS management software",
      "workplace safety management software",
    ],
    stackKicker: "EHS Platform Modules",
    stackTitle: "Proactive Workplace Safety Powered by AI",
    stackGroups: [
      {
        group: "Incident & Near-Miss",
        items: [
          "Mobile Hazard Reporting",
          "Root-Cause 5-Why / Fishbone",
          "Photo & Witness Evidence",
          "Automated Supervisor Alerts",
        ],
      },
      {
        group: "Audits & Inspections",
        items: [
          "Digital Safety Checklists",
          "Permit-to-Work & LOTO",
          "Scheduled Plant Walks",
          "Offline Site Inspections",
        ],
      },
      {
        group: "CAPA & Risk Registers",
        items: [
          "Corrective Action Owners",
          "SLA Escalation Timers",
          "JSA / HIRA Risk Matrices",
          "Closure Evidence Verification",
        ],
      },
      {
        group: "Computer Vision & AI",
        items: [
          "Real-Time PPE Detection",
          "Restricted Zone Alerts",
          "AI Incident Summarization",
          "Trend & Hotspot Analytics",
        ],
      },
    ],
    stepsKicker: "Safety Workflow",
    stepsTitle: "From Hazard Detection to Verified Closure",
    screeningSteps: [
      {
        step: "01",
        title: "Detect Hazards Early",
        detail:
          "Combine mobile worker near-miss reports, scheduled checklists, and optional CCTV PPE vision alerts into one feed.",
      },
      {
        step: "02",
        title: "Triage & Root-Cause Analysis",
        detail:
          "Use AI-assisted classification and structured investigation templates to identify systemic causes instead of surface symptoms.",
      },
      {
        step: "03",
        title: "Assign & Track CAPA",
        detail:
          "Route corrective and preventive actions to shift leads or contractors with due dates and photo-verified sign-off.",
      },
      {
        step: "04",
        title: "Audit-Ready Safety Reporting",
        detail:
          "Maintain traceable inspection logs, training records, and KPI dashboards across plants and construction sites.",
      },
    ],
    engagementKicker: "Deployment Models",
    engagementTitle: "Flexible Rollout for Single Sites & Global Enterprises",
    engagementModels: [
      {
        title: "Core EHS Cloud Suite",
        bestFor: "Plants & multi-site operations digitizing paper safety logs",
        detail:
          "Rapid rollout of incidents, inspections, permits, and CAPA dashboards with mobile worker access.",
      },
      {
        title: "EHS + AI PPE Vision",
        bestFor: "High-risk manufacturing floors, yards & jobsites",
        detail:
          "Connect existing RTSP cameras for real-time helmet, vest, glove, and exclusion-zone alerting fed straight into CAPA.",
      },
      {
        title: "Enterprise VPC / On-Premise",
        bestFor: "Organizations with strict data residency requirements",
        detail:
          "Deploy EHS workflows and edge vision inference inside your private cloud or plant network with SSO and ERP links.",
      },
    ],
    profilesKicker: "Safety Intelligence",
    profilesTitle: "Connecting Field Teams, Cameras & Safety Leaders",
    sampleProfiles: [
      {
        title: "Mobile Safety Inspector",
        experience: "Offline-First Field App",
        coreStack: ["QR Equipment Scan", "Voice-to-Text", "Annotated Photos", "CAPA Link"],
        highlights: "iOS & Android field app for offline checklists, near-miss capture, and instant CAPA routing.",
      },
      {
        title: "AI PPE & Zone Monitor",
        experience: "Edge Computer Vision",
        coreStack: ["Helmet & Vest", "Gloves & Goggles", "Forklift Zones", "Privacy Blur"],
        highlights: "On-premise RTSP & edge GPU vision detecting missing PPE and exclusion-zone breaches in real time.",
      },
      {
        title: "EHS Executive Control Tower",
        experience: "Multi-Site Analytics",
        coreStack: ["TRIR / LTIFR Trends", "Overdue CAPAs", "Contractor Scores", "Audit Export"],
        highlights: "Web dashboard unifying incident velocity, overdue actions, and audit-ready compliance exports.",
      },
    ],
    faqs: [
      {
        question: "What makes Roacs EHS AI Software different from traditional EHS tools?",
        answer:
          "Beyond digital forms and CAPA tracking, Roacs integrates real-time computer vision PPE detection and AI-assisted incident triage so safety teams spot recurring hazards proactively rather than only logging past events.",
      },
      {
        question: "Do we need to replace our existing CCTV cameras to use PPE detection?",
        answer:
          "No. Our PPE detection engine runs on standard RTSP/ONVIF IP camera feeds using on-premise edge GPUs or private cloud servers.",
      },
      {
        question: "Can field supervisors log inspections without internet access?",
        answer:
          "Yes. The mobile inspection app caches checklists and photos offline and syncs automatically once connectivity is restored.",
      },
      {
        question: "Does it support both manufacturing plants and construction sites?",
        answer:
          "Yes. We provide tailored templates and workflows for manufacturing shop-floor LOTO/machine safety as well as construction contractor permits and site walks.",
      },
    ],
    relatedTitle: "Explore EHS & Safety AI Solutions",
    relatedLinks: [
      {
        label: "PPE Detection Software",
        href: "/products/ppe-detection-software",
        type: "Product",
      },
      {
        label: "EHS Software for Manufacturing",
        href: "/industries/manufacturing-ehs-software",
        type: "Industry",
      },
      {
        label: "EHS Software for Construction",
        href: "/industries/construction-ehs-software",
        type: "Industry",
      },
      {
        label: "AI Solutions Services",
        href: "/services/ai-solutions",
        type: "Service",
      },
    ],
  },

  "manufacturing-ehs-software": {
    slug: "manufacturing-ehs-software",
    path: "/industries/manufacturing-ehs-software",
    eyebrow: "Manufacturing Safety & EHS",
    seoTitle: "EHS Software For Manufacturing | Roacs Corporation",
    metaDescription:
      "EHS software for manufacturing plants: machine safety, lockout workflows, incident and near-miss reporting, audits and AI PPE monitoring across shifts.",
    h1: "EHS Software for Manufacturing",
    lead: "Standardize lockout/tagout (LOTO), shift safety audits, near-miss reporting, and real-time PPE monitoring across assembly lines, warehouses, and multi-plant operations.",
    ctaLabel: "Book a Manufacturing EHS Demo",
    schemaType: "SoftwareApplication",
    schemaCategory: "BusinessApplication",
    keywords: [
      "EHS software for manufacturing",
      "factory safety management software",
      "manufacturing safety compliance software",
      "plant EHS software",
    ],
    stackKicker: "Plant Safety Modules",
    stackTitle: "Engineered for Shop-Floor & Multi-Plant Teams",
    stackGroups: [
      {
        group: "Machine & LOTO Safety",
        items: [
          "Lockout/Tagout Checklists",
          "Line Maintenance Permits",
          "Guard & Interlock Audits",
          "Equipment QR History",
        ],
      },
      {
        group: "Shift & Floor Inspections",
        items: [
          "Pre-Shift Safety Walks",
          "5S & Housekeeping Audits",
          "Chemical & Spill Checks",
          "Forklift Pre-Use Logs",
        ],
      },
      {
        group: "Incidents & CAPA",
        items: [
          "1-Minute Near-Miss Capture",
          "Root-Cause Workflows",
          "Cross-Shift Handover Notes",
          "Verified CAPA Closure",
        ],
      },
      {
        group: "AI Vision on the Floor",
        items: [
          "Helmet, Vest & Glove AI",
          "Crane & Forklift Zone Alerts",
          "Privacy-Blurred Clips",
          "Shift Compliance Trends",
        ],
      },
    ],
    stepsKicker: "Plant Rollout",
    stepsTitle: "From Paper Binders to Live Plant Safety Visibility",
    screeningSteps: [
      {
        step: "01",
        title: "Digitize Plant Checklists & Permits",
        detail:
          "Map your existing LOTO, hot-work, confined-space, and pre-shift inspection forms into fast mobile workflows.",
      },
      {
        step: "02",
        title: "Connect Production Zones & Cameras",
        detail:
          "Organize incidents and optional AI PPE camera alerts by building, line, and shift supervisor.",
      },
      {
        step: "03",
        title: "Automate CAPA Accountability",
        detail:
          "Assign maintenance and engineering fixes with clear deadlines and photo-verified sign-off.",
      },
      {
        step: "04",
        title: "Benchmark Across Plants",
        detail:
          "Compare near-miss reporting velocity, audit scores, and recurring hazard hotspots across every facility.",
      },
    ],
    engagementKicker: "Implementation",
    engagementTitle: "Built for Discrete & Process Manufacturing",
    engagementModels: [
      {
        title: "Single-Plant Quick Start",
        bestFor: "Factories replacing spreadsheets & paper permits",
        detail:
          "Deploy mobile inspections, incidents, and CAPA tracking in weeks with operator-friendly UI.",
      },
      {
        title: "Multi-Plant Enterprise EHS",
        bestFor: "Manufacturing groups needing standardized KPIs",
        detail:
          "Unified taxonomy, localized languages for floor teams, and executive roll-up dashboards.",
      },
      {
        title: "EHS + Shop-Floor Vision AI",
        bestFor: "High-traffic assembly, welding & logistics bays",
        detail:
          "Add on-premise PPE detection and forklift pedestrian proximity alerts on existing plant cameras.",
      },
    ],
    profilesKicker: "Role-Based Views",
    profilesTitle: "Designed for Operators, Supervisors & EHS Leads",
    sampleProfiles: [
      {
        title: "Floor Operator / Technician",
        experience: "30-Second Reporting",
        coreStack: ["QR Machine Scan", "Near-Miss Photo", "Multilingual UI", "LOTO Steps"],
        highlights: "Tablet & mobile interface enabling fast shop-floor hazard reporting and guided LOTO checks.",
      },
      {
        title: "Shift Supervisor",
        experience: "Real-Time Triage",
        coreStack: ["Permit Approvals", "PPE Alert Review", "Action Assignment", "Shift Briefs"],
        highlights: "Web & mobile triage for line permits, PPE camera alerts, and cross-shift safety handovers.",
      },
      {
        title: "Plant EHS Manager",
        experience: "Audit Readiness",
        coreStack: ["CAPA SLA Tracker", "Incident Analytics", "Training Matrix", "Audit Exports"],
        highlights: "Executive portal tracking corrective action SLAs, training status, and multi-plant audit packets.",
      },
    ],
    faqs: [
      {
        question: "Can manufacturing operators report near-misses quickly without complex forms?",
        answer:
          "Yes. Workers can scan a machine or zone QR code, snap a photo, and submit a near-miss in under 30 seconds from a shared tablet or phone.",
      },
      {
        question: "Does it support lockout/tagout (LOTO) and maintenance permits?",
        answer:
          "Yes. Digital LOTO checklists, isolation point verification, and hot-work or confined-space permits are tracked with timestamps and supervisor approvals.",
      },
      {
        question: "Can we integrate plant EHS data with our ERP or maintenance system?",
        answer:
          "Yes. CAPA tasks and equipment hazard flags can sync with maintenance ticketing or ERP workflows via REST APIs and webhooks.",
      },
      {
        question: "How does AI PPE monitoring respect worker privacy?",
        answer:
          "Inference runs on-premise on your local edge GPU server, alerts focus on PPE gear and zone rules, and optional face blurring keeps review clips privacy-conscious.",
      },
    ],
    relatedTitle: "Related Manufacturing & Safety Solutions",
    relatedLinks: [
      {
        label: "EHS AI Software",
        href: "/products/ehs-ai-software",
        type: "Product",
      },
      {
        label: "PPE Detection Software",
        href: "/products/ppe-detection-software",
        type: "Product",
      },
      {
        label: "Manufacturing Material Management",
        href: "/industries/manufacturing-material-management-software",
        type: "Industry",
      },
      {
        label: "Manufacturing Industry Solutions",
        href: "/industries/manufacturing-iot",
        type: "Industry",
      },
    ],
  },

  "construction-ehs-software": {
    slug: "construction-ehs-software",
    path: "/industries/construction-ehs-software",
    eyebrow: "Construction Site Safety & EHS",
    seoTitle: "EHS Software For Construction | Roacs Corporation",
    metaDescription:
      "EHS software for construction sites: inspections, permits, contractor safety, incident reporting and AI PPE detection for distributed project teams.",
    h1: "EHS Software for Construction",
    lead: "Keep distributed jobsites, subcontractors, and field supervisors aligned with mobile safety inspections, digital permits, contractor orientation logs, and AI PPE monitoring.",
    ctaLabel: "Request a Construction EHS Demo",
    schemaType: "SoftwareApplication",
    schemaCategory: "BusinessApplication",
    keywords: [
      "EHS software for construction",
      "construction safety management software",
      "site safety inspection software",
      "contractor safety management",
    ],
    stackKicker: "Jobsite Safety Modules",
    stackTitle: "Built for Fast-Moving Construction Sites",
    stackGroups: [
      {
        group: "Site Inspections & JSA",
        items: [
          "Daily Jobsite Walkthroughs",
          "Scaffold & Excavation Checks",
          "Crane & Rigging Inspections",
          "Job Safety Analysis (JSA)",
        ],
      },
      {
        group: "Contractor & Crew Safety",
        items: [
          "Subcontractor Scorecards",
          "Toolbox Talk Attendance",
          "Worker Cert & Badge Logs",
          "Multi-Trade Permit Control",
        ],
      },
      {
        group: "Offline Mobile Field App",
        items: [
          "Works in Basements & Remote Sites",
          "Annotated Hazard Photos",
          "Instant Subcontractor Notice",
          "Voice-to-Text Field Notes",
        ],
      },
      {
        group: "Gate & Perimeter Vision AI",
        items: [
          "Hard Hat & Vest Detection",
          "Exclusion-Zone Camera Alerts",
          "Contractor PPE Trends",
          "Evidence Snapshot Logs",
        ],
      },
    ],
    stepsKicker: "Jobsite Workflow",
    stepsTitle: "Consistent Safety Governance Across Every Active Project",
    screeningSteps: [
      {
        step: "01",
        title: "Project & Subcontractor Setup",
        detail:
          "Spin up site-specific inspection templates, permits, and subcontractor rosters as soon as mobilization begins.",
      },
      {
        step: "02",
        title: "Daily Offline Field Walks",
        detail:
          "Superintendents log hazards, positive observations, and corrective actions directly from the field—even offline.",
      },
      {
        step: "03",
        title: "Hold Subcontractors Accountable",
        detail:
          "Send automated hazard notices to trade leads with clear due dates and require photo proof of resolution.",
      },
      {
        step: "04",
        title: "Portfolio-Wide Risk Visibility",
        detail:
          "Give project directors live visibility into overdue actions, permit bottlenecks, and PPE compliance across all sites.",
      },
    ],
    engagementKicker: "Project Scale",
    engagementTitle: "From Single Builds to Multi-Site EPC Portfolios",
    engagementModels: [
      {
        title: "General Contractor Suite",
        bestFor: "Commercial & residential builders managing trades",
        detail:
          "Site walks, toolbox talks, subcontractor hazard notices, and incident logs across active projects.",
      },
      {
        title: "Infrastructure & EPC Rollout",
        bestFor: "Civil, energy & industrial mega-projects",
        detail:
          "Multi-zone permits, heavy equipment checklists, contractor KPI tracking, and gate PPE camera analytics.",
      },
      {
        title: "Custom Procore / ERP Sync",
        bestFor: "Teams connecting safety with project controls",
        detail:
          "Sync project directories, daily logs, and contractor compliance status with your existing construction stack.",
      },
    ],
    profilesKicker: "Field-Tested Tools",
    profilesTitle: "Adopted Quickly by Superintendents & Trade Leads",
    sampleProfiles: [
      {
        title: "Site Superintendent",
        experience: "Offline Mobile App",
        coreStack: ["Daily Walks", "Toolbox Talks", "Photo Markup", "Stop-Work Flags"],
        highlights: "iOS & Android field app for offline site walks, annotated hazard photos, and trade notifications.",
      },
      {
        title: "Subcontractor Safety Lead",
        experience: "Portal Access",
        coreStack: ["Assigned Fixes", "Crew Certs", "Permit Requests", "Closure Photos"],
        highlights: "Web & mobile trade portal for submitting crew credentials and photo-verified CAPA closures.",
      },
      {
        title: "HSE Director",
        experience: "Portfolio Control",
        coreStack: ["Site Risk Heatmaps", "Trade Benchmarking", "Audit Packets", "Trend Alerts"],
        highlights: "Cloud dashboard comparing subcontractor safety scores and open risk items across all active builds.",
      },
    ],
    faqs: [
      {
        question: "Does the construction EHS app work without cellular signal?",
        answer:
          "Yes. Superintendents can complete inspections, capture annotated photos, and log toolbox talks offline in basements or remote sites; everything syncs once signal returns.",
      },
      {
        question: "Can subcontractors view and close their own safety actions?",
        answer:
          "Yes. Subcontractor leads receive targeted notifications for actions assigned to their trade and upload closure photos without seeing other trades' private records.",
      },
      {
        question: "Can we use AI PPE detection on temporary construction site cameras?",
        answer:
          "Yes. Our vision software connects to site perimeter, gate, or crane-mounted RTSP cameras to flag missing hard hats, vests, or restricted-zone entries.",
      },
      {
        question: "How fast can we roll out EHS software to a new project?",
        answer:
          "Project templates, trade lists, and checklists can be cloned in minutes so new jobsites start with standardized safety governance on day one.",
      },
    ],
    relatedTitle: "Related Construction & Safety Solutions",
    relatedLinks: [
      {
        label: "EHS AI Software",
        href: "/products/ehs-ai-software",
        type: "Product",
      },
      {
        label: "Construction Material Management",
        href: "/industries/construction-material-management-software",
        type: "Industry",
      },
      {
        label: "PPE Detection Software",
        href: "/products/ppe-detection-software",
        type: "Product",
      },
      {
        label: "Construction Industry Solutions",
        href: "/industries/construction-software-development",
        type: "Industry",
      },
    ],
  },

  "construction-material-management-software": {
    slug: "construction-material-management-software",
    path: "/industries/construction-material-management-software",
    eyebrow: "Construction Inventory & Site Supply",
    seoTitle: "Construction Material Management Software | Roacs Corporation",
    metaDescription:
      "Construction material management software tracking stock across warehouse, yard, trucks and jobsites with barcode scanning, transfers and job-cost allocation.",
    h1: "Construction Material Management Software",
    lead: "Stop losing materials between central yards, delivery trucks, and active jobsites. Track requisitions, GRNs, site transfers, tool cribs, and job-cost allocations in real time.",
    ctaLabel: "Book a Construction Material Demo",
    schemaType: "SoftwareApplication",
    schemaCategory: "BusinessApplication",
    keywords: [
      "construction material management software",
      "construction inventory management software",
      "material tracking software for construction sites",
      "site material management",
    ],
    stackKicker: "Jobsite Material Control",
    stackTitle: "End-to-End Visibility from Yard to Jobsite",
    stackGroups: [
      {
        group: "Site Requisitions & POs",
        items: [
          "Mobile Foreman Requests",
          "Budget & BOQ Checks",
          "Multi-Tier Approval Routing",
          "Vendor Rate Comparisons",
        ],
      },
      {
        group: "Yard & Jobsite Transfers",
        items: [
          "Warehouse-to-Site Slips",
          "Truck & Laydown Yard Stock",
          "Barcode & QR Receiving",
          "Partial Delivery Tracking",
        ],
      },
      {
        group: "Consumption & Job Costing",
        items: [
          "Issue by Cost Code / WBS",
          "Subcontractor Material Issue",
          "Wastage & Variance Alerts",
          "Return-to-Yard Credits",
        ],
      },
      {
        group: "Audit & ERP Sync",
        items: [
          "Photo Proof of GRN",
          "Three-Way Invoice Match",
          "Multi-Project Valuation",
          "ERP & Accounting Export",
        ],
      },
    ],
    stepsKicker: "Site Supply Flow",
    stepsTitle: "Eliminate Site Stock-Outs & Unaccounted Material Loss",
    screeningSteps: [
      {
        step: "01",
        title: "Foreman Material Request",
        detail:
          "Site engineers request materials against project BOQ codes from mobile in seconds instead of phone calls or spreadsheets.",
      },
      {
        step: "02",
        title: "Approved PO or Yard Transfer",
        detail:
          "Check central yard surplus first to transfer idle stock, or route approved purchase orders straight to vetted suppliers.",
      },
      {
        step: "03",
        title: "Mobile Gate GRN Verification",
        detail:
          "Site storekeepers scan deliveries, log damaged quantities with photos, and update live jobsite stock immediately.",
      },
      {
        step: "04",
        title: "Job-Cost & Subcontractor Reconciliation",
        detail:
          "Track exact material consumption per phase or subcontractor and sync clean cost data to finance.",
      },
    ],
    engagementKicker: "Deployment Options",
    engagementTitle: "Built for Contractors, Builders & EPC Teams",
    engagementModels: [
      {
        title: "Multi-Site Contractor Rollout",
        bestFor: "Commercial, civil & MEP contractors",
        detail:
          "Unify central warehouse, laydown yards, and 5–100+ active jobsites under one inventory ledger.",
      },
      {
        title: "Custom BOQ & ERP Integration",
        bestFor: "Enterprises running SAP, Tally, Oracle, or Procore",
        detail:
          "Bidirectional sync of cost codes, purchase orders, GRNs, and vendor invoices without double entry.",
      },
      {
        title: "Flagship Material Management Suite",
        bestFor: "Organizations needing full procurement + warehouse control",
        detail:
          "Powered by Roacs Material Management with construction-specific site transfer and cost-code modules.",
      },
    ],
    profilesKicker: "Field & Storekeeper Workflows",
    profilesTitle: "Fast Adoption on Active Jobsites",
    sampleProfiles: [
      {
        title: "Site Storekeeper App",
        experience: "Mobile GRN & Issue",
        coreStack: ["QR/Barcode Scan", "Delivery Photos", "Trade Issue Sign-Off", "Offline Sync"],
        highlights: "Android & iOS storekeeper app for gate receiving, delivery photos, and subcontractor material issue.",
      },
      {
        title: "Procurement & Yard Desk",
        experience: "Central Supply",
        coreStack: ["Surplus Reallocation", "RFQ Comparison", "PO Approvals", "Vendor SLA"],
        highlights: "Web console checking yard surplus before buying and routing multi-tier PO approvals.",
      },
      {
        title: "Project Controls & Finance",
        experience: "Cost Accuracy",
        coreStack: ["BOQ Variance", "3-Way Match", "Site Valuation", "Audit Logs"],
        highlights: "ERP-ready cost-code reconciliation linking site material consumption to project budgets.",
      },
    ],
    faqs: [
      {
        question: "How does construction material management software prevent duplicate purchasing?",
        answer:
          "Before issuing a new PO, procurement sees real-time surplus across your central warehouse and neighboring jobsites so idle materials can be transferred instead of re-bought.",
      },
      {
        question: "Can site storekeepers log receipts and issues from a phone?",
        answer:
          "Yes. Storekeepers use mobile barcode/QR scanning and camera proof for GRNs, subcontractor issues, and tool returns—even with intermittent jobsite connectivity.",
      },
      {
        question: "Can we track materials by BOQ item, phase, or subcontractor?",
        answer:
          "Yes. Every material issue and return is tagged to a project, cost code/WBS, and receiving trade for accurate job-cost reconciliation.",
      },
      {
        question: "Does it integrate with our existing accounting or ERP software?",
        answer:
          "Yes. Roacs Material Management integrates with SAP, Tally, Zoho, QuickBooks, and custom ERPs via REST APIs and scheduled exports.",
      },
    ],
    relatedTitle: "Related Material & Construction Solutions",
    relatedLinks: [
      {
        label: "Material Management Platform",
        href: "/material-management",
        type: "Product",
      },
      {
        label: "Manufacturing Material Management",
        href: "/industries/manufacturing-material-management-software",
        type: "Industry",
      },
      {
        label: "EHS Software for Construction",
        href: "/industries/construction-ehs-software",
        type: "Safety",
      },
      {
        label: "Construction Industry Solutions",
        href: "/industries/construction-software-development",
        type: "Industry",
      },
    ],
  },

  "manufacturing-material-management-software": {
    slug: "manufacturing-material-management-software",
    path: "/industries/manufacturing-material-management-software",
    eyebrow: "Manufacturing Inventory & BOM Control",
    seoTitle: "Material Management Software For Manufacturing | Roacs",
    metaDescription:
      "Material management software for manufacturing with BOM consumption, raw-material planning, lot traceability, warehouse movements and ERP reconciliation.",
    h1: "Material Management Software for Manufacturing",
    lead: "Keep production lines supplied without excess working capital. Manage raw-material procurement, BOM consumption, lot traceability, bin transfers, and ERP reconciliation in real time.",
    ctaLabel: "Book a Manufacturing Inventory Demo",
    schemaType: "SoftwareApplication",
    schemaCategory: "BusinessApplication",
    keywords: [
      "material management software for manufacturing",
      "raw material inventory management software",
      "BOM material planning software",
      "manufacturing inventory software",
    ],
    stackKicker: "Plant Inventory Modules",
    stackTitle: "Precision Raw-Material & Work-in-Progress Control",
    stackGroups: [
      {
        group: "BOM & Material Planning",
        items: [
          "Multi-Level BOM Explosion",
          "Safety-Stock & Reorder Rules",
          "Production Order Kitting",
          "Shortage Early Warnings",
        ],
      },
      {
        group: "Lot & Bin Traceability",
        items: [
          "Batch & Serial Tracking",
          "FIFO / FEFO Picking",
          "QC Hold & Quarantine Bins",
          "Supplier Lot Recall Trail",
        ],
      },
      {
        group: "Warehouse & Floor Moves",
        items: [
          "Barcode & RFID Gate GRN",
          "Store-to-Line Issue Slips",
          "Scrap & Return Recording",
          "Cycle Count Workflows",
        ],
      },
      {
        group: "Procurement & ERP Sync",
        items: [
          "Automated RFQ & PO Flow",
          "Vendor Lead-Time Scoring",
          "Three-Way Invoice Match",
          "SAP / Tally / Custom Sync",
        ],
      },
    ],
    stepsKicker: "Plant Material Flow",
    stepsTitle: "From Supplier Gate to Finished Goods Traceability",
    screeningSteps: [
      {
        step: "01",
        title: "Plan Raw Materials Against Production",
        detail:
          "Compare open production orders and multi-level BOMs against live bin stock and incoming POs to spot shortages early.",
      },
      {
        step: "02",
        title: "Receive & QC-Check at the Gate",
        detail:
          "Scan incoming lots at receiving, route samples to QC hold bins, and release approved stock directly to warehouse racks.",
      },
      {
        step: "03",
        title: "Kit & Issue to Production Lines",
        detail:
          "Issue exact batch quantities to work orders using FIFO/FEFO scanning and record returns or scrap variances cleanly.",
      },
      {
        step: "04",
        title: "Reconcile Inventory & Finance",
        detail:
          "Maintain real-time stock valuation, vendor scorecards, and clean ERP synchronization across all plants.",
      },
    ],
    engagementKicker: "Manufacturing Fit",
    engagementTitle: "Built for Single Factories & Multi-Plant Groups",
    engagementModels: [
      {
        title: "Discrete & Assembly Plants",
        bestFor: "Automotive, machinery, electronics & industrial OEMs",
        detail:
          "BOM kitting, serial/batch tracking, line-side replenishment, and supplier quality scorecards.",
      },
      {
        title: "Textile, Process & Batch Plants",
        bestFor: "Mills, packaging, chemicals & food/pharma suppliers",
        detail:
          "Lot/roll traceability, weight/length unit conversions, FEFO rules, and yield variance analytics.",
      },
      {
        title: "Custom ERP Bridge & Rollout",
        bestFor: "Plants extending legacy SAP, Tally, or custom ERPs",
        detail:
          "Add fast mobile barcode/RFID warehouse execution without disrupting your core financial ledger.",
      },
    ],
    profilesKicker: "Plant Roles",
    profilesTitle: "Built for Stores, Production Planners & Finance",
    sampleProfiles: [
      {
        title: "Stores & Receiving Team",
        experience: "Handheld Barcode / RFID",
        coreStack: ["GRN Scan", "QC Quarantine", "Bin Putaway", "Work-Order Kitting"],
        highlights: "Scanner & mobile execution for lot receiving, QC hold bins, and production work-order kitting.",
      },
      {
        title: "Production & Material Planner",
        experience: "BOM Visibility",
        coreStack: ["Shortage Alerts", "Reorder Triggers", "Lead-Time Buffer", "Alternate Parts"],
        highlights: "Web console comparing multi-level BOM demand against live bin stock and open POs.",
      },
      {
        title: "Plant Controller & Audit",
        experience: "Batch Traceability",
        coreStack: ["FIFO/FEFO Logs", "Scrap Variance", "Cycle Counts", "ERP Reconciliation"],
        highlights: "Audit-ready inventory ledger with full lot genealogy, scrap tracking, and ERP sync.",
      },
    ],
    faqs: [
      {
        question: "Does Roacs support multi-level BOM consumption and kitting?",
        answer:
          "Yes. Material requests and line issues can be generated directly from production orders and multi-level BOMs, flagging any component shortages before a run starts.",
      },
      {
        question: "Can we track raw material batches from supplier GRN to finished product?",
        answer:
          "Yes. Lot, batch, and serial numbers are captured at receiving, preserved through QC quarantine and bin moves, and linked to production work orders.",
      },
      {
        question: "What barcode or RFID hardware does it work with?",
        answer:
          "It works with standard Android rugged scanners (Zebra, Honeywell), USB/Bluetooth barcode readers, and fixed UHF RFID gate portals.",
      },
      {
        question: "Can it run alongside SAP, Tally, or another existing ERP?",
        answer:
          "Yes. Many plants use Roacs Material Management as the fast shop-floor and warehouse execution layer synced to their existing accounting ERP.",
      },
    ],
    relatedTitle: "Related Material & Manufacturing Solutions",
    relatedLinks: [
      {
        label: "Material Management Platform",
        href: "/material-management",
        type: "Product",
      },
      {
        label: "Construction Material Management",
        href: "/industries/construction-material-management-software",
        type: "Industry",
      },
      {
        label: "EHS Software for Manufacturing",
        href: "/industries/manufacturing-ehs-software",
        type: "Safety",
      },
      {
        label: "Manufacturing Industry Solutions",
        href: "/industries/manufacturing-iot",
        type: "Industry",
      },
    ],
  },
};
