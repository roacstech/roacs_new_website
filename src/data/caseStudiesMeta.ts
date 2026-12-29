export interface AnonymousCaseStudy {
  slug: string;
  num: string;
  category: string;
  industry: string;
  title: string;
  description: string;
  challenge: string;
  solution: string;
  results: string[];
  tags: string[];
  image: string;
  bannerImage: string;
}

export const ANONYMOUS_CASE_STUDIES: AnonymousCaseStudy[] = [
  {
    slug: "cazanoo-prefab-smart-housing",
    num: "01",
    category: "Modular Architecture",
    industry: "Prefab & Smart Housing",
    title: "Smart Modular Housing & Configurator Platform",
    description:
      "An interactive digital platform showcasing precision modular housing, smart energy integration, and virtual construction configurations.",
    challenge:
      "Conveying complex engineering specifications, 3D floor-plan layouts, and streamlined buyer inquiry flows in a fast, responsive web experience.",
    solution:
      "Designed and engineered a clean modular catalog with responsive asset loading, dynamic spec filters, and automated consultation routing.",
    results: [
      "Sub-second page load times across mobile and desktop",
      "Streamlined buyer consultation and qualification pipeline",
      "Intuitive navigation for technical architectural details",
    ],
    tags: ["Web Architecture", "UI/UX Design", "Performance", "Modular Tech"],
    image: "/images/case-studies/cs-housing.jpg",
    bannerImage: "/images/case-studies/cs-housing.jpg",
  },
  {
    slug: "a-and-b-impex-global-trade",
    num: "02",
    category: "Trade Automation",
    industry: "Export & Global Logistics",
    title: "AI-Assisted Export Catalog & RFQ System",
    description:
      "An AI-assisted export portal with smart product search, automated RFQ routing, and shipment visibility across international time zones.",
    challenge:
      "Global buyers needed transparent visibility into large product assortments, technical specifications, and shipment dispatch parameters across fluctuating time zones.",
    solution:
      "Implemented an end-to-end export showcase with fast search indexing, structured item catalogs, and automated quotation routing.",
    results: [
      "Accelerated overseas quotation cycles",
      "Eliminated manual product specification handoffs",
      "Mobile-optimized catalog ready for international trade fairs",
    ],
    tags: ["International Trade", "Catalog Search", "B2B Logistics", "RFQ Automation"],
    image: "/images/case-studies/cs-logistics.jpg",
    bannerImage: "/images/case-studies/cs-logistics.jpg",
  },
  {
    slug: "ambit-triangle-industrial-safety",
    num: "03",
    category: "Compliance & EHS",
    industry: "Industrial Manufacturing",
    title: "Industrial Safety & Compliance Platform",
    description:
      "A specialized compliance and risk management system built for heavy manufacturing and hazardous material safety protocols.",
    challenge:
      "Navigating strict occupational health compliance required structured procedural distribution and transparent training verification across job sites.",
    solution:
      "Built a centralized compliance resource portal with categorized protocol libraries, quick-reference emergency sheets, and inspection tracking.",
    results: [
      "Rapid retrieval of safety and compliance documentation",
      "Standardized audit workflows across active job sites",
      "Zero downtime during critical operational shifts",
    ],
    tags: ["Compliance", "Industrial Safety", "Portal Engineering", "Audit Trails"],
    image: "/images/case-studies/cs-safety.jpg",
    bannerImage: "/images/case-studies/cs-safety.jpg",
  },
  {
    slug: "bec-global-corporate-platform",
    num: "04",
    category: "Enterprise Platform",
    industry: "Global Advisory & Commerce",
    title: "Global Corporate Advisory & Trade Portal",
    description:
      "An enterprise digital headquarters built to present international trade networks, corporate advisory, and partner ecosystems.",
    challenge:
      "Establishing an institutional, trustworthy digital presence capable of serving global enterprise partners and stakeholders seamlessly.",
    solution:
      "Engineered a multilingual-ready corporate portal with crisp information architecture, structured schema data, and resilient cloud hosting.",
    results: [
      "Stronger institutional credibility across global markets",
      "Seamless cross-border partner communication flows",
      "Full adherence to modern accessibility and SEO standards",
    ],
    tags: ["Enterprise Web", "Information Architecture", "Cloud Hosting", "Multilingual"],
    image: "/images/case-studies/cs-enterprise.jpg",
    bannerImage: "/images/case-studies/cs-enterprise.jpg",
  },
  {
    slug: "clinical-posture-analytics-healthtech",
    num: "05",
    category: "HealthTech AI",
    industry: "Healthcare Technology",
    title: "Clinical Posture & Biomechanical Analytics",
    description:
      "An advanced biomechanical posture assessment interface designed for physiotherapists, ergonomic specialists, and rehabilitation clinics.",
    challenge:
      "Translating skeletal point coordinates and posture analytics into actionable, readable charts for clinicians and patients.",
    solution:
      "Developed an ergonomic clinical portal featuring biomechanical angle charts, longitudinal recovery tracking, and encrypted reporting.",
    results: [
      "Streamlined clinical documentation and patient reporting",
      "Clear visual posture improvement feedback for patients",
      "Privacy-first clinical data isolation and role-based access",
    ],
    tags: ["HealthTech", "Biomechanical Analytics", "Data Visualization", "RBAC"],
    image: "/images/industries/ind-ai-v2.jpg",
    bannerImage: "/images/industries/ind-ai-v2.jpg",
  },
  {
    slug: "abir-ayurveda-wellness-tech",
    num: "06",
    category: "Digital Healthcare",
    industry: "Clinical Wellness",
    title: "Digital Clinical Wellness & Booking Portal",
    description:
      "A calm, patient-centric digital wellness portal integrating practitioner consultations, treatment catalogs, and scheduling.",
    challenge:
      "Blending traditional holistic therapies with modern digital booking and secure patient intake workflows.",
    solution:
      "Crafted a clean visual experience combined with high-speed appointment scheduling, structured intake forms, and service indexing.",
    results: [
      "Substantial increase in online appointment bookings",
      "Reduced intake friction for first-time clients",
      "High satisfaction with automated schedule confirmations",
    ],
    tags: ["Healthcare UI", "Appointment Engine", "Responsive Design", "Intake Flows"],
    image: "/images/industries/ind-healthcare-v2.jpg",
    bannerImage: "/images/industries/ind-healthcare-v2.jpg",
  },
  {
    slug: "tetas-podcast-media-streaming",
    num: "07",
    category: "Media Streaming",
    industry: "Digital Broadcasting",
    title: "High-Bitrate Audio Streaming & Distribution",
    description:
      "A dedicated streaming and syndication portal engineered for high-bitrate audio playback, episode categorization, and listener analytics.",
    challenge:
      "Delivering continuous audio playback across mobile devices with low latency and reliable RSS syndication.",
    solution:
      "Engineered an audio-first web interface featuring persistent background playback, episode transcripts, and direct multi-channel links.",
    results: [
      "Buffer-free audio playback across fluctuating mobile networks",
      "Expanded listener engagement and multi-channel growth",
      "Streamlined publishing workflow for production teams",
    ],
    tags: ["Media Streaming", "Audio Engine", "Web Performance", "Syndication"],
    image: "/images/services/web-app-development.jpg",
    bannerImage: "/images/services/web-app-development.jpg",
  },
];

export function getAnonymousCaseStudy(slug: string): AnonymousCaseStudy | undefined {
  return ANONYMOUS_CASE_STUDIES.find((item) => item.slug === slug);
}
