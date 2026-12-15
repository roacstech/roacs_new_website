import type { Locale } from "@/lib/i18n";

export interface NavMenusTranslations {
  productsMenu: {
    heading: string;
    viewAll: string;
    items: Record<string, { name: string; tagline: string }>;
  };
  industriesTailored: {
    heading: string;
    description: string;
    contactUs: string;
    exploreAll: string;
  };
  resourceItems: Record<string, { label: string; desc: string }>;
}

export const NAV_MENUS_TRANSLATIONS: Record<Locale, NavMenusTranslations> = {
  en: {
    productsMenu: {
      heading: "Enterprise Platforms & Products",
      viewAll: "View All Products",
      items: {
        "knowledge-ai": {
          name: "Knowledge AI",
          tagline: "Private enterprise LLM, semantic search & cited Q&A",
        },
        "ppe-detection": {
          name: "PPE Detection",
          tagline: "Real-time AI detection for helmets, vests, gloves & zones",
        },
        accupose: {
          name: "Posture AI",
          tagline: "AI-guided alignment & clinical posture analytics",
        },
        "material-management": {
          name: "Material Management",
          tagline: "Cloud ERP & industrial inventory platform",
        },
        lms: {
          name: "Leave Management (LMS)",
          tagline: "Automated leave policies, approvals & absence tracking",
        },
        "asset-management": {
          name: "Asset Management",
          tagline: "QR/RFID lifecycle tracking, PM schedules & depreciation",
        },
        "doc-ocr-ai": {
          name: "AI Document & OCR",
          tagline: "Automated invoice, contract & KYC data extraction",
        },
        "ai-agents": {
          name: "AI Agent Studio",
          tagline: "Autonomous multi-step agents for support & operations",
        },
        "predictive-bi": {
          name: "Predictive BI",
          tagline: "Demand forecasting, anomaly alerts & KPI intelligence",
        },
      },
    },
    industriesTailored: {
      heading: "Tailored Solutions",
      description:
        "Do not see your industry? Share your technical goals and our team will guide you to the right architecture.",
      contactUs: "Contact Us",
      exploreAll: "Explore All Industries",
    },
    resourceItems: {
      "Private Enterprise RAG Copilot": {
        label: "Private Enterprise RAG Copilot",
        desc: "Architecture, chunking & RBAC for private LLMs.",
      },
      "Real-Time AI PPE Detection": {
        label: "Real-Time AI PPE Detection",
        desc: "Edge latency, RTSP streams & alert pipelines.",
      },
      "Smart Modular Housing Platform": {
        label: "Smart Modular Housing Platform",
        desc: "Modular commerce, specs & interactive configurator.",
      },
      "Clinical Posture Analytics": {
        label: "Clinical Posture Analytics",
        desc: "Alignment charts & encrypted clinician reporting.",
      },
      "Custom Web Apps in 2026": {
        label: "Custom Web Apps in 2026",
        desc: "Tailored workflows, speed & long-term scalability.",
      },
      "Practical AI & LLM Integration": {
        label: "Practical AI & LLM Integration",
        desc: "Connecting LLMs to existing databases & APIs.",
      },
      "Enterprise RAG Reference Architecture": {
        label: "Enterprise RAG Reference Architecture",
        desc: "Hybrid retrieval, RBAC & private LLM deployment.",
      },
      "Zero-Downtime Legacy Modernization": {
        label: "Zero-Downtime Legacy Modernization",
        desc: "Strangler-fig roadmap, risk controls & cost model.",
      },
    },
  },

  fr: {
    productsMenu: {
      heading: "Plateformes & Produits d'Entreprise",
      viewAll: "Voir tous les produits",
      items: {
        "knowledge-ai": {
          name: "IA de Connaissances",
          tagline: "LLM privé d'entreprise, recherche sémantique et Q&R sourcées",
        },
        "ppe-detection": {
          name: "Détection EPI",
          tagline: "Détection IA temps réel des casques, gilets, gants et zones",
        },
        accupose: {
          name: "Posture AI",
          tagline: "Alignement guidé par IA et analyse posturale clinique",
        },
        "material-management": {
          name: "Gestion des Matériaux",
          tagline: "ERP cloud et plateforme d'inventaire industriel",
        },
        lms: {
          name: "Gestion des Congés (LMS)",
          tagline: "Politiques de congés automatisées, validations et suivi",
        },
        "asset-management": {
          name: "Gestion des Actifs",
          tagline: "Suivi QR/RFID, maintenance préventive et amortissement",
        },
        "doc-ocr-ai": {
          name: "IA Documents & OCR",
          tagline: "Extraction automatisée de factures, contrats et KYC",
        },
        "ai-agents": {
          name: "Studio d'Agents IA",
          tagline: "Agents autonomes multi-étapes pour le support et les opérations",
        },
        "predictive-bi": {
          name: "BI Prédictive",
          tagline: "Prévision de la demande, alertes d'anomalies et KPI",
        },
      },
    },
    industriesTailored: {
      heading: "Solutions Sur Mesure",
      description:
        "Vous ne voyez pas votre secteur ? Partagez vos objectifs techniques et notre équipe vous guidera vers la bonne architecture.",
      contactUs: "Nous contacter",
      exploreAll: "Explorer tous les secteurs",
    },
    resourceItems: {
      "Private Enterprise RAG Copilot": {
        label: "Copilote RAG Privé d'Entreprise",
        desc: "Architecture, découpage et RBAC pour LLM privés.",
      },
      "Real-Time AI PPE Detection": {
        label: "Détection IA des EPI en Temps Réel",
        desc: "Latence edge, flux RTSP et pipelines d'alertes.",
      },
      "Smart Modular Housing Platform": {
        label: "Plateforme d'Habitat Modulaire Intelligent",
        desc: "Commerce modulaire, fiches et configurateur interactif.",
      },
      "Clinical Posture Analytics": {
        label: "Analyse Posturale Clinique",
        desc: "Graphiques d'alignement et rapports médicaux chiffrés.",
      },
      "Custom Web Apps in 2026": {
        label: "Applications Web Sur Mesure en 2026",
        desc: "Flux dédiés, rapidité et évolutivité durable.",
      },
      "Practical AI & LLM Integration": {
        label: "Intégration Pratique IA & LLM",
        desc: "Connecter les LLM aux bases et API existantes.",
      },
      "Enterprise RAG Reference Architecture": {
        label: "Architecture de Référence RAG",
        desc: "Recherche hybride, RBAC et déploiement LLM privé.",
      },
      "Zero-Downtime Legacy Modernization": {
        label: "Modernisation Sans Interruption",
        desc: "Feuille de route progressive, risques et coûts.",
      },
    },
  },

  es: {
    productsMenu: {
      heading: "Plataformas y Productos Empresariales",
      viewAll: "Ver todos los productos",
      items: {
        "knowledge-ai": {
          name: "IA de Conocimiento",
          tagline: "LLM privado empresarial, búsqueda semántica y citas",
        },
        "ppe-detection": {
          name: "Detección de EPP",
          tagline: "IA en tiempo real para cascos, chalecos, guantes y zonas",
        },
        accupose: {
          name: "Posture AI",
          tagline: "Alineación con IA y análisis postural clínico",
        },
        "material-management": {
          name: "Gestión de Materiales",
          tagline: "ERP en la nube e inventario industrial",
        },
        lms: {
          name: "Gestión de Permisos (LMS)",
          tagline: "Políticas de ausencias, aprobaciones y seguimiento",
        },
        "asset-management": {
          name: "Gestión de Activos",
          tagline: "Seguimiento QR/RFID, mantenimiento y depreciación",
        },
        "doc-ocr-ai": {
          name: "IA Documental y OCR",
          tagline: "Extracción automatizada de facturas, contratos y KYC",
        },
        "ai-agents": {
          name: "Estudio de Agentes IA",
          tagline: "Agentes autónomos de varios pasos para soporte y ops",
        },
        "predictive-bi": {
          name: "BI Predictiva",
          tagline: "Pronóstico de demanda, alertas y métricas KPI",
        },
      },
    },
    industriesTailored: {
      heading: "Soluciones a Medida",
      description:
        "¿No ve su sector? Comparta sus objetivos técnicos y nuestro equipo le guiará hacia la arquitectura adecuada.",
      contactUs: "Contáctenos",
      exploreAll: "Explorar todos los sectores",
    },
    resourceItems: {
      "Private Enterprise RAG Copilot": {
        label: "Copiloto RAG Empresarial Privado",
        desc: "Arquitectura, chunking y RBAC para LLM privados.",
      },
      "Real-Time AI PPE Detection": {
        label: "Detección de EPP con IA en Tiempo Real",
        desc: "Latencia edge, flujos RTSP y alertas.",
      },
      "Smart Modular Housing Platform": {
        label: "Plataforma de Vivienda Modular",
        desc: "Comercio modular, fichas y configurador interactivo.",
      },
      "Clinical Posture Analytics": {
        label: "Análisis Postural Clínico",
        desc: "Gráficos de alineación e informes cifrados.",
      },
      "Custom Web Apps in 2026": {
        label: "Apps Web a Medida en 2026",
        desc: "Flujos propios, velocidad y escalabilidad.",
      },
      "Practical AI & LLM Integration": {
        label: "Integración Práctica de IA y LLM",
        desc: "Conectar LLM a bases de datos y API existentes.",
      },
      "Enterprise RAG Reference Architecture": {
        label: "Arquitectura de Referencia RAG",
        desc: "Recuperación híbrida, RBAC y despliegue privado.",
      },
      "Zero-Downtime Legacy Modernization": {
        label: "Modernización Sin Inactividad",
        desc: "Hoja de ruta strangler-fig, riesgos y costos.",
      },
    },
  },

  ar: {
    productsMenu: {
      heading: "منصات ومنتجات المؤسسات",
      viewAll: "عرض جميع المنتجات",
      items: {
        "knowledge-ai": {
          name: "ذكاء المعرفة (RAG)",
          tagline: "نموذج لغة خاص وبحث دلالي وإجابات موثقة بالمصادر",
        },
        "ppe-detection": {
          name: "كشف معدات السلامة",
          tagline: "كشف فوري بالذكاء الاصطناعي للخوذ والسترات والمناطق",
        },
        accupose: {
          name: "تحليل الوضعية بالذكاء الاصطناعي",
          tagline: "تحليل الوضعية السريرية والمحاذاة بالذكاء الاصطناعي",
        },
        "material-management": {
          name: "إدارة المواد والمخزون",
          tagline: "منصة ERP سحابية وإدارة مخزون صناعي",
        },
        lms: {
          name: "إدارة الإجازات (LMS)",
          tagline: "سياسات الإجازات الآلية والموافقات وتتبع الغياب",
        },
        "asset-management": {
          name: "إدارة الأصول",
          tagline: "تتبع QR/RFID وجداول الصيانة الوقائية والإهلاك",
        },
        "doc-ocr-ai": {
          name: "ذكاء المستندات و OCR",
          tagline: "استخراج آلي لبيانات الفواتير والعقود و KYC",
        },
        "ai-agents": {
          name: "استوديو وكلاء الذكاء",
          tagline: "وكلاء مستقلون متعددو الخطوات للدعم والعمليات",
        },
        "predictive-bi": {
          name: "ذكاء الأعمال التنبؤي",
          tagline: "التنبؤ بالطلب وتنبيهات الشذوذ ومؤشرات الأداء",
        },
      },
    },
    industriesTailored: {
      heading: "حلول مخصصة",
      description:
        "لا ترى قطاعك؟ شاركنا أهدافك التقنية وسيوجهك فريقنا نحو البنية الهندسية المناسبة.",
      contactUs: "تواصل معنا",
      exploreAll: "استكشاف جميع القطاعات",
    },
    resourceItems: {
      "Private Enterprise RAG Copilot": {
        label: "مساعد RAG خاص للمؤسسات",
        desc: "البنية الهندسية والتقطيع و RBAC لنماذج LLM الخاصة.",
      },
      "Real-Time AI PPE Detection": {
        label: "كشف معدات السلامة الفوري",
        desc: "زمن استجابة الحافة وبث RTSP وتنبيهات المخالفات.",
      },
      "Smart Modular Housing Platform": {
        label: "منصة الإسكان المعياري الذكي",
        desc: "تجارة معيارية ومواصفات وأداة تهيئة تفاعلية.",
      },
      "Clinical Posture Analytics": {
        label: "تحليلات الوضعية السريرية",
        desc: "رسوم المحاذاة وتقارير سريرية مشفرة.",
      },
      "Custom Web Apps in 2026": {
        label: "تطبيقات الويب المخصصة في 2026",
        desc: "سير عمل مخصص وسرعة وقابلية للتوسع.",
      },
      "Practical AI & LLM Integration": {
        label: "تكامل الذكاء الاصطناعي و LLM",
        desc: "ربط نماذج اللغة بقواعد البيانات والـ APIs الحالية.",
      },
      "Enterprise RAG Reference Architecture": {
        label: "البنية المرجعية لأنظمة RAG",
        desc: "استرجاع هجين و RBAC ونشر خاص للنماذج.",
      },
      "Zero-Downtime Legacy Modernization": {
        label: "تحديث الأنظمة دون توقف",
        desc: "خارطة طريق تدريجية وضبط المخاطر والتكلفة.",
      },
    },
  },
};
