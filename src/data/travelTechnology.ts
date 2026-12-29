import type { StaffingPageConfig } from "@/data/staffAugmentation";

const TRAVEL_CERTIFICATION_STEPS = [
  {
    step: "01",
    title: "GDS Contract & PCC / Office ID Setup",
    detail:
      "You establish your commercial GDS/aggregator agreement (IATA or consolidator PCC/Office ID). We configure sandbox credentials and API keys cleanly.",
  },
  {
    step: "02",
    title: "Search, Fare Rules & Repricing Flow",
    detail:
      "We build normalized flight shopping, cabin/baggage parsing, fare-family upsells, and live repricing checks before booking.",
  },
  {
    step: "03",
    title: "PNR, SSR, Payments & Ticketing",
    detail:
      "Implement passenger PNR creation, meal/seat/baggage SSRs, agent credit wallets or card gateways, and automated e-ticket issuance.",
  },
  {
    step: "04",
    title: "Certification, Refunds & Go-Live",
    detail:
      "Complete GDS test-case certification, void/cancel/refund/reissue webhooks, queue monitoring, and production cutover.",
  },
];

const TRAVEL_ENGAGEMENT_MODELS = [
  {
    title: "B2B Sub-Agent Portal",
    bestFor: "Travel agencies, consolidators & corporate TMCs",
    detail:
      "Multi-tier agent hierarchy with credit limits, deposit wallets, custom markups/commissions, and GST/VAT invoice exports.",
  },
  {
    title: "B2C Online Travel Agency (OTA)",
    bestFor: "Consumer flight & itinerary booking brands",
    detail:
      "Fast Next.js or Flutter storefront with instant fare filters, multi-currency checkout, passenger self-service, and mobile tickets.",
  },
  {
    title: "API & Middleware Integration",
    bestFor: "Existing travel platforms adding Amadeus, Galileo, or NDC",
    detail:
      "Standalone booking/aggregation microservice integrating cleanly with your current frontend, CRM, and accounting ERP.",
  },
];

