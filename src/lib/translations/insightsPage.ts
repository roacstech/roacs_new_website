import type { Locale } from "../i18n";

export interface LocalizedInsightMeta {
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  publishedDate: string;
}

export interface InsightsPageTranslation {
  broadsheet: {
    kicker: string;
    headingLine1: string;
    headingLine2: string;
    subtitle: string;
    exploreCta: string;
    publishedSuffix: string;
    allTopic: string;
    briefingSingular: string;
    briefingPlural: string;
    readBriefing: string;
  };
  detail: {
    backToInsights: string;
    publishedLabel: string;
    readingTimeLabel: string;
    executiveSummary: string;
    copyQuote: string;
    quoteCopied: string;
    topicsLabel: string;
    nextBriefing: string;
    writtenBy: string;
    authorBio: string;
    upNext: string;
    readNext: string;
    ctaKicker: string;
    ctaTitle: string;
    ctaText: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  sidebar: {
    finished: string;
    minLeftSuffix: string;
    reading: string;
    minReadSuffix: string;
    onThisPage: string;
    shareArticle: string;
    copyLink: string;
    copied: string;
    recentInsights: string;
    viewAll: string;
    exploreTopics: string;
  };
  items: Record<string, LocalizedInsightMeta>;
}

export const INSIGHT_CATEGORY_TRANSLATIONS: Record<
  string,
  Record<Exclude<Locale, "en">, string>
> = {
  "custom web application": {
    fr: "Application Web Sur Mesure",
    es: "Aplicación Web a Medida",
    ar: "تطبيقات الويب المخصصة",
  },
  "applied ai": {
    fr: "IA Appliquée",
    es: "IA Aplicada",
    ar: "الذكاء الاصطناعي التطبيقي",
  },
  "cloud solutions": {
    fr: "Solutions Cloud",
    es: "Soluciones Cloud",
    ar: "الحلول السحابية",
  },
  "web security": {
    fr: "Sécurité Web",
    es: "Seguridad Web",
    ar: "أمان الويب",
  },
  "devops & ci/cd": {
    fr: "DevOps & CI/CD",
    es: "DevOps y CI/CD",
    ar: "DevOps و CI/CD",
  },
  "it consultancy": {
    fr: "Conseil IT",
    es: "Consultoría TI",
    ar: "استشارات تقنية المعلومات",
  },
  "engineering & ai": {
    fr: "Ingénierie & IA",
    es: "Ingeniería e IA",
    ar: "الهندسة والذكاء الاصطناعي",
  },
  "staff augmentation": {
    fr: "Renforcement d'équipes",
    es: "Ampliación de equipos",
    ar: "تعزيز الكوادر التقنية",
  },
  "travel technology": {
    fr: "Technologie du voyage",
    es: "Tecnología de viajes",
    ar: "تقنيات السفر",
  },
  "products - towing": {
    fr: "Produits - Remorquage",
    es: "Productos - Grúas",
    ar: "المنتجات - إدارة السحب",
  },
  "ehs & safety ai": {
    fr: "IA Santé, Sécurité & Environnement",
    es: "IA de Seguridad y EHS",
    ar: "الذكاء الاصطناعي للسلامة والبيئة",
  },
  "material management": {
    fr: "Gestion des matériaux",
    es: "Gestión de materiales",
    ar: "إدارة المواد",
  },
  "mobile engineering": {
    fr: "Ingénierie Mobile",
    es: "Ingeniería Móvil",
    ar: "هندسة تطبيقات الجوال",
  },
};

export function translateInsightCategory(category: string, locale: Locale): string {
  if (locale === "en" || !category.trim()) return category;
  const hit = INSIGHT_CATEGORY_TRANSLATIONS[category.trim().toLowerCase()];
  return hit ? hit[locale] : category;
}

export const INSIGHTS_PAGE_TRANSLATIONS: Record<Locale, InsightsPageTranslation> = {
  en: {
    broadsheet: {
      kicker: "Insights & Research",
      headingLine1: "Engineering perspective",
      headingLine2: "for leaders.",
      subtitle:
        "Practical executive briefings on custom software, applied AI, cloud performance, security, and delivery strategy.",
      exploreCta: "Explore Briefings",
      publishedSuffix: "Published Briefings",
      allTopic: "All",
      briefingSingular: "Briefing",
      briefingPlural: "Briefings",
      readBriefing: "Read Briefing",
    },
    detail: {
      backToInsights: "Insights",
      publishedLabel: "Published",
      readingTimeLabel: "Reading time",
      executiveSummary: "Executive summary",
      copyQuote: "Copy this quote",
      quoteCopied: "Quote copied",
      topicsLabel: "Topics",
      nextBriefing: "Next briefing",
      writtenBy: "Written by",
      authorBio:
        "Specializing in custom software architecture, distributed systems, enterprise full-stack engineering, and cloud platforms.",
      upNext: "Up next",
      readNext: "Read next",
      ctaKicker: "Architectural review",
      ctaTitle: "Need an architectural review for your software?",
      ctaText:
        "Improve your system's scalability, performance, and maintainability with a review from our senior architects.",
      ctaPrimary: "Consult our architects",
      ctaSecondary: "Explore services",
    },
    sidebar: {
      finished: "Finished",
      minLeftSuffix: "min left",
      reading: "Reading",
      minReadSuffix: "min read",
      onThisPage: "On this page",
      shareArticle: "Share this article",
      copyLink: "Copy link",
      copied: "Copied",
      recentInsights: "Recent insights",
      viewAll: "View all",
      exploreTopics: "Explore topics",
    },
    items: {},
  },
  fr: {
    broadsheet: {
      kicker: "Analyses & Recherche",
      headingLine1: "Perspectives d'ingénierie",
      headingLine2: "pour les dirigeants.",
      subtitle:
        "Notes de synthèse pratiques sur le logiciel sur mesure, l'IA appliquée, la performance cloud, la sécurité et la stratégie de livraison.",
      exploreCta: "Explorer les analyses",
      publishedSuffix: "Analyses publiées",
      allTopic: "Tout",
      briefingSingular: "Analyse",
      briefingPlural: "Analyses",
      readBriefing: "Lire l'analyse",
    },
    detail: {
      backToInsights: "Analyses",
      publishedLabel: "Publié le",
      readingTimeLabel: "Temps de lecture",
      executiveSummary: "Résumé exécutif",
      copyQuote: "Copier cette citation",
      quoteCopied: "Citation copiée",
      topicsLabel: "Sujets",
      nextBriefing: "Analyse suivante",
      writtenBy: "Rédigé par",
      authorBio:
        "Spécialisé en architecture logicielle sur mesure, systèmes distribués, ingénierie full-stack d'entreprise et plateformes cloud.",
      upNext: "À suivre",
      readNext: "Lire la suite",
      ctaKicker: "Revue d'architecture",
      ctaTitle: "Besoin d'une revue d'architecture pour votre logiciel ?",
      ctaText:
        "Améliorez la scalabilité, les performances et la maintenabilité de votre système avec nos architectes seniors.",
      ctaPrimary: "Consulter nos architectes",
      ctaSecondary: "Explorer nos services",
    },
    sidebar: {
      finished: "Terminé",
      minLeftSuffix: "min restantes",
      reading: "Lecture",
      minReadSuffix: "min de lecture",
      onThisPage: "Sur cette page",
      shareArticle: "Partager cet article",
      copyLink: "Copier le lien",
      copied: "Copié",
      recentInsights: "Analyses récentes",
      viewAll: "Tout voir",
      exploreTopics: "Explorer les sujets",
    },
    items: {
      "why-your-business-needs-a-custom-web-application-in-2026": {
        title: "Pourquoi votre entreprise a besoin d'une application web sur mesure en 2026",
        excerpt:
          "Découvrez pourquoi les logiciels prêts à l'emploi montrent leurs limites et comment les applications sur mesure offrent des flux adaptés, de meilleures performances et une scalabilité durable.",
        category: "Application Web Sur Mesure",
        readTime: "5 min de lecture",
        publishedDate: "15 mars 2026",
      },
      "top-7-benefits-of-using-react-and-nodejs-for-scalable-apps": {
        title: "Intégration pratique de l'IA : connecter les LLM à votre stack existant",
        excerpt:
          "Un regard concret sur l'intégration des grands modèles de langage aux bases de données, API et outils internes sans perturber les opérations.",
        category: "IA Appliquée",
        readTime: "6 min de lecture",
        publishedDate: "10 mars 2026",
      },
      "how-cloud-deployment-improves-business-performance": {
        title: "Comment le déploiement cloud améliore la performance de l'entreprise",
        excerpt:
          "Apprenez comment la migration vers des plateformes cloud élastiques réduit la latence, optimise les coûts serveur et vise 99,99 % de disponibilité.",
        category: "Solutions Cloud",
        readTime: "5 min de lecture",
        publishedDate: "05 mars 2026",
      },
      "best-practices-for-secure-web-application-development": {
        title: "Bonnes pratiques pour le développement d'applications web sécurisées",
        excerpt:
          "De l'analyse automatisée des vulnérabilités et l'authentification par jetons aux politiques CORS strictes, appliquez une défense en profondeur sur tout votre stack.",
        category: "Sécurité Web",
        readTime: "7 min de lecture",
        publishedDate: "01 mars 2026",
      },
      "devops-and-cicd-speeding-up-your-software-delivery": {
        title: "DevOps & CI/CD : accélérer la livraison de vos logiciels",
        excerpt:
          "Découvrez comment les pipelines de tests automatisés, le développement trunk-based et les déploiements conteneurisés éliminent les goulots d'étranglement.",
        category: "DevOps & CI/CD",
        readTime: "5 min de lecture",
        publishedDate: "25 fév. 2026",
      },
      "common-mistakes-businesses-make-in-it-projects": {
        title: "Erreurs courantes des entreprises dans les projets IT",
        excerpt:
          "Évitez les pièges coûteux des projets logiciels — de la dérive du périmètre aux spécifications floues en passant par une QA insuffisante.",
        category: "Conseil IT",
        readTime: "6 min de lecture",
        publishedDate: "20 fév. 2026",
      },
      "staff-augmentation-vs-outsourcing": {
        title: "Renforcement d'équipes vs Externalisation : quel modèle choisir ?",
        excerpt:
          "Comparez le renforcement d'équipes IT et l'externalisation de projets en termes de contrôle, propriété intellectuelle, rapidité et charge de gestion.",
        category: "Renforcement d'équipes",
        readTime: "6 min de lecture",
        publishedDate: "28 mars 2026",
      },
      "cost-of-hiring-developers-india": {
        title: "Combien coûte réellement le recrutement de développeurs en Inde",
        excerpt:
          "Analyse transparente des tarifs mensuels, coûts cachés, chevauchement horaire et coût total lors du recrutement d'équipes dédiées en Inde.",
        category: "Renforcement d'équipes",
        readTime: "7 min de lecture",
        publishedDate: "27 mars 2026",
      },
      "amadeus-vs-galileo": {
        title: "Amadeus vs Galileo : quel GDS choisir pour votre portail voyage ?",
        excerpt:
          "Comparez les API Amadeus et Travelport Galileo : recherche tarifaire, PNR, couverture régionale, certification et architecture de portail.",
        category: "Technologie du voyage",
        readTime: "7 min de lecture",
        publishedDate: "26 mars 2026",
      },
      "gds-integration-checklist": {
        title: "Checklist d'intégration GDS : des contrats à la certification",
        excerpt:
          "Liste de contrôle technique et commerciale couvrant l'approvisionnement PCC, la mise en cache, l'émission PNR, les remboursements et la certification.",
        category: "Technologie du voyage",
        readTime: "6 min de lecture",
        publishedDate: "25 mars 2026",
      },
      "how-flight-booking-engines-work": {
        title: "Comment fonctionnent les moteurs de réservation de vols de bout en bout",
        excerpt:
          "Au cœur des moteurs B2B et B2C : agrégation de recherche, règles de marge, paiement/portefeuille, création de PNR et émission de billets.",
        category: "Technologie du voyage",
        readTime: "7 min de lecture",
        publishedDate: "24 mars 2026",
      },
      "towing-dispatch-efficiency": {
        title: "Comment les entreprises de remorquage réduisent le temps d'intervention",
        excerpt:
          "Améliorations concrètes du dispatch, de l'application chauffeur et du GPS pour réduire le délai d'attelage et supprimer les goulots radio.",
        category: "Produits - Remorquage",
        readTime: "5 min de lecture",
        publishedDate: "23 mars 2026",
      },
      "ppe-detection-accuracy": {
        title: "Précision de détection EPI : caméras, angles et alertes",
        excerpt:
          "Ce qui détermine la fiabilité réelle de la détection EPI par vision par ordinateur : placement caméra, éclairage, GPU edge et filtrage d'alertes.",
        category: "IA Santé, Sécurité & Environnement",
        readTime: "6 min de lecture",
        publishedDate: "22 mars 2026",
      },
      "ehs-software-buying-guide": {
        title: "Guide d'achat logiciel HSE pour dirigeants d'usines et de chantiers",
        excerpt:
          "Comment évaluer les plateformes HSE industrielles et BTP : inspections hors ligne, permis/LOTO, suivi CAPA et IA vision.",
        category: "IA Santé, Sécurité & Environnement",
        readTime: "6 min de lecture",
        publishedDate: "21 mars 2026",
      },
      "construction-material-wastage": {
        title: "Réduire le gaspillage de matériaux BTP grâce au suivi de chantier",
        excerpt:
          "Comment les entrepreneurs évitent les achats en double, les pertes entre dépôt et chantier et les dépassements BOQ par réception mobile.",
        category: "Gestion des matériaux",
        readTime: "6 min de lecture",
        publishedDate: "20 mars 2026",
      },
      "bom-material-planning": {
        title: "Planification des nomenclatures (BOM) sans chaos Excel",
        excerpt:
          "Passez des feuilles MRP fragiles au calcul multi-niveaux en temps réel, seuils de sécurité, traçabilité des lots et synchronisation ERP.",
        category: "Gestion des matériaux",
        readTime: "6 min de lecture",
        publishedDate: "19 mars 2026",
      },
      "private-llm-vs-public-ai": {
        title: "LLM privé vs outils d'IA publics pour l'entreprise",
        excerpt:
          "Quand les chats publics exposent votre PI et conformité — et comment les LLM privés sur VPC ou sur site garantissent permissions et traçabilité.",
        category: "IA Appliquée",
        readTime: "6 min de lecture",
        publishedDate: "18 mars 2026",
      },
      "flutter-vs-react-native-vs-native": {
        title: "Flutter vs React Native vs Natif : choisir votre stack mobile",
        excerpt:
          "Comparaison d'ingénierie entre Flutter, React Native et iOS/Android natif sur la cohérence UI, la synchro hors ligne et la vélocité.",
        category: "Ingénierie Mobile",
        readTime: "7 min de lecture",
        publishedDate: "17 mars 2026",
      },
    },
  },
  es: {
    broadsheet: {
      kicker: "Análisis e Investigación",
      headingLine1: "Perspectiva de ingeniería",
      headingLine2: "para líderes.",
      subtitle:
        "Informes ejecutivos prácticos sobre software a medida, IA aplicada, rendimiento cloud, seguridad y estrategia de entrega.",
      exploreCta: "Explorar informes",
      publishedSuffix: "Informes publicados",
      allTopic: "Todos",
      briefingSingular: "Informe",
      briefingPlural: "Informes",
      readBriefing: "Leer informe",
    },
    detail: {
      backToInsights: "Análisis",
      publishedLabel: "Publicado",
      readingTimeLabel: "Tiempo de lectura",
      executiveSummary: "Resumen ejecutivo",
      copyQuote: "Copiar esta cita",
      quoteCopied: "Cita copiada",
      topicsLabel: "Temas",
      nextBriefing: "Siguiente informe",
      writtenBy: "Escrito por",
      authorBio:
        "Especializados en arquitectura de software a medida, sistemas distribuidos, ingeniería full-stack empresarial y plataformas cloud.",
      upNext: "Siguiente",
      readNext: "Leer siguiente",
      ctaKicker: "Revisión de arquitectura",
      ctaTitle: "¿Necesitas una revisión de arquitectura para tu software?",
      ctaText:
        "Mejora la escalabilidad, el rendimiento y la mantenibilidad de tu sistema con una revisión de nuestros arquitectos senior.",
      ctaPrimary: "Consultar con arquitectos",
      ctaSecondary: "Explorar servicios",
    },
    sidebar: {
      finished: "Finalizado",
      minLeftSuffix: "min restantes",
      reading: "Leyendo",
      minReadSuffix: "min de lectura",
      onThisPage: "En esta página",
      shareArticle: "Compartir artículo",
      copyLink: "Copiar enlace",
      copied: "Copiado",
      recentInsights: "Informes recientes",
      viewAll: "Ver todo",
      exploreTopics: "Explorar temas",
    },
    items: {
      "why-your-business-needs-a-custom-web-application-in-2026": {
        title: "Por qué tu empresa necesita una aplicación web a medida en 2026",
        excerpt:
          "Descubre por qué el software estándar se queda corto y cómo las aplicaciones a medida ofrecen flujos propios, mayor rendimiento y escalabilidad a largo plazo.",
        category: "Aplicación Web a Medida",
        readTime: "5 min de lectura",
        publishedDate: "15 mar 2026",
      },
      "top-7-benefits-of-using-react-and-nodejs-for-scalable-apps": {
        title: "Integración práctica de IA: conectar LLM a tu stack actual",
        excerpt:
          "Una guía práctica para integrar modelos de lenguaje en bases de datos, API y herramientas internas sin interrumpir la operación.",
        category: "IA Aplicada",
        readTime: "6 min de lectura",
        publishedDate: "10 mar 2026",
      },
      "how-cloud-deployment-improves-business-performance": {
        title: "Cómo el despliegue en la nube mejora el rendimiento empresarial",
        excerpt:
          "Aprende cómo migrar infraestructura a plataformas cloud elásticas reduce la latencia, optimiza costes y alcanza un 99,99 % de disponibilidad.",
        category: "Soluciones Cloud",
        readTime: "5 min de lectura",
        publishedDate: "05 mar 2026",
      },
      "best-practices-for-secure-web-application-development": {
        title: "Mejores prácticas para el desarrollo seguro de aplicaciones web",
        excerpt:
          "Desde el escaneo automatizado de vulnerabilidades y autenticación por tokens hasta políticas CORS estrictas, implementa defensa en profundidad en todo tu stack.",
        category: "Seguridad Web",
        readTime: "7 min de lectura",
        publishedDate: "01 mar 2026",
      },
      "devops-and-cicd-speeding-up-your-software-delivery": {
        title: "DevOps y CI/CD: acelerando la entrega de tu software",
        excerpt:
          "Descubre cómo los pipelines de pruebas automatizadas, el desarrollo trunk-based y los despliegues en contenedores eliminan cuellos de botella.",
        category: "DevOps y CI/CD",
        readTime: "5 min de lectura",
        publishedDate: "25 feb 2026",
      },
      "common-mistakes-businesses-make-in-it-projects": {
        title: "Errores comunes de las empresas en proyectos de TI",
        excerpt:
          "Evita errores costosos en proyectos de software — desde la expansión del alcance y especificaciones vagas hasta QA insuficiente.",
        category: "Consultoría TI",
        readTime: "6 min de lectura",
        publishedDate: "20 feb 2026",
      },
      "staff-augmentation-vs-outsourcing": {
        title: "Ampliación de equipos vs Outsourcing: ¿qué modelo encaja mejor?",
        excerpt:
          "Compara la ampliación de equipos de TI y la externalización en control técnico, propiedad intelectual, velocidad y gestión diaria.",
        category: "Ampliación de equipos",
        readTime: "6 min de lectura",
        publishedDate: "28 mar 2026",
      },
      "cost-of-hiring-developers-india": {
        title: "Cuánto cuesta realmente contratar desarrolladores en la India",
        excerpt:
          "Desglose transparente de tarifas mensuales, costes ocultos, solapamiento horario y coste total al contratar desarrolladores dedicados.",
        category: "Ampliación de equipos",
        readTime: "7 min de lectura",
        publishedDate: "27 mar 2026",
      },
      "amadeus-vs-galileo": {
        title: "Amadeus vs Galileo: ¿qué GDS se adapta mejor a tu portal de viajes?",
        excerpt:
          "Compara las API de Amadeus y Travelport Galileo en búsqueda de tarifas, emisión PNR, cobertura regional y certificación.",
        category: "Tecnología de viajes",
        readTime: "7 min de lectura",
        publishedDate: "26 mar 2026",
      },
      "gds-integration-checklist": {
        title: "Checklist de integración GDS: de los contratos a la certificación",
        excerpt:
          "Lista técnica y comercial paso a paso sobre provisión de PCC, caché, emisión PNR, reembolsos y certificación oficial GDS.",
        category: "Tecnología de viajes",
        readTime: "6 min de lectura",
        publishedDate: "25 mar 2026",
      },
      "how-flight-booking-engines-work": {
        title: "Cómo funcionan los motores de reserva de vuelos de principio a fin",
        excerpt:
          "Dentro de la arquitectura B2B y B2C: agregación paralela, reglas de margen, billeteras/pagos, creación de PNR y emisión electrónica.",
        category: "Tecnología de viajes",
        readTime: "7 min de lectura",
        publishedDate: "24 mar 2026",
      },
      "towing-dispatch-efficiency": {
        title: "Cómo las empresas de grúas reducen el tiempo de despacho",
        excerpt:
          "Mejoras prácticas en despacho, app del conductor y flujo GPS que reducen tiempos de respuesta y eliminan cuellos de radio.",
        category: "Productos - Grúas",
        readTime: "5 min de lectura",
        publishedDate: "23 mar 2026",
      },
      "ppe-detection-accuracy": {
        title: "Precisión en detección de EPP: cámaras, ángulos y alertas",
        excerpt:
          "Qué determina la precisión real en visión artificial para EPP: ubicación de cámaras, iluminación, GPU en borde y ajuste de alertas.",
        category: "IA de Seguridad y EHS",
        readTime: "6 min de lectura",
        publishedDate: "22 mar 2026",
      },
      "ehs-software-buying-guide": {
        title: "Guía de compra de software EHS para líderes de planta y obra",
        excerpt:
          "Cómo evaluar plataformas EHS industriales y de construcción: inspecciones sin conexión, permisos LOTO, cierre CAPA e IA visual.",
        category: "IA de Seguridad y EHS",
        readTime: "6 min de lectura",
        publishedDate: "21 mar 2026",
      },
      "construction-material-wastage": {
        title: "Cómo reducir el desperdicio de material en obra con control móvil",
        excerpt:
          "Cómo evitan los contratistas compras duplicadas, mermas entre patio y obra y sobrecostes BOQ con recepciones móviles.",
        category: "Gestión de materiales",
        readTime: "6 min de lectura",
        publishedDate: "20 mar 2026",
      },
      "bom-material-planning": {
        title: "Planificación de materiales BOM sin el caos de hojas de cálculo",
        excerpt:
          "Pasa de hojas MRP frágiles a planificación multinivel en tiempo real, stock de seguridad, trazabilidad por lote y sincronización ERP.",
        category: "Gestión de materiales",
        readTime: "6 min de lectura",
        publishedDate: "19 mar 2026",
      },
      "private-llm-vs-public-ai": {
        title: "LLM privado vs herramientas públicas de IA para empresas",
        excerpt:
          "Cuándo los chats públicos generan riesgo de PI y cumplimiento — y cómo los LLM privados en VPC o local garantizan permisos y auditoría.",
        category: "IA Aplicada",
        readTime: "6 min de lectura",
        publishedDate: "18 mar 2026",
      },
      "flutter-vs-react-native-vs-native": {
        title: "Flutter vs React Native vs Nativo: elegir tu stack móvil",
        excerpt:
          "Comparativa de ingeniería entre Flutter, React Native y desarrollo nativo iOS/Android en UI, sincronización offline y API de hardware.",
        category: "Ingeniería Móvil",
        readTime: "7 min de lectura",
        publishedDate: "17 mar 2026",
      },
    },
  },
  ar: {
    broadsheet: {
      kicker: "الرؤى والأبحاث",
      headingLine1: "رؤية هندسية",
      headingLine2: "للقادة.",
      subtitle:
        "ملخصات تنفيذية عملية حول البرمجيات المخصصة، والذكاء الاصطناعي التطبيقي، وأداء السحابة، والأمن، واستراتيجية التسليم.",
      exploreCta: "استكشف الملخصات",
      publishedSuffix: "ملخصات منشورة",
      allTopic: "الكل",
      briefingSingular: "ملخص",
      briefingPlural: "ملخصات",
      readBriefing: "اقرأ الملخص",
    },
    detail: {
      backToInsights: "الرؤى",
      publishedLabel: "تاريخ النشر",
      readingTimeLabel: "وقت القراءة",
      executiveSummary: "الملخص التنفيذي",
      copyQuote: "نسخ هذا الاقتباس",
      quoteCopied: "تم نسخ الاقتباس",
      topicsLabel: "الموضوعات",
      nextBriefing: "الملخص التالي",
      writtenBy: "بقلم",
      authorBio:
        "متخصصون في هندسة البرمجيات المخصصة، والأنظمة الموزعة، وهندسة Full-Stack المؤسسية، والمنصات السحابية.",
      upNext: "التالي",
      readNext: "اقرأ التالي",
      ctaKicker: "مراجعة معمارية",
      ctaTitle: "هل تحتاج إلى مراجعة معمارية لبرمجياتك؟",
      ctaText:
        "حسّن قابلية التوسع والأداء وسهولة الصيانة لنظامك من خلال مراجعة مع مهندسينا المعماريين الخبراء.",
      ctaPrimary: "استشر مهندسينا",
      ctaSecondary: "استكشف الخدمات",
    },
    sidebar: {
      finished: "مكتمل",
      minLeftSuffix: "دقائق متبقية",
      reading: "قيد القراءة",
      minReadSuffix: "دقائق قراءة",
      onThisPage: "في هذه الصفحة",
      shareArticle: "شارك هذا المقال",
      copyLink: "نسخ الرابط",
      copied: "تم النسخ",
      recentInsights: "أحدث الملخصات",
      viewAll: "عرض الكل",
      exploreTopics: "استكشف الموضوعات",
    },
    items: {
      "why-your-business-needs-a-custom-web-application-in-2026": {
        title: "لماذا يحتاج عملك إلى تطبيق ويب مخصص في عام 2026",
        excerpt:
          "اكتشف لماذا تقصر البرمجيات الجاهزة وكيف توفر تطبيقات الويب المخصصة مسارات عمل مصممة خصيصاً، وأداءً فائقاً، وقابلية توسع طويلة المدى.",
        category: "تطبيقات الويب المخصصة",
        readTime: "5 دقائق قراءة",
        publishedDate: "15 مارس 2026",
      },
      "top-7-benefits-of-using-react-and-nodejs-for-scalable-apps": {
        title: "التكامل العملي للذكاء الاصطناعي: ربط نماذج LLM ببنيتك الحالية",
        excerpt:
          "نظرة عملية على دمج النماذج اللغوية الكبيرة مع قواعد البيانات وواجهات API والأدوات الداخلية دون تعطيل العمليات الأساسية.",
        category: "الذكاء الاصطناعي التطبيقي",
        readTime: "6 دقائق قراءة",
        publishedDate: "10 مارس 2026",
      },
      "how-cloud-deployment-improves-business-performance": {
        title: "كيف يحسّن النشر السحابي أداء الأعمال",
        excerpt:
          "تعرّف على كيف يقلل نقل البنية التحتية إلى منصات سحابية مرنة زمن الاستجابة، ويحسن تكاليف الخوادم، ويحقق توافراً بنسبة 99.99%.",
        category: "الحلول السحابية",
        readTime: "5 دقائق قراءة",
        publishedDate: "05 مارس 2026",
      },
      "best-practices-for-secure-web-application-development": {
        title: "أفضل الممارسات لتطوير تطبيقات ويب آمنة",
        excerpt:
          "من الفحص الآلي لثغرات الاعتماديات والمصادقة القوية بالرموز إلى سياسات CORS الصارمة، طبّق الدفاع متعدد الطبقات عبر بنيتك البرمجية.",
        category: "أمان الويب",
        readTime: "7 دقائق قراءة",
        publishedDate: "01 مارس 2026",
      },
      "devops-and-cicd-speeding-up-your-software-delivery": {
        title: "DevOps و CI/CD: تسريع تسليم برمجياتك",
        excerpt:
          "اكتشف كيف تقضي خطوط الاختبار الآلية والتطوير القائم على الجذع والنشر بالحاويات على اختناقات الإطلاق وتسرّع وتيرة التطوير.",
        category: "DevOps و CI/CD",
        readTime: "5 دقائق قراءة",
        publishedDate: "25 فبراير 2026",
      },
      "common-mistakes-businesses-make-in-it-projects": {
        title: "أخطاء شائعة تقع فيها الشركات في مشاريع تقنية المعلومات",
        excerpt:
          "تجنب المزالق المكلفة في مشاريع تطوير البرمجيات — من توسع النطاق والمواصفات الغامضة إلى ضعف ضمان الجودة وتأخر التخطيط المعماري.",
        category: "استشارات تقنية المعلومات",
        readTime: "6 دقائق قراءة",
        publishedDate: "20 فبراير 2026",
      },
      "staff-augmentation-vs-outsourcing": {
        title: "تعزيز الكوادر التقنية مقابل الاستعانة بمصادر خارجية: أي نموذج يناسبك؟",
        excerpt:
          "قارن بين تعزيز الفرق الهندسية وإسناد المشاريع الكاملة من حيث التحكم، وملكية الشفرة البرمجية، وسرعة التسليم، والإدارة.",
        category: "تعزيز الكوادر التقنية",
        readTime: "6 دقائق قراءة",
        publishedDate: "28 مارس 2026",
      },
      "cost-of-hiring-developers-india": {
        title: "التكلفة الحقيقية لتوظيف المطورين في الهند",
        excerpt:
          "تفصيل شفاف للتكاليف الشهرية، والمصاريف الخفية، وتداخل المناطق الزمنية، وإجمالي تكلفة الملكية عند بناء فرق تطوير متخصصة.",
        category: "تعزيز الكوادر التقنية",
        readTime: "7 دقائق قراءة",
        publishedDate: "27 مارس 2026",
      },
      "amadeus-vs-galileo": {
        title: "Amadeus مقابل Galileo: أي نظام GDS يناسب بوابة السفر الخاصة بك؟",
        excerpt:
          "قارن بين واجهات Amadeus و Travelport Galileo في البحث عن الأسعار، وإدارة حجوزات PNR، وتغطية الطيران الإقليمية، والاعتماد.",
        category: "تقنيات السفر",
        readTime: "7 دقائق قراءة",
        publishedDate: "26 مارس 2026",
      },
      "gds-integration-checklist": {
        title: "قائمة التحقق لتكامل GDS: من العقود إلى الاعتماد",
        excerpt:
          "قائمة جاهزية تقنية وتجارية خطوة بخطوة تغطي تهيئة PCC، والتخزين المؤقت، وإصدار تذاكر PNR، والاسترداد، واعتماد GDS.",
        category: "تقنيات السفر",
        readTime: "6 دقائق قراءة",
        publishedDate: "25 مارس 2026",
      },
      "how-flight-booking-engines-work": {
        title: "كيف تعمل محركات حجز الطيران من البداية إلى النهاية",
        excerpt:
          "داخل بنية محركات حجز الطيران للشركات والأفراد: تجميع البحث المتوازي، وقواعد الهامش، والمحافظ والمدفوعات، وإصدار التذاكر.",
        category: "تقنيات السفر",
        readTime: "7 دقائق قراءة",
        publishedDate: "24 مارس 2026",
      },
      "towing-dispatch-efficiency": {
        title: "كيف تقلل شركات السحب والإنقاذ وقت الإرسال والتوجيه",
        excerpt:
          "تحسينات عملية في التوجيه، وتطبيق السائق، وتدفقات GPS لتقليص زمن الوصول وإزالة اختناقات الاتصال اللاسلكي.",
        category: "المنتجات - إدارة السحب",
        readTime: "5 دقائق قراءة",
        publishedDate: "23 مارس 2026",
      },
      "ppe-detection-accuracy": {
        title: "دقة اكتشاف معدات السلامة (PPE): الكاميرات والزوايا والتنبيهات",
        excerpt:
          "العوامل المؤثرة في دقة الرؤية الحاسوبية لمعدات الحماية الشخصية — مواقع الكاميرات، والإضاءة، والمعالجة الطرفية، وضبط التنبيهات.",
        category: "الذكاء الاصطناعي للسلامة والبيئة",
        readTime: "6 دقائق قراءة",
        publishedDate: "22 مارس 2026",
      },
      "ehs-software-buying-guide": {
        title: "دليل شراء برمجيات السلامة والبيئة (EHS) لقادة المصانع والمواقع",
        excerpt:
          "كيفية تقييم منصات السلامة المهنية للمصانع ومشاريع الإنشاءات — الفحص دون إنترنت، وتصاريح العمل، وإغلاق الإجراءات التصحيحية.",
        category: "الذكاء الاصطناعي للسلامة والبيئة",
        readTime: "6 دقائق قراءة",
        publishedDate: "21 مارس 2026",
      },
      "construction-material-wastage": {
        title: "تقليل هدر مواد البناء عبر التتبع الميداني في المواقع",
        excerpt:
          "كيف توقف شركات المقاولات المشتريات المكررة، والفاقد بين المستودع والموقع، وتجاوزات جداول الكميات عبر سندات الاستلام المحمولة.",
        category: "إدارة المواد",
        readTime: "6 دقائق قراءة",
        publishedDate: "20 مارس 2026",
      },
      "bom-material-planning": {
        title: "تخطيط قوائم المواد (BOM) دون فوضى جداول البيانات",
        excerpt:
          "انتقل من جداول Excel الهشة إلى التخطيط متعدد المستويات بالزمن الحقيقي، وتنبيهات مخزون الأمان، وتتبع التشغيلات، وتكامل ERP.",
        category: "إدارة المواد",
        readTime: "6 دقائق قراءة",
        publishedDate: "19 مارس 2026",
      },
      "private-llm-vs-public-ai": {
        title: "النماذج اللغوية الخاصة مقابل أدوات الذكاء الاصطناعي العامة للمؤسسات",
        excerpt:
          "متى تشكّل أدوات الدردشة العامة خطراً على الملكية الفكرية والامتثال — وكيف تحل النماذج الخاصة الصلاحيات والمراجعة.",
        category: "الذكاء الاصطناعي التطبيقي",
        readTime: "6 دقائق قراءة",
        publishedDate: "18 مارس 2026",
      },
      "flutter-vs-react-native-vs-native": {
        title: "Flutter مقابل React Native مقابل البرمجة الأصيلة: اختيار بنية تطبيقات الجوال",
        excerpt:
          "مقارنة هندسية شاملة بين Flutter و React Native وتطوير iOS/Android الأصيل في تناسق الواجهة والعمل دون إنترنت والأداء.",
        category: "هندسة تطبيقات الجوال",
        readTime: "7 دقائق قراءة",
        publishedDate: "17 مارس 2026",
      },
    },
  },
};
