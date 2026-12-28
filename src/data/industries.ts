export interface IndustryItem {
  id: string;
  name: string;
  shortDescription: string;
  focusAreas: string[];
  iconName: string;
  illustration: string;
  coverImage: string;
  capabilityImages?: string[];
}

export const industriesData: IndustryItem[] = [
  {
    id: "healthcare-wellness",
    name: "Healthcare & Wellness",
    shortDescription:
      "Clinical portals, telemedicine, biomechanical posture analytics, and privacy-first patient workflows.",
    focusAreas: [
      "Privacy-First Data Pipelines",
      "Telemedicine & Clinical Portals",
      "Patient Intake Automation",
    ],
    iconName: "Activity",
    illustration: "/images/industries/healthcare-icon.png",
    coverImage: "/images/industries/ind-healthcare.jpg",
    capabilityImages: [
      "/images/industries/ind-healthcare.jpg",
      "/images/industries/ind-healthcare-v3.jpg",
      "/images/industries/ind-healthcare-v4.jpg",
    ],
  },
  {
    id: "fintech-banking",
    name: "FinTech & Banking",
    shortDescription:
      "Secure payment rails, high-integrity billing engines, automated ledger reconciliation, and compliance systems.",
    focusAreas: [
      "Real-Time Ledger Pipelines",
      "PCI-Conscious Security",
      "Automated Compliance Auditing",
    ],
    iconName: "Landmark",
    illustration: "/images/industries/saas-icon.png",
    coverImage: "/images/industries/ind-fintech.jpg",
    capabilityImages: [
      "/images/industries/ind-fintech.jpg",
      "/images/case-studies/cs-enterprise.jpg",
      "/images/services/cloud-devops.jpg",
    ],
  },
  {
    id: "ecommerce-retail",
    name: "eCommerce & Retail",
    shortDescription:
      "High-volume storefronts, omnichannel ERP synchronization, real-time inventory, and checkout optimization.",
    focusAreas: [
      "Omnichannel ERP Integration",
      "High-Volume Storefronts",
      "Order & Inventory Automation",
    ],
    iconName: "ShoppingBag",
    illustration: "/images/industries/saas-icon.png",
    coverImage: "/images/industries/ind-ecommerce.jpg",
    capabilityImages: [
      "/images/industries/ind-ecommerce.jpg",
      "/images/services/web-app-development.jpg",
      "/images/services/mobile-development.webp",
    ],
  },
  {
    id: "global-logistics",
    name: "Global Logistics",
    shortDescription:
      "Fleet tracking, supply chain automation, container shipment visibility, and warehouse orchestration.",
    focusAreas: [
      "Supply Chain Visibility",
      "Fleet & Route Telemetry",
      "Warehouse Flow Optimization",
    ],
    iconName: "Truck",
    illustration: "/images/industries/logistics-icon.png",
    coverImage: "/images/case-studies/cs-logistics.jpg",
    capabilityImages: [
      "/images/case-studies/cs-logistics.jpg",
      "/images/industries/ind-global-trade.jpg",
      "/images/material/module-1.jpg",
    ],
  },
  {
    id: "e-governance-public-sector",
    name: "E-Governance & Public Sector",
    shortDescription:
      "Citizen portals, digital identity verification, regulatory compliance workflows, and public-sector cloud platforms.",
    focusAreas: [
      "Citizen Service Portals",
      "Digital Identity & Access",
      "Regulatory Workflow Automation",
    ],
    iconName: "Landmark",
    illustration: "/images/industries/saas-icon.png",
    coverImage: "/images/industries/ind-egovernance.jpg",
    capabilityImages: [
      "/images/industries/ind-egovernance.jpg",
      "/images/case-studies/cs-enterprise.jpg",
      "/images/services/cloud-devops.jpg",
    ],
  },
  {
    id: "smart-housing",
    name: "Prefab & Smart Housing",
    shortDescription:
      "Modular construction platforms, digital spec configurators, and customer inquiry systems for modern builders.",
    focusAreas: [
      "Modular Component Tracking",
      "Digital Spec Configurators",
      "Construction Pipeline CRM",
    ],
    iconName: "Home",
    illustration: "/images/industries/prefab-icon.png",
    coverImage: "/images/case-studies/cs-housing.jpg",
    capabilityImages: [
      "/images/case-studies/cs-housing.jpg",
      "/images/services/ui-ux-design.jpg",
      "/images/services/custom-software-development.jpg",
    ],
  },
  {
    id: "manufacturing-iot",
    name: "Manufacturing & IoT",
    shortDescription:
      "Predictive maintenance, plant telemetry dashboards, and automated production line monitoring.",
    focusAreas: [
      "Predictive Maintenance Tracking",
      "Plant Telemetry Dashboards",
      "Equipment Sensor Integration",
    ],
    iconName: "Factory",
    illustration: "/images/industries/safety-icon.png",
    coverImage: "/images/industries/ind-manufacturing.jpg",
    capabilityImages: [
      "/images/industries/ind-manufacturing.jpg",
      "/images/material/factory-hero-bg.jpg",
      "/images/material/module-2.jpg",
    ],
  },
  {
    id: "industrial-safety",
    name: "Industrial Safety & EHS",
    shortDescription:
      "AI PPE detection, occupational safety audits, regulatory compliance dashboards, and incident reporting.",
    focusAreas: [
      "AI PPE Detection",
      "EHS & Safety Compliance Governance",
      "Incident Reporting Portals",
    ],
    iconName: "ShieldAlert",
    illustration: "/images/industries/safety-icon.png",
    coverImage: "/images/industries/ind-ehs.jpg",
    capabilityImages: [
      "/images/industries/ind-ehs.jpg",
      "/images/products/ppe-detection-hero.jpg",
      "/images/products/ehs-hero.jpg",
    ],
  },
  {
    id: "global-trade",
    name: "Global Trade",
    shortDescription:
      "Cross-border commerce, customs documentation portals, and international trade compliance workflows.",
    focusAreas: [
      "Cross-Border Commerce Portals",
      "Customs & Trade Documentation",
      "Multi-Currency Settlement",
    ],
    iconName: "Globe",
    illustration: "/images/industries/logistics-icon.png",
    coverImage: "/images/industries/ind-global-trade.jpg",
    capabilityImages: [
      "/images/industries/ind-global-trade.jpg",
      "/images/case-studies/cs-logistics.jpg",
      "/images/case-studies/cs-enterprise.jpg",
    ],
  },
  {
    id: "ai-intelligent-systems",
    name: "AI & Intelligent Systems",
    shortDescription:
      "Private RAG assistants, OCR pipelines, enterprise LLM copilots, and computer vision automation.",
    focusAreas: [
      "Domain LLM & RAG Pipelines",
      "OCR & Document Intelligence",
      "Computer Vision & Automation",
    ],
    iconName: "Cpu",
    illustration: "/images/industries/ai-icon.jpg",
    coverImage: "/images/industries/ind-ai.jpg",
    capabilityImages: [
      "/images/industries/ind-ai.jpg",
      "/images/industries/ind-ai-v2.jpg",
      "/images/services/ai-solutions.jpg",
    ],
  },
  {
    id: "travel-hospitality",
    name: "Travel & Hospitality",
    shortDescription:
      "Real-time booking engines, dynamic itinerary apps, and multi-property guest portals.",
    focusAreas: [
      "Real-Time Inventory Sync",
      "Multi-Currency Booking Flows",
      "Guest Experience Automation",
    ],
    iconName: "Plane",
    illustration: "/images/industries/logistics-icon.png",
    coverImage: "/images/industries/ind-travel.jpg",
    capabilityImages: [
      "/images/industries/ind-travel.jpg",
      "/images/industries/ind-travel-v2.jpg",
      "/images/services/mobile-development.webp",
    ],
  },
  {
    id: "media-streaming",
    name: "Digital Media & Streaming",
    shortDescription:
      "Low-latency video and content platforms, automated audio transcoding, and audience engagement tools.",
    focusAreas: [
      "Low-Latency Streaming",
      "Automated Audio Transcoding",
      "Content Syndication Pipelines",
    ],
    iconName: "Radio",
    illustration: "/images/industries/streaming-icon.png",
    coverImage: "/images/services/web-app-development.jpg",
    capabilityImages: [
      "/images/services/web-app-development.jpg",
      "/images/services/cloud-devops.jpg",
      "/images/services/ui-ux-design.jpg",
    ],
  },
  {
    id: "enterprise-saas",
    name: "Enterprise SaaS",
    shortDescription:
      "Multi-tenant cloud platforms built to scale, administrative control consoles, and bespoke workflow automation.",
    focusAreas: [
      "Multi-Tenant Data Isolation",
      "Role-Based Access Governance",
      "Continuous Integration & Deployment",
    ],
    iconName: "Layers",
    illustration: "/images/industries/saas-icon.png",
    coverImage: "/images/industries/ind-saas.jpg",
    capabilityImages: [
      "/images/industries/ind-saas.jpg",
      "/images/industries/ind-saas-v2.jpg",
      "/images/services/custom-software-development.jpg",
    ],
  },
];
