import type { Locale } from "@/lib/i18n";

export interface LocalizedBlogPostMeta {
  category: string;
  title: string;
  excerpt: string;
  readTime: string;
  date: string;
}

export interface BlogsPageTranslations {
  heroSlides: { title: string; description: string }[];
  magazine: {
    eyebrow: string;
    heading: string;
    articlesLabel: string;
    readArticle: string;
  };
  articleView: {
    backToBlog: string;
    keyTakeaways: string;
    discussCta: string;
    prevArticle: string;
    nextArticle: string;
  };
  posts: Record<string, LocalizedBlogPostMeta>;
}

export const BLOGS_PAGE_TRANSLATIONS: Record<Locale, BlogsPageTranslations> = {
  en: {
    heroSlides: [
      { title: "Applied AI", description: "Private RAG & Enterprise LLMs" },
      { title: "Edge Vision", description: "Real-Time PPE & Safety AI" },
      { title: "Cloud Native", description: "Kubernetes & CI/CD Pipelines" },
      { title: "Custom SaaS", description: "Multi-Tenant Web Platforms" },
      { title: "Web Security", description: "Zero-Trust & OWASP Practices" },
      { title: "E-Governance", description: "Modern Citizen Portals" },
      { title: "Smart Logistics", description: "IoT Fleet & Supply Systems" },
    ],
    magazine: {
      eyebrow: "Journal",
      heading: "Latest from engineering.",
      articlesLabel: "articles",
      readArticle: "Read article",
    },
    articleView: {
      backToBlog: "Back to Engineering Blog",
      keyTakeaways: "Key Takeaways",
      discussCta: "Discuss this architecture",
      prevArticle: "Previous Article",
      nextArticle: "Next Article",
    },
    posts: {
      "private-enterprise-rag-copilot-architecture": {
        category: "Applied AI",
        title: "Building a Private Enterprise RAG Copilot: Architecture, Chunking & RBAC",
        excerpt:
          "How to design a private retrieval-augmented assistant that respects document permissions, avoids hallucinations, and cites verified internal sources.",
        readTime: "7 min read",
        date: "Dec 2026",
      },
      "real-time-ai-ppe-detection-at-the-edge": {
        category: "Edge Vision",
        title: "Real-Time AI PPE Detection at the Edge: Latency, RTSP & Alert Pipelines",
        excerpt:
          "Practical engineering lessons from running helmet, vest, and restricted-zone detection on plant-floor RTSP cameras under 45ms.",
        readTime: "6 min read",
        date: "Dec 2026",
      },
      "production-cicd-pipeline-kubernetes-github-actions": {
        category: "Cloud Native",
        title: "A Production CI/CD Pipeline Checklist with Kubernetes & GitHub Actions",
        excerpt:
          "From multi-stage Docker builds and security scanning to zero-downtime ArgoCD rollouts and instant rollback safety.",
        readTime: "8 min read",
        date: "Nov 2026",
      },
      "multi-tenant-saas-database-patterns": {
        category: "Custom SaaS",
        title: "Multi-Tenant SaaS Database Patterns: Shared Schema vs. Schema-per-Tenant",
        excerpt:
          "Choosing the right tenant isolation model in PostgreSQL with Row-Level Security, connection pooling, and clean migrations.",
        readTime: "7 min read",
        date: "Nov 2026",
      },
      "zero-trust-owasp-checklist-nextjs": {
        category: "Web Security",
        title: "Zero-Trust & OWASP Top 10 Checklist for Modern Next.js Applications",
        excerpt:
          "Hardening server actions, API routes, session cookies, CSP headers, and RBAC checks for production web platforms.",
        readTime: "6 min read",
        date: "Oct 2026",
      },
      "modernizing-citizen-portals-e-governance": {
        category: "E-Governance",
        title: "Modernizing Citizen Portals: Architecture Basics for E-Governance Platforms",
        excerpt:
          "Designing accessible, high-uptime public-sector portals with digital identity verification, audit trails, and bilingual support.",
        readTime: "6 min read",
        date: "Oct 2026",
      },
      "real-time-fleet-supply-chain-dashboards-iot": {
        category: "Smart Logistics",
        title: "Real-Time Fleet & Supply Chain Dashboards: From IoT Telemetry to UI",
        excerpt:
          "Streaming GPS and sensor telemetry cleanly into responsive operations dashboards without overwhelming the browser.",
        readTime: "5 min read",
        date: "Sep 2026",
      },
    },
  },

  fr: {
    heroSlides: [
      { title: "IA Appliquée", description: "RAG Privé & LLM d'Entreprise" },
      { title: "Vision Edge", description: "Détection EPI & Sécurité IA" },
      { title: "Cloud Native", description: "Kubernetes & Pipelines CI/CD" },
      { title: "SaaS Sur Mesure", description: "Plateformes Multi-Locataires" },
      { title: "Sécurité Web", description: "Zero-Trust & Bonnes Pratiques OWASP" },
      { title: "E-Gouvernance", description: "Portails Citoyens Modernes" },
      { title: "Logistique Smart", description: "Flottes IoT & Supply Chain" },
    ],
    magazine: {
      eyebrow: "Journal",
      heading: "Derniers articles d'ingénierie.",
      articlesLabel: "articles",
      readArticle: "Lire l'article",
    },
    articleView: {
      backToBlog: "Retour au Blog Ingénierie",
      keyTakeaways: "Points Clés",
      discussCta: "Discuter de cette architecture",
      prevArticle: "Article Précédent",
      nextArticle: "Article Suivant",
    },
    posts: {
      "private-enterprise-rag-copilot-architecture": {
        category: "IA Appliquée",
        title: "Concevoir un Copilote RAG Privé : Architecture, Découpage & RBAC",
        excerpt:
          "Comment bâtir un assistant documentaire privé qui respecte les droits d'accès, évite les hallucinations et cite des sources vérifiées.",
        readTime: "7 min de lecture",
        date: "Déc 2026",
      },
      "real-time-ai-ppe-detection-at-the-edge": {
        category: "Vision Edge",
        title: "Détection IA des EPI en Edge : Latence, Flux RTSP & Alertes",
        excerpt:
          "Retours d'expérience pour détecter casques, gilets et zones interdites sous 45 ms sur les caméras d'usine.",
        readTime: "6 min de lecture",
        date: "Déc 2026",
      },
      "production-cicd-pipeline-kubernetes-github-actions": {
        category: "Cloud Native",
        title: "Checklist CI/CD de Production avec Kubernetes & GitHub Actions",
        excerpt:
          "Des builds Docker multi-étapes et scans de sécurité jusqu'au déploiement sans coupure via ArgoCD.",
        readTime: "8 min de lecture",
        date: "Nov 2026",
      },
      "multi-tenant-saas-database-patterns": {
        category: "SaaS Sur Mesure",
        title: "Bases SaaS Multi-Locataires : Schéma Partagé vs Schéma Dédié",
        excerpt:
          "Choisir le bon modèle d'isolation sous PostgreSQL avec Row-Level Security, pooling et migrations propres.",
        readTime: "7 min de lecture",
        date: "Nov 2026",
      },
      "zero-trust-owasp-checklist-nextjs": {
        category: "Sécurité Web",
        title: "Checklist Zero-Trust & OWASP Top 10 pour Next.js",
        excerpt:
          "Durcissement des server actions, routes API, cookies de session, en-têtes CSP et contrôles RBAC.",
        readTime: "6 min de lecture",
        date: "Oct 2026",
      },
      "modernizing-citizen-portals-e-governance": {
        category: "E-Gouvernance",
        title: "Moderniser les Portails Citoyens : Bases d'Architecture E-Gouv",
        excerpt:
          "Concevoir des services publics accessibles et résilients avec identité numérique et pistes d'audit.",
        readTime: "6 min de lecture",
        date: "Oct 2026",
      },
      "real-time-fleet-supply-chain-dashboards-iot": {
        category: "Logistique Smart",
        title: "Tableaux de Bord Flotte & Supply Chain : De l'IoT à l'UI",
        excerpt:
          "Diffuser la télémétrie GPS et capteurs en temps réel sans saturer le navigateur.",
        readTime: "5 min de lecture",
        date: "Sep 2026",
      },
    },
  },

  es: {
    heroSlides: [
      { title: "IA Aplicada", description: "RAG Privado y LLM Empresariales" },
      { title: "Visión Edge", description: "IA de EPP y Seguridad en Vivo" },
      { title: "Cloud Native", description: "Kubernetes y Pipelines CI/CD" },
      { title: "SaaS a Medida", description: "Plataformas Multi-Inquilino" },
      { title: "Seguridad Web", description: "Zero-Trust y Prácticas OWASP" },
      { title: "E-Gobierno", description: "Portales Ciudadanos Modernos" },
      { title: "Logística Smart", description: "Flotas IoT y Cadena de Suministro" },
    ],
    magazine: {
      eyebrow: "Diario",
      heading: "Lo último en ingeniería.",
      articlesLabel: "artículos",
      readArticle: "Leer artículo",
    },
    articleView: {
      backToBlog: "Volver al Blog de Ingeniería",
      keyTakeaways: "Puntos Clave",
      discussCta: "Hablar sobre esta arquitectura",
      prevArticle: "Artículo Anterior",
      nextArticle: "Siguiente Artículo",
    },
    posts: {
      "private-enterprise-rag-copilot-architecture": {
        category: "IA Aplicada",
        title: "Copiloto RAG Empresarial Privado: Arquitectura, Chunking y RBAC",
        excerpt:
          "Cómo diseñar un asistente privado que respete permisos de documentos, evite alucinaciones y cite fuentes verificadas.",
        readTime: "7 min lectura",
        date: "Dic 2026",
      },
      "real-time-ai-ppe-detection-at-the-edge": {
        category: "Visión Edge",
        title: "Detección de EPP con IA en el Borde: Latencia, RTSP y Alertas",
        excerpt:
          "Lecciones prácticas para detectar cascos, chalecos y zonas restringidas en cámaras RTSP por debajo de 45 ms.",
        readTime: "6 min lectura",
        date: "Dic 2026",
      },
      "production-cicd-pipeline-kubernetes-github-actions": {
        category: "Cloud Native",
        title: "Checklist CI/CD de Producción con Kubernetes y GitHub Actions",
        excerpt:
          "Desde builds Docker multi-etapa y escaneos de seguridad hasta despliegues sin caídas con ArgoCD.",
        readTime: "8 min lectura",
        date: "Nov 2026",
      },
      "multi-tenant-saas-database-patterns": {
        category: "SaaS a Medida",
        title: "Patrones de Base de Datos SaaS Multi-Inquilino en PostgreSQL",
        excerpt:
          "Elegir entre esquema compartido o por inquilino con Row-Level Security, pooling y migraciones limpias.",
        readTime: "7 min lectura",
        date: "Nov 2026",
      },
      "zero-trust-owasp-checklist-nextjs": {
        category: "Seguridad Web",
        title: "Checklist Zero-Trust y OWASP Top 10 para Aplicaciones Next.js",
        excerpt:
          "Endurecimiento de server actions, rutas API, cookies de sesión, cabeceras CSP y controles RBAC.",
        readTime: "6 min lectura",
        date: "Oct 2026",
      },
      "modernizing-citizen-portals-e-governance": {
        category: "E-Gobierno",
        title: "Modernización de Portales Ciudadanos: Bases de E-Gobierno",
        excerpt:
          "Diseño de portales públicos accesibles y resilientes con identidad digital y trazabilidad.",
        readTime: "6 min lectura",
        date: "Oct 2026",
      },
      "real-time-fleet-supply-chain-dashboards-iot": {
        category: "Logística Smart",
        title: "Paneles de Flota y Suministro en Tiempo Real: De IoT a UI",
        excerpt:
          "Transmitir telemetría GPS y sensores hacia paneles operativos fluidos sin saturar el navegador.",
        readTime: "5 min lectura",
        date: "Sep 2026",
      },
    },
  },

  ar: {
    heroSlides: [
      { title: "الذكاء التطبيقي", description: "أنظمة RAG الخاصة و LLM للمؤسسات" },
      { title: "الرؤية على الحافة", description: "كشف معدات السلامة بالذكاء الاصطناعي" },
      { title: "السحابة الحديثة", description: "Kubernetes وخطوط CI/CD" },
      { title: "منصات SaaS", description: "منصات ويب متعددة المستأجرين" },
      { title: "أمان الويب", description: "Zero-Trust ومعايير OWASP" },
      { title: "الحكومة الرقمية", description: "بوابات خدمات المواطنين الحديثة" },
      { title: "اللوجستيات الذكية", description: "إدارة الأسطول وسلاسل الإمداد" },
    ],
    magazine: {
      eyebrow: "المدونة الهندسية",
      heading: "أحدث المقالات الهندسية.",
      articlesLabel: "مقالات",
      readArticle: "اقرأ المقال",
    },
    articleView: {
      backToBlog: "العودة إلى المدونة الهندسية",
      keyTakeaways: "أبرز النقاط",
      discussCta: "ناقش هذه البنية الهندسية",
      prevArticle: "المقال السابق",
      nextArticle: "المقال التالي",
    },
    posts: {
      "private-enterprise-rag-copilot-architecture": {
        category: "الذكاء التطبيقي",
        title: "بناء مساعد RAG خاص للمؤسسات: البنية الهندسية والتقطيع و RBAC",
        excerpt:
          "كيف تصمم مساعداً مؤسسياً خاصاً يحترم صلاحيات المستندات، ويمنع الهلوسة، ويستشهد بمصادر داخلية موثوقة.",
        readTime: "7 دقائق قراءة",
        date: "ديسمبر 2026",
      },
      "real-time-ai-ppe-detection-at-the-edge": {
        category: "الرؤية على الحافة",
        title: "كشف معدات السلامة بالذكاء الاصطناعي على الحافة: زمن الاستجابة و RTSP",
        excerpt:
          "دروس هندسية عملية من تشغيل نماذج كشف الخوذ والسترات على كاميرات المصانع بأقل من 45 مللي ثانية.",
        readTime: "6 دقائق قراءة",
        date: "ديسمبر 2026",
      },
      "production-cicd-pipeline-kubernetes-github-actions": {
        category: "السحابة الحديثة",
        title: "قائمة تحقق لخطوط CI/CD الإنتاجية مع Kubernetes و GitHub Actions",
        excerpt:
          "من بناء صور Docker متعددة المراحل وفحص الأمان إلى الإطلاق دون توقف عبر ArgoCD.",
        readTime: "8 دقائق قراءة",
        date: "نوفمبر 2026",
      },
      "multi-tenant-saas-database-patterns": {
        category: "منصات SaaS",
        title: "أنماط قواعد البيانات لمنصات SaaS متعددة المستأجرين في PostgreSQL",
        excerpt:
          "اختيار نموذج العزل المناسب باستخدام Row-Level Security وتجميع الاتصالات والترحيل النظيف.",
        readTime: "7 دقائق قراءة",
        date: "نوفمبر 2026",
      },
      "zero-trust-owasp-checklist-nextjs": {
        category: "أمان الويب",
        title: "قائمة فحص Zero-Trust و OWASP Top 10 لتطبيقات Next.js الحديثة",
        excerpt:
          "تحصين إجراءات الخادم، ومسارات API، وملفات الجلسات، ورؤوس CSP وضوابط الوصول.",
        readTime: "6 دقائق قراءة",
        date: "أكتوبر 2026",
      },
      "modernizing-citizen-portals-e-governance": {
        category: "الحكومة الرقمية",
        title: "تحديث بوابات المواطنين: أساسيات البنية المعمارية لمنصات الحكومة الرقمية",
        excerpt:
          "تصميم بوابات قطاع عام سهلة الوصول وعالية التوافر مع التحقق من الهوية الرقمية وسجلات التدقيق.",
        readTime: "6 دقائق قراءة",
        date: "أكتوبر 2026",
      },
      "real-time-fleet-supply-chain-dashboards-iot": {
        category: "اللوجستيات الذكية",
        title: "لوحات متابعة الأسطول وسلاسل الإمداد الفورية: من IoT إلى واجهة المستخدم",
        excerpt:
          "بث بيانات GPS والمستشعرات بسلاسة إلى لوحات العمليات الفورية دون إرهاق المتصفح.",
        readTime: "5 دقائق قراءة",
        date: "سبتمبر 2026",
      },
    },
  },
};
