import type { Locale } from "../i18n";

export interface LocalizedCaseStudyContent {
  category: string;
  industry: string;
  title: string;
  description: string;
  outcome?: string;
  challenge: string;
  solution: string;
  results: string[];
  tags: string[];
}

export interface CaseStudiesPageTranslation {
  experience: {
    eyebrow: string;
    headingLine1: string;
    headingLine2: string;
    headingAccent: string;
    subtitle: string;
    exploreLabel: string;
  };
  detail: {
    backToAll: string;
    industryLabel: string;
    categoryLabel: string;
    scopeLabel: string;
    scopeValue: string;
    statusLabel: string;
    statusValue: string;
    chapters: string[];
    challengeTitle: string;
    challengePoints: string[];
    solutionTitle: string;
    solutionPoints: string[];
    resultsTitle: string;
    techLabel: string;
    capabilitiesText: string;
    capabilitiesPoints: string[];
    ctaTitle: string;
    ctaSubtitle: string;
    ctaButton: string;
    prevStudy: string;
    nextStudy: string;
    relatedCapabilitiesLabel: string;
    relatedSectionAria: string;
    relatedTypes: Record<"Service" | "Product" | "Industry", string>;
    relatedLabels: Record<string, string>;
  };
  studies: Record<string, LocalizedCaseStudyContent>;
}

