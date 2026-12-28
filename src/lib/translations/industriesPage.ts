import type { Locale } from "@/lib/i18n";

export interface IndustriesPageTranslations {
  hero: {
    ariaLabel: string;
    eyebrow: string;
    headingPrefix: string;
    headingSuffix: string;
    exploreLabel: string;
    panels: { title: string; headingWord: string; description: string }[];
  };
  grid: {
    heading: string;
    closeAria: string;
    keyCapabilities: string;
    discussCta: string;
  };
  orbit: {
    ariaLabel: string;
    heading: string;
    defaultSubtitle: string;
    tiles: Record<string, { label: string; sector: string }>;
  };
}

export const INDUSTRIES_PAGE_TRANSLATIONS: Record<
  Locale,
  IndustriesPageTranslations
> = {
  en: {
    hero: {
      ariaLabel: "Industries We Work With",
      eyebrow: "Industries We Work With",
      headingPrefix: "Technology That",
      headingSuffix: "Businesses",
      exploreLabel: "Explore",
      panels: [
        {
          title: "Travels & Booking",
          headingWord: "Transforms",
          description:
            "Booking engines, dynamic itinerary orchestration and seamless guest-facing platforms.",
        },
        {
          title: "Healthcare",
          headingWord: "Empowers",
          description:
            "Internal tools, patient-facing applications and clinical workflow automation.",
        },
        {
          title: "Manufacturing",
          headingWord: "Accelerates",
          description:
            "Industrial IoT dashboards, predictive maintenance and supply-chain automation.",
        },
        {
          title: "AI Systems",
          headingWord: "Powers",
          description:
            "Domain LLM assistants, RAG pipelines and real-time computer vision systems.",
        },
        {
          title: "SaaS and Technology",
          headingWord: "Scales",
          description:
            "Product engineering and scalable cloud architecture for software companies.",
        },
      ],
    },
    grid: {
      heading: "Learn more by industry",
      closeAria: "Close sector details",
      keyCapabilities: "Key Capabilities",
      discussCta: "Discuss Sector Requirements",
    },
    orbit: {
      ariaLabel: "Roacs Sector Ecosystem",
      heading: "Built for industries that demand precision",
      defaultSubtitle:
        "Every Roacs platform is engineered to your sector's workflows, compliance standards, and scale.",
      tiles: {
        "ai-core": { label: "AI Systems", sector: "LLM & Computer Vision" },
        "material-mgmt": { label: "Material Mgmt", sector: "Supply Chain Control" },
        healthcare: { label: "Healthcare", sector: "Clinical & Privacy Systems" },
        manufacturing: { label: "Manufacturing", sector: "Industrial IoT & ERP" },
        "saas-cloud": { label: "Cloud SaaS", sector: "Multi-Tenant Platforms" },
        logistics: { label: "Logistics", sector: "Global Freight & Fleet" },
        "smart-housing": { label: "Smart Housing", sector: "Prefab & Architecture" },
        "leave-mgmt": { label: "LMS", sector: "Leave Management Suite" },
        "asset-mgmt": { label: "Asset Mgmt", sector: "RFID & Predictive PM" },
        fintech: { label: "FinTech", sector: "Billing & Compliance" },
        media: { label: "Media", sector: "Low-Latency Streaming" },
        security: { label: "Security", sector: "Zero-Trust Infrastructure" },
      },
    },
  },

  fr: {
    hero: {
      ariaLabel: "Secteurs que nous accompagnons",
      eyebrow: "Secteurs que nous accompagnons",
      headingPrefix: "La Technologie Qui",
      headingSuffix: "les Entreprises",
      exploreLabel: "Explorer",
      panels: [
        {
          title: "Voyages & Réservations",
          headingWord: "Transforme",
          description:
            "Moteurs de réservation, orchestration d'itinéraires dynamiques et plateformes clients fluides.",
        },
        {
          title: "Santé",
          headingWord: "Renforce",
          description:
            "Outils internes, applications patients et automatisation des flux cliniques.",
        },
        {
          title: "Industrie",
          headingWord: "Accélère",
          description:
            "Tableaux de bord IoT industriels, maintenance prédictive et automatisation logistique.",
        },
        {
          title: "Systèmes IA",
          headingWord: "Propulse",
          description:
            "Assistants LLM métiers, pipelines RAG et vision par ordinateur en temps réel.",
        },
        {
          title: "SaaS & Technologie",
          headingWord: "Développe",
          description:
            "Ingénierie produit et architecture cloud évolutive pour éditeurs logiciels.",
        },
      ],
    },
    grid: {
      heading: "En savoir plus par secteur",
      closeAria: "Fermer les détails du secteur",
      keyCapabilities: "Capacités Clés",
      discussCta: "Discuter de vos besoins",
    },
    orbit: {
      ariaLabel: "Écosystème Sectoriel Roacs",
      heading: "Conçu pour les secteurs qui exigent de la précision",
      defaultSubtitle:
        "Chaque plateforme Roacs est pensée selon vos flux métiers, normes de conformité et objectifs d'échelle.",
      tiles: {
        "ai-core": { label: "Systèmes IA", sector: "LLM & Vision par ordinateur" },
        "material-mgmt": { label: "Matériaux", sector: "Contrôle Supply Chain" },
        healthcare: { label: "Santé", sector: "Systèmes Cliniques & Confidentialité" },
        manufacturing: { label: "Industrie", sector: "IoT Industriel & ERP" },
        "saas-cloud": { label: "Cloud SaaS", sector: "Plateformes Multi-Locataires" },
        logistics: { label: "Logistique", sector: "Fret Mondial & Flottes" },
        "smart-housing": { label: "Habitat", sector: "Préfabriqué & Architecture" },
        "leave-mgmt": { label: "LMS", sector: "Gestion des Congés" },
        "asset-mgmt": { label: "Actifs", sector: "RFID & Maintenance" },
        fintech: { label: "FinTech", sector: "Facturation & Conformité" },
        media: { label: "Médias", sector: "Streaming Basse Latence" },
        security: { label: "Sécurité", sector: "Infrastructure Zero-Trust" },
      },
    },
  },

  es: {
    hero: {
      ariaLabel: "Sectores con los que trabajamos",
      eyebrow: "Sectores con los que trabajamos",
      headingPrefix: "Tecnología Que",
      headingSuffix: "a las Empresas",
      exploreLabel: "Explorar",
      panels: [
        {
          title: "Viajes y Reservas",
          headingWord: "Transforma",
          description:
            "Motores de reserva, orquestación dinámica de itinerarios y plataformas fluidas para huéspedes.",
        },
        {
          title: "Salud",
          headingWord: "Potencia",
          description:
            "Herramientas internas, aplicaciones para pacientes y automatización de flujos clínicos.",
        },
        {
          title: "Manufactura",
          headingWord: "Acelera",
          description:
            "Paneles IoT industriales, mantenimiento predictivo y automatización de cadena de suministro.",
        },
        {
          title: "Sistemas de IA",
          headingWord: "Impulsa",
          description:
            "Asistentes LLM especializados, pipelines RAG y visión artificial en tiempo real.",
        },
        {
          title: "SaaS y Tecnología",
          headingWord: "Escala",
          description:
            "Ingeniería de producto y arquitectura cloud escalable para empresas de software.",
        },
      ],
    },
    grid: {
      heading: "Descubra más por industria",
      closeAria: "Cerrar detalles del sector",
      keyCapabilities: "Capacidades Clave",
      discussCta: "Hablar sobre este sector",
    },
    orbit: {
      ariaLabel: "Ecosistema Sectorial de Roacs",
      heading: "Diseñado para industrias que exigen precisión",
      defaultSubtitle:
        "Cada plataforma Roacs se adapta a los flujos, normativas y escala de su sector.",
      tiles: {
        "ai-core": { label: "Sistemas IA", sector: "LLM y Visión Artificial" },
        "material-mgmt": { label: "Materiales", sector: "Cadena de Suministro" },
        healthcare: { label: "Salud", sector: "Sistemas Clínicos y Privacidad" },
        manufacturing: { label: "Manufactura", sector: "IoT Industrial y ERP" },
        "saas-cloud": { label: "Cloud SaaS", sector: "Plataformas Multi-Inquilino" },
        logistics: { label: "Logística", sector: "Carga Global y Flotas" },
        "smart-housing": { label: "Vivienda", sector: "Prefabricados y Arquitectura" },
        "leave-mgmt": { label: "LMS", sector: "Gestión de Permisos" },
        "asset-mgmt": { label: "Activos", sector: "RFID y Mantenimiento" },
        fintech: { label: "FinTech", sector: "Facturación y Cumplimiento" },
        media: { label: "Medios", sector: "Streaming de Baja Latencia" },
        security: { label: "Seguridad", sector: "Infraestructura Zero-Trust" },
      },
    },
  },

  ar: {
    hero: {
      ariaLabel: "القطاعات التي نخدمها",
      eyebrow: "القطاعات التي نخدمها",
      headingPrefix: "تقنية",
      headingSuffix: "الأعمال والمؤسسات",
      exploreLabel: "استكشف",
      panels: [
        {
          title: "السفر والحجوزات",
          headingWord: "تحوّل",
          description:
            "محركات حجز متقدمة، وتنظيم ديناميكي للرحلات، ومنصات سلسة لخدمة المسافرين والضيوف.",
        },
        {
          title: "الرعاية الصحية",
          headingWord: "تمكّن",
          description:
            "أدوات داخلية، وتطبيقات للمرضى، وأتمتة متكاملة لسير العمل السريري.",
        },
        {
          title: "التصنيع والصناعة",
          headingWord: "تسرّع",
          description:
            "لوحات تحكم إنترنت الأشياء الصناعي، والصيانة التنبؤية، وأتمتة سلاسل الإمداد.",
        },
        {
          title: "أنظمة الذكاء الاصطناعي",
          headingWord: "تدعم",
          description:
            "مساعدات LLM متخصصة، وأنظمة RAG، ورؤية حاسوبية فورية.",
        },
        {
          title: "منصات SaaS والتقنية",
          headingWord: "توسّع",
          description:
            "هندسة المنتجات وبنية سحابية قابلة للتوسع لشركات البرمجيات.",
        },
      ],
    },
    grid: {
      heading: "استكشف حلولنا حسب القطاع",
      closeAria: "إغلاق تفاصيل القطاع",
      keyCapabilities: "القدرات الرئيسية",
      discussCta: "ناقش متطلبات قطاعك",
    },
    orbit: {
      ariaLabel: "منظومة قطاعات Roacs",
      heading: "مصممة للقطاعات التي تتطلب أعلى دقة",
      defaultSubtitle:
        "كل منصة من Roacs مبنية بما يلائم سير العمل ومعايير الامتثال ومتطلبات التوسع في قطاعك.",
      tiles: {
        "ai-core": { label: "الذكاء الاصطناعي", sector: "LLM والرؤية الحاسوبية" },
        "material-mgmt": { label: "إدارة المواد", sector: "التحكم بسلسلة الإمداد" },
        healthcare: { label: "الصحة", sector: "الأنظمة السريرية والخصوصية" },
        manufacturing: { label: "التصنيع", sector: "IoT الصناعي و ERP" },
        "saas-cloud": { label: "سحابة SaaS", sector: "منصات متعددة المستأجرين" },
        logistics: { label: "اللوجستيات", sector: "الشحن العالمي والأسطول" },
        "smart-housing": { label: "الإسكان الذكي", sector: "الوحدات المعيارية والعمارة" },
        "leave-mgmt": { label: "إدارة الإجازات", sector: "منصة LMS" },
        "asset-mgmt": { label: "إدارة الأصول", sector: "RFID والصيانة الوقائية" },
        fintech: { label: "التقنية المالية", sector: "الفوترة والامتثال" },
        media: { label: "الإعلام", sector: "البث منخفض الكمون" },
        security: { label: "الأمان", sector: "بنية Zero-Trust" },
      },
    },
  },
};
