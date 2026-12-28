import type { InsightItem } from "./insights";
import type { ArticleDetails } from "@/components/insights/articleContent";

export interface ContentPlanArticleEntry {
  meta: InsightItem;
  details: ArticleDetails;
}

export const CONTENT_PLAN_ARTICLES: ContentPlanArticleEntry[] = [
  {
    meta: {
      id: "cp-01-staff-augmentation-vs-outsourcing",
      slug: "staff-augmentation-vs-outsourcing",
      title: "Staff Augmentation vs Outsourcing: Which Model Fits?",
      excerpt:
        "Compare IT staff augmentation and project outsourcing across control, IP ownership, delivery speed, and engineering management overhead.",
      category: "Staff Augmentation",
      readTime: "6 min read",
      publishedDate: "28 Mar, 2026",
      author: "Roacs Engineering Leadership",
      authorRole: "Dedicated Teams & Delivery Practice",
      image: "/images/services/it-strategy-consultancy.jpg",
      heroImage: "/images/services/it-strategy-consultancy.jpg",
      tags: ["staff-augmentation", "dedicated-teams", "engineering-management"],
    },
    details: {
      detailImage: "/images/services/it-strategy-consultancy.jpg",
      imageCaption:
        "Choosing between embedded staff augmentation and managed project outsourcing based on internal engineering leadership.",
      bullets: [
        "IT staff augmentation embeds vetted engineers directly into your sprint rituals, Jira, and GitHub repositories.",
        "Managed outsourcing transfers milestone execution to a vendor delivery lead when you lack internal tech leadership.",
        "Both models should guarantee 100% client source-code ownership from commit one.",
        "Hybrid pods work well when you pair an internal product owner with a dedicated engineering squad.",
      ],
      sections: [
        {
          title: "When IT Staff Augmentation Is the Stronger Fit",
          paragraphs: [
            "If you already have a CTO, engineering manager, or tech lead setting architectural direction, IT staff augmentation services in India let you add Full Stack, Java, .NET, Flutter, or AWS capacity without six-month local hiring cycles.",
            "Augmented engineers join your standups, follow your code-review standards, and ship inside your repositories with full visibility.",
          ],
        },
        {
          title: "When Turnkey Outsourcing Makes More Sense",
          paragraphs: [
            "If you have a well-defined product scope—such as a v1 customer portal or ERP integration—and want a partner to own sprint planning, QA, and architecture end to end, managed project delivery reduces coordination overhead.",
            "Many Roacs clients start with a scoped build and transition to one or two embedded engineers for long-term roadmap iteration.",
          ],
        },
      ],
      takeawayTitle: "Decision Rule",
      takeawayText:
        "Choose staff augmentation when you want direct daily control inside your own engineering workflow; choose managed delivery when you want an external team to own milestones end to end.",
    },
  },
  {
    meta: {
      id: "cp-02-cost-of-hiring-developers-india",
      slug: "cost-of-hiring-developers-india",
      title: "What It Really Costs to Hire Developers in India",
      excerpt:
        "A transparent breakdown of monthly rates, hidden overhead, timezone overlap, and total cost of ownership when hiring dedicated developers in India.",
      category: "Staff Augmentation",
      readTime: "7 min read",
      publishedDate: "27 Mar, 2026",
      author: "Roacs Engineering Leadership",
      authorRole: "Global Delivery & Talent Practice",
      image: "/images/services/custom-software.avif",
      heroImage: "/images/services/custom-software.avif",
      tags: ["hiring-india", "engineering-budgets", "staff-augmentation"],
    },
    details: {
      detailImage: "/images/services/custom-software.avif",
      imageCaption:
        "Comparing total cost of ownership across mid-level, senior, and lead engineers in India vs. local markets.",
      bullets: [
        "Evaluate total monthly cost—including onboarding, retention support, and replacement guarantees—rather than headline hourly rates.",
        "Senior engineers with strong system design save money over cheaper junior headcount that creates rework.",
        "Direct overlap windows with US, UAE, Singapore, or European teams keep velocity high without night-shift burnout.",
      ],
      sections: [
        {
          title: "Understanding Rate Tiers by Role and Seniority",
          paragraphs: [
            "Rates vary meaningfully across mid-level (3–5 years), senior (5–8 years), and lead/architect profiles—and across stacks such as React/Node.js, Java Spring Boot, .NET Core, Flutter, and AWS DevOps.",
            "Instead of optimizing purely for the lowest hourly rate, anchor hiring around code quality, communication clarity, and production ownership.",
          ],
        },
        {
          title: "Use Our Interactive Cost Calculator",
          paragraphs: [
            "To model multi-quarter budgets across team sizes and comparison regions (USA, Canada, UAE/Singapore, and Western Europe), explore the Roacs IT Staff Augmentation Cost Calculator at /tools/staff-augmentation-cost-calculator or speak with our IT staff augmentation team.",
          ],
        },
      ],
      takeawayTitle: "Budgeting Principle",
      takeawayText:
        "Measure engineering cost per shipped, maintainable feature—not per hour. Transparent pricing with replacement support beats low-rate churn every time.",
    },
  },
  {
    meta: {
      id: "cp-06-amadeus-vs-galileo",
      slug: "amadeus-vs-galileo",
      title: "Amadeus vs Galileo: Which GDS Fits Your Travel Portal?",
      excerpt:
        "Compare Amadeus and Travelport Galileo APIs across fare search, PNR servicing, regional airline coverage, certification, and portal architecture.",
      category: "Travel Technology",
      readTime: "7 min read",
      publishedDate: "26 Mar, 2026",
      author: "Roacs Travel Tech Practice",
      authorRole: "GDS & Flight Booking Engineering",
      image: "/images/services/api-microservices.jpg",
      heroImage: "/images/services/api-microservices.jpg",
      tags: ["amadeus", "galileo", "gds-integration", "travel-tech"],
    },
    details: {
      detailImage: "/images/services/api-microservices.jpg",
      imageCaption:
        "Comparing Amadeus REST/SOAP workflows with Travelport Galileo XML/JSON orchestration for travel portals.",
      bullets: [
        "Most travel agencies choose Amadeus or Galileo based on existing consolidator/IATA commercial agreements in their region.",
        "Both GDSs require strict price re-validation, SSR handling, queue management, and certification testing before go-live.",
        "Modern portals increasingly pair GDS fares with LCC and NDC aggregators behind one unified search layer.",
      ],
      sections: [
        {
          title: "Regional Strength and Commercial Fit",
          paragraphs: [
            "Across the Middle East, Europe, Africa, and APAC, agencies frequently hold primary PCCs or Office IDs on either Amadeus or Travelport Galileo based on airline commission structures and consolidator relationships.",
            "Before locking technical architecture, confirm ticketing authority, BSP/ARC settlement rules, and target carrier mix with your GDS account representative.",
          ],
        },
        {
          title: "Designing a Provider-Agnostic Booking Core",
          paragraphs: [
            "When Roacs builds GDS API integration services, we normalize search results, fare families, PNR structures, and ticketing states behind an internal domain model—making it far easier to add a second GDS, LCC, or NDC feed later.",
          ],
        },
      ],
      takeawayTitle: "Architecture Tip",
      takeawayText:
        "Let commercial fare contracts pick your first GDS, and design your portal's internal booking schema so adding Amadeus, Galileo, or NDC feeds later requires zero UI rewrites.",
    },
  },
  {
    meta: {
      id: "cp-07-gds-integration-checklist",
      slug: "gds-integration-checklist",
      title: "GDS Integration Checklist: Contracts to Certification",
      excerpt:
        "Step-by-step technical and commercial readiness checklist covering PCC provisioning, caching, PNR ticketing, refunds, and GDS certification.",
      category: "Travel Technology",
      readTime: "6 min read",
      publishedDate: "25 Mar, 2026",
      author: "Roacs Travel Tech Practice",
      authorRole: "GDS & Flight Booking Engineering",
      image: "/images/services/cloud-devops.jpg",
      heroImage: "/images/services/cloud-devops.jpg",
      tags: ["gds-checklist", "amadeus", "galileo", "travel-portal"],
    },
    details: {
      detailImage: "/images/services/cloud-devops.jpg",
      imageCaption:
        "End-to-end GDS integration milestones from sandbox credentials to production certification.",
      bullets: [
        "Confirm PCC / Office ID, ticketing rights, and test credentials before sprint one.",
        "Separate PNR creation from payment capture with idempotency keys to avoid double-ticketing.",
        "Test voids, cancellations, schedule-change queues, and SSR edge cases in certification.",
      ],
      sections: [
        {
          title: "Why Travel Portal Launches Stall Late",
          paragraphs: [
            "Most GDS delays happen not during basic flight search, but during fare re-pricing, payment timeout recovery, refund penalties, and GDS look-to-book ratio compliance.",
            "Teams that verify these operational flows early in sandbox pass certification cleanly and avoid manual back-office ticket cleanup.",
          ],
        },
        {
          title: "Interactive Checklist Tool",
          paragraphs: [
            "Walk through all 16 prerequisites—and export a printable PDF for your team—on our GDS Integration Readiness Checklist at /tools/gds-integration-checklist.",
          ],
        },
      ],
      takeawayTitle: "Launch Readiness",
      takeawayText:
        "Treat GDS certification, refund workflows, and queue monitoring as day-one engineering requirements—not post-launch cleanups.",
    },
  },
  {
    meta: {
      id: "cp-08-how-flight-booking-engines-work",
      slug: "how-flight-booking-engines-work",
      title: "How Flight Booking Engines Work, End to End",
      excerpt:
        "Inside the architecture of B2B and B2C flight booking engines: search aggregation, markup rules, wallet/payment capture, PNR creation, and ticketing.",
      category: "Travel Technology",
      readTime: "7 min read",
      publishedDate: "24 Mar, 2026",
      author: "Roacs Travel Tech Practice",
      authorRole: "GDS & Flight Booking Engineering",
      image: "/images/services/web-app-development.jpg",
      heroImage: "/images/services/web-app-development.jpg",
      tags: ["flight-booking-engine", "b2b-travel", "gds"],
    },
    details: {
      detailImage: "/images/services/web-app-development.jpg",
      imageCaption:
        "Request lifecycle inside a modern multi-source flight booking engine.",
      bullets: [
        "Parallel search fans out to GDS, LCC, and NDC suppliers, deduplicating overlapping itineraries.",
        "Pricing engine applies agency markups, discounts, and currency conversions consistently.",
        "Order orchestration guards payment capture, PNR creation, e-ticket issuance, and ledger entries.",
      ],
      sections: [
        {
          title: "From Search Fan-Out to Re-Validation",
          paragraphs: [
            "A fast flight booking engine queries multiple suppliers in parallel, normalizes cabin/baggage rules, and renders ranked options in under two seconds—then always executes live fare verification right before passenger checkout.",
          ],
        },
        {
          title: "B2B Wallets, Markups & Post-Booking Servicing",
          paragraphs: [
            "For B2B travel agencies, agent credit limits, wallet ledgers, commission splits, and automated PDF ticket/invoice generation are just as important as consumer checkout speed.",
          ],
        },
      ],
      takeawayTitle: "Core Principle",
      takeawayText:
        "A reliable flight booking engine is an atomic state machine—never let a payment succeed without a clear, recoverable PNR and ticketing state.",
    },
  },
  {
    meta: {
      id: "cp-11-towing-dispatch-efficiency",
      slug: "towing-dispatch-efficiency",
      title: "How Towing Companies Cut Dispatch Time",
      excerpt:
        "Practical dispatch, driver app, and GPS workflow improvements that reduce call-to-hook times and eliminate radio bottlenecks.",
      category: "Products - Towing",
      readTime: "5 min read",
      publishedDate: "23 Mar, 2026",
      author: "Roacs Product Engineering",
      authorRole: "Fleet & Roadside Platforms",
      image: "/images/services/mobile-development.webp",
      heroImage: "/images/services/mobile-development.webp",
      tags: ["towing-dispatch", "fleet-software", "driver-app"],
    },
    details: {
      detailImage: "/images/services/mobile-development.webp",
      imageCaption:
        "Live fleet map, capability-based unit matching, and mobile driver proof of service.",
      bullets: [
        "Filter trucks by bed type, weight rating, and live GPS proximity in one view.",
        "Send turn-by-turn coordinates and hazard notes straight to the driver app.",
        "Automated SMS ETA links cut inbound 'where is my truck?' calls from motorists.",
      ],
      sections: [
        {
          title: "Removing Phone Tag Between Dispatch and Drivers",
          paragraphs: [
            "Every minute spent reading addresses over voice calls slows down roadside response and introduces drop-location errors. Modern towing dispatch software pushes structured tickets straight to the driver's phone.",
          ],
        },
        {
          title: "Offline-Ready Condition Photos & Impound Handoff",
          paragraphs: [
            "When drivers capture four-corner photos and VIN details offline at the scene, records sync automatically into billing and impound lot intake without re-entry.",
          ],
        },
      ],
      takeawayTitle: "Operational Win",
      takeawayText:
        "Connecting live GPS dispatch with an offline-capable driver app speeds up every tow while protecting your fleet with timestamped photo proof.",
    },
  },
  {
    meta: {
      id: "cp-13-ppe-detection-accuracy",
      slug: "ppe-detection-accuracy",
      title: "PPE Detection Accuracy: Cameras, Angles and Alerts",
      excerpt:
        "What determines real-world computer-vision PPE detection accuracy—camera placement, lighting, edge GPUs, privacy blurring, and alert tuning.",
      category: "EHS & Safety AI",
      readTime: "6 min read",
      publishedDate: "22 Mar, 2026",
      author: "Roacs Computer Vision Team",
      authorRole: "Applied AI & Edge Vision",
      image: "/images/industries/ind-manufacturing-v2.jpg",
      heroImage: "/images/industries/ind-manufacturing-v2.jpg",
      tags: ["ppe-detection", "computer-vision", "workplace-safety"],
    },
    details: {
      detailImage: "/images/industries/ind-manufacturing-v2.jpg",
      imageCaption:
        "Designing camera angles, exclusion zones, and alert cooldowns for practical PPE detection software.",
      bullets: [
        "Camera height, angle, and backlight matter more than raw megapixel counts.",
        "Temporal smoothing (multi-frame confirmation) eliminates noisy single-frame false alarms.",
        "On-premise edge inference keeps RTSP video streams inside your plant network.",
      ],
      sections: [
        {
          title: "Getting Reliable Detection on Existing CCTV",
          paragraphs: [
            "Most plants and construction gates already have RTSP IP cameras. Auditing entry chokepoints, crane corridors, and loading bays ensures hard hats, high-vis vests, and gloves are clearly visible before tuning model thresholds.",
          ],
        },
        {
          title: "Turning Alerts Into Actionable Safety Workflows",
          paragraphs: [
            "Alert fatigue kills adoption. Pairing cooldown windows with automatic logging into EHS AI corrective-action queues helps supervisors coach crews constructively.",
          ],
        },
      ],
      takeawayTitle: "Field Reality",
      takeawayText:
        "High-trust PPE detection software balances accurate multi-frame inference with smart alert throttling and worker privacy.",
    },
  },
  {
    meta: {
      id: "cp-15-ehs-software-buying-guide",
      slug: "ehs-software-buying-guide",
      title: "EHS Software Buying Guide for Plant and Site Leaders",
      excerpt:
        "How to evaluate EHS platforms for manufacturing plants and construction sites—offline inspections, LOTO/permits, CAPA closure, and AI vision.",
      category: "EHS & Safety AI",
      readTime: "6 min read",
      publishedDate: "21 Mar, 2026",
      author: "Roacs Industrial Practice",
      authorRole: "EHS & Safety AI Systems",
      image: "/images/industries/ind-manufacturing-v2.jpg",
      heroImage: "/images/industries/ind-manufacturing-v2.jpg",
      tags: ["ehs-software", "safety-management", "capa"],
    },
    details: {
      detailImage: "/images/industries/ind-manufacturing-v2.jpg",
      imageCaption:
        "Evaluating mobile usability, offline reliability, and CAPA accountability in EHS software.",
      bullets: [
        "Test mobile near-miss reporting speed—if it takes over 60 seconds, field adoption drops.",
        "Verify offline inspection support for basements, remote jobsites, and shielded plant bays.",
        "Ensure CAPA tasks track owners, deadlines, and photo-verified closure.",
      ],
      sections: [
        {
          title: "Why Legacy EHS Portals Sit Unused",
          paragraphs: [
            "Heavy desktop-first compliance tools fail when superintendents and shift operators cannot log observations quickly on site. Prioritize offline-first mobile workflows and multilingual interfaces.",
          ],
        },
        {
          title: "Connecting Inspections With Proactive AI",
          paragraphs: [
            "Modern EHS AI software combines digital checklists and permits with automated incident trend spotting and optional PPE camera monitoring.",
          ],
        },
      ],
      takeawayTitle: "Buyer Checklist",
      takeawayText:
        "Pick EHS software your floor operators and site superintendents will actually use daily—verified adoption drives real safety outcomes.",
    },
  },
  {
    meta: {
      id: "cp-16-construction-material-wastage",
      slug: "construction-material-wastage",
      title: "Cutting Construction Material Wastage With Site Tracking",
      excerpt:
        "How contractors stop duplicate purchasing, yard-to-site shrinkage, and BOQ overruns using mobile GRNs, transfers, and cost-code tracking.",
      category: "Material Management",
      readTime: "6 min read",
      publishedDate: "20 Mar, 2026",
      author: "Roacs Industrial Practice",
      authorRole: "Supply Chain & Material Systems",
      image: "/images/products/material-management-o2.1.jpg",
      heroImage: "/images/products/material-management-o2.1.jpg",
      tags: ["construction-materials", "inventory", "boq"],
    },
    details: {
      detailImage: "/images/products/material-management-o2.1.jpg",
      imageCaption:
        "Tracking requisitions, yard transfers, and subcontractor issues across active jobsites.",
      bullets: [
        "Check central yard and neighboring-site surplus before approving new purchase orders.",
        "Require photo-backed mobile GRN verification at jobsite gates.",
        "Tie every material issue to a BOQ cost code and receiving subcontractor.",
      ],
      sections: [
        {
          title: "Where Construction Material Budget Leaks Happen",
          paragraphs: [
            "Unlogged yard transfers, emergency local purchases, and untracked subcontractor issues quietly erode project margins. Real-time construction material management software closes those blind spots.",
          ],
        },
        {
          title: "Model Your Site Savings",
          paragraphs: [
            "Estimate potential monthly and annual recovery across your active jobsites using our EHS & Material ROI Calculator at /tools/ehs-material-roi-calculator.",
          ],
        },
      ],
      takeawayTitle: "Margin Control",
      takeawayText:
        "Visibility across yards, trucks, and jobsite storekeepers turns material control from end-of-month guesswork into live budget protection.",
    },
  },
  {
    meta: {
      id: "cp-17-bom-material-planning",
      slug: "bom-material-planning",
      title: "BOM Material Planning Without Spreadsheet Chaos",
      excerpt:
        "Move from fragile Excel MRP sheets to real-time multi-level BOM planning, safety-stock triggers, lot traceability, and ERP synchronization.",
      category: "Material Management",
      readTime: "6 min read",
      publishedDate: "19 Mar, 2026",
      author: "Roacs Industrial Practice",
      authorRole: "Manufacturing & Inventory Systems",
      image: "/images/products/material-management-o2.1.jpg",
      heroImage: "/images/products/material-management-o2.1.jpg",
      tags: ["bom-planning", "manufacturing-inventory", "mrp"],
    },
    details: {
      detailImage: "/images/products/material-management-o2.1.jpg",
      imageCaption:
        "Connecting multi-level BOM demand with live warehouse bin stock and supplier lead times.",
      bullets: [
        "Explode multi-level BOMs against live bin stock and open purchase orders automatically.",
        "Preserve batch and lot traceability from gate receiving through work-order kitting.",
        "Sync clean stock and valuation entries with SAP, Tally, or existing ERPs.",
      ],
      sections: [
        {
          title: "Why Spreadsheets Break During Production Shifts",
          paragraphs: [
            "By the time an Excel sheet is reconciled, receiving gates and shop-floor lines have already moved stock. Dedicated material management software for manufacturing keeps planners and storekeepers on one live ledger.",
          ],
        },
      ],
      takeawayTitle: "Factory Readiness",
      takeawayText:
        "Live BOM kitting and barcode/RFID receiving prevent unexpected line stoppages without bloating raw-material working capital.",
    },
  },
  {
    meta: {
      id: "cp-23-private-llm-vs-public-ai",
      slug: "private-llm-vs-public-ai",
      title: "Private LLM vs Public AI Tools for Enterprises",
      excerpt:
        "When public chat tools create unacceptable IP and compliance exposure—and how private VPC or on-premise LLMs solve permissions, citations, and auditability.",
      category: "Applied AI",
      readTime: "6 min read",
      publishedDate: "18 Mar, 2026",
      author: "Roacs AI Architecture Group",
      authorRole: "Enterprise RAG & Sovereign AI",
      image: "/images/services/genai/private-models.jpg",
      heroImage: "/images/services/genai/private-models.jpg",
      tags: ["private-llm", "enterprise-rag", "ai-security"],
    },
    details: {
      detailImage: "/images/services/genai/private-models.jpg",
      imageCaption:
        "Comparing public AI tools against VPC and on-premise private LLM architectures.",
      bullets: [
        "Public AI chat windows lack document-level access control and centralized audit trails.",
        "Private LLM development deploys inside your VPC or on-prem servers with zero external training retention.",
        "Permission-synced RAG enforces SharePoint/Drive ACLs on every query.",
      ],
      sections: [
        {
          title: "The Hidden Risk of Copy-Paste AI Usage",
          paragraphs: [
            "When employees paste contracts, source code, or financial tables into consumer AI tools, organizations lose visibility over where proprietary data travels. Private enterprise RAG gives teams faster answers inside clear security boundaries.",
          ],
        },
      ],
      takeawayTitle: "Enterprise Standard",
      takeawayText:
        "Move from unmonitored public prompts to permission-aware private LLMs with cited sources and full audit logs.",
    },
  },
  {
    meta: {
      id: "cp-29-flutter-vs-react-native-vs-native",
      slug: "flutter-vs-react-native-vs-native",
      title: "Flutter vs React Native vs Native: Choosing Your Mobile Stack",
      excerpt:
        "An engineering comparison of Flutter, React Native, and native iOS/Android across UI consistency, offline sync, hardware APIs, and hiring velocity.",
      category: "Mobile Engineering",
      readTime: "7 min read",
      publishedDate: "17 Mar, 2026",
      author: "Roacs Mobile & Flutter Practice",
      authorRole: "Cross-Platform App Engineering",
      image: "/images/services/mobile-development.webp",
      heroImage: "/images/services/mobile-development.webp",
      tags: ["flutter", "react-native", "mobile-architecture"],
    },
    details: {
      detailImage: "/images/services/mobile-development.webp",
      imageCaption:
        "Evaluating Flutter's Impeller rendering, React Native JSI, and pure native development.",
      bullets: [
        "Flutter compiles to native ARM code with consistent Impeller UI rendering across iOS and Android.",
        "React Native fits teams deeply invested in TypeScript/React web code sharing.",
        "Native Swift/Kotlin remains ideal for ultra-specialized AR, low-level audio/video, or OS-first apps.",
      ],
      sections: [
        {
          title: "When Flutter Wins on Speed and Consistency",
          paragraphs: [
            "For B2B field apps, consumer marketplaces, travel portals, and fintech/health products, Flutter delivers near-native 60/120fps performance from one clean Dart codebase—and teams can scope budgets quickly with our Flutter App Cost Calculator at /tools/flutter-app-cost-calculator.",
          ],
        },
      ],
      takeawayTitle: "Stack Recommendation",
      takeawayText:
        "Choose Flutter when you want one engineering team shipping fast, pixel-consistent iOS and Android apps without compromising offline or hardware integrations.",
    },
  },
];

export const CONTENT_PLAN_INSIGHTS: InsightItem[] = CONTENT_PLAN_ARTICLES.map(
  (entry) => entry.meta
);

export const CONTENT_PLAN_DETAILS_MAP: Record<string, ArticleDetails> =
  Object.fromEntries(
    CONTENT_PLAN_ARTICLES.map((entry) => [entry.meta.slug, entry.details])
  );
