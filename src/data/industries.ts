export interface IndustryItem {
  id: string;
  name: string;
  shortDescription: string;
  focusAreas: string[];
  iconName: string;
  illustration: string;
  coverImage: string;
}

export const industriesData: IndustryItem[] = [
  {
    id: "ai-intelligent-systems",
    name: "AI & Intelligent Systems",
    shortDescription:
      "Enterprise LLM copilots, RAG knowledge pipelines, predictive analytics, and computer vision automation.",
    focusAreas: [
      "Domain LLM & RAG Pipelines",
      "Predictive Machine Learning",
      "Computer Vision & Automation",
    ],
    iconName: "Cpu",
    illustration: "/images/industries/ai-icon.jpg",
    coverImage: "/images/industries/ind-ai.jpg",
  },
  {
    id: "smart-housing",
    name: "Prefab & Smart Housing",
    shortDescription:
      "Architectural configurators, modular spec customer inquiry systems for modern construction leaders.",
    focusAreas: [
      "Modular Component Tracking",
      "Digital Spec Configurators",
      "Construction Pipeline CRM",
    ],
    iconName: "Home",
    illustration: "/images/industries/prefab-icon.png",
    coverImage: "/images/case-studies/cs-housing.jpg",
  },
  {
    id: "trade-logistics",
    name: "Global Trade & Logistics",
    shortDescription:
      "Container shipment tracking, inventory catalog indexing, and real-time documentation pipelines.",
    focusAreas: [
      "Supply Chain Visibility",
      "Material Flow Optimization",
      "Content Syndication Portals",
    ],
    iconName: "Truck",
    illustration: "/images/industries/logistics-icon.png",
    coverImage: "/images/case-studies/cs-logistics.jpg",
  },
  {
    id: "industrial-safety",
    name: "Industrial Safety & Manufacturing",
    shortDescription:
      "Occupational safety audits, regulatory compliance dashboards, and job-site hazard documentation systems.",
    focusAreas: [
      "OSHA Compliance Governance",
      "Incident Reporting Portals",
      "Preventative Maintenance Tracking",
    ],
    iconName: "ShieldAlert",
    illustration: "/images/industries/safety-icon.png",
    coverImage: "/images/industries/ind-manufacturing.jpg",
  },
  {
    id: "healthcare-wellness",
    name: "Healthcare & Clinical Wellness",
    shortDescription:
      "Biomechanical posture analytics, secure electronic health records, and clinical consultation booking platforms.",
    focusAreas: [
      "HIPAA-Conscious Data Pipelines",
      "Biomechanical Visualization",
      "Patient Intake Automation",
    ],
    iconName: "Activity",
    illustration: "/images/industries/healthcare-icon.png",
    coverImage: "/images/industries/ind-healthcare.jpg",
  },
  {
    id: "media-streaming",
    name: "Digital Media & Streaming",
    shortDescription:
      "High-throughput audio and video distribution engines, and multi-channel audience engagement tools.",
    focusAreas: [
      "Low-Latency Streaming",
      "Automated Audio Transcoding",
      "Content Syndication Pipelines",
    ],
    iconName: "Radio",
    illustration: "/images/industries/streaming-icon.png",
    coverImage: "/images/services/web-app-development.jpg",
  },
  {
    id: "enterprise-saas",
    name: "Enterprise SaaS & B2B Portals",
    shortDescription:
      "Multi-tenant software platforms, administrative control consoles, and bespoke workflow automation.",
    focusAreas: [
      "Multi-Tenant Data Isolation",
      "Role-Based Access Governance",
      "Continuous Integration & Deployment",
    ],
    iconName: "Layers",
    illustration: "/images/industries/saas-icon.png",
    coverImage: "/images/industries/ind-saas.jpg",
  },
  {
    id: "fintech-banking",
    name: "FinTech & Banking",
    shortDescription:
      "High-integrity billing engines, automated ledger reconciliation, and compliant enterprise payment systems.",
    focusAreas: [
      "Real-Time Ledger Pipelines",
      "PCI-Conscious Security",
      "Automated Compliance Auditing",
    ],
    iconName: "Landmark",
    illustration: "/images/industries/saas-icon.png",
    coverImage: "/images/case-studies/cs-enterprise.jpg",
  },
  {
    id: "travel-hospitality",
    name: "Travel & Hospitality",
    shortDescription:
      "Reservation booking engines, dynamic itinerary orchestration, and multi-property guest portals.",
    focusAreas: [
      "Real-Time Inventory Sync",
      "Multi-Currency Booking Flows",
      "Guest Experience Automation",
    ],
    iconName: "Plane",
    illustration: "/images/industries/logistics-icon.png",
    coverImage: "/images/industries/ind-travel.jpg",
  },
];