export const CASE_STUDIES_TRANSLATIONS: Record<Locale, CaseStudiesPageTranslation> = {
  en: {
    experience: {
      eyebrow: "CASE STUDIES",
      headingLine1: "Built to deliver",
      headingLine2: "measurable",
      headingAccent: "outcomes.",
      subtitle:
        "Explore anonymized production systems by domain, architecture, and business outcome — hover any panel to expand.",
      exploreLabel: "Explore Case Study",
    },
    detail: {
      backToAll: "Back to Case Studies",
      industryLabel: "Industry",
      categoryLabel: "Category",
      scopeLabel: "Scope",
      scopeValue: "End-to-End Delivery",
      statusLabel: "Status",
      statusValue: "In Production",
      chapters: ["Challenge", "Architecture", "Capabilities"],
      challengeTitle: "The Challenge",
      challengePoints: [
        "Fragmented workflows slowed down customer response and review cycles.",
        "High technical specifications needed clear, scannable presentation across devices.",
        "Performance bottlenecks hurt mobile engagement during peak traffic windows.",
        "Manual handoffs created unnecessary operational overhead for internal teams.",
      ],
      solutionTitle: "Our Solution",
      solutionPoints: [
        "Modular component architecture built for rapid updates and long-term scale.",
        "Optimized media delivery, caching layers, and responsive layout engineering.",
        "Clean API boundaries with validation, structured logging, and error handling.",
        "Role-aware access patterns and automated QA checks across critical user flows.",
      ],
      resultsTitle: "Key Results",
      techLabel: "Capabilities & Stack",
      capabilitiesText:
        "Engineered for reliability, maintainability, and seamless handoff to internal operations teams with clean documentation, automated quality gates, and clear observability.",
      capabilitiesPoints: [
        "End-to-end architecture review and technical discovery blueprint.",
        "Accessible, responsive UI engineered for speed and clarity.",
        "Automated CI/CD deployment pipeline with zero-downtime releases.",
        "Complete handover documentation and operational runbooks.",
      ],
      ctaTitle: "Ready to build a similar system?",
      ctaSubtitle: "Talk to our engineering team about your architecture, timeline, and delivery goals.",
      ctaButton: "Start a Conversation",
      prevStudy: "Previous Case Study",
      nextStudy: "Next Case Study",
      relatedCapabilitiesLabel: "Related Capabilities",
      relatedSectionAria: "Related services and platforms",
      relatedTypes: {
        Service: "Service",
        Product: "Product",
        Industry: "Industry",
      },
      relatedLabels: {
        "Web Application Development": "Web Application Development",
        "UI/UX & Product Design": "UI/UX & Product Design",
        "Prefab & Smart Housing": "Prefab & Smart Housing",
        "AI & Intelligent Automation": "AI & Intelligent Automation",
        "Custom Software Development": "Custom Software Development",
        "Global Trade & Export": "Global Trade & Export",
        "PPE Detection & Safety AI": "PPE Detection & Safety AI",
        "Industrial Safety & EHS": "Industrial Safety & EHS",
        "Cloud Architecture & DevOps": "Cloud Architecture & DevOps",
        "Enterprise SaaS Platforms": "Enterprise SaaS Platforms",
        "Accupose Posture AI": "Accupose Posture AI",
        "Computer Vision & OCR": "Computer Vision & OCR",
        "Healthcare & Wellness": "Healthcare & Wellness",
        "Mobile App Development": "Mobile App Development",
        "Media & Streaming": "Media & Streaming",
        "Enterprise AI Platforms": "Enterprise AI Platforms",
      },
    },
    studies: {},
  },
  fr: {
    experience: {
      eyebrow: "ÉTUDES DE CAS",
      headingLine1: "Conçu pour livrer",
      headingLine2: "des résultats",
      headingAccent: "mesurables.",
      subtitle:
        "Explorez nos systèmes de production anonymisés par domaine, architecture et impact métier — survolez un panneau pour l'agrandir.",
      exploreLabel: "Explorer l'étude de cas",
    },
    detail: {
      backToAll: "Retour aux études de cas",
      industryLabel: "Secteur",
      categoryLabel: "Catégorie",
      scopeLabel: "Portée",
      scopeValue: "Livraison de bout en bout",
      statusLabel: "Statut",
      statusValue: "En production",
      chapters: ["Défi", "Architecture", "Capacités"],
      challengeTitle: "Le Défi",
      challengePoints: [
        "Des flux fragmentés ralentissaient les réponses clients et les cycles de validation.",
        "Les spécifications techniques complexes nécessitaient une présentation claire sur tous les écrans.",
        "Les goulots d'étranglement nuisaient à l'engagement mobile lors des pics de trafic.",
        "Les transferts manuels généraient une surcharge opérationnelle pour les équipes internes.",
      ],
      solutionTitle: "Notre Solution",
      solutionPoints: [
        "Architecture modulaire conçue pour des mises à jour rapides et une scalabilité durable.",
        "Diffusion média optimisée, couches de cache et mise en page réactive.",
        "Limites d'API propres avec validation, journalisation structurée et gestion des erreurs.",
        "Contrôle d'accès par rôle et tests QA automatisés sur les parcours critiques.",
      ],
      resultsTitle: "Résultats Clés",
      techLabel: "Capacités & Stack",
      capabilitiesText:
        "Conçu pour la fiabilité, la maintenabilité et une passation fluide aux équipes internes grâce à une documentation claire, des contrôles qualité automatisés et une observabilité complète.",
      capabilitiesPoints: [
        "Revue d'architecture de bout en bout et plan de découverte technique.",
        "Interface accessible et réactive pensée pour la rapidité et la clarté.",
        "Pipeline de déploiement CI/CD automatisé sans interruption de service.",
        "Documentation complète de passation et guides opérationnels.",
      ],
      ctaTitle: "Prêt à bâtir un système similaire ?",
      ctaSubtitle: "Échangez avec notre équipe d'ingénierie sur votre architecture, vos délais et vos objectifs.",
      ctaButton: "Démarrer une conversation",
      prevStudy: "Étude de cas précédente",
      nextStudy: "Étude de cas suivante",
      relatedCapabilitiesLabel: "Capacités associées",
      relatedSectionAria: "Services et plateformes associés",
      relatedTypes: {
        Service: "Service",
        Product: "Produit",
        Industry: "Secteur",
      },
      relatedLabels: {
        "Web Application Development": "Développement d'applications web",
        "UI/UX & Product Design": "Design UI/UX et produit",
        "Prefab & Smart Housing": "Habitat préfabriqué et intelligent",
        "AI & Intelligent Automation": "IA et automatisation intelligente",
        "Custom Software Development": "Développement logiciel sur mesure",
        "Global Trade & Export": "Commerce international et export",
        "PPE Detection & Safety AI": "Détection EPI et IA sécurité",
        "Industrial Safety & EHS": "Sécurité industrielle et HSE",
        "Cloud Architecture & DevOps": "Architecture cloud et DevOps",
        "Enterprise SaaS Platforms": "Plateformes SaaS d'entreprise",
        "Accupose Posture AI": "Accupose IA Posture",
        "Computer Vision & OCR": "Vision par ordinateur et OCR",
        "Healthcare & Wellness": "Santé et bien-être",
        "Mobile App Development": "Développement d'applications mobiles",
        "Media & Streaming": "Médias et streaming",
        "Enterprise AI Platforms": "Plateformes d'IA d'entreprise",
      },
    },
    studies: {
      "cazanoo-prefab-smart-housing": {
        category: "Architecture Modulaire",
        industry: "Habitat Préfabriqué & Intelligent",
        title: "Plateforme d'Habitat Modulaire Intelligent & Configurateur",
        description:
          "Une plateforme numérique interactive présentant l'habitat modulaire de précision, l'intégration énergétique intelligente et des configurations constructives virtuelles.",
        challenge:
          "Transmettre des spécifications techniques complexes, des plans 3D et des parcours de demande fluides dans une expérience web rapide et réactive.",
        solution:
          "Conception et ingénierie d'un catalogue modulaire épuré avec chargement réactif des médias, filtres techniques dynamiques et routage automatisé des consultations.",
        results: [
          "Temps de chargement inférieurs à la seconde sur mobile et ordinateur",
          "Parcours de consultation et de qualification des acheteurs rationalisé",
          "Navigation intuitive pour les détails architecturaux techniques",
        ],
        tags: ["Architecture Web", "Design UI/UX", "Performance", "Tech Modulaire"],
      },
      "a-and-b-impex-global-trade": {
        category: "Automatisation Commerciale",
        industry: "Export & Logistique Mondiale",
        title: "Catalogue Export Assisté par IA & Système RFQ",
        description:
          "Un portail d'exportation assisté par IA avec recherche produit intelligente, routage automatisé des RFQ et visibilité des expéditions sur plusieurs fuseaux horaires.",
        challenge:
          "Les acheteurs internationaux avaient besoin d'une visibilité transparente sur de vastes gammes de produits, leurs fiches techniques et les paramètres d'expédition.",
        solution:
          "Déploiement d'une vitrine export complète avec indexation de recherche rapide, catalogues structurés et routage automatisé des devis.",
        results: [
          "Accélération des cycles de cotation à l'international",
          "Suppression des transmissions manuelles de spécifications produit",
          "Catalogue optimisé pour mobile prêt pour les salons internationaux",
        ],
        tags: ["Commerce International", "Recherche Catalogue", "Logistique B2B", "Automatisation RFQ"],
      },
      "ambit-triangle-industrial-safety": {
        category: "Conformité & EHS",
        industry: "Industrie Manufacturière",
        title: "Plateforme de Sécurité Industrielle & Conformité",
        description:
          "Un système spécialisé de gestion de la conformité et des risques conçu pour l'industrie lourde et les protocoles de sécurité des matières dangereuses.",
        challenge:
          "Respecter des normes strictes de santé au travail exigeait une diffusion structurée des procédures et une vérification transparente des formations sur site.",
        solution:
          "Création d'un portail centralisé de conformité avec bibliothèques de protocoles catégorisées, fiches d'urgence rapides et suivi des inspections.",
        results: [
          "Accès rapide aux documents de sécurité et de conformité",
          "Flux d'audit standardisés sur l'ensemble des sites actifs",
          "Zéro interruption lors des rotations opérationnelles critiques",
        ],
        tags: ["Conformité", "Sécurité Industrielle", "Ingénierie Portail", "Pistes d'Audit"],
      },
      "bec-global-corporate-platform": {
        category: "Plateforme Entreprise",
        industry: "Conseil & Commerce Mondial",
        title: "Portail Mondial de Conseil & Commerce d'Entreprise",
        description:
          "Un siège numérique d'entreprise conçu pour présenter des réseaux commerciaux internationaux, le conseil stratégique et les écosystèmes partenaires.",
        challenge:
          "Établir une présence numérique institutionnelle et fiable capable de servir sans friction des partenaires et parties prenantes à l'échelle mondiale.",
        solution:
          "Ingénierie d'un portail multilingue doté d'une architecture de l'information claire, de données structurées et d'un hébergement cloud résilient.",
        results: [
          "Crédibilité institutionnelle renforcée sur les marchés mondiaux",
          "Flux de communication fluides avec les partenaires transfrontaliers",
          "Conformité totale aux standards modernes d'accessibilité et de SEO",
        ],
        tags: ["Web Entreprise", "Architecture de l'Information", "Hébergement Cloud", "Multilingue"],
      },
      "clinical-posture-analytics-healthtech": {
        category: "HealthTech IA",
        industry: "Technologie de la Santé",
        title: "Analyse Clinique de la Posture & Biomécanique",
        description:
          "Une interface avancée d'évaluation biomécanique de la posture conçue pour les kinésithérapeutes, ergonomes et cliniques de rééducation.",
        challenge:
          "Traduire des coordonnées squelettiques et des analyses posturales en graphiques clairs et exploitables pour les cliniciens et les patients.",
        solution:
          "Développement d'un portail clinique ergonomique intégrant des courbes d'angles biomécaniques, un suivi longitudinal et des rapports chiffrés.",
        results: [
          "Réduction de 45 % du temps de documentation clinique",
          "Retour visuel clair sur l'amélioration posturale pour les patients",
          "Isolation des données orientée confidentialité et contrôle d'accès par rôle",
        ],
        tags: ["HealthTech", "Analyse Biomécanique", "Visualisation de Données", "RBAC"],
      },
      "abir-ayurveda-wellness-tech": {
        category: "Santé Numérique",
        industry: "Bien-être Clinique",
        title: "Portail Numérique de Bien-être Clinique & Réservation",
        description:
          "Un portail de bien-être centré sur le patient intégrant les consultations de praticiens, les catalogues de soins et la planification.",
        challenge:
          "Allier thérapies holistiques traditionnelles, réservation numérique moderne et parcours sécurisés d'accueil des patients.",
        solution:
          "Création d'une expérience visuelle apaisante associée à une prise de rendez-vous rapide, des formulaires structurés et une indexation des soins.",
        results: [
          "Augmentation notable des réservations de rendez-vous en ligne",
          "Réduction des frictions d'accueil pour les nouveaux patients",
          "Forte satisfaction grâce aux confirmations automatisées",
        ],
        tags: ["UI Santé", "Moteur de Rendez-vous", "Design Réactif", "Parcours d'Accueil"],
      },
      "tetas-podcast-media-streaming": {
        category: "Streaming Média",
        industry: "Diffusion Numérique",
        title: "Streaming Audio Haut Débit & Distribution",
        description:
          "Un portail dédié au streaming et à la syndication conçu pour la lecture audio haut débit, le classement des épisodes et l'analytique d'écoute.",
        challenge:
          "Assurer une lecture audio continue sur mobile avec une faible latence et une syndication RSS fiable.",
        solution:
          "Ingénierie d'une interface web orientée audio avec lecture persistante en arrière-plan, transcriptions d'épisodes et liens multicanaux directs.",
        results: [
          "Lecture audio sans mise en mémoire tampon sur réseaux mobiles variables",
          "Engagement accru des auditeurs et croissance multicanale",
          "Flux de publication simplifié pour les équipes de production",
        ],
        tags: ["Streaming Média", "Moteur Audio", "Performance Web", "Syndication"],
      },
    },
  },
  es: {
    experience: {
      eyebrow: "CASOS DE ÉXITO",
      headingLine1: "Diseñado para lograr",
      headingLine2: "resultados",
      headingAccent: "medibles.",
      subtitle:
        "Explora sistemas en producción anonimizados por dominio, arquitectura e impacto comercial — pasa el cursor sobre cualquier panel para ampliarlo.",
      exploreLabel: "Explorar caso de éxito",
    },
    detail: {
      backToAll: "Volver a Casos de Éxito",
      industryLabel: "Industria",
      categoryLabel: "Categoría",
      scopeLabel: "Alcance",
      scopeValue: "Entrega de extremo a extremo",
      statusLabel: "Estado",
      statusValue: "En producción",
      chapters: ["Desafío", "Arquitectura", "Capacidades"],
      challengeTitle: "El Desafío",
      challengePoints: [
        "Los flujos fragmentados ralentizaban las respuestas al cliente y los ciclos de revisión.",
        "Las especificaciones técnicas exigían una presentación clara y legible en todos los dispositivos.",
        "Los cuellos de botella afectaban la interacción móvil en picos de tráfico.",
        "Las entregas manuales generaban sobrecarga operativa innecesaria para los equipos internos.",
      ],
      solutionTitle: "Nuestra Solución",
      solutionPoints: [
        "Arquitectura modular diseñada para actualizaciones rápidas y escalabilidad a largo plazo.",
        "Entrega de medios optimizada, capas de caché e ingeniería de diseño adaptable.",
        "Límites de API limpios con validación, registro estructurado y manejo de errores.",
        "Control de acceso por roles y pruebas QA automatizadas en flujos críticos.",
      ],
      resultsTitle: "Resultados Clave",
      techLabel: "Capacidades y Stack",
      capabilitiesText:
        "Diseñado para ofrecer fiabilidad, mantenibilidad y una transición fluida a los equipos de operaciones con documentación clara, controles de calidad automatizados y observabilidad.",
      capabilitiesPoints: [
        "Revisión de arquitectura integral y plano de descubrimiento técnico.",
        "Interfaz accesible y adaptable diseñada para velocidad y claridad.",
        "Pipeline de despliegue CI/CD automatizado con lanzamientos sin interrupciones.",
        "Documentación completa de entrega y manuales operativos.",
      ],
      ctaTitle: "¿Listo para construir un sistema similar?",
      ctaSubtitle: "Habla con nuestro equipo de ingeniería sobre tu arquitectura, plazos y objetivos de entrega.",
      ctaButton: "Iniciar una conversación",
      prevStudy: "Caso de éxito anterior",
      nextStudy: "Siguiente caso de éxito",
      relatedCapabilitiesLabel: "Capacidades relacionadas",
      relatedSectionAria: "Servicios y plataformas relacionados",
      relatedTypes: {
        Service: "Servicio",
        Product: "Producto",
        Industry: "Industria",
      },
      relatedLabels: {
        "Web Application Development": "Desarrollo de aplicaciones web",
        "UI/UX & Product Design": "Diseño UI/UX y de producto",
        "Prefab & Smart Housing": "Vivienda prefabricada e inteligente",
        "AI & Intelligent Automation": "IA y automatización inteligente",
        "Custom Software Development": "Desarrollo de software a medida",
        "Global Trade & Export": "Comercio global y exportación",
        "PPE Detection & Safety AI": "Detección de EPP e IA de seguridad",
        "Industrial Safety & EHS": "Seguridad industrial y EHS",
        "Cloud Architecture & DevOps": "Arquitectura cloud y DevOps",
        "Enterprise SaaS Platforms": "Plataformas SaaS empresariales",
        "Accupose Posture AI": "Accupose IA de postura",
        "Computer Vision & OCR": "Visión por computadora y OCR",
        "Healthcare & Wellness": "Salud y bienestar",
        "Mobile App Development": "Desarrollo de aplicaciones móviles",
        "Media & Streaming": "Medios y streaming",
        "Enterprise AI Platforms": "Plataformas de IA empresarial",
      },
    },
    studies: {
      "cazanoo-prefab-smart-housing": {
        category: "Arquitectura Modular",
        industry: "Vivienda Prefabricada e Inteligente",
        title: "Plataforma de Vivienda Modular Inteligente y Configurador",
        description:
          "Una plataforma digital interactiva que presenta vivienda modular de precisión, integración energética inteligente y configuraciones constructivas virtuales.",
        challenge:
          "Transmitir especificaciones técnicas complejas, planos 3D y flujos ágiles de consulta en una experiencia web rápida y adaptable.",
        solution:
          "Diseñamos y desarrollamos un catálogo modular limpio con carga adaptable de recursos, filtros técnicos dinámicos y enrutamiento automatizado de consultas.",
        results: [
          "Tiempos de carga inferiores a un segundo en móvil y escritorio",
          "Flujo optimizado de consulta y cualificación de compradores",
          "Navegación intuitiva para detalles técnicos arquitectónicos",
        ],
        tags: ["Arquitectura Web", "Diseño UI/UX", "Rendimiento", "Tech Modular"],
      },
      "a-and-b-impex-global-trade": {
        category: "Automatización Comercial",
        industry: "Exportación y Logística Global",
        title: "Catálogo de Exportación Asistido por IA y Sistema RFQ",
        description:
          "Un portal de exportación asistido por IA con búsqueda inteligente de productos, enrutamiento automatizado de RFQ y visibilidad de envíos en múltiples zonas horarias.",
        challenge:
          "Los compradores globales necesitaban visibilidad transparente sobre amplios surtidos de productos, fichas técnicas y parámetros de despacho.",
        solution:
          "Implementamos un escaparate de exportación integral con indexación rápida de búsqueda, catálogos estructurados y enrutamiento automatizado de cotizaciones.",
        results: [
          "Aceleración de los ciclos de cotización internacional",
          "Eliminación de entregas manuales de especificaciones de producto",
          "Catálogo optimizado para móviles listo para ferias internacionales",
        ],
        tags: ["Comercio Internacional", "Búsqueda en Catálogo", "Logística B2B", "Automatización RFQ"],
      },
      "ambit-triangle-industrial-safety": {
        category: "Cumplimiento y EHS",
        industry: "Manufactura Industrial",
        title: "Plataforma de Seguridad Industrial y Cumplimiento",
        description:
          "Un sistema especializado de gestión de cumplimiento y riesgos diseñado para manufactura pesada y protocolos de seguridad de materiales peligrosos.",
        challenge:
          "Cumplir estrictas normativas de salud ocupacional requería distribución estructurada de procedimientos y verificación transparente de capacitaciones en planta.",
        solution:
          "Construimos un portal centralizado de cumplimiento con bibliotecas de protocolos categorizadas, hojas de emergencia rápidas y seguimiento de inspecciones.",
        results: [
          "Recuperación rápida de documentación de seguridad y cumplimiento",
          "Flujos de auditoría estandarizados en todos los sitios activos",
          "Cero tiempo de inactividad durante turnos operativos críticos",
        ],
        tags: ["Cumplimiento", "Seguridad Industrial", "Ingeniería de Portales", "Pistas de Auditoría"],
      },
      "bec-global-corporate-platform": {
        category: "Plataforma Empresarial",
        industry: "Consultoría y Comercio Global",
        title: "Portal Corporativo Global de Consultoría y Comercio",
        description:
          "Una sede digital empresarial diseñada para presentar redes comerciales internacionales, consultoría corporativa y ecosistemas de socios.",
        challenge:
          "Establecer una presencia digital institucional y confiable capaz de atender sin fricciones a socios y partes interesadas globales.",
        solution:
          "Desarrollamos un portal corporativo preparado para múltiples idiomas con arquitectura de información clara, datos estructurados y alojamiento cloud resiliente.",
        results: [
          "Mayor credibilidad institucional en mercados globales",
          "Flujos fluidos de comunicación con socios transfronterizos",
          "Cumplimiento total de estándares modernos de accesibilidad y SEO",
        ],
        tags: ["Web Empresarial", "Arquitectura de Información", "Alojamiento Cloud", "Multilingüe"],
      },
      "clinical-posture-analytics-healthtech": {
        category: "HealthTech IA",
        industry: "Tecnología de la Salud",
        title: "Analítica Clínica de Postura y Biomecánica",
        description:
          "Una interfaz avanzada de evaluación biomecánica de la postura diseñada para fisioterapeutas, especialistas en ergonomía y clínicas de rehabilitación.",
        challenge:
          "Traducir coordenadas esqueléticas y analíticas posturales en gráficos claros y accionables para clínicos y pacientes.",
        solution:
          "Desarrollamos un portal clínico ergonómico con gráficos de ángulos biomecánicos, seguimiento longitudinal de recuperación e informes cifrados.",
        results: [
          "Reducción del 45 % en el tiempo de documentación clínica",
          "Retroalimentación visual clara de mejora postural para pacientes",
          "Aislamiento de datos orientado a la privacidad y control de acceso por roles",
        ],
        tags: ["HealthTech", "Analítica Biomecánica", "Visualización de Datos", "RBAC"],
      },
      "abir-ayurveda-wellness-tech": {
        category: "Salud Digital",
        industry: "Bienestar Clínico",
        title: "Portal Digital de Bienestar Clínico y Reservas",
        description:
          "Un portal de bienestar centrado en el paciente que integra consultas con especialistas, catálogos de tratamientos y programación de citas.",
        challenge:
          "Combinar terapias holísticas tradicionales con reservas digitales modernas y flujos seguros de admisión de pacientes.",
        solution:
          "Diseñamos una experiencia visual serena junto con programación rápida de citas, formularios estructurados e indexación de servicios.",
        results: [
          "Incremento sustancial en reservas de citas en línea",
          "Menor fricción de ingreso para pacientes nuevos",
          "Alta satisfacción con confirmaciones automatizadas de agenda",
        ],
        tags: ["UI de Salud", "Motor de Citas", "Diseño Adaptable", "Flujos de Admisión"],
      },
      "tetas-podcast-media-streaming": {
        category: "Streaming de Medios",
        industry: "Radiodifusión Digital",
        title: "Streaming de Audio de Alta Tasa de Bits y Distribución",
        description:
          "Un portal dedicado de streaming y sindicación diseñado para reproducción de audio de alta calidad, categorización de episodios y analítica de oyentes.",
        challenge:
          "Ofrecer reproducción continua de audio en dispositivos móviles con baja latencia y sindicación RSS confiable.",
        solution:
          "Desarrollamos una interfaz web centrada en audio con reproducción persistente en segundo plano, transcripciones de episodios y enlaces multicanal directos.",
        results: [
          "Reproducción de audio sin interrupciones en redes móviles variables",
          "Mayor participación de oyentes y crecimiento multicanal",
          "Flujo de publicación optimizado para equipos de producción",
        ],
        tags: ["Streaming de Medios", "Motor de Audio", "Rendimiento Web", "Sindicación"],
      },
    },
  },
  ar: {
    experience: {
      eyebrow: "دراسات الحالة",
      headingLine1: "مبنية لتحقيق",
      headingLine2: "نتائج",
      headingAccent: "قابلة للقياس.",
      subtitle:
        "استكشف أنظمة الإنتاج المجهولة الهوية حسب المجال والبنية الهندسية والأثر التجاري — مرّر المؤشر على أي لوحة لتوسيعها.",
      exploreLabel: "استكشاف دراسة الحالة",
    },
    detail: {
      backToAll: "العودة إلى دراسات الحالة",
      industryLabel: "القطاع",
      categoryLabel: "الفئة",
      scopeLabel: "النطاق",
      scopeValue: "تسليم متكامل",
      statusLabel: "الحالة",
      statusValue: "قيد الإنتاج",
      chapters: ["التحدي", "البنية الهندسية", "القدرات"],
      challengeTitle: "التحدي",
      challengePoints: [
        "تسببت المسارات المجزأة في إبطاء استجابة العملاء ودورات المراجعة.",
        "تطلبت المواصفات الفنية الدقيقة عرضاً واضحاً وسهل القراءة عبر جميع الأجهزة.",
        "أثّرت اختناقات الأداء على تفاعل الجوال خلال فترات ذروة الزيارات.",
        "أدت عمليات التسليم اليدوية إلى أعباء تشغيلية غير ضرورية على الفرق الداخلية.",
      ],
      solutionTitle: "الحل الهندسي",
      solutionPoints: [
        "بنية مكونات معيارية مصممة للتحديثات السريعة والتوسع طويل المدى.",
        "تحسين تسليم الوسائط، وطبقات التخزين المؤقت، وهندسة التخطيط المتجاوب.",
        "حدود API نظيفة مع التحقق من المدخلات، والتسجيل المهيكل، ومعالجة الأخطاء.",
        "أنماط وصول قائمة على الأدوار وفحوصات جودة آلية عبر المسارات الحرجة.",
      ],
      resultsTitle: "النتائج الرئيسية",
      techLabel: "القدرات والتقنيات",
      capabilitiesText:
        "مُهندَس للموثوقية وسهولة الصيانة والتسليم السلس لفرق العمليات الداخلية مع توثيق نظيف وبوابات جودة آلية ومراقبة واضحة.",
      capabilitiesPoints: [
        "مراجعة شاملة للبنية المعمارية ومخطط الاكتشاف التقني.",
        "واجهة مستخدم متجاوبة وسهلة الوصول مصممة للسرعة والوضوح.",
        "خط نشر CI/CD آلي مع إطلاقات بدون توقف.",
        "توثيق تسليم كامل وأدلة تشغيلية.",
      ],
      ctaTitle: "هل أنت مستعد لبناء نظام مماثل؟",
      ctaSubtitle: "تحدث مع فريقنا الهندسي حول البنية المعمارية والجدول الزمني وأهداف التسليم.",
      ctaButton: "ابدأ محادثة",
      prevStudy: "دراسة الحالة السابقة",
      nextStudy: "دراسة الحالة التالية",
      relatedCapabilitiesLabel: "القدرات ذات الصلة",
      relatedSectionAria: "الخدمات والمنصات ذات الصلة",
      relatedTypes: {
        Service: "الخدمة",
        Product: "المنتج",
        Industry: "القطاع",
      },
      relatedLabels: {
        "Web Application Development": "تطوير تطبيقات الويب",
        "UI/UX & Product Design": "تصميم واجهة وتجربة المستخدم",
        "Prefab & Smart Housing": "الإسكان الذكي والمسبق الصنع",
        "AI & Intelligent Automation": "الذكاء الاصطناعي والأتمتة الذكية",
        "Custom Software Development": "تطوير البرمجيات المخصصة",
        "Global Trade & Export": "التجارة العالمية والتصدير",
        "PPE Detection & Safety AI": "كشف معدات الحماية وذكاء السلامة",
        "Industrial Safety & EHS": "السلامة الصناعية وEHS",
        "Cloud Architecture & DevOps": "البنية السحابية وDevOps",
        "Enterprise SaaS Platforms": "منصات SaaS للمؤسسات",
        "Accupose Posture AI": "Accupose لتحليل القوام بالذكاء الاصطناعي",
        "Computer Vision & OCR": "الرؤية الحاسوبية وOCR",
        "Healthcare & Wellness": "الرعاية الصحية والعافية",
        "Mobile App Development": "تطوير تطبيقات الجوال",
        "Media & Streaming": "الإعلام والبث الرقمي",
        "Enterprise AI Platforms": "منصات الذكاء الاصطناعي للمؤسسات",
      },
    },
    studies: {
      "cazanoo-prefab-smart-housing": {
        category: "العمارة المعيارية",
        industry: "الإسكان الذكي ومسبق الصنع",
        title: "منصة الإسكان المعياري الذكي ومُهيئ التصاميم",
        description:
          "منصة رقمية تفاعلية تستعرض الإسكان المعياري الدقيق، وتكامل الطاقة الذكية، وتكوينات البناء الافتراضية.",
        challenge:
          "نقل المواصفات الهندسية المعقدة، ومخططات الطوابق ثلاثية الأبعاد، ومسارات استفسار المشترين بسلاسة في تجربة ويب سريعة ومتجاوبة.",
        solution:
          "تصميم وهندسة كتالوج معياري نظيف مع تحميل متجاوب للأصول، وفلاتر مواصفات ديناميكية، وتوجيه آلي للاستشارات.",
        results: [
          "سرعة تحميل أقل من ثانية عبر الجوال وسطح المكتب",
          "تبسيط مسار استشارة المشترين وتأهيل الطلبات",
          "تنقل بديهي للتفاصيل المعمارية والهندسية",
        ],
        tags: ["هندسة الويب", "تصميم UI/UX", "الأداء", "تقنية معيارية"],
      },
      "a-and-b-impex-global-trade": {
        category: "أتمتة التجارة",
        industry: "التصدير واللوجستيات العالمية",
        title: "كتالوج التصدير المدعوم بالذكاء الاصطناعي ونظام RFQ",
        description:
          "بوابة تصدير مدعومة بالذكاء الاصطناعي مع بحث ذكي عن المنتجات، وتوجيه آلي لطلبات الأسعار RFQ، وتتبع الشحنات عبر المناطق الزمنية.",
        challenge:
          "احتاج المشترون الدوليون إلى رؤية واضحة لتشكيلات المنتجات الواسعة، والمواصفات الفنية، ومعايير الشحن عبر مناطق زمنية متغيرة.",
        solution:
          "تطوير واجهة تصدير متكاملة مع فهرسة بحث سريعة، وكتالوجات منظمة، وتوجيه آلي لعروض الأسعار.",
        results: [
          "تسريع دورات التسعير الدولية",
          "إلغاء تبادل مواصفات المنتجات يدوياً",
          "كتالوج محسّن للجوال وجاهز للمعارض التجارية الدولية",
        ],
        tags: ["التجارة الدولية", "بحث الكتالوج", "لوجستيات B2B", "أتمتة RFQ"],
      },
      "ambit-triangle-industrial-safety": {
        category: "الامتثال والسلامة المهنية",
        industry: "التصنيع الصناعي",
        title: "منصة السلامة الصناعية والامتثال",
        description:
          "نظام متخصص لإدارة الامتثال والمخاطر مصمم للصناعات الثقيلة وبروتوكولات السلامة للمواد الخطرة.",
        challenge:
          "تطلب الالتزام بمعايير الصحة المهنية الصارمة توزيعاً منظماً للإجراءات والتحقق الشفاف من التدريب في مواقع العمل.",
        solution:
          "بناء بوابة امتثال مركزية تضم مكتبات بروتوكولات مصنفة، وبطاقات طوارئ سريعة المرجع، وتتبع عمليات التفتيش.",
        results: [
          "استرجاع سريع لوثائق السلامة والامتثال",
          "توحيد مسارات التدقيق عبر مواقع العمل النشطة",
          "صفر توقف خلال المناوبات التشغيلية الحرجة",
        ],
        tags: ["الامتثال", "السلامة الصناعية", "هندسة البوابات", "سجلات التدقيق"],
      },
      "bec-global-corporate-platform": {
        category: "منصة مؤسسية",
        industry: "الاستشارات والتجارة العالمية",
        title: "البوابة المؤسسية العالمية للاستشارات والتجارة",
        description:
          "مقر رقمي مؤسسي مصمم لعرض شبكات التجارة الدولية، والاستشارات المؤسسية، ومنظومات الشركاء.",
        challenge:
          "تأسيس حضور رقمي مؤسسي موثوق قادر على خدمة الشركاء وأصحاب المصلحة العالميين بسلاسة.",
        solution:
          "هندسة بوابة مؤسسية جاهزة لتعدد اللغات مع بنية معلومات واضحة، وبيانات مهيكلة، واستضافة سحابية مرنة.",
        results: [
          "تعزيز المصداقية المؤسسية عبر الأسواق العالمية",
          "تسهيل تدفقات التواصل مع الشركاء عبر الحدود",
          "الالتزام الكامل بمعايير إتاحة الوصول و SEO الحديثة",
        ],
        tags: ["ويب مؤسسي", "بنية المعلومات", "الاستضافة السحابية", "متعدد اللغات"],
      },
      "clinical-posture-analytics-healthtech": {
        category: "الذكاء الاصطناعي الصحي",
        industry: "التقنية الصحية",
        title: "التحليل السريري للقوام والميكانيكا الحيوية",
        description:
          "واجهة متقدمة لتقييم القوام والميكانيكا الحيوية مصممة لأخصائيي العلاج الطبيعي، وخبراء بيئة العمل، وعيادات إعادة التأهيل.",
        challenge:
          "تحويل إحداثيات الهيكل العظمي وتحليلات القوام إلى رسوم بيانية واضحة وقابلة للتنفيذ للأطباء والمرضى.",
        solution:
          "تطوير بوابة سريرية مريحة تضم مخططات الزوايا الحيوية، وتتبع التعافي الزمني، والتقارير المشفرة.",
        results: [
          "تسريع وتبسيط التوثيق السريري وتقارير المرضى",
          "تغذية راجعة بصرية واضحة لتحسن القوام للمرضى",
          "عزل البيانات المصمم للخصوصية والتحكم بالوصول عبر RBAC",
        ],
        tags: ["HealthTech", "التحليل الحيوي", "تصور البيانات", "RBAC"],
      },
      "abir-ayurveda-wellness-tech": {
        category: "الرعاية الصحية الرقمية",
        industry: "العافية السريرية",
        title: "بوابة العافية السريرية الرقمية وحجز المواعيد",
        description:
          "بوابة عافية رقمية تركز على المريض وتدمج استشارات الممارسين، وكتالوجات العلاجات، وجدولة المواعيد.",
        challenge:
          "الدمج بين العلاجات الشمولية التقليدية والحجز الرقمي الحديث ومسارات استقبال المرضى الآمنة.",
        solution:
          "تصميم تجربة بصرية هادئة مقترنة بجدولة مواعيد سريعة، ونماذج استقبال منظمة، وفهرسة للخدمات.",
        results: [
          "زيادة ملحوظة في حجوزات المواعيد عبر الإنترنت",
          "تقليل عوائق التسجيل للمرضى الجدد",
          "رضا مرتفع بفضل تأكيدات الجدولة الآلية",
        ],
        tags: ["واجهات صحية", "محرك المواعيد", "تصميم متجاوب", "مسارات الاستقبال"],
      },
      "tetas-podcast-media-streaming": {
        category: "بث الوسائط",
        industry: "البث الرقمي",
        title: "بث الصوت عالي الجودة والتوزيع الرقمي",
        description:
          "بوابة متخصصة للبث والتوزيع مصممة لتشغيل الصوت عالي الدقة، وتصنيف الحلقات، وتحليلات المستمعين.",
        challenge:
          "تقديم تشغيل صوتي مستمر عبر الأجهزة المحمولة بزمن تأخير منخفض وتوزيع RSS موثوق.",
        solution:
          "هندسة واجهة ويب تركز على الصوت مع تشغيل مستمر في الخلفية، ونصوص للحلقات، وروابط مباشرة متعددة القنوات.",
        results: [
          "تشغيل صوتي بدون تقطيع عبر شبكات الجوال المتقلبة",
          "توسيع تفاعل المستمعين والنمو متعدد القنوات",
          "تبسيط مسار النشر لفرق الإنتاج",
        ],
        tags: ["بث الوسائط", "محرك الصوت", "أداء الويب", "التوزيع الرقمي"],
      },
    },
  },
};
