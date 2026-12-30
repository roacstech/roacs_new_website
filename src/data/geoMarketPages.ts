import type { StaffingPageConfig } from "./staffAugmentation";

interface GeoMarketSpec {
  slug: string;
  country: string;
  eyebrow: string;
  seoTitle: string;
  metaDescription: string;
  lead: string;
  timezone: string;
  localOffice?: string;
  regionalFocus: string[];
  industries: string[];
  keywords: string[];
  extraLinks?: { label: string; href: string; type: string }[];
}

const GEO_SPECS: GeoMarketSpec[] = [
  {
    slug: "usa",
    country: "USA",
    eyebrow: "North America — US Office & India Engineering",
    seoTitle: "Software Development Company in USA | Roacs",
    metaDescription:
      "Roacs serves USA businesses with custom software, Flutter apps, AI systems and dedicated developers, delivered remotely from India.",
    lead: "With a US office in Saint Cloud, MN (+1 320-316-2929) and engineering headquarters in India, Roacs delivers custom software, private AI systems, Flutter apps, and dedicated developers with US timezone overlap.",
    timezone: "9.5–15.5 hrs behind IST (by zone) · EST/CST morning overlap + overnight follow-the-sun delivery",
    localOffice: "3417 3rd St N, Saint Cloud, MN 56303",
    regionalFocus: [
      "Staff Augmentation (incl. Flutter, AWS, Java, .NET)",
      "Towing Dispatch & Fleet Software",
      "EHS AI & Healthcare AI Systems",
      "Travel GDS Portals & Enterprise SaaS",
    ],
    industries: ["Towing & Roadside", "Healthcare Ops", "Construction & EHS", "Travel & B2B SaaS"],
    keywords: [
      "software development company in USA",
      "custom software development USA",
      "hire dedicated developers for USA companies",
      "Flutter app development USA",
      "AI solutions USA",
    ],
    extraLinks: [
      { label: "Towing Management Software", href: "/products/towing-management-software", type: "Product" },
      { label: "IT Staff Augmentation", href: "/services/staff-augmentation", type: "Hiring" },
    ],
  },
  {
    slug: "canada",
    country: "Canada",
    eyebrow: "North America — Remote Delivery",
    seoTitle: "Software Development Company in Canada | Roacs",
    metaDescription:
      "Roacs serves Canada businesses with custom software, Flutter apps, AI systems and dedicated developers, delivered remotely from India.",
    lead: "Roacs serves Canadian businesses across Toronto, Vancouver, Montreal, and Calgary with custom enterprise software, bilingual English/French web & Flutter apps, private AI, and dedicated engineering teams delivered remotely from India.",
    timezone: "9.5–13.5 hrs behind IST (by zone) · EST/CST overlap + overnight delivery",
    regionalFocus: [
      "Staff Augmentation (incl. Flutter) & Dedicated Pods",
      "Healthcare AI & Private VPC Knowledge Systems",
      "EHS AI, Material Management & Towing Software",
      "French (fr-CA) & English Bilingual E-commerce",
    ],
    industries: ["Healthcare Ops", "Construction & EHS", "Towing & Fleet", "Bilingual E-commerce"],
    keywords: [
      "software development company in Canada",
      "custom software development Canada",
      "hire dedicated developers for Canada companies",
      "Flutter app development Canada",
      "AI solutions Canada",
    ],
    extraLinks: [
      { label: "Multilingual E-commerce", href: "/services/multilingual-ecommerce-development", type: "Global" },
      { label: "Hire Full Stack Developers", href: "/services/hire-full-stack-developers", type: "Hiring" },
    ],
  },
  {
    slug: "uae",
    country: "UAE",
    eyebrow: "UAE Hub — Serving All 7 Emirates Remotely",
    seoTitle: "Software Development Company in UAE | Roacs",
    metaDescription:
      "Roacs serves UAE businesses with custom software, Flutter apps, AI systems and dedicated developers, delivered remotely from India.",
    lead: "Serving enterprises across all seven UAE emirates—Dubai, Abu Dhabi, Sharjah, Ajman, Ras Al Khaimah, Fujairah, and Umm Al Quwain—with Arabic RTL software, travel/GDS booking portals, Flutter apps, AI systems, and dedicated engineers delivered remotely from India.",
    timezone: "GST (UTC+4) — 5.5+ hours daily overlap with India",
    regionalFocus: [
      "Arabic RTL & Bilingual Web/Mobile",
      "Travel Portals & Amadeus/Galileo GDS",
      "EHS AI & Material Management",
      "Dedicated Engineering Pods",
    ],
    industries: ["Travel & Aviation", "Construction & Real Estate", "Retail & E-commerce", "Logistics"],
    keywords: [
      "software development company in UAE",
      "custom software development UAE",
      "hire dedicated developers for UAE companies",
      "Flutter app development UAE",
      "AI solutions UAE",
      "travel portal development UAE",
    ],
    extraLinks: [
      { label: "Dubai Software Services", href: "/software-development-company-dubai", type: "Emirate" },
      { label: "Abu Dhabi Software Services", href: "/software-development-company-abu-dhabi", type: "Emirate" },
      { label: "Sharjah Software Services", href: "/software-development-company-sharjah", type: "Emirate" },
      { label: "Travel & GDS Portals", href: "/services/travel-software-development", type: "Travel" },
    ],
  },
  {
    slug: "dubai",
    country: "Dubai",
    eyebrow: "UAE — Dubai Remote Delivery",
    seoTitle: "Software Development Company in Dubai | Roacs",
    metaDescription:
      "Roacs serves Dubai businesses with custom software, Flutter apps, AI systems and dedicated developers, delivered remotely from India.",
    lead: "Roacs partners with Dubai travel agencies, real estate and construction groups, and enterprise teams—delivering custom platforms, B2B/B2C flight portals, Arabic RTL apps, AI automation, and dedicated developers remotely from India.",
    timezone: "1.5 hrs behind IST (GST UTC+4) — full business-day overlap with India",
    regionalFocus: [
      "Amadeus & Galileo Travel Portals (GDS / NDC)",
      "Arabic RTL & Multilingual E-commerce",
      "Staff Augmentation (incl. Flutter) & Dedicated Teams",
      "Healthcare AI & Enterprise Automation",
    ],
    industries: ["Travel Agencies & TMCs", "Healthcare & Clinics", "Retail & E-commerce", "Construction & Logistics"],
    keywords: [
      "software development company in Dubai",
      "custom software development Dubai",
      "hire dedicated developers for Dubai companies",
      "Flutter app development Dubai",
      "AI solutions Dubai",
      "travel portal development Dubai",
    ],
    extraLinks: [
      { label: "UAE Hub (All 7 Emirates)", href: "/software-development-company-uae", type: "UAE Hub" },
      { label: "GDS API Integration", href: "/services/gds-api-integration", type: "Travel" },
    ],
  },
  {
    slug: "abu-dhabi",
    country: "Abu Dhabi",
    eyebrow: "UAE — Abu Dhabi Remote Delivery",
    seoTitle: "Software Development Company in Abu Dhabi | Roacs",
    metaDescription:
      "Roacs serves Abu Dhabi businesses with custom software, Flutter apps, AI systems and dedicated developers, delivered remotely from India.",
    lead: "Serving Abu Dhabi enterprises, energy/industrial contractors, and service organizations with private VPC AI, custom ERP platforms, EHS safety software, and dedicated engineers delivered remotely from India.",
    timezone: "1.5 hrs behind IST (GST UTC+4) — full business-day overlap with India",
    regionalFocus: [
      "EHS AI & PPE Vision Safety",
      "Material Management (Construction & Manufacturing)",
      "Enterprise Custom Software & Private VPC AI",
      "Healthcare AI & Arabic RTL Portals",
    ],
    industries: ["Energy & Industrial", "Construction & EPC", "Healthcare Ops", "Travel & Hospitality"],
    keywords: [
      "software development company in Abu Dhabi",
      "custom software development Abu Dhabi",
      "hire dedicated developers for Abu Dhabi companies",
      "Flutter app development Abu Dhabi",
      "AI solutions Abu Dhabi",
    ],
    extraLinks: [
      { label: "UAE Hub (All 7 Emirates)", href: "/software-development-company-uae", type: "UAE Hub" },
      { label: "Private LLM Development", href: "/services/private-llm-development", type: "AI" },
    ],
  },
  {
    slug: "sharjah",
    country: "Sharjah",
    eyebrow: "UAE — Sharjah Remote Delivery",
    seoTitle: "Software Development Company in Sharjah | Roacs",
    metaDescription:
      "Roacs serves Sharjah businesses with custom software, Flutter apps, AI systems and dedicated developers, delivered remotely from India.",
    lead: "Roacs supports Sharjah manufacturing plants, trading firms, and travel businesses with custom inventory software, Flutter mobile apps, bilingual e-commerce, and dedicated developers delivered remotely from India.",
    timezone: "GST (UTC+4) — full business-day overlap with India",
    regionalFocus: [
      "Material & Warehouse Software",
      "Manufacturing EHS & Safety AI",
      "Bilingual Arabic/English Portals",
      "Cost-Effective Dedicated Teams",
    ],
    industries: ["Manufacturing & Trading", "Warehousing", "Travel & Tourism", "Education & Services"],
    keywords: [
      "software development company in Sharjah",
      "custom software development Sharjah",
      "hire dedicated developers for Sharjah companies",
      "Flutter app development Sharjah",
    ],
    extraLinks: [
      { label: "UAE Hub (All 7 Emirates)", href: "/software-development-company-uae", type: "UAE Hub" },
      { label: "Material Management", href: "/material-management", type: "Product" },
    ],
  },
  {
    slug: "ajman",
    country: "Ajman",
    eyebrow: "UAE — Ajman Remote Delivery",
    seoTitle: "Software Development Company in Ajman | Roacs",
    metaDescription:
      "Roacs serves Ajman businesses with custom software, Flutter apps, AI systems and dedicated developers, delivered remotely from India.",
    lead: "Serving growing businesses in Ajman with custom web portals, Flutter iOS/Android apps, multilingual e-commerce, AI workflow automation, and remote engineering support from India.",
    timezone: "1.5 hrs behind IST (GST UTC+4) — full business-day overlap with India",
    regionalFocus: [
      "E-commerce & Bilingual Stores",
      "Custom Software for SMEs",
      "Flutter Mobile Apps (iOS & Android)",
      "Inventory & AI Process Automation",
    ],
    industries: ["SMEs & Trading", "Retail & E-commerce", "Travel Services", "Light Manufacturing"],
    keywords: [
      "software development company in Ajman",
      "custom software development Ajman",
      "Flutter app development Ajman",
      "AI solutions Ajman",
    ],
    extraLinks: [
      { label: "UAE Hub (All 7 Emirates)", href: "/software-development-company-uae", type: "UAE Hub" },
      { label: "Flutter App Development", href: "/services/flutter-app-development", type: "Mobile" },
    ],
  },
  {
    slug: "ras-al-khaimah",
    country: "Ras Al Khaimah",
    eyebrow: "UAE — Ras Al Khaimah Remote Delivery",
    seoTitle: "Software Development Company in Ras Al Khaimah | Roacs",
    metaDescription:
      "Roacs serves Ras Al Khaimah businesses with custom software, Flutter apps, AI systems and dedicated developers, delivered remotely from India.",
    lead: "Roacs supports industrial, manufacturing, hospitality, and travel organizations in Ras Al Khaimah with custom software, EHS safety AI, material management, and dedicated developers delivered remotely from India.",
    timezone: "GST (UTC+4) — full business-day overlap with India",
    regionalFocus: [
      "Plant Material & BOM Tracking",
      "Industrial EHS & PPE Detection",
      "Travel & Hospitality Portals",
      "Custom ERP Integrations",
    ],
    industries: ["Industrial & Ceramics", "Construction", "Hospitality & Travel", "Logistics"],
    keywords: [
      "software development company in Ras Al Khaimah",
      "custom software development Ras Al Khaimah",
      "Flutter app development Ras Al Khaimah",
      "AI solutions Ras Al Khaimah",
    ],
    extraLinks: [
      { label: "UAE Hub (All 7 Emirates)", href: "/software-development-company-uae", type: "UAE Hub" },
      { label: "Manufacturing Software", href: "/industries/manufacturing-software-development", type: "Industry" },
    ],
  },
  {
    slug: "fujairah",
    country: "Fujairah",
    eyebrow: "UAE — Fujairah Remote Delivery",
    seoTitle: "Software Development Company in Fujairah | Roacs",
    metaDescription:
      "Roacs serves Fujairah businesses with custom software, Flutter apps, AI systems and dedicated developers, delivered remotely from India.",
    lead: "Serving Fujairah logistics, marine/port support, construction, and trading companies with custom operations platforms, safety AI, Flutter apps, and dedicated developers delivered remotely from India.",
    timezone: "1.5 hrs behind IST (GST UTC+4) — full business-day overlap with India",
    regionalFocus: [
      "Logistics & Material Management",
      "EHS AI & PPE Monitoring",
      "Custom Software & Operations Portals",
      "Dedicated Engineering Support",
    ],
    industries: ["Logistics & Bunkering", "Construction", "Trading", "Travel"],
    keywords: [
      "software development company in Fujairah",
      "custom software development Fujairah",
      "Flutter app development Fujairah",
      "AI solutions Fujairah",
    ],
    extraLinks: [
      { label: "UAE Hub (All 7 Emirates)", href: "/software-development-company-uae", type: "UAE Hub" },
      { label: "EHS AI Software", href: "/products/ehs-ai-software", type: "Product" },
    ],
  },
  {
    slug: "umm-al-quwain",
    country: "Umm Al Quwain",
    eyebrow: "UAE — Umm Al Quwain Remote Delivery",
    seoTitle: "Software Development Company in Umm Al Quwain | Roacs",
    metaDescription:
      "Roacs serves Umm Al Quwain businesses with custom software, Flutter apps, AI systems and dedicated developers, delivered remotely from India.",
    lead: "Roacs serves businesses in Umm Al Quwain with custom web and mobile software, inventory control, AI automation, and dedicated engineering capacity delivered remotely from India.",
    timezone: "1.5 hrs behind IST (GST UTC+4) — full business-day overlap with India",
    regionalFocus: [
      "Custom Software & Business Portals",
      "E-commerce for SMEs",
      "Inventory & Order Workflows",
      "Flutter Mobile & AI Automation",
    ],
    industries: ["Industrial & SMEs", "Trading", "Marine & Logistics", "Services"],
    keywords: [
      "software development company in Umm Al Quwain",
      "custom software development Umm Al Quwain",
      "Flutter app development Umm Al Quwain",
      "AI solutions Umm Al Quwain",
    ],
    extraLinks: [
      { label: "UAE Hub (All 7 Emirates)", href: "/software-development-company-uae", type: "UAE Hub" },
      { label: "Custom Software", href: "/services/custom-software-development", type: "Service" },
    ],
  },
  {
    slug: "singapore",
    country: "Singapore",
    eyebrow: "APAC — Singapore Remote Delivery",
    seoTitle: "Software Development Company in Singapore | Roacs",
    metaDescription:
      "Roacs serves Singapore businesses with custom software, Flutter apps, AI systems and dedicated developers, delivered remotely from India.",
    lead: "Roacs partners with Singapore enterprises, fintechs, logistics operators, and startups—delivering custom software, private VPC AI systems, Flutter apps, and dedicated senior developers remotely from India with 2.5-hour timezone alignment.",
    timezone: "2.5 hrs ahead of IST (SGT UTC+8) — seamless 6+ hour daily overlap with India",
    regionalFocus: [
      "Staff Augmentation (AWS, Full Stack, Java, .NET, Flutter)",
      "Healthcare AI & Private VPC Knowledge Systems",
      "Travel Tech & GDS Booking Portals",
      "Enterprise Custom Software & Cloud",
    ],
    industries: ["Healthcare & MedTech", "Travel Tech", "Fintech & SaaS", "Supply Chain & Ports"],
    keywords: [
      "software development company in Singapore",
      "custom software development Singapore",
      "hire dedicated developers for Singapore companies",
      "Flutter app development Singapore",
      "AI solutions Singapore",
    ],
    extraLinks: [
      { label: "Private LLM Development", href: "/services/private-llm-development", type: "AI" },
      { label: "IT Staff Augmentation", href: "/services/staff-augmentation", type: "Hiring" },
    ],
  },
  {
    slug: "malaysia",
    country: "Malaysia",
    eyebrow: "APAC — Malaysia Remote Delivery",
    seoTitle: "Software Development Company in Malaysia | Roacs",
    metaDescription:
      "Roacs serves Malaysia businesses with custom software, Flutter apps, AI systems and dedicated developers, delivered remotely from India.",
    lead: "Serving Malaysian companies in Kuala Lumpur, Penang, and Johor with custom enterprise platforms, manufacturing material & EHS software, Flutter mobile apps, and dedicated developers delivered remotely from India.",
    timezone: "2.5 hrs ahead of IST (MYT UTC+8) — seamless 6+ hour daily overlap with India",
    regionalFocus: [
      "Multilingual E-commerce & Portals",
      "Manufacturing EHS AI & Material Management",
      "Healthcare AI & Document Automation",
      "Flutter iOS & Android Apps",
    ],
    industries: ["Manufacturing & Electronics", "Healthcare & Clinics", "Retail & E-commerce", "Construction"],
    keywords: [
      "software development company in Malaysia",
      "custom software development Malaysia",
      "hire dedicated developers for Malaysia companies",
      "Flutter app development Malaysia",
      "AI solutions Malaysia",
    ],
    extraLinks: [
      { label: "Manufacturing Material Mgmt", href: "/industries/manufacturing-material-management-software", type: "Industry" },
      { label: "Flutter App Development", href: "/services/flutter-app-development", type: "Mobile" },
    ],
  },
  {
    slug: "south-africa",
    country: "South Africa",
    eyebrow: "Africa — South Africa Remote Delivery",
    seoTitle: "Software Development Company in South Africa | Roacs",
    metaDescription:
      "Roacs serves South Africa businesses with custom software, Flutter apps, AI systems and dedicated developers, delivered remotely from India.",
    lead: "Roacs supports South African enterprises across Johannesburg, Cape Town, and Durban with custom software, offline-first Flutter field apps, AI workflow automation, and dedicated engineering teams delivered remotely from India.",
    timezone: "3.5 hrs behind IST (SAST UTC+2) — 5+ hours daily overlap with India",
    regionalFocus: [
      "Towing Dispatch & Fleet Software",
      "EHS AI & Material Management (Mining, Manufacturing, Construction)",
      "Dedicated Staff Augmentation Teams",
      "Healthcare AI & Enterprise Software",
    ],
    industries: ["Towing & Fleet", "Mining, Manufacturing & Construction", "Healthcare", "Travel"],
    keywords: [
      "software development company in South Africa",
      "custom software development South Africa",
      "hire dedicated developers for South Africa companies",
      "Flutter app development South Africa",
      "AI solutions South Africa",
    ],
    extraLinks: [
      { label: "Towing Management Software", href: "/products/towing-management-software", type: "Product" },
      { label: "EHS AI Software", href: "/products/ehs-ai-software", type: "Product" },
    ],
  },
  {
    slug: "kenya",
    country: "Kenya",
    eyebrow: "East Africa — Kenya Remote Delivery",
    seoTitle: "Software Development Company in Kenya | Roacs",
    metaDescription:
      "Roacs serves Kenya businesses with custom software, Flutter apps, AI systems and dedicated developers, delivered remotely from India.",
    lead: "Serving Nairobi and East African businesses with lightweight, offline-capable Flutter mobile apps, travel & GDS booking portals, inventory management, and dedicated developers delivered remotely from India.",
    timezone: "2.5 hrs behind IST (EAT UTC+3) — 6+ hours daily overlap with India",
    regionalFocus: [
      "Flutter & Mobile Apps (Offline-Ready)",
      "E-commerce & Custom Software",
      "Travel Portals & Amadeus/Galileo GDS",
      "Dedicated Staff Augmentation Teams",
    ],
    industries: ["Travel & Tours", "Logistics & Distribution", "Fintech & Retail", "Construction"],
    keywords: [
      "software development company in Kenya",
      "custom software development Kenya",
      "hire dedicated developers for Kenya companies",
      "Flutter app development Kenya",
      "AI solutions Kenya",
    ],
    extraLinks: [
      { label: "Travel Portal Development", href: "/services/travel-software-development", type: "Travel" },
      { label: "Flutter App Development", href: "/services/flutter-app-development", type: "Mobile" },
    ],
  },
  {
    slug: "tanzania",
    country: "Tanzania",
    eyebrow: "East Africa — Tanzania Remote Delivery",
    seoTitle: "Software Development Company in Tanzania | Roacs",
    metaDescription:
      "Roacs serves Tanzania businesses with custom software, Flutter apps, AI systems and dedicated developers, delivered remotely from India.",
    lead: "Roacs supports Tanzanian businesses in Dar es Salaam and Arusha with custom web platforms, offline-resilient Flutter mobile apps, material management, and dedicated engineering support delivered remotely from India.",
    timezone: "2.5 hrs behind IST (EAT UTC+3) — 6+ hours daily overlap with India",
    regionalFocus: [
      "Travel & Tourism Booking Portals",
      "E-commerce & Multilingual Stores",
      "Construction Material Management",
      "Offline-Capable Flutter Mobile Apps",
    ],
    industries: ["Tourism & Travel", "Construction & Infrastructure", "Distribution", "Agriculture"],
    keywords: [
      "software development company in Tanzania",
      "custom software development Tanzania",
      "Flutter app development Tanzania",
      "AI solutions Tanzania",
    ],
    extraLinks: [
      { label: "Material Management", href: "/material-management", type: "Product" },
      { label: "Flutter App Development", href: "/services/flutter-app-development", type: "Mobile" },
    ],
  },
  {
    slug: "ethiopia",
    country: "Ethiopia",
    eyebrow: "East Africa — Ethiopia Remote Delivery",
    seoTitle: "Software Development Company in Ethiopia | Roacs",
    metaDescription:
      "Roacs serves Ethiopia businesses with custom software, Flutter apps, AI systems and dedicated developers, delivered remotely from India.",
    lead: "Serving organizations in Ethiopia with custom software platforms, low-bandwidth Flutter mobile apps, inventory and operations workflows, and dedicated remote developers from India.",
    timezone: "2.5 hrs behind IST (EAT UTC+3) — 6+ hours daily overlap with India",
    regionalFocus: [
      "Custom Software & Low-Bandwidth Apps",
      "E-commerce & Bilingual Portals",
      "Travel & Aviation Booking Portals",
      "Construction Material Management",
    ],
    industries: ["Manufacturing & Textiles", "Logistics", "Enterprise Services", "Aviation & Travel"],
    keywords: [
      "software development company in Ethiopia",
      "custom software development Ethiopia",
      "Flutter app development Ethiopia",
      "AI solutions Ethiopia",
    ],
    extraLinks: [
      { label: "Custom Software Development", href: "/services/custom-software-development", type: "Service" },
      { label: "Textile & Cotton Software", href: "/industries/textile-cotton-software", type: "Industry" },
    ],
  },
  {
    slug: "mexico",
    country: "Mexico",
    eyebrow: "Latin America — Mexico Remote Delivery",
    seoTitle: "Software Development Company in Mexico | Roacs",
    metaDescription:
      "Roacs serves Mexico businesses with custom software, Flutter apps, AI systems and dedicated developers, delivered remotely from India.",
    lead: "Roacs serves businesses in Mexico with bilingual Spanish/English software platforms, manufacturing and logistics systems, Flutter mobile apps, AI automation, and dedicated developers delivered remotely from India.",
    timezone: "11.5–13.5 hrs behind IST · Follow-the-sun overnight delivery + CST handoff windows",
    regionalFocus: [
      "Spanish / English Bilingual Apps & E-commerce",
      "Manufacturing EHS AI & Material Control",
      "Travel GDS Portals & Flutter Mobile Apps",
      "Follow-the-Sun Staff Augmentation",
    ],
    industries: ["Manufacturing & Auto Supply", "Logistics", "Travel & Hospitality", "E-commerce"],
    keywords: [
      "software development company in Mexico",
      "custom software development Mexico",
      "hire dedicated developers for Mexico companies",
      "Flutter app development Mexico",
      "AI solutions Mexico",
    ],
    extraLinks: [
      { label: "Manufacturing Software", href: "/industries/manufacturing-software-development", type: "Industry" },
      { label: "Multilingual E-commerce", href: "/services/multilingual-ecommerce-development", type: "Global" },
    ],
  },
  {
    slug: "chile",
    country: "Chile",
    eyebrow: "Latin America — Santiago Office & India Engineering",
    seoTitle: "Software Development Company in Chile | Roacs",
    metaDescription:
      "Roacs serves Chile businesses with custom software, Flutter apps, AI systems and dedicated developers, delivered remotely from India.",
    lead: "With a regional office in Santiago (860, Santiago, Región Metropolitana de Santiago) and engineering headquarters in India, Roacs delivers Spanish-ready custom software, EHS safety AI, material management for industrial and mining supply chains, Flutter apps, Spanish e-commerce, and dedicated developers—with transparent USD/CLP billing options.",
    timezone: "8.5–9.5 hrs behind IST · CLT overlap windows + local Santiago coordination",
    localOffice: "860, Santiago, Región Metropolitana de Santiago, Chile",
    regionalFocus: [
      "Spanish E-commerce & Enterprise Portals",
      "Industrial EHS & PPE Vision AI",
      "Construction & Mining Material Control",
      "Flutter Mobile & USD/CLP Billing Clarity",
    ],
    industries: ["Construction & Infrastructure", "Industrial Safety", "Logistics", "Retail & Travel"],
    keywords: [
      "software development company in Chile",
      "custom software development Chile",
      "hire dedicated developers for Chile companies",
      "Flutter app development Chile",
      "AI solutions Chile",
    ],
    extraLinks: [
      { label: "EHS AI Software", href: "/products/ehs-ai-software", type: "Product" },
      { label: "Construction Material Mgmt", href: "/industries/construction-material-management-software", type: "Industry" },
    ],
  },
  {
    slug: "venezuela",
    country: "Venezuela",
    eyebrow: "Latin America — Remote Delivery",
    seoTitle: "Software Development Company in Venezuela | Roacs",
    metaDescription:
      "Roacs serves Venezuela businesses with custom software, Flutter apps, AI systems and dedicated developers, delivered remotely from India.",
    lead: "Roacs supports businesses in Venezuela with lightweight Spanish-language web and Flutter mobile apps, inventory and operations software, and dedicated remote developers from India.",
    timezone: "VET overlap windows + asynchronous sprint delivery",
    regionalFocus: [
      "Spanish-Language Web & Mobile Apps",
      "Lightweight Offline-Ready Flutter",
      "Inventory & Billing Workflows",
      "Remote Dedicated Engineering",
    ],
    industries: ["Commerce & Distribution", "Services", "Logistics", "Travel"],
    keywords: [
      "software development company in Venezuela",
      "custom software development Venezuela",
      "Flutter app development Venezuela",
      "AI solutions Venezuela",
    ],
    extraLinks: [
      { label: "Chile Regional Office", href: "/software-development-company-chile", type: "LatAm" },
      { label: "Flutter App Development", href: "/services/flutter-app-development", type: "Mobile" },
    ],
  },
];

