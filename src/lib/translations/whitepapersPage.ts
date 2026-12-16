import type { Locale } from "../i18n";
import type { WhitepaperChapter } from "@/data/whitepapers";

export interface LocalizedWhitepaperItem {
  category: string;
  title: string;
  subtitle: string;
  pages: string;
  readTime: string;
  edition: string;
  abstract: string;
  audience: string[];
  highlights: { label: string; value: string }[];
  chapters: WhitepaperChapter[];
}

export interface WhitepapersPageTranslation {
  library: {
    eyebrow: string;
    headingLine1: string;
    headingLine2: string;
    subtitle: string;
    monographsLabel: string;
    totalPagesLabel: string;
    freeValue: string;
    readSaveLabel: string;
    allCategory: string;
    reportSingular: string;
    reportPlural: string;
    researchLabel: string;
    readWhitepaper: string;
    pdfReady: string;
  };
  reader: {
    backToAll: string;
    printSavePdf: string;
    chaptersTitle: string;
    audienceTitle: string;
    executiveAbstract: string;
    chapterPrefix: string;
    nextWhitepaper: string;
  };
  items: Record<string, LocalizedWhitepaperItem>;
}

export const WHITEPAPERS_PAGE_TRANSLATIONS: Record<Locale, WhitepapersPageTranslation> = {
  en: {
    library: {
      eyebrow: "Whitepapers",
      headingLine1: "Technical blueprints",
      headingLine2: "built for scale.",
      subtitle:
        "In-depth architecture guides, security standards, and modernization playbooks authored for CTOs, architects, and enterprise delivery teams.",
      monographsLabel: "Monographs",
      totalPagesLabel: "Total Pages",
      freeValue: "Free",
      readSaveLabel: "Read & Save PDF",
      allCategory: "All",
      reportSingular: "Report",
      reportPlural: "Reports",
      researchLabel: "Roacs Research",
      readWhitepaper: "Read Whitepaper",
      pdfReady: "PDF Ready",
    },
    reader: {
      backToAll: "All Whitepapers",
      printSavePdf: "Print / Save PDF",
      chaptersTitle: "Chapters",
      audienceTitle: "Intended Audience",
      executiveAbstract: "Executive Abstract",
      chapterPrefix: "Chapter",
      nextWhitepaper: "Next Whitepaper",
    },
    items: {},
  },
  fr: {
    library: {
      eyebrow: "Livres blancs",
      headingLine1: "Plans techniques",
      headingLine2: "conçus pour durer.",
      subtitle:
        "Guides d'architecture approfondis, standards de sécurité et playbooks de modernisation rédigés pour les CTO, architectes et équipes d'entreprise.",
      monographsLabel: "Monographies",
      totalPagesLabel: "Pages au total",
      freeValue: "Gratuit",
      readSaveLabel: "Lire & Enregistrer PDF",
      allCategory: "Tout",
      reportSingular: "Rapport",
      reportPlural: "Rapports",
      researchLabel: "Roacs Research",
      readWhitepaper: "Lire le livre blanc",
      pdfReady: "Prêt en PDF",
    },
    reader: {
      backToAll: "Tous les livres blancs",
      printSavePdf: "Imprimer / Enregistrer PDF",
      chaptersTitle: "Chapitres",
      audienceTitle: "Public visé",
      executiveAbstract: "Résumé exécutif",
      chapterPrefix: "Chapitre",
      nextWhitepaper: "Livre blanc suivant",
    },
    items: {
      "enterprise-rag-private-llm-architecture": {
        category: "IA & LLMs",
        title: "Architecture de référence RAG d'entreprise & LLM privé",
        subtitle: "Frontières de sécurité, recherche hybride, RBAC & évaluation pour copilotes en production",
        pages: "28 pages",
        readTime: "18 min de lecture",
        edition: "Édition 2026",
        abstract:
          "Un plan d'ingénierie complet pour déployer des assistants LLM privés et sensibles aux permissions sur vos procédures, contrats et bases relationnelles sans exposer de données propriétaires.",
        audience: ["CTO & Responsables IA", "Architectes Plateforme", "Sécurité & Conformité"],
        highlights: [
          { label: "Résidence des données", value: "VPC / On-Prem" },
          { label: "Mode de recherche", value: "Hybride BM25 + Vectoriel" },
          { label: "Ancrage", value: "Citations par page" },
        ],
        chapters: [
          {
            num: "01",
            title: "Frontières de confiance & topologie de déploiement",
            summary: "Isoler l'inférence, les embeddings et le stockage vectoriel dans un périmètre réseau privé.",
            paragraphs: [
              "Les déploiements IA échouent aux audits de sécurité lorsque les pipelines contournent les contrôles d'identité ou envoient des textes bruts à des API tierces sans garantie.",
              "Une topologie résiliente place la passerelle API, les workers d'ingestion, la base vectorielle et le moteur du modèle dans votre VPC privé avec TLS mutuel.",
            ],
            checklist: [
              "Zéro rétention externe via des points de terminaison privés ou modèles auto-hébergés.",
              "Chiffrement au repos des documents, segments et journaux d'audit via KMS.",
              "Séparation des identifiants d'ingestion et de lecture seule.",
            ],
          },
          {
            num: "02",
            title: "Recherche hybride & filtrage RBAC",
            summary: "Combiner recherche sémantique, BM25 et contrôle d'accès par rôle avant génération.",
            paragraphs: [
              "La recherche vectorielle pure manque souvent les codes exacts ou références internes. L'hybridation avec BM25 et reranking améliore nettement la précision.",
              "Les filtres de permissions doivent être appliqués au niveau de l'index avant que les extraits n'atteignent le contexte du LLM.",
            ],
            checklist: [
              "Synchroniser les ACL documentaires lors de chaque cycle d'ingestion.",
              "Appliquer un reranking cross-encoder sur les 20 meilleurs candidats.",
              "Imposer des citations vérifiables par page dans chaque réponse.",
            ],
          },
        ],
      },
      "ai-computer-vision-industrial-safety": {
        category: "Cybersécurité",
        title: "Architecture de sécurité Zero-Trust pour SaaS multi-locataires",
        subtitle: "Isolation des locataires, chiffrement par enveloppe et détection d'anomalies en continu",
        pages: "24 pages",
        readTime: "15 min de lecture",
        edition: "Édition 2026",
        abstract:
          "Un guide pratique pour concevoir des plateformes SaaS B2B avec isolation stricte des données par locataire, identité fédérée et pistes d'audit infalsifiables.",
        audience: ["Architectes Sécurité", "Ingénieurs Backend", "Équipes Conformité"],
        highlights: [
          { label: "Isolation", value: "Row-Level Security" },
          { label: "Identité", value: "OIDC + mTLS" },
          { label: "Audit", value: "Journaux immuables" },
        ],
        chapters: [
          {
            num: "01",
            title: "Isolation des données & Row-Level Security",
            summary: "Garantir qu'aucune requête applicative ne puisse traverser les frontières d'un locataire.",
            paragraphs: [
              "Dans les architectures multi-locataires, un oubli de clause WHERE peut exposer des données sensibles. L'application de politiques RLS directement en base de données élimine ce risque.",
              "Chaque session applicative doit injecter un contexte locataire signé cryptographiquement avant toute exécution SQL.",
            ],
            checklist: [
              "Activer Row-Level Security sur toutes les tables multi-locataires.",
              "Tester l'isolation inter-locataires automatiquement en CI.",
              "Chiffrer les secrets par locataire avec des clés dédiées.",
            ],
          },
        ],
      },
      "legacy-modernization-zero-downtime-blueprint": {
        category: "Modernisation Cloud",
        title: "Du monolithe historique au cloud modulaire",
        subtitle: "Stratégies Strangler Fig, découpage de domaines et migration sans interruption",
        pages: "30 pages",
        readTime: "20 min de lecture",
        edition: "Édition 2026",
        abstract:
          "Une méthodologie éprouvée pour moderniser les systèmes d'entreprise critiques sans réécriture risquée de type big-bang ni arrêt de production.",
        audience: ["VP Ingénierie", "Architectes Solutions", "Chefs de Programme"],
        highlights: [
          { label: "Approche", value: "Strangler Fig" },
          { label: "Disponibilité", value: "Zéro coupure" },
          { label: "Données", value: "Dual-Write + CDC" },
        ],
        chapters: [
          {
            num: "01",
            title: "Cartographier les contextes bornés avant d'extraire",
            summary: "Identifier les coutures métier à forte valeur avant de toucher au code.",
            paragraphs: [
              "Extraire des services sans frontières de domaine claires crée simplement un monolithe distribué plus lent et plus complexe.",
              "Commencez par isoler les modules à fort taux de changement derrière une passerelle API et des événements asynchrones.",
            ],
            checklist: [
              "Définir les contrats d'API et schémas d'événements avant l'extraction.",
              "Utiliser Change Data Capture (CDC) pour synchroniser les bases sans verrou.",
              "Valider chaque bascule avec du trafic miroir en production.",
            ],
          },
        ],
      },
      "production-devops-cicd-cloud-governance": {
        category: "Systèmes Distribués",
        title: "Systèmes événementiels à haut débit & résilience",
        subtitle: "Idempotence, files de lettres mortes et observabilité distribuée à l'échelle",
        pages: "24 pages",
        readTime: "16 min de lecture",
        edition: "Édition 2026",
        abstract:
          "Modèles architecturaux pour concevoir des pipelines de messages fiables capables d'absorber des pics de charge sans perte ni duplication de données.",
        audience: ["Architectes Distribués", "Équipes SRE", "Ingénieurs Plateforme"],
        highlights: [
          { label: "Livraison", value: "Idempotente" },
          { label: "Résilience", value: "DLQ + Backoff" },
          { label: "Traçage", value: "OpenTelemetry" },
        ],
        chapters: [
          {
            num: "01",
            title: "Consommateurs idempotents & gestion des reprises",
            summary: "Garantir la cohérence métier même en cas de livraison au moins une fois.",
            paragraphs: [
              "Dans tout système distribué, les pannes réseau provoquent des réessais et des doublons. L'idempotence au niveau du consommateur est indispensable.",
              "Associez des clés d'idempotence stockées atomiquement à des files de lettres mortes (DLQ) pour isoler les messages empoisonnés.",
            ],
            checklist: [
              "Exiger une clé d'idempotence unique sur chaque commande critique.",
              "Configurer un backoff exponentiel avec jitter sur les reprises.",
              "Tracer chaque message de bout en bout via OpenTelemetry.",
            ],
          },
        ],
      },
    },
  },
  es: {
    library: {
      eyebrow: "Documentos técnicos",
      headingLine1: "Planos técnicos",
      headingLine2: "diseñados para escalar.",
      subtitle:
        "Guías de arquitectura en profundidad, estándares de seguridad y manuales de modernización escritos para CTOs, arquitectos y equipos de entrega.",
      monographsLabel: "Monografías",
      totalPagesLabel: "Páginas totales",
      freeValue: "Gratis",
      readSaveLabel: "Leer y guardar PDF",
      allCategory: "Todos",
      reportSingular: "Informe",
      reportPlural: "Informes",
      researchLabel: "Roacs Research",
      readWhitepaper: "Leer documento",
      pdfReady: "Listo en PDF",
    },
    reader: {
      backToAll: "Todos los documentos",
      printSavePdf: "Imprimir / Guardar PDF",
      chaptersTitle: "Capítulos",
      audienceTitle: "Público objetivo",
      executiveAbstract: "Resumen ejecutivo",
      chapterPrefix: "Capítulo",
      nextWhitepaper: "Siguiente documento",
    },
    items: {
      "enterprise-rag-private-llm-architecture": {
        category: "IA y LLMs",
        title: "Arquitectura de referencia RAG empresarial y LLM privado",
        subtitle: "Límites de seguridad, recuperación híbrida, RBAC y evaluación para copilotos en producción",
        pages: "28 páginas",
        readTime: "18 min de lectura",
        edition: "Edición 2026",
        abstract:
          "Un plano de ingeniería integral para desplegar asistentes LLM privados y conscientes de permisos sobre procedimientos, contratos y bases relacionales sin exponer datos.",
        audience: ["CTOs y Líderes de IA", "Arquitectos de Plataforma", "Seguridad y Cumplimiento"],
        highlights: [
          { label: "Residencia de datos", value: "VPC / On-Prem" },
          { label: "Modo de búsqueda", value: "Híbrido BM25 + Vector" },
          { label: "Respaldo", value: "Citas por página" },
        ],
        chapters: [
          {
            num: "01",
            title: "Límites de confianza y topología de despliegue",
            summary: "Aislar inferencia, embeddings y almacenamiento vectorial dentro de una red privada.",
            paragraphs: [
              "Los despliegues de IA fallan auditorías cuando omiten controles de identidad o envían texto sin procesar a APIs externas sin garantías.",
              "Una topología resiliente ubica el API gateway, workers de ingesta, base vectorial y runtime del modelo dentro de tu VPC privado con mTLS.",
            ],
            checklist: [
              "Cero retención externa mediante endpoints privados o modelos autoalojados.",
              "Cifrado en reposo de documentos, fragmentos y registros con KMS.",
              "Separar credenciales de ingesta de credenciales de solo lectura.",
            ],
          },
          {
            num: "02",
            title: "Recuperación híbrida y filtrado RBAC",
            summary: "Combinar búsqueda semántica, BM25 y control de acceso por roles antes de generar.",
            paragraphs: [
              "La búsqueda vectorial pura suele fallar con códigos exactos. Combinar BM25 y reranking mejora drásticamente la precisión.",
              "Los filtros de permisos deben aplicarse en el índice antes de que los fragmentos lleguen al contexto del LLM.",
            ],
            checklist: [
              "Sincronizar ACLs documentales en cada ciclo de ingesta.",
              "Aplicar reranking cross-encoder sobre los 20 mejores candidatos.",
              "Exigir citas verificables por página en cada respuesta.",
            ],
          },
        ],
      },
      "ai-computer-vision-industrial-safety": {
        category: "Ciberseguridad",
        title: "Arquitectura de seguridad Zero-Trust para SaaS multi-tenant",
        subtitle: "Aislamiento de inquilinos, cifrado envolvente y detección continua de anomalías",
        pages: "24 páginas",
        readTime: "15 min de lectura",
        edition: "Edición 2026",
        abstract:
          "Guía práctica para diseñar plataformas SaaS B2B con aislamiento estricto por inquilino, identidad federada y pistas de auditoría inmutables.",
        audience: ["Arquitectos de Seguridad", "Ingenieros Backend", "Equipos de Cumplimiento"],
        highlights: [
          { label: "Aislamiento", value: "Row-Level Security" },
          { label: "Identidad", value: "OIDC + mTLS" },
          { label: "Auditoría", value: "Registros inmutables" },
        ],
        chapters: [
          {
            num: "01",
            title: "Aislamiento de datos y Row-Level Security",
            summary: "Garantizar que ninguna consulta pueda cruzar los límites de un inquilino.",
            paragraphs: [
              "En arquitecturas multi-tenant, olvidar una cláusula WHERE puede exponer datos sensibles. Aplicar políticas RLS en la base de datos elimina ese riesgo.",
              "Cada sesión debe inyectar un contexto de inquilino firmado criptográficamente antes de ejecutar SQL.",
            ],
            checklist: [
              "Habilitar Row-Level Security en todas las tablas multi-tenant.",
              "Probar el aislamiento entre inquilinos automáticamente en CI.",
              "Cifrar secretos por inquilino con claves dedicadas.",
            ],
          },
        ],
      },
      "legacy-modernization-zero-downtime-blueprint": {
        category: "Modernización Cloud",
        title: "Del monolito heredado a la nube modular",
        subtitle: "Patrones Strangler Fig, límites de dominio y migración sin tiempo de inactividad",
        pages: "30 páginas",
        readTime: "20 min de lectura",
        edition: "Edición 2026",
        abstract:
          "Metodología probada para modernizar sistemas empresariales críticos sin reescrituras arriesgadas ni interrupciones en producción.",
        audience: ["VPs de Ingeniería", "Arquitectos de Soluciones", "Líderes de Programa"],
        highlights: [
          { label: "Estrategia", value: "Strangler Fig" },
          { label: "Disponibilidad", value: "Cero caídas" },
          { label: "Datos", value: "Dual-Write + CDC" },
        ],
        chapters: [
          {
            num: "01",
            title: "Mapear contextos delimitados antes de extraer",
            summary: "Identificar costuras de negocio de alto valor antes de tocar el código.",
            paragraphs: [
              "Extraer servicios sin límites de dominio claros solo crea un monolito distribuido más lento y complejo.",
              "Empieza aislando los módulos de mayor cambio detrás de un API gateway y eventos asíncronos.",
            ],
            checklist: [
              "Definir contratos de API y esquemas de eventos antes de extraer.",
              "Usar Change Data Capture (CDC) para sincronizar bases sin bloqueos.",
              "Validar cada transición con tráfico espejo en producción.",
            ],
          },
        ],
      },
      "production-devops-cicd-cloud-governance": {
        category: "Sistemas Distribuidos",
        title: "Sistemas orientados a eventos de alto rendimiento",
        subtitle: "Idempotencia, colas de mensajes fallidos y observabilidad distribuida a escala",
        pages: "24 páginas",
        readTime: "16 min de lectura",
        edition: "Edición 2026",
        abstract:
          "Patrones arquitectónicos para construir pipelines de mensajería confiables capaces de absorber picos de carga sin pérdida ni duplicación de datos.",
        audience: ["Arquitectos Distribuidos", "Equipos SRE", "Ingenieros de Plataforma"],
        highlights: [
          { label: "Entrega", value: "Idempotente" },
          { label: "Resiliencia", value: "DLQ + Backoff" },
          { label: "Trazabilidad", value: "OpenTelemetry" },
        ],
        chapters: [
          {
            num: "01",
            title: "Consumidores idempotentes y manejo de reintentos",
            summary: "Mantener consistencia de negocio incluso ante entregas at-least-once.",
            paragraphs: [
              "En todo sistema distribuido, los fallos de red provocan reintentos y duplicados. La idempotencia en el consumidor es indispensable.",
              "Combina claves de idempotencia atómicas con colas de mensajes fallidos (DLQ) para aislar mensajes problemáticos.",
            ],
            checklist: [
              "Exigir una clave de idempotencia única en cada comando crítico.",
              "Configurar backoff exponencial con jitter en los reintentos.",
              "Trazar cada mensaje de extremo a extremo con OpenTelemetry.",
            ],
          },
        ],
      },
    },
  },
  ar: {
    library: {
      eyebrow: "الأوراق البحثية",
      headingLine1: "مخططات تقنية",
      headingLine2: "مبنية للتوسع.",
      subtitle:
        "أدلة معمارية معمقة، ومعايير أمان، وخطط تحديث تقنية موجهة لمديري التقنية والمهندسين المعماريين وفرق التسليم المؤسسية.",
      monographsLabel: "دراسات",
      totalPagesLabel: "إجمالي الصفحات",
      freeValue: "مجاني",
      readSaveLabel: "قراءة وحفظ PDF",
      allCategory: "الكل",
      reportSingular: "تقرير",
      reportPlural: "تقارير",
      researchLabel: "أبحاث Roacs",
      readWhitepaper: "اقرأ الورقة البحثية",
      pdfReady: "جاهز بصيغة PDF",
    },
    reader: {
      backToAll: "جميع الأوراق البحثية",
      printSavePdf: "طباعة / حفظ PDF",
      chaptersTitle: "الفصول",
      audienceTitle: "الجمهور المستهدف",
      executiveAbstract: "الملخص التنفيذي",
      chapterPrefix: "الفصل",
      nextWhitepaper: "الورقة البحثية التالية",
    },
    items: {
      "enterprise-rag-private-llm-architecture": {
        category: "الذكاء الاصطناعي و LLMs",
        title: "البنية المرجعية لأنظمة RAG المؤسسية ونماذج LLM الخاصة",
        subtitle: "حدود الأمان، والاسترجاع الهجين، وصلاحيات RBAC، والتقييم للمساعدات الإنتاجية",
        pages: "28 صفحة",
        readTime: "18 دقيقة قراءة",
        edition: "إصدار 2026",
        abstract:
          "مخطط هندسي شامل لنشر مساعدات نماذج لغوية كبيرة خاصة ومدركة للصلاحيات عبر الإجراءات الداخلية والعقود وقواعد البيانات دون تعريض البيانات الحساسة.",
        audience: ["مديرو التقنية وقادة الذكاء الاصطناعي", "مهندسو المنصات", "الأمان والامتثال"],
        highlights: [
          { label: "إقامة البيانات", value: "VPC / On-Prem" },
          { label: "وضع الاسترجاع", value: "هجين BM25 + Vector" },
          { label: "التوثيق", value: "استشهادات على مستوى الصفحة" },
        ],
        chapters: [
          {
            num: "01",
            title: "حدود الثقة وطوبولوجيا النشر",
            summary: "عزل الاستدلال والتضمينات والتخزين المتجهي داخل محيط شبكة خاصة واحدة.",
            paragraphs: [
              "تفشل مشاريع الذكاء الاصطناعي في مراجعات الأمان عندما تتجاوز خطوط الاسترجاع ضوابط الهوية أو ترسل نصوصاً خاماً إلى واجهات خارجية دون ضمانات.",
              "تضع البنية المرنة بوابة API وعمال الاستيعاب وقاعدة البيانات المتجهية ومحرك النموذج داخل شبكتك الخاصة VPC مع فرض mTLS.",
            ],
            checklist: [
              "صفر احتفاظ خارجي عبر نقاط نهاية خاصة أو نماذج مستضافة ذاتياً.",
              "تشفير المستندات والمقاطع وسجلات التدقيق أثناء السكون بمفاتيح KMS.",
              "فصل بيانات اعتماد الاستيعاب عن بيانات اعتماد القراءة فقط.",
            ],
          },
          {
            num: "02",
            title: "الاسترجاع الهجين والتصفية عبر RBAC",
            summary: "الجمع بين البحث الدلالي و BM25 والتحكم بالوصول القائم على الأدوار قبل التوليد.",
            paragraphs: [
              "يفشل البحث المتجهي وحده أحياناً مع الرموز الدقيقة؛ لذا يرفع الدمج مع BM25 وإعادة الترتيب دقة النتائج بشكل ملحوظ.",
              "يجب تطبيق فلاتر الصلاحيات على مستوى الفهرس قبل وصول أي مقطع إلى سياق النموذج اللغوي.",
            ],
            checklist: [
              "مزامنة قوائم التحكم بالوصول مع كل دورة استيعاب.",
              "تطبيق إعادة الترتيب على أفضل 20 نتيجة مرشحة.",
              "فرض استشهادات موثقة برقم الصفحة في كل إجابة.",
            ],
          },
        ],
      },
      "ai-computer-vision-industrial-safety": {
        category: "الأمن السيبراني",
        title: "بنية أمان Zero-Trust لمنصات SaaS متعددة المستأجرين",
        subtitle: "عزل المستأجرين، والتشفير المغلف، واكتشاف الشذوذ المستمر",
        pages: "24 صفحة",
        readTime: "15 دقيقة قراءة",
        edition: "إصدار 2026",
        abstract:
          "دليل عملي لتصميم منصات SaaS المؤسسية مع عزل صارم لبيانات كل مستأجر، وهوية موحدة، وسجلات تدقيق غير قابلة للتلاعب.",
        audience: ["مهندسو الأمان", "مهندسو الواجهة الخلفية", "فرق الامتثال"],
        highlights: [
          { label: "العزل", value: "Row-Level Security" },
          { label: "الهوية", value: "OIDC + mTLS" },
          { label: "التدقيق", value: "سجلات غير قابلة للتغيير" },
        ],
        chapters: [
          {
            num: "01",
            title: "عزل البيانات وأمان مستوى الصفوف (RLS)",
            summary: "ضمان عدم قدرة أي استعلام تطبيقي على عبور حدود المستأجر.",
            paragraphs: [
              "في البنى متعددة المستأجرين، قد يؤدي نسيان شرط WHERE واحد إلى تسرب بيانات حساسة؛ لذا يقضي فرض سياسات RLS في قاعدة البيانات على هذا الخطر.",
              "يجب حقن سياق المستأجر الموقع تشفيرياً في كل جلسة قبل تنفيذ أي استعلام SQL.",
            ],
            checklist: [
              "تفعيل Row-Level Security على جميع الجداول متعددة المستأجرين.",
              "اختبار العزل بين المستأجرين تلقائياً في خطوط CI.",
              "تشفير أسرار كل مستأجر بمفاتيح مخصصة.",
            ],
          },
        ],
      },
      "legacy-modernization-zero-downtime-blueprint": {
        category: "التحديث السحابي",
        title: "من الأنظمة الأحادية التقليدية إلى السحابة المعيارية",
        subtitle: "أنماط Strangler Fig، وحدود النطاقات، والترحيل بدون توقف",
        pages: "30 صفحة",
        readTime: "20 دقيقة قراءة",
        edition: "إصدار 2026",
        abstract:
          "منهجية مجربة لتحديث الأنظمة المؤسسية الحيوية دون إعادة كتابة عالية المخاطر أو إيقاف بيئة الإنتاج.",
        audience: ["نواب رئيس الهندسة", "مهندسو الحلول", "مديرو البرامج"],
        highlights: [
          { label: "الاستراتيجية", value: "Strangler Fig" },
          { label: "التوافر", value: "صفر توقف" },
          { label: "البيانات", value: "Dual-Write + CDC" },
        ],
        chapters: [
          {
            num: "01",
            title: "رسم السياقات المحددة قبل الاستخراج",
            summary: "تحديد حدود الأعمال عالية القيمة قبل تعديل الشيفرة.",
            paragraphs: [
              "استخراج الخدمات دون حدود نطاق واضحة يخلق نظاماً موزعاً أبطأ وأكثر تعقيداً.",
              "ابدأ بعزل الوحدات الأكثر تغيراً خلف بوابة API وأحداث غير متزامنة.",
            ],
            checklist: [
              "تحديد عقود API ومخططات الأحداث قبل الاستخراج.",
              "استخدام Change Data Capture (CDC) لمزامنة قواعد البيانات دون قفل.",
              "التحقق من كل انتقال عبر حركة مرور مرآوية في الإنتاج.",
            ],
          },
        ],
      },
      "production-devops-cicd-cloud-governance": {
        category: "الأنظمة الموزعة",
        title: "الأنظمة المعتمدة على الأحداث عالية الإنتاجية والمرونة",
        subtitle: "عدم التكرار (Idempotency)، وقوائم الرسائل الفاشلة، والمراقبة الموزعة",
        pages: "24 صفحة",
        readTime: "16 دقيقة قراءة",
        edition: "إصدار 2026",
        abstract:
          "أنماط معمارية لبناء خطوط رسائل موثوقة قادرة على استيعاب ذروات الحمل دون فقدان أو تكرار البيانات.",
        audience: ["مهندسو الأنظمة الموزعة", "فرق SRE", "مهندسو المنصات"],
        highlights: [
          { label: "التسليم", value: "Idempotent" },
          { label: "المرونة", value: "DLQ + Backoff" },
          { label: "التتبع", value: "OpenTelemetry" },
        ],
        chapters: [
          {
            num: "01",
            title: "المستهلكون غير المكررين وإدارة إعادة المحاولة",
            summary: "الحفاظ على اتساق الأعمال حتى مع تسليم الرسائل مرة واحدة على الأقل.",
            paragraphs: [
              "في أي نظام موزع، تسبب أعطال الشبكة إعادة محاولات وتكراراً، لذا يعد دعم Idempotency في المستهلك أمراً أساسياً.",
              "اجمع بين مفاتيح عدم التكرار الذرية وقوائم الرسائل الفاشلة (DLQ) لعزل الرسائل المتعثرة.",
            ],
            checklist: [
              "فرض مفتاح Idempotency فريد على كل أمر حرج.",
              "ضبط تراجع أسي مع jitter لإعادة المحاولات.",
              "تتبع كل رسالة من البداية للنهاية عبر OpenTelemetry.",
            ],
          },
        ],
      },
    },
  },
};
