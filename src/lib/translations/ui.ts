import type { Locale } from "@/lib/i18n";

export interface UiTranslations {
  header: {
    whatWeDo: string;
    products: string;
    industries: string;
    resources: string;
    aboutUs: string;
    contactUs: string;
  };
  megaCategories: {
    aiData: string;
    development: string;
    cloudDevOps: string;
    strategyConsultation: string;
  };
  servicesNav: Record<string, string>;
  hero: {
    statements: string[];
  };
  latestHighlights: {
    heading: string;
    techTag: string;
    techTitle: string;
    spotlight: string;
    corporateTag: string;
    corporateTitle: string;
    corporateDesc: string;
    learnMore: string;
    rightItems: { source: string; title: string }[];
  };
  caseStudies: {
    eyebrow: string;
    heading: string;
    allCaseStudies: string;
  };
  whyChooseUs: {
    heading: string;
    cards: { num: string; title: string; description: string }[];
  };
  engineeringSplit: {
    eyebrow: string;
    heading: string;
    copy: string;
    cta: string;
  };
  homeCta: {
    heading: string;
    subtitle: string;
    button: string;
  };
}

export const UI_TRANSLATIONS: Record<Locale, UiTranslations> = {
  en: {
    header: {
      whatWeDo: "What We Do",
      products: "Products",
      industries: "Industries",
      resources: "Resources",
      aboutUs: "About Us",
      contactUs: "Contact Us",
    },
    megaCategories: {
      aiData: "AI & Data",
      development: "Development",
      cloudDevOps: "Cloud & DevOps",
      strategyConsultation: "Strategy & Consultation",
    },
    servicesNav: {
      "AI Consulting": "AI Consulting",
      "AI & Intelligent Automation": "AI & Intelligent Automation",
      "Generative AI & LLM Systems": "Generative AI & LLM Systems",
      "Domain RAG & Knowledge AI": "Domain RAG & Knowledge AI",
      "Machine Learning & Analytics": "Machine Learning & Analytics",
      "Computer Vision & OCR": "Computer Vision & OCR",
      "Custom Software Development": "Custom Software Development",
      "Web Application Development": "Web Application Development",
      "Mobile App Development": "Mobile App Development",
      "Multi-Tenant SaaS Platforms": "Multi-Tenant SaaS Platforms",
      "UI/UX & Product Design": "UI/UX & Product Design",
      "API & System Integration": "API & System Integration",
      "Cloud Architecture & Migration": "Cloud Architecture & Migration",
      "DevOps & CI/CD Pipelines": "DevOps & CI/CD Pipelines",
      "Kubernetes & Containerization": "Kubernetes & Containerization",
      "Infrastructure as Code (IaC)": "Infrastructure as Code (IaC)",
      "Cloud Security & Governance": "Cloud Security & Governance",
      "24/7 SRE & Observability": "24/7 SRE & Observability",
      "Strategic IT Consultancy": "Strategic IT Consultancy",
      "Technology Architecture Review": "Technology Architecture Review",
      "Digital Transformation Roadmap": "Digital Transformation Roadmap",
      "Startup & MVP Consulting": "Startup & MVP Consulting",
      "Legacy System Modernization": "Legacy System Modernization",
    },
    hero: {
      statements: [
        "AI-Powered Enterprise Systems",
        "Building Autonomous AI Agents",
        "Scalable AI & Cloud Platforms",
        "Next-Gen AI Engineering",
        "Architecting the AI Enterprise",
      ],
    },
    latestHighlights: {
      heading: "Latest Highlights",
      techTag: "Technology",
      techTitle: "Private LLMs & Sovereign AI for Regulated Industries",
      spotlight: "Spotlight",
      corporateTag: "Corporate",
      corporateTitle:
        "Roacs AI Studio: Turning enterprise data into autonomous, production-grade AI systems",
      corporateDesc:
        "Our dedicated AI engineering practice helps organizations design, deploy, and govern custom LLMs, intelligent agents, and scalable cloud platforms.",
      learnMore: "Learn more",
      rightItems: [
        {
          source: "Roacs Insights | December 2026",
          title: "Why architectural agility, data and AI now define enterprise scale",
        },
        {
          source: "Cloud Engineering | December 2026",
          title: "Designing Resilient Cloud Architectures for Modern AI Workloads",
        },
        {
          source: "Enterprise Tech | November 2026",
          title: "How resilient SaaS platforms cut operational latency by 60%",
        },
        {
          source: "Product & AI | November 2026",
          title: "Bringing Predictive AI to Inventory & Material Management",
        },
      ],
    },
    caseStudies: {
      eyebrow: "Case studies",
      heading: "Software that delivers real outcomes.",
      allCaseStudies: "All case studies",
    },
    whyChooseUs: {
      heading: "We Deal With The Aspects Of Professional IT Services",
      cards: [
        {
          num: "01",
          title: "Intelligent AI Solutions",
          description:
            "Domain-specific LLM & RAG systems, intelligent workflows, and zero-downtime cloud infrastructure hardened for enterprise.",
        },
        {
          num: "02",
          title: "Next-Gen Web Solutions",
          description:
            "High-performance web applications and multi-tenant SaaS portals engineered with Next.js for speed, SEO, and global scale.",
        },
        {
          num: "03",
          title: "Mobile Technology",
          description:
            "Native and cross-platform iOS & Android applications built for offline resilience, biometric security, and fluid user experiences.",
        },
        {
          num: "04",
          title: "Enterprise Software Systems",
          description:
            "Tailored ERP integrations, legacy modernization, and mission-critical backend architectures designed for long-term reliability.",
        },
      ],
    },
    engineeringSplit: {
      eyebrow: "OUR ENGINEERING",
      heading: "Software and AI systems engineered to perform",
      copy: "From custom AI integrations to resilient cloud backends, our team builds dependable technology that moves your business forward.",
      cta: "Explore our work",
    },
    homeCta: {
      heading: "Ready to Bring Applied AI Into Your Business?",
      subtitle:
        "Partner with our engineering team to automate workflows, modernize your stack, and ship dependable software.",
      button: "Let's Connect",
    },
  },

  fr: {
    header: {
      whatWeDo: "Nos Services",
      products: "Produits",
      industries: "Secteurs",
      resources: "Ressources",
      aboutUs: "À propos",
      contactUs: "Nous contacter",
    },
    megaCategories: {
      aiData: "IA & Données",
      development: "Développement",
      cloudDevOps: "Cloud & DevOps",
      strategyConsultation: "Stratégie & Conseil",
    },
    servicesNav: {
      "AI Consulting": "Conseil en IA",
      "AI & Intelligent Automation": "IA & Automatisation Intelligente",
      "Generative AI & LLM Systems": "IA Générative & Systèmes LLM",
      "Domain RAG & Knowledge AI": "RAG Métier & IA de Connaissances",
      "Machine Learning & Analytics": "Machine Learning & Analytics",
      "Computer Vision & OCR": "Vision par Ordinateur & OCR",
      "Custom Software Development": "Développement Logiciel Sur Mesure",
      "Web Application Development": "Développement d'Applications Web",
      "Mobile App Development": "Développement d'Applications Mobiles",
      "Multi-Tenant SaaS Platforms": "Plateformes SaaS Multi-Locataires",
      "UI/UX & Product Design": "Design UI/UX & Produit",
      "API & System Integration": "Intégration d'API & Systèmes",
      "Cloud Architecture & Migration": "Architecture & Migration Cloud",
      "DevOps & CI/CD Pipelines": "Pipelines DevOps & CI/CD",
      "Kubernetes & Containerization": "Kubernetes & Conteneurisation",
      "Infrastructure as Code (IaC)": "Infrastructure as Code (IaC)",
      "Cloud Security & Governance": "Sécurité & Gouvernance Cloud",
      "24/7 SRE & Observability": "SRE & Observabilité 24/7",
      "Strategic IT Consultancy": "Conseil Stratégique IT",
      "Technology Architecture Review": "Audit d'Architecture Technologique",
      "Digital Transformation Roadmap": "Feuille de Route de Transformation Numérique",
      "Startup & MVP Consulting": "Conseil Startup & MVP",
      "Legacy System Modernization": "Modernisation des Systèmes Existants",
    },
    hero: {
      statements: [
        "Systèmes d'Entreprise Propulsés par l'IA",
        "Concevoir des Agents IA Autonomes",
        "Plateformes IA & Cloud Évolutives",
        "Ingénierie IA de Nouvelle Génération",
        "Architecturer l'Entreprise IA",
      ],
    },
    latestHighlights: {
      heading: "Actualités à la une",
      techTag: "Technologie",
      techTitle: "LLM privés et IA souveraine pour les secteurs réglementés",
      spotlight: "Focus",
      corporateTag: "Entreprise",
      corporateTitle:
        "Roacs AI Studio : transformer vos données d'entreprise en systèmes IA autonomes prêts pour la production",
      corporateDesc:
        "Notre pôle d'ingénierie IA accompagne les organisations pour concevoir, déployer et gouverner des LLM sur mesure, des agents intelligents et des plateformes cloud évolutives.",
      learnMore: "En savoir plus",
      rightItems: [
        {
          source: "Roacs Insights | Décembre 2026",
          title:
            "Pourquoi l'agilité architecturale, les données et l'IA définissent désormais l'échelle des entreprises",
        },
        {
          source: "Ingénierie Cloud | Décembre 2026",
          title:
            "Concevoir des architectures cloud résilientes pour les charges de travail IA modernes",
        },
        {
          source: "Tech Entreprise | Novembre 2026",
          title:
            "Comment des plateformes SaaS résilientes réduisent la latence opérationnelle de 60 %",
        },
        {
          source: "Produit & IA | Novembre 2026",
          title:
            "Intégrer l'IA prédictive à la gestion des stocks et des matériaux",
        },
      ],
    },
    caseStudies: {
      eyebrow: "Études de cas",
      heading: "Des logiciels qui produisent des résultats concrets.",
      allCaseStudies: "Toutes les études de cas",
    },
    whyChooseUs: {
      heading: "Nous Maîtrisons Tous Les Métiers Des Services IT Professionnels",
      cards: [
        {
          num: "01",
          title: "Solutions IA Intelligentes",
          description:
            "Systèmes LLM et RAG dédiés à votre métier, flux de travail intelligents et infrastructures cloud haute disponibilité renforcées pour l'entreprise.",
        },
        {
          num: "02",
          title: "Solutions Web Nouvelle Génération",
          description:
            "Applications web haute performance et portails SaaS multi-locataires conçus avec Next.js pour la rapidité, le référencement et l'échelle mondiale.",
        },
        {
          num: "03",
          title: "Technologie Mobile",
          description:
            "Applications iOS et Android natives et multiplateformes conçues pour le mode hors ligne, la sécurité biométrique et une expérience fluide.",
        },
        {
          num: "04",
          title: "Systèmes Logiciels d'Entreprise",
          description:
            "Intégrations ERP sur mesure, modernisation de l'existant et architectures back-end critiques pensées pour la fiabilité à long terme.",
        },
      ],
    },
    engineeringSplit: {
      eyebrow: "NOTRE INGÉNIERIE",
      heading: "Des systèmes logiciels et IA conçus pour performer",
      copy: "Des intégrations IA sur mesure aux infrastructures cloud résilientes, notre équipe conçoit des technologies fiables qui font progresser votre activité.",
      cta: "Découvrir nos réalisations",
    },
    homeCta: {
      heading: "Prêt à intégrer l'IA appliquée dans votre entreprise ?",
      subtitle:
        "Collaborez avec notre équipe d'ingénierie pour automatiser vos processus, moderniser votre socle technique et livrer des logiciels fiables.",
      button: "Prenons contact",
    },
  },

  es: {
    header: {
      whatWeDo: "Qué Hacemos",
      products: "Productos",
      industries: "Industrias",
      resources: "Recursos",
      aboutUs: "Nosotros",
      contactUs: "Contáctenos",
    },
    megaCategories: {
      aiData: "IA y Datos",
      development: "Desarrollo",
      cloudDevOps: "Cloud y DevOps",
      strategyConsultation: "Estrategia y Consultoría",
    },
    servicesNav: {
      "AI Consulting": "Consultoría en IA",
      "AI & Intelligent Automation": "IA y Automatización Inteligente",
      "Generative AI & LLM Systems": "IA Generativa y Sistemas LLM",
      "Domain RAG & Knowledge AI": "RAG Empresarial e IA de Conocimiento",
      "Machine Learning & Analytics": "Machine Learning y Analítica",
      "Computer Vision & OCR": "Visión por Computadora y OCR",
      "Custom Software Development": "Desarrollo de Software a Medida",
      "Web Application Development": "Desarrollo de Aplicaciones Web",
      "Mobile App Development": "Desarrollo de Aplicaciones Móviles",
      "Multi-Tenant SaaS Platforms": "Plataformas SaaS Multi-Inquilino",
      "UI/UX & Product Design": "Diseño UI/UX y de Producto",
      "API & System Integration": "Integración de API y Sistemas",
      "Cloud Architecture & Migration": "Arquitectura y Migración Cloud",
      "DevOps & CI/CD Pipelines": "Pipelines DevOps y CI/CD",
      "Kubernetes & Containerization": "Kubernetes y Contenedores",
      "Infrastructure as Code (IaC)": "Infraestructura como Código (IaC)",
      "Cloud Security & Governance": "Seguridad y Gobernanza Cloud",
      "24/7 SRE & Observability": "SRE y Observabilidad 24/7",
      "Strategic IT Consultancy": "Consultoría Estratégica de TI",
      "Technology Architecture Review": "Revisión de Arquitectura Tecnológica",
      "Digital Transformation Roadmap": "Hoja de Ruta de Transformación Digital",
      "Startup & MVP Consulting": "Consultoría para Startups y MVP",
      "Legacy System Modernization": "Modernización de Sistemas Heredados",
    },
    hero: {
      statements: [
        "Sistemas Empresariales Impulsados por IA",
        "Construimos Agentes de IA Autónomos",
        "Plataformas de IA y Cloud Escalables",
        "Ingeniería de IA de Nueva Generación",
        "Arquitectura para la Empresa con IA",
      ],
    },
    latestHighlights: {
      heading: "Últimos Destacados",
      techTag: "Tecnología",
      techTitle: "LLM privados e IA soberana para industrias reguladas",
      spotlight: "Destacado",
      corporateTag: "Corporativo",
      corporateTitle:
        "Roacs AI Studio: transformamos los datos empresariales en sistemas de IA autónomos listos para producción",
      corporateDesc:
        "Nuestra práctica dedicada de ingeniería de IA ayuda a las organizaciones a diseñar, desplegar y gobernar LLM a medida, agentes inteligentes y plataformas cloud escalables.",
      learnMore: "Más información",
      rightItems: [
        {
          source: "Roacs Insights | Diciembre 2026",
          title:
            "Por qué la agilidad arquitectónica, los datos y la IA definen hoy la escala empresarial",
        },
        {
          source: "Ingeniería Cloud | Diciembre 2026",
          title:
            "Diseño de arquitecturas cloud resilientes para cargas de trabajo modernas de IA",
        },
        {
          source: "Tecnología Empresarial | Noviembre 2026",
          title:
            "Cómo las plataformas SaaS resilientes reducen la latencia operativa en un 60 %",
        },
        {
          source: "Producto e IA | Noviembre 2026",
          title:
            "Incorporando IA predictiva a la gestión de inventarios y materiales",
        },
      ],
    },
    caseStudies: {
      eyebrow: "Casos de estudio",
      heading: "Software que genera resultados reales.",
      allCaseStudies: "Todos los casos de estudio",
    },
    whyChooseUs: {
      heading: "Cubrimos Todos Los Aspectos De Los Servicios De TI Profesionales",
      cards: [
        {
          num: "01",
          title: "Soluciones Inteligentes de IA",
          description:
            "Sistemas LLM y RAG específicos del dominio, flujos inteligentes e infraestructura cloud de cero tiempo de inactividad endurecida para empresas.",
        },
        {
          num: "02",
          title: "Soluciones Web de Nueva Generación",
          description:
            "Aplicaciones web de alto rendimiento y portales SaaS multi-inquilino desarrollados con Next.js para velocidad, SEO y escala global.",
        },
        {
          num: "03",
          title: "Tecnología Móvil",
          description:
            "Aplicaciones nativas y multiplataforma para iOS y Android diseñadas para resiliencia offline, seguridad biométrica y experiencias fluidas.",
        },
        {
          num: "04",
          title: "Sistemas de Software Empresarial",
          description:
            "Integraciones ERP a medida, modernización de sistemas heredados y arquitecturas backend críticas pensadas para fiabilidad a largo plazo.",
        },
      ],
    },
    engineeringSplit: {
      eyebrow: "NUESTRA INGENIERÍA",
      heading: "Software y sistemas de IA diseñados para rendir",
      copy: "Desde integraciones de IA a medida hasta backends cloud resilientes, nuestro equipo construye tecnología confiable que impulsa su negocio.",
      cta: "Explorar nuestro trabajo",
    },
    homeCta: {
      heading: "¿Listo para llevar la IA aplicada a su negocio?",
      subtitle:
        "Colabore con nuestro equipo de ingeniería para automatizar flujos de trabajo, modernizar su stack y lanzar software confiable.",
      button: "Conectemos",
    },
  },

  ar: {
    header: {
      whatWeDo: "خدماتنا",
      products: "المنتجات",
      industries: "القطاعات",
      resources: "الموارد",
      aboutUs: "من نحن",
      contactUs: "اتصل بنا",
    },
    megaCategories: {
      aiData: "الذكاء الاصطناعي والبيانات",
      development: "التطوير البرمجي",
      cloudDevOps: "السحابة وDevOps",
      strategyConsultation: "الاستراتيجية والاستشارات",
    },
    servicesNav: {
      "AI Consulting": "استشارات الذكاء الاصطناعي",
      "AI & Intelligent Automation": "الذكاء الاصطناعي والأتمتة الذكية",
      "Generative AI & LLM Systems": "الذكاء الاصطناعي التوليدي وأنظمة LLM",
      "Domain RAG & Knowledge AI": "أنظمة RAG والمعرفة المؤسسية",
      "Machine Learning & Analytics": "تعلم الآلة والتحليلات التنبؤية",
      "Computer Vision & OCR": "الرؤية الحاسوبية والتعرف الضوئي OCR",
      "Custom Software Development": "تطوير البرمجيات المخصصة",
      "Web Application Development": "تطوير تطبيقات الويب",
      "Mobile App Development": "تطوير تطبيقات الجوال",
      "Multi-Tenant SaaS Platforms": "منصات SaaS متعددة المستأجرين",
      "UI/UX & Product Design": "تصميم واجهات وتجربة المستخدم",
      "API & System Integration": "تكامل الواجهات البرمجية والأنظمة",
      "Cloud Architecture & Migration": "هندسة السحابة والترحيل السحابي",
      "DevOps & CI/CD Pipelines": "خطوط DevOps وCI/CD",
      "Kubernetes & Containerization": "إدارة الحاويات وKubernetes",
      "Infrastructure as Code (IaC)": "البنية التحتية كبرمجيات (IaC)",
      "Cloud Security & Governance": "أمن السحابة والحوكمة",
      "24/7 SRE & Observability": "هندسة الاعتمادية والمراقبة 24/7",
      "Strategic IT Consultancy": "الاستشارات التقنية الاستراتيجية",
      "Technology Architecture Review": "مراجعة البنية التقنية",
      "Digital Transformation Roadmap": "خارطة طريق التحول الرقمي",
      "Startup & MVP Consulting": "استشارات الشركات الناشئة وMVP",
      "Legacy System Modernization": "تحديث الأنظمة القديمة",
    },
    hero: {
      statements: [
        "أنظمة مؤسسية مدعومة بالذكاء الاصطناعي",
        "بناء وكلاء ذكاء اصطناعي مستقلين",
        "منصات ذكاء اصطناعي وسحابة قابلة للتوسع",
        "هندسة ذكاء اصطناعي من الجيل القادم",
        "تصميم البنية المؤسسية للذكاء الاصطناعي",
      ],
    },
    latestHighlights: {
      heading: "أبرز المستجدات",
      techTag: "التقنية",
      techTitle: "نماذج لغوية خاصة وذكاء اصطناعي سيادي للقطاعات التنظيمية",
      spotlight: "إضاءة",
      corporateTag: "الشركة",
      corporateTitle:
        "استوديو Roacs للذكاء الاصطناعي: تحويل بيانات المؤسسات إلى أنظمة ذكاء اصطناعي مستقلة جاهزة للإنتاج",
      corporateDesc:
        "يساعد فريق هندسة الذكاء الاصطناعي لدينا المؤسسات على تصميم ونشر وحوكمة النماذج اللغوية المخصصة والوكلاء الأذكياء والمنصات السحابية القابلة للتوسع.",
      learnMore: "اقرأ المزيد",
      rightItems: [
        {
          source: "رؤى Roacs | ديسمبر 2026",
          title:
            "لماذا تحدد المرونة المعمارية والبيانات والذكاء الاصطناعي نطاق المؤسسات اليوم",
        },
        {
          source: "هندسة السحابة | ديسمبر 2026",
          title:
            "تصميم معماريات سحابية مرنة لأحمال عمل الذكاء الاصطناعي الحديثة",
        },
        {
          source: "تقنية المؤسسات | نوفمبر 2026",
          title:
            "كيف تقلل منصات SaaS المرنة زمن الاستجابة التشغيلي بنسبة 60%",
        },
        {
          source: "المنتجات والذكاء الاصطناعي | نوفمبر 2026",
          title:
            "تطبيق الذكاء الاصطناعي التنبؤي في إدارة المخزون والمواد",
        },
      ],
    },
    caseStudies: {
      eyebrow: "دراسات الحالة",
      heading: "برمجيات تحقق نتائج حقيقية وملموسة.",
      allCaseStudies: "جميع دراسات الحالة",
    },
    whyChooseUs: {
      heading: "نغطي جميع جوانب خدمات تقنية المعلومات الاحترافية",
      cards: [
        {
          num: "01",
          title: "حلول ذكاء اصطناعي ذكية",
          description:
            "أنظمة LLM وRAG مخصصة لمجال عملك، وسير عمل ذكي، وبنية سحابية عالية التوافر مهيأة لمتطلبات المؤسسات.",
        },
        {
          num: "02",
          title: "حلول ويب من الجيل القادم",
          description:
            "تطبيقات ويب عالية الأداء وبوابات SaaS متعددة المستأجرين مبنية باستخدام Next.js للسرعة وتحسين محركات البحث والتوسع العالمي.",
        },
        {
          num: "03",
          title: "تقنيات تطبيقات الجوال",
          description:
            "تطبيقات iOS وAndroid أصلية ومتعددة المنصات مصممة للعمل دون اتصال وأمان القياسات الحيوية وتجربة مستخدم سلسة.",
        },
        {
          num: "04",
          title: "أنظمة البرمجيات المؤسسية",
          description:
            "تكامل أنظمة ERP مخصصة، وتحديث الأنظمة القديمة، وبنيات خلفية حرجة مصممة للموثوقية على المدى الطويل.",
        },
      ],
    },
    engineeringSplit: {
      eyebrow: "هندستنا",
      heading: "برمجيات وأنظمة ذكاء اصطناعي مصممة للأداء العالي",
      copy: "من تكاملات الذكاء الاصطناعي المخصصة إلى الأنظمة السحابية المرنة، يبني فريقنا تقنية موثوقة تدفع أعمالك إلى الأمام.",
      cta: "استكشف أعمالنا",
    },
    homeCta: {
      heading: "هل أنت مستعد لتطبيق الذكاء الاصطناعي في أعمالك؟",
      subtitle:
        "تعاون مع فريق الهندسة لدينا لأتمتة سير العمل وتحديث بنيتك التقنية وإطلاق برمجيات موثوقة.",
      button: "تواصل معنا",
    },
  },
};