export const TRAVEL_PAGES: Record<string, StaffingPageConfig> = {
  "travel-software-development": {
    slug: "travel-software-development",
    path: "/services/travel-software-development",
    eyebrow: "Travel Technology Engineering",
    seoTitle: "Travel Portal Development Company | Roacs Corporation",
    metaDescription:
      "Travel portal development company building B2B and B2C flight booking portals with Amadeus, Galileo, LCC and NDC aggregation for travel agents.",
    h1: "Travel Portal Development Company",
    lead: "Roacs builds high-conversion B2B and B2C flight booking portals, agent wallet systems, markup engines, and GDS/NDC integrations engineered for travel agencies and OTAs.",
    ctaLabel: "Discuss Your Travel Portal",
    keywords: [
      "travel portal development company",
      "flight booking portal development",
      "B2B travel portal software",
      "travel technology solutions",
    ],
    stackKicker: "Portal Capabilities",
    stackTitle: "Core Modules in Every Travel Portal",
    stackGroups: [
      {
        group: "Flight Content & Aggregation",
        items: ["Amadeus & Galileo GDS", "LCC & NDC Aggregators", "Fare Family & Baggage Rules", "Multi-City & Calendar Search"],
      },
      {
        group: "B2B Agent Management",
        items: ["Multi-Tier Sub-Agent Hierarchy", "Prepaid Wallets & Credit Limits", "Rule-Based Markups & Commissions", "White-Label Agent Microsites"],
      },
      {
        group: "Booking & Post-Ticketing",
        items: ["PNR & SSR Seat/Meal Selection", "Automated E-Ticket Issuance", "Void, Cancel & Refund Flows", "Schedule Change & Queue Alerts"],
      },
      {
        group: "Payments & Back Office",
        items: ["Multi-Currency Checkouts", "Automated Ledger & Tax Invoices", "MIS Sales & Margin Reports", "Role-Based Ops Console"],
      },
    ],
    stepsKicker: "Delivery & Certification",
    stepsTitle: "From GDS Credentials to Live Ticketing",
    screeningSteps: TRAVEL_CERTIFICATION_STEPS,
    engagementKicker: "Portal Architectures",
    engagementTitle: "Built for B2B Agents, OTAs & Consolidators",
    engagementModels: TRAVEL_ENGAGEMENT_MODELS,
    profilesKicker: "Architecture Patterns",
    profilesTitle: "Production Travel Workflows",
    sampleProfiles: [
      {
        title: "Multi-GDS B2B Agent Consolidation Portal",
        experience: "High-Throughput Search & Ticketing",
        coreStack: ["Next.js", "Node.js", "Redis Cache", "Amadeus / Galileo", "PostgreSQL"],
        highlights: "Unified B2B flight booking portal with agent wallets, dynamic markups, and automated invoicing.",
      },
      {
        title: "Mobile & Web OTA Booking Experience",
        experience: "Cross-Platform B2C Storefront",
        coreStack: ["Flutter", "Next.js", "Payment Gateways", "NDC / GDS APIs"],
        highlights: "Fast consumer flight search, saved traveler profiles, multi-currency payments, and instant PNR updates.",
      },
    ],
    faqs: [
      {
        question: "Do we need our own IATA accreditation or GDS contract before building?",
        answer:
          "You need an active GDS agreement (Amadeus Office ID / Travelport PCC) or an authorized consolidator/aggregator API contract to ticket live flights. We can start development using sandbox credentials while your commercial agreement is finalized.",
      },
      {
        question: "Can one portal combine Amadeus, Galileo, and low-cost carrier (LCC) feeds?",
        answer:
          "Yes. Our booking architecture normalizes multiple GDS and aggregator suppliers, deduplicates identical itineraries, and applies supplier-specific markup rules automatically.",
      },
      {
        question: "Do B2B sub-agents get their own wallets, markups, and invoices?",
        answer:
          "Yes. B2B portals include agency hierarchies, prepaid wallet/credit limits, commission tiers, and downloadable branded e-tickets and tax invoices.",
      },
      {
        question: "How do you handle flight cancellations, voids, and schedule changes?",
        answer:
          "We automate GDS queue polling, void-window checks, refund/reissue request tracking, and back-office reconciliation logs.",
      },
    ],
    relatedTitle: "Explore Travel & GDS Capabilities",
    relatedLinks: [
      { type: "Service", label: "GDS API Integration Services", href: "/services/gds-api-integration" },
      { type: "Service", label: "Amadeus API Integration Services", href: "/services/amadeus-api-integration" },
      { type: "Service", label: "Galileo API Integration Services", href: "/services/galileo-api-integration" },
      { type: "Service", label: "Flight Booking Engine Development", href: "/services/flight-booking-engine-development" },
      { type: "Service", label: "Flight Aggregator API Integration", href: "/services/flight-aggregator-integration" },
    ],
  },
  "gds-api-integration": {
    slug: "gds-api-integration",
    path: "/services/gds-api-integration",
    eyebrow: "GDS & Flight Connectivity",
    seoTitle: "GDS API Integration Services | Roacs Corporation",
    metaDescription:
      "GDS API integration services for Amadeus, Galileo and aggregator flight content: search, PNR, ticketing, SSR, cancellation and refund workflows.",
    h1: "GDS API Integration Services",
    lead: "End-to-end engineering for Amadeus, Travelport Galileo, and multi-source flight APIs—covering low-fare shopping, PNR creation, SSRs, e-ticketing, and GDS certification.",
    ctaLabel: "Plan GDS Integration",
    keywords: [
      "GDS API integration services",
      "Amadeus Galileo Sabre API integration",
      "GDS integration for travel portals",
      "flight API integration services",
    ],
    stackKicker: "API Scope",
    stackTitle: "Full GDS Booking & Servicing Lifecycle",
    stackGroups: [
      {
        group: "Search & Fare Rules",
        items: ["Air Shopping & Matrix Search", "Fare Family & Cabin Parsing", "Baggage & Penalty Rules", "Live Repricing Validation"],
      },
      {
        group: "Booking & SSRs",
        items: ["Passenger PNR Creation", "Seat Map & Paid Seat SSRs", "Meal, Baggage & Wheelchairs", "Split & Synced PNR Handling"],
      },
      {
        group: "Ticketing & Post-Booking",
        items: ["Automated E-Ticket Issue", "Same-Day Void Processing", "Cancel, Refund & Exchange", "GDS Queue Management"],
      },
      {
        group: "Reliability & Certification",
        items: ["Look-to-Book Ratio Control", "Redis Fare Caching", "Idempotent Retry Handling", "GDS Certification Test Packs"],
      },
    ],
    stepsKicker: "Integration Workflow",
    stepsTitle: "Sandbox to Live GDS Certification",
    screeningSteps: TRAVEL_CERTIFICATION_STEPS,
    engagementKicker: "Integration Options",
    engagementTitle: "Flexible GDS Delivery Models",
    engagementModels: TRAVEL_ENGAGEMENT_MODELS,
    profilesKicker: "Engineering Safeguards",
    profilesTitle: "Production GDS Best Practices",
    sampleProfiles: [
      {
        title: "Look-to-Book & Cache Optimization",
        experience: "API Quota Protection",
        coreStack: ["Redis", "Rate Limiting", "Session Pooling", "Async Queues"],
        highlights: "Reduces redundant GDS search hits while revalidating live seat availability before PNR commit.",
      },
      {
        title: "Fault-Tolerant Ticketing State Machine",
        experience: "Zero Orphan PNRs",
        coreStack: ["PostgreSQL", "Idempotency Keys", "Webhook Audits", "Alerting"],
        highlights: "Guarantees payment capture, PNR creation, and ticket issuance stay strictly synchronized.",
      },
    ],
    faqs: [
      {
        question: "What prerequisites are needed before starting a GDS API integration?",
        answer:
          "You need an active commercial relationship with the GDS provider (Amadeus, Travelport, etc.) or an authorized consolidator issuing your test PCC/Office ID and API credentials.",
      },
      {
        question: "How do you manage GDS look-to-book ratio limits?",
        answer:
          "We implement smart Redis caching for popular routes, debounce search requests, and optimize session pooling so you avoid excess search penalties while keeping fares accurate at checkout.",
      },
      {
        question: "Do you handle GDS certification test scripts before going live?",
        answer:
          "Yes. We execute all required certification scenarios—multi-pax bookings, SSRs, voids, cancellations, and error handling—and log XML/JSON traces for provider sign-off.",
      },
      {
        question: "Can you integrate a GDS into our existing website or mobile app?",
        answer:
          "Yes. We can expose a clean, unified REST/JSON flight API layer that plugs directly into your existing Next.js, React, mobile, or ERP stack.",
      },
    ],
    relatedTitle: "Related Travel & GDS Pages",
    relatedLinks: [
      { type: "Pillar", label: "Travel Portal Development Company", href: "/services/travel-software-development" },
      { type: "Service", label: "Amadeus API Integration Services", href: "/services/amadeus-api-integration" },
      { type: "Service", label: "Galileo API Integration Services", href: "/services/galileo-api-integration" },
      { type: "Service", label: "Flight Booking Engine Development", href: "/services/flight-booking-engine-development" },
    ],
  },
  "amadeus-api-integration": {
    slug: "amadeus-api-integration",
    path: "/services/amadeus-api-integration",
    eyebrow: "Amadeus Flight APIs",
    seoTitle: "Amadeus API Integration Services | Roacs Corporation",
    metaDescription:
      "Amadeus API integration services for flight search, pricing, PNR creation, ticketing, SSR and refunds in B2B and B2C travel booking portals.",
    h1: "Amadeus API Integration Services",
    lead: "Specialized engineering for Amadeus Self-Service and Enterprise flight APIs—delivering fast offer search, branded fares, PNR order management, SSRs, and reliable ticketing flows.",
    ctaLabel: "Integrate Amadeus APIs",
    keywords: [
      "Amadeus API integration services",
      "Amadeus flight booking API integration",
      "Amadeus GDS integration",
      "Amadeus travel portal development",
    ],
    stackKicker: "Amadeus Scope",
    stackTitle: "Amadeus API Capabilities We Implement",
    stackGroups: [
      {
        group: "Shopping & Pricing",
        items: ["Flight Offers Search", "Flight Offers Price Revalidation", "Branded Fares & Upsell", "Seatmap Display"],
      },
      {
        group: "Booking & Orders",
        items: ["Flight Create Orders (PNR)", "Passport & SSR Data", "Payment & Hold PNR Flows", "Order Management & Retrieve"],
      },
      {
        group: "Ticketing & Servicing",
        items: ["Automated Ticket Issuance", "Cancel & Refund Requests", "Queue & Schedule Monitoring", "Multi-Currency Pricing"],
      },
      {
        group: "Operations & Resilience",
        items: ["Token Lifecycle & Retries", "XML/JSON Audit Logging", "Test-to-Prod Certification", "Markup & Tax Engine"],
      },
    ],
    stepsKicker: "Certification Steps",
    stepsTitle: "Amadeus Test to Production Workflow",
    screeningSteps: TRAVEL_CERTIFICATION_STEPS,
    engagementKicker: "Engagement Models",
    engagementTitle: "How We Deliver Amadeus Integrations",
    engagementModels: TRAVEL_ENGAGEMENT_MODELS,
    profilesKicker: "Technical Safeguards",
    profilesTitle: "Reliable Amadeus Booking Architecture",
    sampleProfiles: [
      {
        title: "Amadeus Enterprise & NDC-Ready Middleware",
        experience: "High-Availability Booking API",
        coreStack: ["Node.js / Java", "Amadeus APIs", "Redis", "PostgreSQL"],
        highlights: "Clean wrapper handling auth tokens, rate limits, repricing errors, and automated PNR audit logs.",
      },
      {
        title: "B2B Agent Ticketing & Wallet Integration",
        experience: "Agency & Consolidator Ready",
        coreStack: ["Next.js", "Amadeus GDS", "Wallet Ledger", "PDF E-Tickets"],
        highlights: "Connects Amadeus booking workflows to agent credit controls, markups, and automated ticket PDFs.",
      },
    ],
    faqs: [
      {
        question: "Do you support both Amadeus Self-Service APIs and Amadeus Enterprise Web Services?",
        answer:
          "Yes. We build integrations for both Amadeus Self-Service REST APIs and Enterprise XML/Web Services depending on your commercial contract and ticketing setup.",
      },
      {
        question: "Is Roacs an official Amadeus partner?",
        answer:
          "No—Roacs is an independent software engineering partner that integrates Amadeus APIs using the credentials and commercial access granted under your agency or consolidator contract.",
      },
      {
        question: "How do you handle price changes between search and PNR booking?",
        answer:
          "We run live Amadeus price confirmation right before payment/booking so fare shifts or sold-out classes are surfaced clearly to the user or agent before funds are captured.",
      },
      {
        question: "Can Amadeus results be combined with low-cost carrier APIs?",
        answer:
          "Yes. We can merge Amadeus full-service itineraries with LCC/NDC consolidator feeds inside a single unified search interface.",
      },
    ],
    relatedTitle: "Related Travel & GDS Pages",
    relatedLinks: [
      { type: "Pillar", label: "Travel Portal Development Company", href: "/services/travel-software-development" },
      { type: "Service", label: "GDS API Integration Services", href: "/services/gds-api-integration" },
      { type: "Service", label: "Galileo API Integration Services", href: "/services/galileo-api-integration" },
      { type: "Service", label: "Flight Booking Engine Development", href: "/services/flight-booking-engine-development" },
    ],
  },
  "galileo-api-integration": {
    slug: "galileo-api-integration",
    path: "/services/galileo-api-integration",
    eyebrow: "Travelport Galileo Flight APIs",
    seoTitle: "Galileo API Integration Services | Roacs Corporation",
    metaDescription:
      "Galileo and Travelport API integration services for flight search, fares, PNR, ticketing and servicing in travel-agent and consumer booking portals.",
    h1: "Galileo API Integration Services",
    lead: "Robust Travelport Galileo Universal API (uAPI) and JSON flight integrations—supporting low-fare shopping, fare rules, PNR creation, ticketing, and travel-agent servicing.",
    ctaLabel: "Integrate Galileo APIs",
    keywords: [
      "Galileo API integration services",
      "Travelport Galileo flight booking integration",
      "Galileo GDS API integration",
      "Galileo travel portal development",
    ],
    stackKicker: "Travelport Galileo Scope",
    stackTitle: "Galileo API Workflows We Build",
    stackGroups: [
      {
        group: "Air Shopping & Pricing",
        items: ["LowFareSearchReq / Shop", "AirPrice & Fare Rules", "Branded Fares & Baggage", "Multi-Origin / Open-Jaw"],
      },
      {
        group: "Reservations & SSRs",
        items: ["UniversalRecord / AirCreate", "Traveler Docs & Frequent Flyer", "Seat Maps & Paid Ancillaries", "Passive & Queue Sync"],
      },
      {
        group: "Ticketing & Exchanges",
        items: ["AirTicketing Automated Issue", "Void & Cancel Segment Flows", "Refund & Reissue Handling", "EMD Ancillary Issuance"],
      },
      {
        group: "Performance & Tracing",
        items: ["GZIP XML / JSON Optimization", "PCC Credential Isolation", "Certification Trace Logs", "Error & Timeout Recovery"],
      },
    ],
    stepsKicker: "Certification Steps",
    stepsTitle: "Galileo Pre-Prod to Production Sign-Off",
    screeningSteps: TRAVEL_CERTIFICATION_STEPS,
    engagementKicker: "Engagement Models",
    engagementTitle: "Travelport Galileo Delivery Options",
    engagementModels: TRAVEL_ENGAGEMENT_MODELS,
    profilesKicker: "Engineering Safeguards",
    profilesTitle: "Galileo Integration Architecture",
    sampleProfiles: [
      {
        title: "Travelport uAPI XML/JSON Adapter",
        experience: "High-Speed Parsing & Caching",
        coreStack: ["Java / Node.js", "Travelport uAPI", "Redis", "PostgreSQL"],
        highlights: "Compresses and parses heavy Galileo XML payloads into fast, clean JSON for web and mobile portals.",
      },
      {
        title: "Multi-PCC Agency Fulfillment Engine",
        experience: "Regional Consolidator Ready",
        coreStack: ["Galileo GDS", "Queue Polling", "Markup Rules", "Ledger Sync"],
        highlights: "Routes shopping and ticketing across region-specific PCCs with automated commission calculation.",
      },
    ],
    faqs: [
      {
        question: "Do you integrate Travelport Universal API (uAPI) as well as newer JSON APIs?",
        answer:
          "Yes. We support Travelport Galileo Universal API (uAPI) XML workflows and Travelport JSON endpoints, normalizing both into clean internal APIs.",
      },
      {
        question: "Is Roacs an official Travelport or Galileo partner?",
        answer:
          "No—Roacs is an independent engineering team. We integrate Galileo using your licensed Travelport PCC and API credentials.",
      },
      {
        question: "How do you keep Galileo search responses fast?",
        answer:
          "Travelport XML responses can be large; we enable HTTP compression, stream-parse relevant segments, cache non-volatile fare metadata, and optimize payload sizes sent to the browser.",
      },
      {
        question: "Can we run both Galileo and Amadeus in the same booking portal?",
        answer:
          "Yes. Our multi-GDS aggregation layer lets you route or compare fares across both Galileo and Amadeus seamlessly.",
      },
    ],
    relatedTitle: "Related Travel & GDS Pages",
    relatedLinks: [
      { type: "Pillar", label: "Travel Portal Development Company", href: "/services/travel-software-development" },
      { type: "Service", label: "GDS API Integration Services", href: "/services/gds-api-integration" },
      { type: "Service", label: "Amadeus API Integration Services", href: "/services/amadeus-api-integration" },
      { type: "Service", label: "Flight Aggregator API Integration", href: "/services/flight-aggregator-integration" },
    ],
  },
  "flight-booking-engine-development": {
    slug: "flight-booking-engine-development",
    path: "/services/flight-booking-engine-development",
    eyebrow: "Booking Engine Platform",
    seoTitle: "Flight Booking Engine Development | Roacs Corporation",
    metaDescription:
      "Flight booking engine development with multi-source aggregation, markup and commission rules, agent wallets, payments, ticketing and back-office reporting.",
    h1: "Flight Booking Engine Development",
    lead: "Launch a complete B2B or B2C flight booking engine featuring multi-GDS aggregation, dynamic markups, agent wallets, payment gateways, automated ticketing, and back-office reporting.",
    ctaLabel: "Build My Booking Engine",
    keywords: [
      "flight booking engine development",
      "white label flight booking portal",
      "B2B flight booking software for travel agents",
      "online flight booking system",
    ],
    stackKicker: "Engine Modules",
    stackTitle: "Everything Inside the Flight Booking Engine",
    stackGroups: [
      {
        group: "Search & Fare Display",
        items: ["Real-Time Multi-Supplier Search", "Airline, Stops & Baggage Filters", "Calendar / Flexible Date Grid", "Multi-Currency Conversion"],
      },
      {
        group: "Commercial & Markup Rules",
        items: ["Route, Airline & Class Markups", "Agent Commission Tiers", "Convenience & Service Fees", "Promo Codes & Corporate Caps"],
      },
      {
        group: "Wallets & Payments",
        items: ["Agent Credit & Deposit Wallets", "Stripe, Razorpay & Local Gateways", "Partial / Split Payment Support", "Automated Payment Reconciliation"],
      },
      {
        group: "Back-Office & Operations",
        items: ["PNR & Ticket Management Desk", "Cancellation & Refund Queue", "GST/VAT Branded Invoices", "Margin & Settlement Reports"],
      },
    ],
    stepsKicker: "Rollout Plan",
    stepsTitle: "How We Launch Your Booking Engine",
    screeningSteps: TRAVEL_CERTIFICATION_STEPS,
    engagementKicker: "Deployment Models",
    engagementTitle: "Custom Owned Codebase — No Per-Ticket Lock-In",
    engagementModels: TRAVEL_ENGAGEMENT_MODELS,
    profilesKicker: "Commercial Control",
    profilesTitle: "Built for Travel Businesses Scaling Margins",
    sampleProfiles: [
      {
        title: "Full-Ownership B2B Travel Agent Engine",
        experience: "Zero SaaS Per-Booking Tax",
        coreStack: ["Next.js", "PostgreSQL", "Redis", "GDS + Aggregator APIs"],
        highlights: "Gives travel companies 100% ownership of source code, agent networks, and supplier contracts.",
      },
      {
        title: "Mobile-First Agent & Consumer App",
        experience: "Web + Flutter Synchronized",
        coreStack: ["Flutter", "Next.js", "Shared Booking API", "Push Alerts"],
        highlights: "Lets agents and travelers search, approve, and manage PNRs from desktop or mobile.",
      },
    ],
    faqs: [
      {
        question: "Do we own the flight booking engine source code?",
        answer:
          "Yes. Unlike rented white-label SaaS tools that charge per-ticket fees or lock your customer data, Roacs delivers full repository and IP ownership.",
      },
      {
        question: "Can we set different markups for B2B agents vs. B2C retail travelers?",
        answer:
          "Yes. Our rules engine supports granular markups and commissions by user group, supplier, carrier, cabin class, route, and payment method.",
      },
      {
        question: "Can agents pay using prepaid deposits or credit limits?",
        answer:
          "Yes. Built-in wallet ledgers track deposits, credit caps, automatic balance holds at booking, and instant ledger adjustments on refunds.",
      },
      {
        question: "Which payment gateways can be integrated?",
        answer:
          "We integrate Stripe, Razorpay, PayTabs, Telr, M-Pesa, or regional acquiring banks required in UAE, USA, Africa, APAC, and Latin America.",
      },
    ],
    relatedTitle: "Related Travel & GDS Pages",
    relatedLinks: [
      { type: "Pillar", label: "Travel Portal Development Company", href: "/services/travel-software-development" },
      { type: "Service", label: "GDS API Integration Services", href: "/services/gds-api-integration" },
      { type: "Service", label: "Flight Aggregator API Integration", href: "/services/flight-aggregator-integration" },
      { type: "Service", label: "Amadeus API Integration Services", href: "/services/amadeus-api-integration" },
    ],
  },
  "flight-aggregator-integration": {
    slug: "flight-aggregator-integration",
    path: "/services/flight-aggregator-integration",
    eyebrow: "Multi-Source Flight Aggregation",
    seoTitle: "Flight Aggregator API Integration | Roacs Corporation",
    metaDescription:
      "Flight aggregator API integration combining GDS, LCC, NDC and consolidator content into one deduplicated search, pricing and booking experience.",
    h1: "Flight Aggregator API Integration",
    lead: "Unify GDS, NDC, low-cost carrier (LCC), and consolidator flight feeds into one fast, deduplicated search and booking pipeline with smart supplier routing.",
    ctaLabel: "Aggregate Flight Content",
    keywords: [
      "flight aggregator API integration",
      "LCC NDC aggregator integration",
      "multi-source flight content aggregation",
      "consolidator API integration",
    ],
    stackKicker: "Aggregation Architecture",
    stackTitle: "How Multi-Source Flight Aggregation Works",
    stackGroups: [
      {
        group: "Schema Normalization",
        items: ["Unified Flight Offer Schema", "Cabin & Fare-Class Mapping", "Baggage Allowance Normalization", "Airline & Airport Master Sync"],
      },
      {
        group: "Deduplication & Ranking",
        items: ["Flight Key Deduplication", "Lowest-Cost Supplier Selection", "Preferred Carrier Pinning", "Margin-Aware Ranking Rules"],
      },
      {
        group: "Caching & Latency Control",
        items: ["Parallel Async Fan-Out", "Per-Supplier Timeout Guards", "Short-TTL Fare Caching", "Instant Checkout Revalidation"],
      },
      {
        group: "Servicing & Fallback",
        items: ["Supplier-Specific Booking Handoff", "Unified PNR & Ticket Storage", "Refund / Void Status Sync", "Error Telemetry per Feed"],
      },
    ],
    stepsKicker: "Integration Steps",
    stepsTitle: "Connecting Multiple Flight Suppliers Cleanly",
    screeningSteps: TRAVEL_CERTIFICATION_STEPS,
    engagementKicker: "Delivery Options",
    engagementTitle: "Built Into New or Existing Travel Platforms",
    engagementModels: TRAVEL_ENGAGEMENT_MODELS,
    profilesKicker: "Engineering Benefits",
    profilesTitle: "Fast, Deduplicated Search Results",
    sampleProfiles: [
      {
        title: "Parallel Multi-Supplier Fan-Out Engine",
        experience: "Sub-3s Unified Search",
        coreStack: ["Node.js / Go / Java", "Redis", "Async Workers", "Unified JSON"],
        highlights: "Queries GDS, NDC, and LCC APIs concurrently with per-provider timeouts so one slow supplier never stalls search.",
      },
      {
        title: "Best-Price Deduplication Layer",
        experience: "Higher Margin & Conversion",
        coreStack: ["Offer Fingerprinting", "Markup Rules", "Reprice Verification"],
        highlights: "Groups identical flight segments and surfaces the best net-fare or highest-margin supplier automatically.",
      },
    ],
    faqs: [
      {
        question: "Why integrate both GDS and LCC/NDC aggregators?",
        answer:
          "Combining GDS with NDC and LCC feeds gives your portal broader route coverage, competitive low-cost fares, and direct airline ancillaries without forcing agents to check multiple terminals.",
      },
      {
        question: "What happens if one flight supplier API responds slowly or times out?",
        answer:
          "Our parallel fan-out architecture applies strict per-supplier timeouts so results from healthy feeds render immediately without blocking the search page.",
      },
      {
        question: "How do you prevent duplicate identical flights from cluttering search results?",
        answer:
          "We fingerprint offers by marketing/operating carrier, flight numbers, timestamps, and fare rules, then keep the most competitive or preferred supplier option.",
      },
      {
        question: "Can we add new consolidator or NDC feeds later without rewriting the UI?",
        answer:
          "Yes. Every supplier connects behind one normalized internal schema, so adding new feeds requires only a new adapter module.",
      },
    ],
    relatedTitle: "Related Travel & GDS Pages",
    relatedLinks: [
      { type: "Pillar", label: "Travel Portal Development Company", href: "/services/travel-software-development" },
      { type: "Service", label: "GDS API Integration Services", href: "/services/gds-api-integration" },
      { type: "Service", label: "Flight Booking Engine Development", href: "/services/flight-booking-engine-development" },
      { type: "Service", label: "Amadeus API Integration Services", href: "/services/amadeus-api-integration" },
    ],
  },
};