function buildGeoConfig(spec: GeoMarketSpec): StaffingPageConfig {
  const path = `/software-development-company-${spec.slug}`;
  const deliveryLine = spec.localOffice
    ? `Local office: ${spec.localOffice}, backed by our full-stack & AI engineering center in Coimbatore, India.`
    : `Delivered remotely from our engineering headquarters in Coimbatore, India with dedicated ${spec.timezone}.`;

  return {
    slug: `software-development-company-${spec.slug}`,
    path,
    eyebrow: spec.eyebrow,
    seoTitle: spec.seoTitle,
    metaDescription: spec.metaDescription,
    h1: `Software Development Company in ${spec.country}`,
    lead: spec.lead,
    ctaLabel: `Start a ${spec.country} Project`,
    keywords: spec.keywords,
    stackKicker: `${spec.country} Delivery Capabilities`,
    stackTitle: `Software, AI & Engineering Teams for ${spec.country}`,
    stackGroups: [
      {
        group: "Regional Focus",
        items: spec.regionalFocus,
      },
      {
        group: "Core Engineering",
        items: [
          "Custom Web & ERP Platforms",
          "Flutter iOS & Android Apps",
          "Private LLM & AI Automation",
          "AWS & Cloud Architecture",
        ],
      },
      {
        group: "Industries Served",
        items: spec.industries,
      },
      {
        group: "Delivery & Contact",
        items: [
          deliveryLine,
          "India HQ: +91 93632 82216",
          "US Desk: +1 320-316-2929",
          "Email: info@roacs.com",
        ],
      },
    ],
    stepsKicker: "Remote Delivery Cadence",
    stepsTitle: `How We Deliver for ${spec.country} Organizations`,
    screeningSteps: [
      {
        step: "01",
        title: "Architecture & Scope Alignment",
        detail:
          "Define technical architecture, milestones, security boundaries, and overlap hours before sprint one.",
      },
      {
        step: "02",
        title: "Repo-First Sprint Delivery",
        detail:
          "All commits, pull requests, and CI/CD builds run inside your repositories with bi-weekly demos.",
      },
      {
        step: "03",
        title: "Timezone & Language Fit",
        detail: `Scheduled daily overlap (${spec.timezone}) with clear written documentation and Slack/Teams collaboration.`,
      },
      {
        step: "04",
        title: "Full Ownership & Ongoing SLA",
        detail:
          "Retain 100% source code ownership with optional post-launch SLA support or team scaling.",
      },
    ],
    engagementKicker: "Engagement Models",
    engagementTitle: `Flexible Hiring & Project Models for ${spec.country}`,
    engagementModels: [
      {
        title: "Turnkey Custom Software",
        bestFor: `${spec.country} companies building web, mobile, or AI platforms`,
        detail:
          "Fixed-milestone or sprint-based delivery covering UI/UX, engineering, QA, and cloud deployment.",
      },
      {
        title: "Dedicated Remote Developers",
        bestFor: "Scaling internal engineering teams fast",
        detail:
          "Vetted full-stack, Java, .NET, Flutter, and AWS engineers integrated into your daily standups.",
      },
      {
        title: "Flagship Product Rollout",
        bestFor: "Material Management, EHS AI, Towing & Knowledge AI",
        detail:
          "Deploy production-ready Roacs platforms customized to your local workflows and integrations.",
      },
    ],
    profilesKicker: "Available Talent & Pods",
    profilesTitle: `Teams Ready to Support ${spec.country} Clients`,
    sampleProfiles: [
      {
        title: "Full-Stack & Enterprise Pod",
        experience: "Web, API & ERP",
        coreStack: ["Next.js / React", "Java / .NET", "PostgreSQL", "AWS"],
        highlights: "End-to-end delivery of customer portals, B2B SaaS, and legacy system modernizations.",
      },
      {
        title: "Flutter Mobile & Field Squad",
        experience: "iOS & Android",
        coreStack: ["Flutter / Dart", "Offline Sync", "REST / GraphQL", "Store Release"],
        highlights: "Single-codebase mobile apps engineered for consumer, field-service, and enterprise use.",
      },
      {
        title: "Applied AI & Cloud Engineers",
        experience: "Private AI & Ops",
        coreStack: ["Private RAG", "Document OCR", "Kubernetes", "CI/CD"],
        highlights: "Secure AI copilots, workflow automation, and hardened cloud deployments.",
      },
    ],
    faqs: [
      {
        question: `Does Roacs have a physical office in ${spec.country}?`,
        answer: spec.localOffice
          ? `Yes — our regional office is at ${spec.localOffice}, paired with our main engineering headquarters in Coimbatore, India for full-scale software and AI delivery.`
          : `No — Roacs serves ${spec.country} businesses remotely from our engineering headquarters in Coimbatore, India, with scheduled ${spec.timezone} overlap and 100% source code ownership.`,
      },
      {
        question: `What services can ${spec.country} companies hire Roacs for?`,
        answer: `We deliver custom software development, Flutter mobile apps, private LLM and AI automation, travel/GDS portals, and dedicated full-stack, Java, .NET, and AWS developers.`,
      },
      {
        question: `How do you manage communication across timezones for ${spec.country}?`,
        answer: `Every engagement includes agreed overlap hours for standups and sprint demos (${spec.timezone}), transparent Jira/GitHub tracking, and direct access to engineering leads.`,
      },
      {
        question: `How can we start a project or hire developers from ${spec.country}?`,
        answer: `Contact us at info@roacs.com, call +1 320-316-2929 (US) or +91 93632 82216 (India), or submit your requirements on our Contact page.`,
      },
    ],
    relatedTitle: "Explore Related Services & Markets",
    relatedLinks: [
      ...(spec.extraLinks ?? []),
      { label: "Custom Software Development", href: "/services/custom-software-development", type: "Core" },
      { label: "Software Company in India", href: "/software-development-company-india", type: "HQ" },
      { label: "Contact Roacs", href: "/contact", type: "Enquiry" },
    ].slice(0, 4),
  };
}

export const GEO_MARKET_PAGES: Record<string, StaffingPageConfig> = Object.fromEntries(
  GEO_SPECS.map((spec) => [spec.slug, buildGeoConfig(spec)])
);
