import type { Locale } from "../i18n";
import type { Phase } from "@/components/industries/IndustryEffects";

export interface IndustryDetailTranslation {
  breadcrumbRoot: string;
  discussCta: string;
  allIndustriesCta: string;
  glanceFocusPrefix: string;
  glanceUptimeLabel: string;
  sections: { id: string; label: string }[];
  fact1Prefix: string;
  fact2Label: string;
  fact3Label: string;
  capLabel: string;
  capTitlePrefix: string;
  capDescPrefix: string;
  platformLabel: string;
  platformTitle: string;
  platformUptimeLabel: string;
  platformDesc: string;
  platformTags: string[];
  pillars: { title: string; desc: string }[];
  deliveryLabel: string;
  deliveryTitle: string;
  deliverySub: string;
  steps: Phase[];
  exploreLabel: string;
  exploreTitle: string;
  ctaTitlePrefix: string;
  ctaTitleSuffix: string;
  ctaSub: string;
  ctaBtn: string;
  industries: Record<string, { name: string; shortDescription: string; focusAreas: string[] }>;
}

export const INDUSTRY_DETAIL_TRANSLATIONS: Record<Locale, IndustryDetailTranslation> = {
  en: {
    breadcrumbRoot: "Industries",
    discussCta: "Discuss sector requirements",
    allIndustriesCta: "All industries",
    glanceFocusPrefix: "Focus areas in",
    glanceUptimeLabel: "Target uptime under load",
    sections: [
      { id: "capabilities", label: "Capabilities" },
      { id: "platform", label: "Platform" },
      { id: "delivery", label: "Delivery" },
      { id: "industries", label: "Industries" },
    ],
    fact1Prefix: "Focus areas we engineer for in",
    fact2Label: "Industries served under one engineering standard",
    fact3Label: "Delivery phases, from discovery to scale",
    capLabel: "Sector capabilities",
    capTitlePrefix: "Engineered for",
    capDescPrefix:
      "Roacs Corporation builds resilient, production-grade software tailored to the operational, regulatory, and scalability demands of",
    platformLabel: "Platform foundations",
    platformTitle: "Built to stay secure, available and scalable",
    platformUptimeLabel: "Target production uptime",
    platformDesc:
      "Multi-zone cloud architecture engineered with automatic failover, zero-downtime deployments, and continuous 24/7 observability.",
    platformTags: ["Multi-Region Failover", "Zero-Trust Security", "24/7 Telemetry"],
    pillars: [
      { title: "Enterprise Security", desc: "Role-based access, encrypted data pipelines, and audit-ready compliance." },
      { title: "High Availability", desc: "Cloud-native architecture engineered for 99.98% uptime under load." },
      { title: "Modular Scale", desc: "Clean APIs and microservices that evolve with your business." },
    ],
    deliveryLabel: "How we deliver",
    deliveryTitle: "From first workshop to production scale",
    deliverySub: "Four phases, each with clear outputs you can review before we move on.",
    steps: [
      {
        title: "Discover",
        duration: "1–2 weeks",
        text: "We map workflows, users and regulatory limits before any code is written, so the build starts on solid ground.",
        points: ["Stakeholder and domain workshops", "Risk and compliance review", "Scoped roadmap and milestones"],
        outputs: ["Requirements brief", "Risk register", "Delivery roadmap"],
        team: ["Solution architect", "Business analyst"],
      },
      {
        title: "Design",
        duration: "2–3 weeks",
        text: "Architecture and interface are shaped together so the system fits how your teams actually work.",
        points: ["Reference architecture", "Clickable prototypes tested with users", "Security and access design"],
        outputs: ["Architecture blueprint", "Validated prototype", "Security model"],
        team: ["Architect", "UX lead", "Security engineer"],
      },
      {
        title: "Build",
        duration: "Iterative sprints",
        text: "Short release cycles with automated testing keep quality visible at every step.",
        points: ["Cloud-native services and APIs", "Continuous integration and delivery", "Regular demos with your team"],
        outputs: ["Working release every sprint", "Automated test suite", "Release documentation"],
        team: ["Engineering", "QA", "DevOps"],
      },
      {
        title: "Scale",
        duration: "Ongoing",
        text: "After launch we monitor, tune and extend the platform as your business grows.",
        points: ["Observability and incident response", "Performance and cost tuning", "Roadmap for new modules"],
        outputs: ["Monitoring dashboards", "Runbooks and SLAs", "Growth roadmap"],
        team: ["Platform engineers", "Support"],
      },
    ],
    exploreLabel: "Explore more",
    exploreTitle: "Other industries we serve",
    ctaTitlePrefix: "Building in",
    ctaTitleSuffix: "? Let’s scope it together.",
    ctaSub: "Tell us about your product, your users and your constraints. We will come back with a plan.",
    ctaBtn: "Start a conversation",
    industries: {},
  },
  fr: {
    breadcrumbRoot: "Secteurs",
    discussCta: "Discuter de vos besoins",
    allIndustriesCta: "Tous les secteurs",
    glanceFocusPrefix: "Domaines clés en",
    glanceUptimeLabel: "Disponibilité cible sous charge",
    sections: [
      { id: "capabilities", label: "Capacités" },
      { id: "platform", label: "Plateforme" },
      { id: "delivery", label: "Livraison" },
      { id: "industries", label: "Secteurs" },
    ],
    fact1Prefix: "Domaines clés développés pour",
    fact2Label: "Secteurs servis selon un même standard d'ingénierie",
    fact3Label: "Phases de livraison, de la découverte à l'échelle",
    capLabel: "Capacités sectorielles",
    capTitlePrefix: "Conçu pour",
    capDescPrefix:
      "Roacs Corporation conçoit des logiciels résilients de qualité production adaptés aux exigences opérationnelles, réglementaires et d'échelle de",
    platformLabel: "Fondations plateforme",
    platformTitle: "Conçu pour rester sécurisé, disponible et évolutif",
    platformUptimeLabel: "Disponibilité cible en production",
    platformDesc:
      "Architecture cloud multi-zones avec basculement automatique, déploiements sans interruption et observabilité continue 24/7.",
    platformTags: ["Basculement Multi-Régions", "Sécurité Zero-Trust", "Télémétrie 24/7"],
    pillars: [
      { title: "Sécurité Entreprise", desc: "Accès par rôle, pipelines chiffrés et conformité prête pour l'audit." },
      { title: "Haute Disponibilité", desc: "Architecture cloud-native visant 99,98 % de disponibilité sous charge." },
      { title: "Échelle Modulaire", desc: "API propres et microservices qui évoluent avec votre activité." },
    ],
    deliveryLabel: "Notre méthode",
    deliveryTitle: "Du premier atelier à l'échelle de production",
    deliverySub: "Quatre phases, chacune avec des livrables clairs à valider avant l'étape suivante.",
    steps: [
      {
        title: "Découverte",
        duration: "1–2 semaines",
        text: "Nous cartographions flux, utilisateurs et contraintes réglementaires avant d'écrire la moindre ligne de code.",
        points: ["Ateliers métier et parties prenantes", "Revue des risques et conformité", "Feuille de route et jalons"],
        outputs: ["Cahier des besoins", "Registre des risques", "Feuille de route"],
        team: ["Architecte solutions", "Analyste métier"],
      },
      {
        title: "Conception",
        duration: "2–3 semaines",
        text: "Architecture et interface sont pensées ensemble pour s'adapter au travail réel de vos équipes.",
        points: ["Architecture de référence", "Prototypes cliquables testés", "Modèle de sécurité et d'accès"],
        outputs: ["Plan d'architecture", "Prototype validé", "Modèle de sécurité"],
        team: ["Architecte", "Lead UX", "Ingénieur sécurité"],
      },
      {
        title: "Construction",
        duration: "Sprints itératifs",
        text: "Des cycles courts avec tests automatisés rendent la qualité visible à chaque étape.",
        points: ["Services cloud-native et API", "Intégration et livraison continues", "Démos régulières avec vos équipes"],
        outputs: ["Version fonctionnelle par sprint", "Suite de tests automatisés", "Documentation"],
        team: ["Ingénierie", "QA", "DevOps"],
      },
      {
        title: "Évolution",
        duration: "Continu",
        text: "Après le lancement, nous supervisons, optimisons et étendons la plateforme selon votre croissance.",
        points: ["Observabilité et réponse aux incidents", "Optimisation performance et coûts", "Feuille de route modulaire"],
        outputs: ["Tableaux de bord", "Runbooks et SLA", "Plan d'évolution"],
        team: ["Ingénieurs plateforme", "Support"],
      },
    ],
    exploreLabel: "Explorer plus",
    exploreTitle: "Autres secteurs que nous servons",
    ctaTitlePrefix: "Un projet en",
    ctaTitleSuffix: " ? Cadrons-le ensemble.",
    ctaSub: "Parlez-nous de votre produit, de vos utilisateurs et de vos contraintes. Nous reviendrons avec un plan.",
    ctaBtn: "Démarrer une conversation",
    industries: {
      "healthcare-wellness": {
        name: "Santé & Bien-être",
        shortDescription: "Portails cliniques, télémédecine, analyse biomécanique de la posture et parcours patients axés sur la confidentialité.",
        focusAreas: ["Télémédecine & Portails Cliniques", "Pipelines de Données Sécurisés", "Automatisation de l'Accueil Patient"],
      },
      "fintech-banking": {
        name: "FinTech & Banque",
        shortDescription: "Systèmes de paiement sécurisés, détection de fraude en temps réel et infrastructures de conformité.",
        focusAreas: ["Passerelles de Paiement", "Moteurs de Conformité KYC/AML", "Tableaux de Bord Temps Réel"],
      },
      "ecommerce-retail": {
        name: "E-commerce & Distribution",
        shortDescription: "Boutiques à fort trafic, synchronisation ERP omnicanale et expériences d'achat personnalisées.",
        focusAreas: ["Architectures Headless", "Synchronisation Stock & ERP", "Tunnel d'Achat Optimisé"],
      },
      "global-logistics": {
        name: "Logistique Mondiale",
        shortDescription: "Suivi de flotte en temps réel, automatisation de la chaîne d'approvisionnement et portails douaniers.",
        focusAreas: ["Télémétrie de Flotte", "Automatisation Entrepôt", "Visibilité Multi-Transporteurs"],
      },
      "e-governance-public-sector": {
        name: "e-Gouvernance & Secteur Public",
        shortDescription: "Portails citoyens, identité numérique vérifiable et flux réglementaires sécurisés.",
        focusAreas: ["Portails Services Citoyens", "Identité Numérique", "Archivage & Audit Public"],
      },
      "smart-housing": {
        name: "Habitat Préfabriqué & Intelligent",
        shortDescription: "Construction modulaire, configurateurs 3D et intégration énergétique intelligente.",
        focusAreas: ["Configurateurs Modulaires", "Gestion Énergétique IoT", "Portails Acheteurs"],
      },
      "manufacturing-iot": {
        name: "Industrie & IoT",
        shortDescription: "Maintenance prédictive, télémétrie d'usine en direct et pilotage de production.",
        focusAreas: ["Capteurs & Télémétrie IIoT", "Maintenance Prédictive", "Tableaux de Bord Usine"],
      },
      "industrial-safety": {
        name: "Sécurité Industrielle & EHS",
        shortDescription: "Détection EPI par vision IA, signalement d'incidents et bibliothèques de conformité.",
        focusAreas: ["Vision IA & Détection EPI", "Portails de Conformité EHS", "Inspections Terrain"],
      },
      "global-trade": {
        name: "Commerce International",
        shortDescription: "Commerce transfrontalier, catalogues export assistés par IA et automatisation RFQ.",
        focusAreas: ["Catalogues Export B2B", "Automatisation RFQ", "Conformité Douanière"],
      },
      "ai-intelligent-systems": {
        name: "IA & Systèmes Intelligents",
        shortDescription: "Assistants RAG privés, pipelines OCR intelligents et automatisation des processus.",
        focusAreas: ["RAG Privé & LLM", "Pipelines OCR & Documents", "Agents d'Automatisation"],
      },
      "travel-hospitality": {
        name: "Voyage & Hôtellerie",
        shortDescription: "Moteurs de réservation en temps réel, applications d'itinéraires et portails partenaires.",
        focusAreas: ["Moteurs de Réservation", "Gestion d'Itinéraires", "Intégrations GDS & Canaux"],
      },
      "media-streaming": {
        name: "Médias & Streaming",
        shortDescription: "Plateformes vidéo et audio à faible latence, syndication et analytique d'audience.",
        focusAreas: ["Streaming Faible Latence", "Syndication Multi-Canaux", "Analytique d'Audience"],
      },
      "enterprise-saas": {
        name: "SaaS Entreprise",
        shortDescription: "Plateformes cloud multi-locataires conçues pour la scalabilité, le RBAC et la haute disponibilité.",
        focusAreas: ["Architecture Multi-Locataires", "Facturation & RBAC", "API & Écosystème"],
      },
    },
  },
  es: {
    breadcrumbRoot: "Industrias",
    discussCta: "Analizar requisitos",
    allIndustriesCta: "Todas las industrias",
    glanceFocusPrefix: "Áreas clave en",
    glanceUptimeLabel: "Disponibilidad objetivo bajo carga",
    sections: [
      { id: "capabilities", label: "Capacidades" },
      { id: "platform", label: "Plataforma" },
      { id: "delivery", label: "Entrega" },
      { id: "industries", label: "Industrias" },
    ],
    fact1Prefix: "Áreas clave diseñadas para",
    fact2Label: "Industrias atendidas bajo un mismo estándar de ingeniería",
    fact3Label: "Fases de entrega, del descubrimiento al escalado",
    capLabel: "Capacidades sectoriales",
    capTitlePrefix: "Diseñado para",
    capDescPrefix:
      "Roacs Corporation construye software resiliente de nivel productivo adaptado a las exigencias operativas, regulatorias y de escala de",
    platformLabel: "Bases de la plataforma",
    platformTitle: "Construido para ser seguro, disponible y escalable",
    platformUptimeLabel: "Disponibilidad objetivo en producción",
    platformDesc:
      "Arquitectura cloud multizona con conmutación por error automática, despliegues sin interrupciones y observabilidad 24/7.",
    platformTags: ["Failover Multirregión", "Seguridad Zero-Trust", "Telemetría 24/7"],
    pillars: [
      { title: "Seguridad Empresarial", desc: "Acceso por roles, pipelines cifrados y cumplimiento listo para auditoría." },
      { title: "Alta Disponibilidad", desc: "Arquitectura cloud-native diseñada para 99,98 % de disponibilidad." },
      { title: "Escala Modular", desc: "APIs limpias y microservicios que evolucionan con tu negocio." },
    ],
    deliveryLabel: "Cómo entregamos",
    deliveryTitle: "Del primer taller a la escala en producción",
    deliverySub: "Cuatro fases, cada una con entregables claros para revisar antes de avanzar.",
    steps: [
      {
        title: "Descubrimiento",
        duration: "1–2 semanas",
        text: "Mapeamos flujos, usuarios y límites regulatorios antes de escribir código, para construir sobre bases sólidas.",
        points: ["Talleres con negocio y dominio", "Revisión de riesgos y cumplimiento", "Hoja de ruta e hitos"],
        outputs: ["Resumen de requisitos", "Registro de riesgos", "Hoja de ruta"],
        team: ["Arquitecto de soluciones", "Analista de negocio"],
      },
      {
        title: "Diseño",
        duration: "2–3 semanas",
        text: "Arquitectura e interfaz se diseñan juntas para adaptarse a cómo trabajan realmente tus equipos.",
        points: ["Arquitectura de referencia", "Prototipos interactivos validados", "Diseño de seguridad y acceso"],
        outputs: ["Plano de arquitectura", "Prototipo validado", "Modelo de seguridad"],
        team: ["Arquitecto", "Líder UX", "Ingeniero de seguridad"],
      },
      {
        title: "Construcción",
        duration: "Sprints iterativos",
        text: "Ciclos cortos con pruebas automatizadas mantienen la calidad visible en cada paso.",
        points: ["Servicios cloud-native y APIs", "Integración y entrega continuas", "Demos periódicas con tu equipo"],
        outputs: ["Entrega funcional por sprint", "Suite de pruebas", "Documentación"],
        team: ["Ingeniería", "QA", "DevOps"],
      },
      {
        title: "Escala",
        duration: "Continuo",
        text: "Tras el lanzamiento monitorizamos, optimizamos y ampliamos la plataforma conforme crece tu negocio.",
        points: ["Observabilidad y respuesta a incidentes", "Ajuste de rendimiento y costes", "Hoja de ruta de nuevos módulos"],
        outputs: ["Paneles de monitoreo", "Runbooks y SLAs", "Plan de crecimiento"],
        team: ["Ingenieros de plataforma", "Soporte"],
      },
    ],
    exploreLabel: "Explorar más",
    exploreTitle: "Otras industrias que atendemos",
    ctaTitlePrefix: "¿Construyendo en",
    ctaTitleSuffix: "? Definámoslo juntos.",
    ctaSub: "Cuéntanos sobre tu producto, tus usuarios y tus restricciones. Volveremos con un plan.",
    ctaBtn: "Iniciar una conversación",
    industries: {
      "healthcare-wellness": {
        name: "Salud y Bienestar",
        shortDescription: "Portales clínicos, telemedicina, analítica biomecánica de postura y flujos orientados a la privacidad.",
        focusAreas: ["Telemedicina y Portales Clínicos", "Pipelines de Datos Seguros", "Automatización de Admisión"],
      },
      "fintech-banking": {
        name: "FinTech y Banca",
        shortDescription: "Infraestructuras de pago seguras, detección de fraude en tiempo real y cumplimiento.",
        focusAreas: ["Pasarelas de Pago", "Motores KYC/AML", "Paneles Financieros en Tiempo Real"],
      },
      "ecommerce-retail": {
        name: "Comercio Electrónico y Minorista",
        shortDescription: "Tiendas de alto tráfico, sincronización ERP omnicanal y experiencias de compra rápidas.",
        focusAreas: ["Comercio Headless", "Sincronización ERP e Inventario", "Checkout Optimizado"],
      },
      "global-logistics": {
        name: "Logística Global",
        shortDescription: "Seguimiento de flotas, automatización de cadena de suministro y portales aduaneros.",
        focusAreas: ["Telemetría de Flotas", "Automatización de Almacén", "Visibilidad Multi-Transportista"],
      },
      "e-governance-public-sector": {
        name: "e-Gobernanza y Sector Público",
        shortDescription: "Portales ciudadanos, identidad digital verificable y flujos regulatorios seguros.",
        focusAreas: ["Portales Ciudadanos", "Identidad Digital", "Auditoría y Archivo Público"],
      },
      "smart-housing": {
        name: "Vivienda Prefabricada e Inteligente",
        shortDescription: "Construcción modular, configuradores 3D e integración energética inteligente.",
        focusAreas: ["Configuradores Modulares", "Gestión Energética IoT", "Portales de Compradores"],
      },
      "manufacturing-iot": {
        name: "Manufactura e IoT",
        shortDescription: "Mantenimiento predictivo, telemetría de planta en vivo y control de producción.",
        focusAreas: ["Sensores y Telemetría IIoT", "Mantenimiento Predictivo", "Paneles de Planta"],
      },
      "industrial-safety": {
        name: "Seguridad Industrial y EHS",
        shortDescription: "Detección de EPP por visión IA, reporte de incidentes y portales de cumplimiento.",
        focusAreas: ["Visión IA y Detección EPP", "Portales de Cumplimiento EHS", "Inspecciones en Campo"],
      },
      "global-trade": {
        name: "Comercio Global",
        shortDescription: "Comercio transfronterizo, catálogos de exportación con IA y automatización RFQ.",
        focusAreas: ["Catálogos Exportación B2B", "Automatización RFQ", "Cumplimiento Aduanero"],
      },
      "ai-intelligent-systems": {
        name: "IA y Sistemas Inteligentes",
        shortDescription: "Asistentes RAG privados, pipelines OCR inteligentes y automatización de flujos.",
        focusAreas: ["RAG Privado y LLM", "Pipelines OCR Documental", "Agentes de Automatización"],
      },
      "travel-hospitality": {
        name: "Viajes y Hospitalidad",
        shortDescription: "Motores de reserva en tiempo real, apps de itinerarios y portales de socios.",
        focusAreas: ["Motores de Reserva", "Gestión de Itinerarios", "Integraciones GDS y Canales"],
      },
      "media-streaming": {
        name: "Medios y Streaming",
        shortDescription: "Plataformas de video y audio de baja latencia, sindicación y analítica.",
        focusAreas: ["Streaming Baja Latencia", "Sindicación Multicanal", "Analítica de Audiencia"],
      },
      "enterprise-saas": {
        name: "SaaS Empresarial",
        shortDescription: "Plataformas cloud multi-tenant diseñadas para escalar con RBAC y alta disponibilidad.",
        focusAreas: ["Arquitectura Multi-Tenant", "Facturación y RBAC", "APIs y Ecosistema"],
      },
    },
  },
  ar: {
    breadcrumbRoot: "القطاعات",
    discussCta: "ناقش متطلبات القطاع",
    allIndustriesCta: "جميع القطاعات",
    glanceFocusPrefix: "مجالات التركيز في",
    glanceUptimeLabel: "التوافر المستهدف تحت الضغط",
    sections: [
      { id: "capabilities", label: "القدرات" },
      { id: "platform", label: "المنصة" },
      { id: "delivery", label: "التسليم" },
      { id: "industries", label: "القطاعات" },
    ],
    fact1Prefix: "مجالات تركيز نهندسها في",
    fact2Label: "قطاعات نخدمها وفق معيار هندسي موحد",
    fact3Label: "مراحل تسليم من الاكتشاف إلى التوسع",
    capLabel: "قدرات القطاع",
    capTitlePrefix: "مُهندَس لـ",
    capDescPrefix:
      "تبني Roacs Corporation برمجيات مرنة بمستوى الإنتاج مصممة لتلبية المتطلبات التشغيلية والتنظيمية والتوسعية لقطاع",
    platformLabel: "أسس المنصة",
    platformTitle: "مبنية لتبقى آمنة ومتاحة وقابلة للتوسع",
    platformUptimeLabel: "التوافر المستهدف في الإنتاج",
    platformDesc:
      "بنية سحابية متعددة المناطق مزودة بتجاوز تلقائي للأعطال ونشر بدون توقف ومراقبة مستمرة على مدار الساعة.",
    platformTags: ["تجاوز أعطال متعدد المناطق", "أمان Zero-Trust", "قياس 24/7"],
    pillars: [
      { title: "أمان مؤسسي", desc: "وصول قائم على الأدوار وخطوط بيانات مشفرة وامتثال جاهز للتدقيق." },
      { title: "توافر عالٍ", desc: "بنية سحابية مصممة لتوافر 99.98% تحت الأحمال العالية." },
      { title: "توسع معياري", desc: "واجهات API نظيفة وخدمات مصغرة تتطور مع نمو أعمالك." },
    ],
    deliveryLabel: "كيف نسلّم",
    deliveryTitle: "من الورشة الأولى إلى الإنتاج الكامل",
    deliverySub: "أربع مراحل، لكل منها مخرجات واضحة يمكنك مراجعتها قبل الانتقال للتالي.",
    steps: [
      {
        title: "الاكتشاف",
        duration: "1–2 أسبوع",
        text: "نرسم مسارات العمل والمستخدمين والحدود التنظيمية قبل كتابة أي شيفرة لنبدأ على أساس متين.",
        points: ["ورش عمل مع أصحاب المصلحة", "مراجعة المخاطر والامتثال", "خارطة طريق ومعالم محددة"],
        outputs: ["ملخص المتطلبات", "سجل المخاطر", "خارطة طريق التسليم"],
        team: ["مهندس حلول", "محلل أعمال"],
      },
      {
        title: "التصميم",
        duration: "2–3 أسابيع",
        text: "تُصاغ البنية المعمارية والواجهة معاً لتناسب طريقة عمل فرقك فعلياً.",
        points: ["البنية المرجعية", "نماذج أولية تفاعلية مختبرة", "تصميم الأمان والصلاحيات"],
        outputs: ["مخطط البنية", "نموذج أولي معتمد", "نموذج الأمان"],
        team: ["مهندس معماري", "قائد UX", "مهندس أمان"],
      },
      {
        title: "البناء",
        duration: "دورات تكرارية",
        text: "دورات إطلاق قصيرة مع اختبارات آلية تجعل الجودة واضحة في كل خطوة.",
        points: ["خدمات سحابية وواجهات API", "تكامل وتسليم مستمران", "عروض دورية مع فريقك"],
        outputs: ["إصدار عملي كل دورة", "حزمة اختبارات آلية", "توثيق الإطلاق"],
        team: ["الهندسة", "ضمان الجودة", "DevOps"],
      },
      {
        title: "التوسع",
        duration: "مستمر",
        text: "بعد الإطلاق نراقب المنصة ونضبطها ونوسعها مع نمو أعمالك.",
        points: ["المراقبة والاستجابة للحوادث", "ضبط الأداء والتكلفة", "خارطة طريق للوحدات الجديدة"],
        outputs: ["لوحات المراقبة", "أدلة التشغيل و SLAs", "خارطة النمو"],
        team: ["مهندسو المنصة", "الدعم"],
      },
    ],
    exploreLabel: "استكشف المزيد",
    exploreTitle: "قطاعات أخرى نخدمها",
    ctaTitlePrefix: "تبني في قطاع",
    ctaTitleSuffix: "؟ لنخطط لها معاً.",
    ctaSub: "أخبرنا عن منتجك ومستخدميك وقيودك، وسنعود إليك بخطة واضحة.",
    ctaBtn: "ابدأ محادثة",
    industries: {
      "healthcare-wellness": {
        name: "الرعاية الصحية والعافية",
        shortDescription: "بوابات سريرية، وتطبيب عن بُعد، وتحليلات حيوية للقوام، ومسارات مرضى مصممة لحماية الخصوصية.",
        focusAreas: ["التطبيب عن بُعد والبوابات السريرية", "خطوط بيانات محمية للخصوصية", "أتمتة استقبال المرضى"],
      },
      "fintech-banking": {
        name: "التقنية المالية والبنوك",
        shortDescription: "شبكات دفع آمنة، واكتشاف الاحتيال الفوري، وأنظمة الامتثال المالي.",
        focusAreas: ["بوابات الدفع الآمنة", "محركات الامتثال KYC/AML", "لوحات مالية فورية"],
      },
      "ecommerce-retail": {
        name: "التجارة الإلكترونية والتجزئة",
        shortDescription: "متاجر عالية الزيارات، ومزامنة ERP متعددة القنوات، وتجارب تسوق سريعة.",
        focusAreas: ["تجارة Headless", "مزامنة المخزون و ERP", "تحسين مسار الدفع"],
      },
      "global-logistics": {
        name: "اللوجستيات العالمية",
        shortDescription: "تتبع الأساطيل، وأتمتة سلاسل الإمداد، وبوابات التخليص والشحن.",
        focusAreas: ["تتبع الأساطيل الفوري", "أتمتة المستودعات", "رؤية متعددة الناقلين"],
      },
      "e-governance-public-sector": {
        name: "الحكومة الإلكترونية والقطاع العام",
        shortDescription: "بوابات المواطنين، والهوية الرقمية الموثوقة، ومسارات العمل التنظيمية الآمنة.",
        focusAreas: ["بوابات خدمات المواطنين", "الهوية الرقمية", "الأرشفة والتدقيق العام"],
      },
      "smart-housing": {
        name: "الإسكان الذكي ومسبق الصنع",
        shortDescription: "البناء المعياري، ومهيئات التصاميم ثلاثية الأبعاد، وتكامل الطاقة الذكية.",
        focusAreas: ["مهيئات البناء المعياري", "إدارة الطاقة عبر IoT", "بوابات المشترين"],
      },
      "manufacturing-iot": {
        name: "التصنيع وإنترنت الأشياء",
        shortDescription: "الصيانة التنبؤية، وقياس المصانع المباشر، ولوحات تحكم الإنتاج.",
        focusAreas: ["مستشعرات وقياس IIoT", "الصيانة التنبؤية", "لوحات تشغيل المصانع"],
      },
      "industrial-safety": {
        name: "السلامة الصناعية والبيئية EHS",
        shortDescription: "رصد معدات الوقاية بالرؤية الحاسوبية، وتقارير الحوادث، وبوابات الامتثال.",
        focusAreas: ["الرؤية الحاسوبية ورصد PPE", "بوابات الامتثال EHS", "التفتيش الميداني"],
      },
      "global-trade": {
        name: "التجارة العالمية",
        shortDescription: "التجارة العابرة للحدود، وكتالوجات التصدير بالذكاء الاصطناعي، وأتمتة RFQ.",
        focusAreas: ["كتالوجات التصدير B2B", "أتمتة طلبات الأسعار RFQ", "الامتثال الجمركي"],
      },
      "ai-intelligent-systems": {
        name: "الذكاء الاصطناعي والأنظمة الذكية",
        shortDescription: "مساعدات RAG خاصة، وخطوط OCR ذكية، وأتمتة العمليات المؤسسية.",
        focusAreas: ["أنظمة RAG الخاصة و LLM", "خطوط OCR للمستندات", "وكلاء الأتمتة"],
      },
      "travel-hospitality": {
        name: "السفر والضيافة",
        shortDescription: "محركات حجز فورية، وتطبيقات خطط السفر، وبوابات الشركاء.",
        focusAreas: ["محركات الحجز الفوري", "إدارة مسارات الرحلات", "تكاملات GDS والقنوات"],
      },
      "media-streaming": {
        name: "الإعلام والبث الرقمي",
        shortDescription: "منصات فيديو وصوت منخفضة الكمون، والتوزيع متعدد القنوات، وتحليلات الجمهور.",
        focusAreas: ["بث منخفض الكمون", "التوزيع متعدد القنوات", "تحليلات الجمهور"],
      },
      "enterprise-saas": {
        name: "برمجيات SaaS المؤسسية",
        shortDescription: "منصات سحابية متعددة المستأجرين مبنية للتوسع مع RBAC وتوافر عالٍ.",
        focusAreas: ["بنية متعددة المستأجرين", "الفوترة وصلاحيات RBAC", "واجهات API والمنظومة"],
      },
    },
  },
};
