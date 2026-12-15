import type { Locale } from "@/lib/i18n";
import { SERVICE_DETAILS_AI_DATA } from "./serviceDetailsAiData";
import { SERVICE_DETAILS_DEV } from "./serviceDetailsDev";
import { SERVICE_DETAILS_CLOUD } from "./serviceDetailsCloud";
import { SERVICE_DETAILS_STRATEGY } from "./serviceDetailsStrategy";

export interface ServiceDetailOverride {
  title: string;
  shortDescription: string;
  fullDescription: string;
  whatIsTitle: string;
  mosaicHeading: string;
  mosaicCards: { num: string; title: string; desc: string }[];
  whyChooseHeading: string;
  whyChooseDescription: string;
  whyChooseSlides: { num: string; title: string; desc: string }[];
}

export interface ServiceDetailCommonLabels {
  whatIsPrefix: string;
  whatIsSuffix: string;
  ourServicesPrefix: string;
  ourServicesSuffix: string;
  whyChoosePrefix: string;
  lifecycleCenterTop: string;
  lifecycleCenterMain: string;
  lifecycleCenterSub: string;
  lifecycleNodes: {
    plan: string;
    code: string;
    build: string;
    operate: string;
    release: string;
    monitor: string;
    test: string;
    deploy: string;
  };
}

export const SERVICE_DETAIL_COMMON: Record<Locale, ServiceDetailCommonLabels> = {
  en: {
    whatIsPrefix: "What is ",
    whatIsSuffix: "?",
    ourServicesPrefix: "Our ",
    ourServicesSuffix: " Services",
    whyChoosePrefix: "Why Choose ROACS for ",
    lifecycleCenterTop: "AI-",
    lifecycleCenterMain: "Powered",
    lifecycleCenterSub: "Systems",
    lifecycleNodes: {
      plan: "PLAN",
      code: "CODE",
      build: "BUILD",
      operate: "OPERATE",
      release: "RELEASE",
      monitor: "MONITOR",
      test: "TEST",
      deploy: "DEPLOY",
    },
  },
  fr: {
    whatIsPrefix: "Qu'est-ce que ",
    whatIsSuffix: " ?",
    ourServicesPrefix: "Nos services ",
    ourServicesSuffix: "",
    whyChoosePrefix: "Pourquoi choisir ROACS pour ",
    lifecycleCenterTop: "IA-",
    lifecycleCenterMain: "Systèmes",
    lifecycleCenterSub: "Actifs",
    lifecycleNodes: {
      plan: "PLAN",
      code: "CODE",
      build: "BUILD",
      operate: "OPÉRER",
      release: "LIVRER",
      monitor: "SUIVRE",
      test: "TESTER",
      deploy: "DÉPLOYER",
    },
  },
  es: {
    whatIsPrefix: "¿Qué es ",
    whatIsSuffix: "?",
    ourServicesPrefix: "Nuestros servicios de ",
    ourServicesSuffix: "",
    whyChoosePrefix: "Por qué elegir ROACS para ",
    lifecycleCenterTop: "IA-",
    lifecycleCenterMain: "Sistemas",
    lifecycleCenterSub: "Activos",
    lifecycleNodes: {
      plan: "PLAN",
      code: "CÓDIGO",
      build: "BUILD",
      operate: "OPERAR",
      release: "LANZAR",
      monitor: "MONIT.",
      test: "TEST",
      deploy: "DESPL.",
    },
  },
  ar: {
    whatIsPrefix: "ما هو ",
    whatIsSuffix: "؟",
    ourServicesPrefix: "خدماتنا في ",
    ourServicesSuffix: "",
    whyChoosePrefix: "لماذا تختار ROACS لـ ",
    lifecycleCenterTop: "أنظمة",
    lifecycleCenterMain: "الذكاء",
    lifecycleCenterSub: "الاصطناعي",
    lifecycleNodes: {
      plan: "تخطيط",
      code: "برمجة",
      build: "بناء",
      operate: "تشغيل",
      release: "إطلاق",
      monitor: "مراقبة",
      test: "اختبار",
      deploy: "نشر",
    },
  },
};

export const SERVICE_DETAIL_OVERRIDES: Record<
  string,
  Record<Locale, ServiceDetailOverride>
