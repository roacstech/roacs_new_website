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
    },
  },
};
