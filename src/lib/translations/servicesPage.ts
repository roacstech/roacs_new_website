import type { Locale } from "@/lib/i18n";

export interface ServicesPageTranslations {
  hero: {
    heading: string;
    eyebrow: string;
    p1: string;
    p2: string;
    cta: string;
  };
  editorial: {
    ariaLabel: string;
    eyebrow: string;
    heading: string;
    lead: string;
    items: {
      title: string;
      description: string;
      pills: string[];
      ctaLabel: string;
    }[];
  };
  hoverGrid: {
    ariaLabel: string;
    titles: string[];
  };
  coreTech: {
    eyebrow: string;
    heading: string;
    categories: [string, string, string];
  };
  faq: {
    heading: string;
    cardTitle: string;
    cardDesc: string;
    steps: string[];
    cardCta: string;
    items: { category: string; question: string; answer: string }[];
  };
}

export const SERVICES_PAGE_TRANSLATIONS: Record<Locale, ServicesPageTranslations> = {
  en: {
    hero: {
      heading: "Our Services",
      eyebrow: "WHAT WE OFFER",
      p1: "Roacs Corporation is a global digital engineering partner specializing in scalable SaaS platforms, intelligent automation, and enterprise cloud architectures. Our engineering teams work alongside yours to turn complex operational challenges into reliable software.",
      p2: "From initial product strategy and UI/UX design to full-stack development, AI integration, and 24/7 DevOps support, we deliver measurable outcomes across industries worldwide.",
      cta: "CONTACT US TODAY",
    },
    editorial: {
      ariaLabel: "Capabilities Overview",
      eyebrow: "What we do",
      heading: "WHAT WE DO BEST",
      lead: "Five focused practice areas: technology strategy, product design, full-stack engineering, cloud DevOps, and enterprise AI. You get the right team for every stage of your digital journey.",
      items: [
        {
          title: "IT STRATEGY & CONSULTANCY",
          description:
            "From architecture audits and product discovery to MVP roadmaps, we help leadership teams make confident technical decisions before writing a single line of code.",
          pills: [
            "Technology Consulting",
            "Product Discovery & Strategy",
            "MVP Architecture",
          ],
          ctaLabel: "Explore Consultancy",
        },
        {
          title: "UI/UX & PRODUCT DESIGN",
          description:
            "Research-driven wireframes, ergonomic enterprise portals, and reusable Figma design systems engineered cleanly for production.",
          pills: [
            "UI/UX Strategy & Audits",
            "Enterprise Portal UX",
            "Design Systems",
          ],
          ctaLabel: "Explore UI/UX Design",
        },
        {
          title: "WEB & MOBILE ENGINEERING",
          description:
            "Scalable web applications, cross-platform mobile products, bespoke ERPs, and multi-tenant SaaS engineered for daily enterprise operations.",
          pills: [
            "Web Applications",
            "Mobile App Development",
            "Custom Software & ERP",
          ],
          ctaLabel: "Explore Engineering",
        },
        {
          title: "CLOUD & DEVOPS",
          description:
            "Multi-region AWS, Google Cloud, and Kubernetes infrastructure with zero-downtime CI/CD automation and continuous 24/7 telemetry.",
          pills: [
            "Cloud Architecture",
            "Kubernetes & Containers",
            "Zero-Downtime CI/CD",
          ],
          ctaLabel: "Explore Cloud & DevOps",
        },
        {
          title: "AI & EMERGING TECH",
          description:
            "Private domain RAG assistants, automated OCR document extraction, and sub-50ms computer vision integrated into live operations.",
          pills: [
            "Domain LLM & RAG",
            "OCR & Document Extraction",
            "Computer Vision",
          ],
          ctaLabel: "Explore AI Solutions",
        },
      ],
    },
    hoverGrid: {
      ariaLabel: "Our Core Services",
      titles: [
        "CUSTOM SOFTWARE\nDEVELOPMENT",
        "WEB APPLICATION\nDEVELOPMENT",
        "MOBILE APP\nDEVELOPMENT",
        "AI & INTELLIGENT\nAUTOMATION",
        "CLOUD & DEVOPS\nENGINEERING",
        "UI/UX & PRODUCT\nDESIGN",
        "STRATEGIC IT\nCONSULTANCY",
        "MATERIAL\nMANAGEMENT ERP",
      ],
    },
    coreTech: {
      eyebrow: "Tech Stack",
      heading: "Our Core Technologies",
      categories: ["Web & Databases", "Mobile", "AI, APIs & Cloud"],
    },
    faq: {
      heading: "Frequently Asked Questions",
      cardTitle: "Have a specific technical requirement?",
      cardDesc:
        "Our senior solution architects can evaluate your project scope, review architectural feasibility, and provide an initial technical proposal.",
      steps: [
        "Fast 5–10 Day Squad Onboarding",
        "Full Modern Next.js, Cloud & AI Stack",
        "Direct Communication with Lead Engineers",
        "Enterprise Security & Clean Architecture",
      ],
      cardCta: "Talk with an Architect",
      items: [
        {
          category: "IP & Ownership",
          question:
            "Who owns the intellectual property (IP), source code, and design assets?",
          answer:
            "You retain 100% complete ownership of all intellectual property, source code, UI/UX designs, and technical documentation. We execute strict mutual Non-Disclosure Agreements (NDAs) prior to discovery, and all Git repositories and cloud configurations are directly transferred to your organization upon milestone completion.",
        },
        {
          category: "Engagement Models",
          question:
            "What collaboration models do you support for IT and software projects?",
          answer:
            "We provide three flexible engagement models: (1) Dedicated Engineering Squads for long-term product roadmaps, (2) Fixed-Scope Milestone Delivery with guaranteed deadlines and budgets for defined scopes, and (3) Agile Time & Materials for rapidly evolving product development.",
        },
        {
          category: "Legacy & Integration",
          question:
            "Can Roacs modernize or integrate with our existing legacy systems?",
          answer:
            "Yes. We specialize in decoupling monolithic architectures into modern microservices, refactoring legacy codebases into Next.js/TypeScript, and integrating custom solutions with legacy ERPs, CRMs, and third-party APIs without interrupting live business operations.",
        },
        {
          category: "Timelines & Onboarding",
          question: "How quickly can an engineering squad or project kick off?",
          answer:
            "Following initial discovery and technical scoping, dedicated engineering squads or sprint teams typically onboard and commence Sprint Zero within 5 to 10 business days.",
        },
        {
          category: "Quality & Security",
          question:
            "How do you ensure enterprise security and code quality?",
          answer:
            "Security is engineered into our architecture from day zero. We enforce OWASP top-10 security practices, automated unit and integration test suites, end-to-end data encryption, and peer code reviews before any deployment to production.",
        },
        {
          category: "Support & SLA",
          question:
            "Do you provide post-launch maintenance and continuous support?",
          answer:
            "Yes. Every deployment includes post-launch warranty support. Additionally, we provide comprehensive SLA-backed maintenance plans covering 24/7 uptime monitoring, zero-downtime security patches, framework updates, and dedicated on-demand feature iterations.",
        },
      ],
    },
  },

  fr: {
    hero: {
      heading: "Nos Services",
      eyebrow: "CE QUE NOUS OFFRONS",
      p1: "Roacs Corporation est un partenaire mondial d'ingénierie numérique spécialisé dans les plateformes SaaS évolutives, l'automatisation intelligente et les architectures cloud d'entreprise. Nos équipes travaillent aux côtés des vôtres pour transformer des défis opérationnels complexes en logiciels fiables.",
      p2: "De la stratégie produit initiale et du design UI/UX au développement full-stack, l'intégration IA et le support DevOps 24/7, nous livrons des résultats mesurables dans le monde entier.",
      cta: "CONTACTEZ-NOUS",
    },
    editorial: {
      ariaLabel: "Aperçu de nos compétences",
      eyebrow: "Ce que nous faisons",
      heading: "NOTRE SAVOIR-FAIRE",
      lead: "Cinq pôles d'expertise ciblés : stratégie technologique, design produit, ingénierie full-stack, cloud DevOps et IA d'entreprise. Vous bénéficiez de la bonne équipe à chaque étape de votre transformation.",
      items: [
        {
          title: "STRATÉGIE IT & CONSEIL",
          description:
            "Des audits d'architecture et du cadrage produit aux feuilles de route MVP, nous aidons les dirigeants à prendre les bonnes décisions techniques avant d'écrire la première ligne de code.",
          pills: [
            "Conseil Technologique",
            "Cadrage & Stratégie Produit",
            "Architecture MVP",
          ],
          ctaLabel: "Explorer le Conseil",
        },
        {
          title: "DESIGN UI/UX & PRODUIT",
          description:
            "Maquettes fondées sur la recherche utilisateur, portails d'entreprise ergonomiques et design systems Figma réutilisables, pensés pour la production.",
          pills: [
            "Stratégie & Audits UI/UX",
            "UX Portails d'Entreprise",
            "Design Systems",
          ],
          ctaLabel: "Explorer l'UI/UX",
        },
        {
          title: "INGÉNIERIE WEB & MOBILE",
          description:
            "Applications web évolutives, produits mobiles multiplateformes, ERP sur mesure et SaaS multi-locataires conçus pour les opérations critiques.",
          pills: [
            "Applications Web",
            "Développement Mobile",
            "Logiciels & ERP Sur Mesure",
          ],
          ctaLabel: "Explorer l'Ingénierie",
        },
        {
          title: "CLOUD & DEVOPS",
          description:
            "Infrastructures AWS, Google Cloud et Kubernetes multi-régions avec automatisation CI/CD sans interruption et télémétrie continue 24/7.",
          pills: [
            "Architecture Cloud",
            "Kubernetes & Conteneurs",
            "CI/CD Sans Interruption",
          ],
          ctaLabel: "Explorer Cloud & DevOps",
        },
        {
          title: "IA & TECHNOLOGIES ÉMERGENTES",
          description:
            "Assistants RAG métiers privés, extraction documentaire OCR automatisée et vision par ordinateur intégrés directement à vos opérations.",
          pills: [
            "LLM & RAG Métiers",
            "OCR & Extraction Documentaire",
            "Vision par Ordinateur",
          ],
          ctaLabel: "Explorer nos Solutions IA",
        },
      ],
    },
    hoverGrid: {
      ariaLabel: "Nos Services Clés",
      titles: [
        "DÉVELOPPEMENT LOGICIEL\nSUR MESURE",
        "DÉVELOPPEMENT\nD'APPLICATIONS WEB",
        "DÉVELOPPEMENT\nD'APPLICATIONS MOBILES",
        "IA & AUTOMATISATION\nINTELLIGENTE",
        "INGÉNIERIE CLOUD\n& DEVOPS",
        "DESIGN UI/UX\n& PRODUIT",
        "CONSEIL IT\nSTRATÉGIQUE",
        "ERP DE GESTION\nDES MATÉRIAUX",
      ],
    },
    coreTech: {
      eyebrow: "Stack Technique",
      heading: "Nos Technologies Clés",
      categories: ["Web & Bases de Données", "Mobile", "IA, API & Cloud"],
    },
    faq: {
      heading: "Questions Fréquentes",
      cardTitle: "Un besoin technique spécifique ?",
      cardDesc:
        "Nos architectes solutions seniors évaluent votre périmètre, étudient la faisabilité technique et préparent une première proposition adaptée.",
      steps: [
        "Démarrage d'équipe en 5 à 10 jours",
        "Stack moderne Next.js, Cloud & IA",
        "Communication directe avec les lead engineers",
        "Sécurité d'entreprise et architecture propre",
      ],
      cardCta: "Parler à un Architecte",
      items: [
        {
          category: "Propriété Intellectuelle",
          question:
            "À qui appartiennent la propriété intellectuelle, le code source et les designs ?",
          answer:
            "Vous conservez 100 % de la propriété intellectuelle, du code source, des designs UI/UX et de la documentation technique. Nous signons des accords de confidentialité (NDA) stricts avant la phase de découverte, et tous les dépôts Git et environnements cloud vous sont transférés.",
        },
        {
          category: "Modèles de Collaboration",
          question:
            "Quels modes de collaboration proposez-vous pour les projets IT ?",
          answer:
            "Trois modèles flexibles : (1) Équipes d'ingénierie dédiées pour vos feuilles de route long terme, (2) Livraison au forfait par jalons avec délais et budgets garantis, et (3) Mode agile en régie pour les produits évolutifs.",
        },
        {
          category: "Modernisation & Intégration",
          question:
            "Pouvez-vous moderniser ou intégrer nos systèmes existants ?",
          answer:
            "Oui. Nous découpons les monolithes en microservices modernes, migrons les bases de code vers Next.js/TypeScript et connectons vos ERP, CRM et API tierces sans interrompre vos opérations.",
        },
        {
          category: "Délais de Démarrage",
          question: "En combien de temps une équipe peut-elle démarrer ?",
          answer:
            "Après le cadrage initial, nos équipes dédiées ou squads sprint démarrent généralement le Sprint Zéro sous 5 à 10 jours ouvrés.",
        },
        {
          category: "Qualité & Sécurité",
          question:
            "Comment garantissez-vous la sécurité et la qualité du code ?",
          answer:
            "La sécurité est intégrée dès le premier jour : bonnes pratiques OWASP Top 10, tests automatisés unitaires et d'intégration, chiffrement de bout en bout et revues de code systématiques.",
        },
        {
          category: "Support & SLA",
          question:
            "Assurez-vous la maintenance après la mise en production ?",
          answer:
            "Oui. Chaque livraison inclut une garantie post-lancement ainsi que des contrats SLA couvrant la surveillance 24/7, les correctifs de sécurité sans interruption et les évolutions.",
        },
      ],
    },
  },

  es: {
    hero: {
      heading: "Nuestros Servicios",
      eyebrow: "QUÉ OFRECEMOS",
      p1: "Roacs Corporation es un socio global de ingeniería digital especializado en plataformas SaaS escalables, automatización inteligente y arquitecturas cloud empresariales. Nuestros equipos trabajan junto al suyo para convertir desafíos operativos complejos en software confiable.",
      p2: "Desde la estrategia inicial de producto y el diseño UI/UX hasta el desarrollo full-stack, la integración de IA y soporte DevOps 24/7, entregamos resultados medibles en todo el mundo.",
      cta: "CONTÁCTENOS HOY",
    },
    editorial: {
      ariaLabel: "Resumen de capacidades",
      eyebrow: "Lo que hacemos",
      heading: "LO QUE HACEMOS MEJOR",
      lead: "Cinco áreas de práctica especializadas: estrategia tecnológica, diseño de producto, ingeniería full-stack, cloud DevOps e IA empresarial. El equipo adecuado para cada etapa de su transformación digital.",
      items: [
        {
          title: "ESTRATEGIA TI Y CONSULTORÍA",
          description:
            "Desde auditorías de arquitectura y descubrimiento de producto hasta hojas de ruta MVP, ayudamos a los líderes a tomar decisiones técnicas seguras antes de escribir una sola línea de código.",
          pills: [
            "Consultoría Tecnológica",
            "Descubrimiento de Producto",
            "Arquitectura MVP",
          ],
          ctaLabel: "Explorar Consultoría",
        },
        {
          title: "DISEÑO UI/UX Y PRODUCTO",
          description:
            "Prototipos basados en investigación, portales empresariales ergonómicos y sistemas de diseño reutilizables en Figma listos para producción.",
          pills: [
            "Estrategia y Auditorías UI/UX",
            "UX para Portales Empresariales",
            "Sistemas de Diseño",
          ],
          ctaLabel: "Explorar UI/UX",
        },
        {
          title: "INGENIERÍA WEB Y MÓVIL",
          description:
            "Aplicaciones web escalables, productos móviles multiplataforma, ERP a medida y SaaS multi-inquilino pensados para operaciones diarias.",
          pills: [
            "Aplicaciones Web",
            "Desarrollo Móvil",
            "Software y ERP a Medida",
          ],
          ctaLabel: "Explorar Ingeniería",
        },
        {
          title: "CLOUD Y DEVOPS",
          description:
            "Infraestructura multi-región en AWS, Google Cloud y Kubernetes con automatización CI/CD sin interrupciones y telemetría continua 24/7.",
          pills: [
            "Arquitectura Cloud",
            "Kubernetes y Contenedores",
            "CI/CD Sin Interrupciones",
          ],
          ctaLabel: "Explorar Cloud y DevOps",
        },
        {
          title: "IA Y TECNOLOGÍAS EMERGENTES",
          description:
            "Asistentes RAG privados, extracción automatizada de documentos OCR y visión artificial en tiempo real integrados en operaciones vivas.",
          pills: [
            "LLM y RAG Empresarial",
            "OCR y Extracción Documental",
            "Visión por Computadora",
          ],
          ctaLabel: "Explorar Soluciones IA",
        },
      ],
    },
    hoverGrid: {
      ariaLabel: "Nuestros Servicios Principales",
      titles: [
        "DESARROLLO DE\nSOFTWARE A MEDIDA",
        "DESARROLLO DE\nAPLICACIONES WEB",
        "DESARROLLO DE\nAPPS MÓVILES",
        "IA Y AUTOMATIZACIÓN\nINTELIGENTE",
        "INGENIERÍA CLOUD\nY DEVOPS",
        "DISEÑO UI/UX\nY PRODUCTO",
        "CONSULTORÍA TI\nESTRATÉGICA",
        "ERP DE GESTIÓN\nDE MATERIALES",
      ],
    },
    coreTech: {
      eyebrow: "Stack Tecnológico",
      heading: "Nuestras Tecnologías Clave",
      categories: ["Web y Bases de Datos", "Móvil", "IA, APIs y Cloud"],
    },
    faq: {
      heading: "Preguntas Frecuentes",
      cardTitle: "¿Tiene un requisito técnico específico?",
      cardDesc:
        "Nuestros arquitectos de soluciones senior pueden evaluar el alcance de su proyecto, revisar la viabilidad y entregar una propuesta técnica inicial.",
      steps: [
        "Inicio de equipo en 5–10 días",
        "Stack moderno Next.js, Cloud e IA",
        "Comunicación directa con ingenieros líderes",
        "Seguridad empresarial y arquitectura limpia",
      ],
      cardCta: "Hablar con un Arquitecto",
      items: [
        {
          category: "Propiedad Intelectual",
          question:
            "¿Quién es dueño de la propiedad intelectual, el código fuente y los diseños?",
          answer:
            "Usted conserva el 100 % de la propiedad intelectual, código fuente, diseños UI/UX y documentación técnica. Firmamos acuerdos de confidencialidad (NDA) estrictos y transferimos los repositorios Git y configuraciones cloud al finalizar cada hito.",
        },
        {
          category: "Modelos de Trabajo",
          question:
            "¿Qué modelos de colaboración admiten para proyectos de software?",
          answer:
            "Tres modelos flexibles: (1) Equipos de ingeniería dedicados para hojas de ruta a largo plazo, (2) Entrega por hitos con alcance fijo y presupuesto garantizado, y (3) Tiempo y materiales ágil para productos en evolución.",
        },
        {
          category: "Modernización e Integración",
          question:
            "¿Pueden modernizar o integrarse con nuestros sistemas heredados?",
          answer:
            "Sí. Desacoplamos arquitecturas monolíticas hacia microservicios modernos, refactorizamos código hacia Next.js/TypeScript e integramos ERP, CRM y APIs de terceros sin detener la operación.",
        },
        {
          category: "Plazos de Inicio",
          question: "¿Qué tan rápido puede iniciar un equipo o proyecto?",
          answer:
            "Tras el descubrimiento inicial y el alcance técnico, los equipos dedicados suelen incorporarse e iniciar el Sprint Cero en 5 a 10 días hábiles.",
        },
        {
          category: "Calidad y Seguridad",
          question:
            "¿Cómo garantizan la seguridad empresarial y calidad del código?",
          answer:
            "Incorporamos seguridad desde el día cero con prácticas OWASP Top 10, pruebas automatizadas unitarias y de integración, cifrado de extremo a extremo y revisiones por pares.",
        },
        {
          category: "Soporte y SLA",
          question:
            "¿Ofrecen mantenimiento y soporte continuo tras el lanzamiento?",
          answer:
            "Sí. Cada despliegue incluye garantía post-lanzamiento y planes SLA con monitoreo 24/7, parches de seguridad sin tiempo de inactividad y mejoras continuas.",
        },
      ],
    },
  },

  ar: {
    hero: {
      heading: "خدماتنا",
      eyebrow: "ماذا نقدّم",
      p1: "شركة Roacs هي شريك عالمي في الهندسة الرقمية متخصصة في بناء منصات SaaS القابلة للتوسع، والأتمتة الذكية، والبنيات السحابية للمؤسسات. تعمل فرقنا الهندسية جنباً إلى جنب مع فريقك لتحويل التحديات التشغيلية المعقدة إلى برمجيات موثوقة.",
      p2: "بدءاً من استراتيجية المنتج وتصميم UI/UX وصولاً إلى التطوير المتكامل، وتكامل الذكاء الاصطناعي، ودعم DevOps على مدار الساعة، نحقق نتائج ملموسة عبر مختلف القطاعات عالمياً.",
      cta: "تواصل معنا اليوم",
    },
    editorial: {
      ariaLabel: "نظرة عامة على القدرات",
      eyebrow: "ماذا نفعل",
      heading: "أبرز ما نبرع فيه",
      lead: "خمسة مجالات هندسية متخصصة: الاستراتيجية التقنية، وتصميم المنتجات، وهندسة الويب والجوال، والسحابة و DevOps، والذكاء الاصطناعي للمؤسسات.",
      items: [
        {
          title: "الاستراتيجية التقنية والاستشارات",
          description:
            "من تدقيق البنية الهندسية واستكشاف المنتجات إلى خرائط طريق MVP، نساعد فرق القيادة على اتخاذ قرارات تقنية واثقة قبل كتابة سطر واحد من الشفرة.",
          pills: [
            "الاستشارات التقنية",
            "استكشاف واستراتيجية المنتج",
            "هندسة MVP",
          ],
          ctaLabel: "استكشف الاستشارات",
        },
        {
          title: "تصميم UI/UX والمنتجات",
          description:
            "نماذج أولية مبنية على البحث، وبوابات مؤسسية مريحة، وأنظمة تصميم Figma قابلة لإعادة الاستخدام ومهيأة للإنتاج الفعلي.",
          pills: [
            "استراتيجية وتدقيق UI/UX",
            "تجربة مستخدم البوابات",
            "أنظمة التصميم",
          ],
          ctaLabel: "استكشف تصميم UI/UX",
        },
        {
          title: "هندسة الويب وتطبيقات الجوال",
          description:
            "تطبيقات ويب قابلة للتوسع، ومنتجات جوال متعددة المنصات، وأنظمة ERP مخصصة، ومنصات SaaS متعددة المستأجرين للعمليات اليومية.",
          pills: [
            "تطبيقات الويب",
            "تطوير تطبيقات الجوال",
            "البرمجيات و ERP المخصصة",
          ],
          ctaLabel: "استكشف الهندسة",
        },
        {
          title: "السحابة و DevOps",
          description:
            "بنية تحتية متعددة المناطق على AWS و Google Cloud و Kubernetes مع أتمتة CI/CD دون توقف ومراقبة مستمرة على مدار الساعة.",
          pills: [
            "هندسة السحابة",
            "Kubernetes والحاويات",
            "CI/CD دون توقف",
          ],
          ctaLabel: "استكشف السحابة و DevOps",
        },
        {
          title: "الذكاء الاصطناعي والتقنيات الناشئة",
          description:
            "مساعدات RAG خاصة، واستخراج آلي للمستندات عبر OCR، ورؤية حاسوبية فورية مدمجة مباشرة في العمليات اليومية.",
          pills: [
            "أنظمة LLM و RAG",
            "OCR واستخراج المستندات",
            "الرؤية الحاسوبية",
          ],
          ctaLabel: "استكشف حلول الذكاء الاصطناعي",
        },
      ],
    },
    hoverGrid: {
      ariaLabel: "خدماتنا الأساسية",
      titles: [
        "تطوير البرمجيات\nالمخصصة",
        "تطوير تطبيقات\nالويب",
        "تطوير تطبيقات\nالجوال",
        "الذكاء الاصطناعي\nوالأتمتة الذكية",
        "هندسة السحابة\nو DevOps",
        "تصميم UI/UX\nوالمنتجات",
        "الاستشارات التقنية\nالاستراتيجية",
        "نظام ERP لإدارة\nالمواد والمخزون",
      ],
    },
    coreTech: {
      eyebrow: "التقنيات المستخدمة",
      heading: "تقنياتنا الأساسية",
      categories: ["الويب وقواعد البيانات", "تطبيقات الجوال", "الذكاء الاصطناعي و APIs والسحابة"],
    },
    faq: {
      heading: "الأسئلة الشائعة",
      cardTitle: "هل لديك متطلب تقني محدد؟",
      cardDesc:
        "يمكن لمهندسي الحلول المعمارية لدينا تقييم نطاق مشروعك، ومراجعة الجدوى التقنية، وتقديم مقترح هندسي مبدئي.",
      steps: [
        "تهيئة الفريق خلال 5 إلى 10 أيام عمل",
        "تقنيات حديثة تشمل Next.js والسحابة والذكاء الاصطناعي",
        "تواصل مباشر مع كبار المهندسين",
        "أمان مؤسسي وبنية برمجية نظيفة",
      ],
      cardCta: "تحدث مع مهندس معماري",
      items: [
        {
          category: "الملكية الفكرية",
          question:
            "من يمتلك حقوق الملكية الفكرية والشفرة المصدرية وأصول التصميم؟",
          answer:
            "تحتفظ مؤسستك بملكية كاملة بنسبة 100% لجميع حقوق الملكية الفكرية، والشفرة المصدرية، وتصاميم UI/UX، والوثائق التقنية. نوقّع اتفاقيات عدم إفصاح (NDA) صارمة وننقل جميع المستودعات والإعدادات السحابية إليك مباشرة.",
        },
        {
          category: "نماذج التعاون",
          question: "ما نماذج العمل التي تدعمونها لمشاريع البرمجيات؟",
          answer:
            "نقدّم ثلاثة نماذج مرنة: (1) فرق هندسية مخصصة للمشاريع طويلة الأمد، (2) تسليم بنطاق وميزانية ثابتة حسب المراحل، و(3) نموذج أجايل المرن (Time & Materials) للمنتجات سريعة التطور.",
        },
        {
          category: "التحديث والتكامل",
          question: "هل يمكنكم تحديث الأنظمة القديمة أو التكامل معها؟",
          answer:
            "نعم. نتخصص في فصل الأنظمة المترابطة إلى خدمات مصغرة حديثة، وترحيل الشفرة إلى Next.js/TypeScript، والتكامل مع أنظمة ERP و CRM و APIs الخارجية دون تعطيل العمليات.",
        },
        {
          category: "الجدول الزمني",
          question: "ما مدى سرعة بدء المشروع أو انضمام الفريق؟",
          answer:
            "بعد جلسات الاستكشاف وتحديد النطاق التقني، تبدأ الفرق الهندسية المخصصة عادةً مرحلة Sprint Zero خلال 5 إلى 10 أيام عمل.",
        },
        {
          category: "الجودة والأمان",
          question: "كيف تضمنون أمان المؤسسات وجودة الشفرة البرمجية؟",
          answer:
            "نبني الأمان منذ اليوم الأول وفق معايير OWASP Top 10، مع اختبارات آلية للوحدات والتكامل، وتشفير شامل للبيانات، ومراجعات دقيقة للشفرة قبل أي نشر.",
        },
        {
          category: "الدعم واتفاقيات SLA",
          question: "هل تقدّمون الصيانة والدعم المستمر بعد الإطلاق؟",
          answer:
            "نعم. يشمل كل إطلاق فترة ضمان ودعم فني، بالإضافة إلى خطط صيانة باتفاقية SLA تغطي المراقبة على مدار الساعة وتحديثات الأمان دون توقف.",
        },
      ],
    },
  },
};