> = {
  ...SERVICE_DETAILS_AI_DATA,
  ...SERVICE_DETAILS_DEV,
  ...SERVICE_DETAILS_CLOUD,
  ...SERVICE_DETAILS_STRATEGY,
  "ai-consulting": {
    en: {
      title: "AI Consulting",
      shortDescription:
        "Practical AI strategy, readiness audits, and architecture planning.",
      fullDescription:
        "AI consulting helps businesses identify where artificial intelligence can create measurable value. It includes AI strategy development, readiness assessment, implementation planning, technology selection, governance, and integration support to improve efficiency, automate operations, and enable data-driven decision-making.",
      whatIsTitle: "What is AI Consulting?",
      mosaicHeading: "Our AI Consulting Services",
      mosaicCards: [
        {
          num: "01",
          title: "AI Consulting Strategy",
          desc: "Practical AI strategy tailored to your business goals, ROI targets, and operational roadmap.",
        },
        {
          num: "02",
          title: "Architecture & Design",
          desc: "Model-agnostic system design, RAG blueprints, and scalable data infrastructure planning.",
        },
        {
          num: "03",
          title: "Custom Implementation",
          desc: "Hands-on pilot delivery integrating LLMs, OCR, or vision models directly into existing apps.",
        },
        {
          num: "04",
          title: "Workflow Automation",
          desc: "Identify repetitive manual bottlenecks and automate end-to-end operations reliably.",
        },
        {
          num: "05",
          title: "Security & Governance",
          desc: "Data-layer access controls, privacy compliance, PII redaction, and safe model policies.",
        },
        {
          num: "06",
          title: "Ongoing Optimization",
          desc: "Continuous evaluation, latency tuning, and token cost control as models evolve.",
        },
      ],
      whyChooseHeading: "Why Choose ROACS for AI Consulting",
      whyChooseDescription:
        "Empowering businesses with practical, secure and scalable AI consulting solutions that turn complex challenges into meaningful business outcomes.",
      whyChooseSlides: [
        {
          num: "01",
          title: "Business-Driven Strategy",
          desc: "We focus on high-ROI use cases backed by measurable KPIs rather than hype — ensuring every AI initiative delivers real operational impact.",
        },
        {
          num: "02",
          title: "Tailored Engineering",
          desc: "We design AI architectures built around your existing data, workflows, and team capabilities for smooth adoption and long-term maintainability.",
        },
        {
          num: "03",
          title: "Seamless System Integration",
          desc: "Connect AI safely to your ERP, CRM, databases, and internal APIs without disrupting active production operations.",
        },
        {
          num: "04",
          title: "Enterprise-Ready Scalability",
          desc: "Cloud-native and private VPC blueprints designed to scale from initial proof-of-concept to thousands of daily users.",
        },
        {
          num: "05",
          title: "Security & Reliability",
          desc: "Strict RBAC pre-filtering, audit logging, and human-in-the-loop guardrails engineered for regulated environments.",
        },
        {
          num: "06",
          title: "Continuous Improvement",
          desc: "Ongoing evaluation pipelines, drift monitoring, and model upgrades to keep accuracy high and costs predictable.",
        },
      ],
    },
    fr: {
      title: "Conseil en IA",
      shortDescription:
        "Stratégie IA pragmatique, audits de maturité et architecture technique.",
      fullDescription:
        "Le conseil en IA aide les entreprises à identifier les cas d'usage où l'intelligence artificielle génère une valeur mesurable. Il couvre la stratégie IA, l'évaluation de maturité, le plan de mise en œuvre, le choix technologique, la gouvernance et l'intégration pour automatiser les opérations et éclairer la décision.",
      whatIsTitle: "Qu'est-ce que le Conseil en IA ?",
      mosaicHeading: "Nos Services de Conseil en IA",
      mosaicCards: [
        {
          num: "01",
          title: "Stratégie IA",
          desc: "Feuille de route IA pragmatique alignée sur vos objectifs business, votre ROI et vos priorités.",
        },
        {
          num: "02",
          title: "Architecture & Conception",
          desc: "Conception agnostique aux modèles, plans RAG et architecture de données évolutive.",
        },
        {
          num: "03",
          title: "Mise en Œuvre Sur Mesure",
          desc: "Pilotes concrets intégrant LLM, OCR ou vision par ordinateur dans vos applications existantes.",
        },
        {
          num: "04",
          title: "Automatisation des Flux",
          desc: "Identification des tâches répétitives et automatisation fiable des processus de bout en bout.",
        },
        {
          num: "05",
          title: "Sécurité & Gouvernance",
          desc: "Contrôles d'accès au niveau des données, conformité, masquage PII et politiques IA sûres.",
        },
        {
          num: "06",
          title: "Optimisation Continue",
          desc: "Évaluation continue, optimisation de la latence et maîtrise des coûts de tokens.",
        },
      ],
      whyChooseHeading: "Pourquoi choisir ROACS pour le Conseil en IA",
      whyChooseDescription:
        "Des solutions de conseil IA pragmatiques, sécurisées et évolutives pour transformer des défis complexes en résultats business concrets.",
      whyChooseSlides: [
        {
          num: "01",
          title: "Stratégie Orientée Business",
          desc: "Nous ciblons les cas d'usage à fort ROI avec des KPI mesurables plutôt que les effets de mode.",
        },
        {
          num: "02",
          title: "Ingénierie Sur Mesure",
          desc: "Des architectures IA pensées autour de vos données, flux et équipes pour une adoption fluide.",
        },
        {
          num: "03",
          title: "Intégration Transparente",
          desc: "Connexion sécurisée à vos ERP, CRM, bases de données et API sans interrompre la production.",
        },
        {
          num: "04",
          title: "Évolutivité Entreprise",
          desc: "Plans cloud et VPC privés capables de passer du prototype à des milliers d'utilisateurs.",
        },
        {
          num: "05",
          title: "Sécurité & Fiabilité",
          desc: "Filtrage RBAC strict, journaux d'audit et validation humaine pour les secteurs réglementés.",
        },
        {
          num: "06",
          title: "Amélioration Continue",
          desc: "Pipelines d'évaluation, suivi de dérive et mises à jour de modèles pour des coûts prévisibles.",
        },
      ],
    },
    es: {
      title: "Consultoría en IA",
      shortDescription:
        "Estrategia práctica de IA, auditorías de madurez y planificación arquitectónica.",
      fullDescription:
        "La consultoría en IA ayuda a las empresas a identificar dónde la inteligencia artificial genera valor medible. Incluye estrategia de IA, evaluación de madurez, planificación de implementación, selección tecnológica, gobernanza e integración para automatizar operaciones y tomar mejores decisiones.",
      whatIsTitle: "¿Qué es la Consultoría en IA?",
      mosaicHeading: "Nuestros Servicios de Consultoría en IA",
      mosaicCards: [
        {
          num: "01",
          title: "Estrategia de IA",
          desc: "Hoja de ruta práctica de IA alineada con sus objetivos de negocio, ROI y prioridades.",
        },
        {
          num: "02",
          title: "Arquitectura y Diseño",
          desc: "Diseño independiente de proveedores, planos RAG e infraestructura de datos escalable.",
        },
        {
          num: "03",
          title: "Implementación a Medida",
          desc: "Pilotos prácticos que integran LLM, OCR o visión artificial en sus sistemas actuales.",
        },
        {
          num: "04",
          title: "Automatización de Flujos",
          desc: "Detectamos cuellos de botella manuales y automatizamos operaciones de extremo a extremo.",
        },
        {
          num: "05",
          title: "Seguridad y Gobernanza",
          desc: "Control de acceso a nivel de datos, cumplimiento, anonimización de PII y políticas seguras.",
        },
        {
          num: "06",
          title: "Optimización Continua",
          desc: "Evaluación constante, ajuste de latencia y control de costos a medida que evolucionan los modelos.",
        },
      ],
      whyChooseHeading: "Por qué elegir ROACS para Consultoría en IA",
      whyChooseDescription:
        "Soluciones de consultoría en IA prácticas, seguras y escalables que convierten desafíos complejos en resultados medibles.",
      whyChooseSlides: [
        {
          num: "01",
          title: "Estrategia Orientada al Negocio",
          desc: "Nos enfocamos en casos de uso de alto ROI con métricas KPI claras, no en modas pasajeras.",
        },
        {
          num: "02",
          title: "Ingeniería a Medida",
          desc: "Arquitecturas diseñadas alrededor de sus datos, flujos y equipo para una adopción sencilla.",
        },
        {
          num: "03",
          title: "Integración Sin Fricción",
          desc: "Conectamos la IA de forma segura con sus ERP, CRM, bases de datos y APIs existentes.",
        },
        {
          num: "04",
          title: "Escalabilidad Empresarial",
          desc: "Diseños cloud y VPC privados pensados para crecer desde el piloto hasta miles de usuarios.",
        },
        {
          num: "05",
          title: "Seguridad y Confiabilidad",
          desc: "Filtrado RBAC estricto, auditoría y supervisión humana para entornos regulados.",
        },
        {
          num: "06",
          title: "Mejora Continua",
          desc: "Pipelines de evaluación, detección de desvíos y actualización de modelos con costos predecibles.",
        },
      ],
    },
    ar: {
      title: "استشارات الذكاء الاصطناعي",
      shortDescription:
        "استراتيجية عملية للذكاء الاصطناعي، وتدقيق الجاهزية، وتخطيط البنية التقنية.",
      fullDescription:
        "تساعد استشارات الذكاء الاصطناعي المؤسسات على تحديد المجالات التي يحقق فيها الذكاء الاصطناعي قيمة ملموسة وقابلة للقياس. وتشمل إعداد الاستراتيجية، وتقييم الجاهزية، وتخطيط التنفيذ، واختيار التقنيات، والحوكمة، ودعم التكامل لتحسين الكفاءة وأتمتة العمليات ودعم اتخاذ القرار المبني على البيانات.",
      whatIsTitle: "ما هي استشارات الذكاء الاصطناعي؟",
      mosaicHeading: "خدماتنا في استشارات الذكاء الاصطناعي",
      mosaicCards: [
        {
          num: "01",
          title: "استراتيجية الذكاء الاصطناعي",
          desc: "خارطة طريق عملية متوافقة مع أهداف عملك ومؤشرات العائد على الاستثمار (ROI).",
        },
        {
          num: "02",
          title: "البنية الهندسية والتصميم",
          desc: "تصميم معماري مرن وغير مرتبط بمزود واحد، ومخططات RAG وبنية بيانات قابلة للتوسع.",
        },
        {
          num: "03",
          title: "التنفيذ المخصص",
          desc: "تطوير نماذج تجريبية عملية تدمج LLM و OCR والرؤية الحاسوبية داخل أنظمتك الحالية.",
        },
        {
          num: "04",
          title: "أتمتة سير العمل",
          desc: "تحديد المهام اليدوية المتكررة وأتمتة العمليات التشغيلية بالكامل بموثوقية عالية.",
        },
        {
          num: "05",
          title: "الأمان والحوكمة",
          desc: "ضوابط وصول على مستوى البيانات، وامتثال للخصوصية، وإخفاء البيانات الشخصية PII.",
        },
        {
          num: "06",
          title: "التحسين المستمر",
          desc: "تقييم دوري للأداء، وتحسين زمن الاستجابة، وضبط تكاليف الاستهلاك مع تطور النماذج.",
        },
      ],
      whyChooseHeading: "لماذا تختار ROACS لاستشارات الذكاء الاصطناعي",
      whyChooseDescription:
        "نمكّن المؤسسات بحلول استشارية عملية وآمنة وقابلة للتوسع تحوّل التحديات المعقدة إلى نتائج أعمال ملموسة.",
      whyChooseSlides: [
        {
          num: "01",
          title: "استراتيجية موجهة للأعمال",
          desc: "نركز على حالات الاستخدام ذات العائد الأعلى والمدعومة بمؤشرات أداء KPI قابلة للقياس.",
        },
        {
          num: "02",
          title: "هندسة مخصصة لبيئتك",
          desc: "نصمم معماريات ذكاء اصطناعي مبنية حول بياناتك وسير عملك وقدرات فريقك لتسهيل التبني.",
        },
        {
          num: "03",
          title: "تكامل سلس مع الأنظمة",
          desc: "ربط آمن بالأنظمة الحالية مثل ERP و CRM وقواعد البيانات والـ APIs دون تعطيل العمليات.",
        },
        {
          num: "04",
          title: "قابلية توسع مؤسسية",
          desc: "مخططات سحابية و VPC خاصة مصممة للنمو من النموذج الأولي إلى آلاف المستخدمين يومياً.",
        },
        {
          num: "05",
          title: "الأمان والموثوقية",
          desc: "تصفية صلاحيات RBAC صارمة وسجلات تدقيق وإشراف بشري للبيئات التنظيمية الحساسة.",
        },
        {
          num: "06",
          title: "تطوير وتحسين مستمر",
          desc: "اختبارات تقييم مستمرة ومراقبة انحراف الدقة وتحديث النماذج لضمان أداء ثابت وتكلفة متوقعة.",
        },
      ],
    },
  },
};
