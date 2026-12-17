import type { Locale } from "@/lib/i18n";

export interface AboutCoreValueItem {
  title: string;
  subtitle: string;
  text: string;
  points: string[];
  badge: string;
}

export interface AboutPageTranslation {
  kineticHero: {
    ariaLabel: string;
    row1: [string, string, string];
    row2: [string, string, string];
    subtitle: string;
  };
  showcase: {
    eyebrow: string;
    watermarkLine1: string;
    watermarkLine2: string;
    titleWords: string[];
    body: string;
    capabilities: string[];
  };
  imageScale: {
    boxes: { kicker: string; stat: string; desc: string }[];
    topline: string;
    headingSuffix: string;
    body: string;
    highlights: { label: string; value: string }[];
    imageAlt: string;
  };
  logoCloud: {
    ariaLabel: string;
    eyebrow: string;
  };
  missionVision: {
    ariaLabel: string;
    missionWord: string;
    missionTitle: string;
    missionLead: string;
    missionPoints: string[];
    visionWord: string;
    visionTitle: string;
    visionLead: string;
    visionPoints: string[];
  };
  coreValues: {
    kicker: string;
    heading: string;
    subtitle: string;
    items: AboutCoreValueItem[];
  };
  commitment: {
    kicker: string;
    heading: string;
    body: string;
    story: { title: string; text: string }[];
  };
}

export const ABOUT_PAGE_TRANSLATIONS: Record<Locale, AboutPageTranslation> = {
  en: {
    kineticHero: {
      ariaLabel: "About Roacs Corporation",
      row1: ["The", "Architecture", "of"],
      row2: ["Next-Gen", "Agentic", "Systems"],
      subtitle:
        "From next-generation AI workflows to core enterprise software, we combine modern architecture with engineering discipline built around people.",
    },
    showcase: {
      eyebrow: "About Roacs Corporation",
      watermarkLine1: "Roacs",
      watermarkLine2: "Corporation",
      titleWords: ["Technology", "That", "Scales", "With", "You"],
      body: "Roacs Corporation is a global technology partner delivering custom software engineering, cloud architecture, applied AI, and enterprise IT consulting. We help organizations modernize legacy systems, automate operations, and scale reliable digital products worldwide.",
      capabilities: [
        "AI & Data Engineering",
        "Software Engineering",
        "Cloud & Infrastructure",
        "IT Consulting",
      ],
    },
    imageScale: {
      boxes: [
        {
          kicker: "Global Footprint",
          stat: "50+ Enterprise Clients",
          desc: "Trusted by organizations across India, North America, Europe, and the Middle East.",
        },
        {
          kicker: "Reliability",
          stat: "99.98% SLA",
          desc: "Zero-downtime releases & 24/7 observability.",
        },
        {
          kicker: "Cloud & AI",
          stat: "120+ Deployments",
          desc: "Production-grade cloud platforms and intelligent automation at scale.",
        },
        {
          kicker: "Intelligence",
          stat: "AI-First Systems",
          desc: "Autonomous workflows and LLM orchestration built for production.",
        },
      ],
      topline: "Our clients achieve",
      headingSuffix: "on-time delivery",
      body: "Senior software engineers and cloud architects building resilient platforms, modern infrastructure, and intelligent automation for enterprises worldwide.",
      highlights: [
        { label: "Focus", value: "Cloud & AI Systems" },
        { label: "Delivery", value: "Agile & Transparent" },
        { label: "Support", value: "24/7 Enterprise SLA" },
      ],
      imageAlt: "Roacs Corporation engineering",
    },
    logoCloud: {
      ariaLabel: "Trusted Clients",
      eyebrow: "TRUSTED BY US AND GLOBAL BRANDS",
    },
    missionVision: {
      ariaLabel: "Mission and vision",
      missionWord: "Mission",
      missionTitle: "Our mission",
      missionLead:
        "Empower businesses with technology that is scalable, reliable, and easy to use, so they work more efficiently, serve users better, and grow for the long term.",
      missionPoints: [
        "Streamline business processes with custom automation",
        "Engineer modular systems built for continuous scale",
        "Deliver measurable return on technology investment",
      ],
      visionWord: "Vision",
      visionTitle: "Our vision",
      visionLead:
        "Become a trusted global technology partner that helps businesses adapt, grow, and succeed in a fast-changing digital world.",
      visionPoints: [
        "Be the preferred partner for complex digital architectures",
        "Set a global standard for transparent code delivery",
        "Drive digital transformation in emerging and established markets",
      ],
    },
    coreValues: {
      kicker: "Our core values",
      heading: "Four values behind every line of code.",
      subtitle: "Select a value to see how it shapes the way we work.",
      items: [
        {
          title: "Innovation",
          subtitle: "Pioneering modern stacks and cloud-native systems",
          text: "We treat innovation as the core of our growth. Our team keeps exploring emerging technologies and modern development practices so we can build scalable, future-ready solutions that keep our clients ahead of their competition.",
          points: ["Modern tech stacks", "Cloud-native architecture", "Automated CI/CD"],
          badge: "Cloud-native first",
        },
        {
          title: "Integrity",
          subtitle: "Transparent delivery and ethical governance",
          text: "We say what we will build, show what we have built, and tell you early when plans change. Honest timelines, open code delivery, and careful handling of your data are how we earn long-term trust.",
          points: [
            "Transparent progress reporting",
            "Responsible data handling",
            "Honest timelines and estimates",
          ],
          badge: "Transparent by default",
        },
        {
          title: "Customer focus",
          subtitle: "A partnership that continues after launch",
          text: "Your goals set our priorities. We work as an extension of your team, communicate clearly at every stage, and measure success by the outcomes your business sees, not by the number of features shipped.",
          points: [
            "Dedicated delivery teams",
            "Clear, regular communication",
            "Outcome-driven planning",
          ],
          badge: "Your goals first",
        },
        {
          title: "Quality",
          subtitle: "Engineered to last, tested to be trusted",
          text: "Quality is built into every step, not added at the end. Peer reviews, automated tests, and continuous monitoring keep our systems fast, secure, and dependable long after release.",
          points: ["Peer code reviews", "Automated testing", "Performance monitoring"],
          badge: "Reviewed and tested",
        },
      ],
    },
    commitment: {
      kicker: "Our commitment",
      heading: "Enterprise value through modern engineering.",
      body: "We build SaaS platforms, web applications, and enterprise systems that streamline operations, reduce technical debt, and scale efficiently. We work with enterprises and high-growth startups in India, the United States, and international markets.",
      story: [
        {
          title: "Our story",
          text: "We started with a simple goal: make complex technology accessible and scalable. Today Roacs is an international engineering partner for organizations that want to lead their markets.",
        },
        {
          title: "Governance",
          text: "Our approach rests on three commitments: people first, engineering confidence, and ethical digital governance.",
        },
        {
          title: "Engineering culture",
          text: "Peer code reviews, continuous learning, and honest problem-solving shape how our specialists build enterprise software.",
        },
      ],
    },
  },

  fr: {
    kineticHero: {
      ariaLabel: "À propos de Roacs Corporation",
      row1: ["L'Architecture", "des", "Systèmes"],
      row2: ["Agentiques", "Nouvelle", "Génération"],
      subtitle:
        "Des workflows d'IA de nouvelle génération aux logiciels d'entreprise critiques, nous associons architecture moderne et rigueur d'ingénierie centrée sur l'humain.",
    },
    showcase: {
      eyebrow: "À propos de Roacs Corporation",
      watermarkLine1: "Roacs",
      watermarkLine2: "Corporation",
      titleWords: ["Une", "Technologie", "Qui", "Évolue", "Avec Vous"],
      body: "Roacs Corporation est un partenaire technologique mondial spécialisé en ingénierie logicielle sur mesure, architecture cloud, IA appliquée et conseil IT. Nous aidons les organisations à moderniser leurs systèmes, automatiser leurs opérations et déployer des produits numériques fiables à l'échelle mondiale.",
      capabilities: [
        "Ingénierie IA & Données",
        "Ingénierie Logicielle",
        "Cloud & Infrastructure",
        "Conseil IT",
      ],
    },
    imageScale: {
      boxes: [
        {
          kicker: "Présence Mondiale",
          stat: "50+ Clients Entreprise",
          desc: "La confiance d'organisations en Inde, en Amérique du Nord, en Europe et au Moyen-Orient.",
        },
        {
          kicker: "Fiabilité",
          stat: "99,98% SLA",
          desc: "Mises en production sans interruption et observabilité 24/7.",
        },
        {
          kicker: "Cloud & IA",
          stat: "120+ Déploiements",
          desc: "Plateformes cloud prêtes pour la production et automatisation intelligente à grande échelle.",
        },
        {
          kicker: "Intelligence",
          stat: "Systèmes IA-First",
          desc: "Workflows autonomes et orchestration LLM conçus pour la production.",
        },
      ],
      topline: "Nos clients obtiennent",
      headingSuffix: "de livraison à temps",
      body: "Des ingénieurs seniors et architectes cloud qui conçoivent des plateformes résilientes, des infrastructures modernes et une automatisation intelligente pour les entreprises du monde entier.",
      highlights: [
        { label: "Expertise", value: "Systèmes Cloud & IA" },
        { label: "Livraison", value: "Agile & Transparente" },
        { label: "Support", value: "SLA Entreprise 24/7" },
      ],
      imageAlt: "Ingénierie Roacs Corporation",
    },
    logoCloud: {
      ariaLabel: "Clients de confiance",
      eyebrow: "ILS NOUS FONT CONFIANCE AUX ÉTATS-UNIS ET DANS LE MONDE",
    },
    missionVision: {
      ariaLabel: "Mission et vision",
      missionWord: "Mission",
      missionTitle: "Notre mission",
      missionLead:
        "Donner aux entreprises les moyens d'utiliser des technologies évolutives, fiables et simples d'accès afin qu'elles gagnent en efficacité et croissent durablement.",
      missionPoints: [
        "Fluidifier les processus métier grâce à l'automatisation sur mesure",
        "Concevoir des systèmes modulaires pensés pour une montée en charge continue",
        "Offrir un retour mesurable sur chaque investissement technologique",
      ],
      visionWord: "Vision",
      visionTitle: "Notre vision",
      visionLead:
        "Devenir un partenaire technologique mondial de confiance qui aide les entreprises à s'adapter, croître et réussir dans un monde numérique en constante évolution.",
      visionPoints: [
        "Être le partenaire privilégié pour les architectures numériques complexes",
        "Établir une référence mondiale de transparence dans la livraison de code",
        "Accélérer la transformation numérique sur les marchés émergents et établis",
      ],
    },
    coreValues: {
      kicker: "Nos valeurs fondamentales",
      heading: "Quatre valeurs derrière chaque ligne de code.",
      subtitle: "Sélectionnez une valeur pour découvrir comment elle guide notre travail.",
      items: [
        {
          title: "Innovation",
          subtitle: "Des stacks modernes et des systèmes cloud-native pionniers",
          text: "Nous plaçons l'innovation au cœur de notre croissance. Nos équipes explorent en permanence les technologies émergentes afin de bâtir des solutions évolutives qui gardent nos clients en tête.",
          points: ["Stacks techniques modernes", "Architecture cloud-native", "CI/CD automatisé"],
          badge: "Cloud-native avant tout",
        },
        {
          title: "Intégrité",
          subtitle: "Livraison transparente et gouvernance éthique",
          text: "Nous disons ce que nous allons construire, montrons ce que nous avons livré et prévenons tôt si les priorités évoluent. Délais honnêtes, code transparent et protection rigoureuse des données fondent notre confiance.",
          points: [
            "Suivi d'avancement transparent",
            "Gestion responsable des données",
            "Délais et chiffrages réalistes",
          ],
          badge: "Transparent par défaut",
        },
        {
          title: "Sens du client",
          subtitle: "Un partenariat durable bien après le lancement",
          text: "Vos objectifs dictent nos priorités. Nous travaillons dans le prolongement de vos équipes avec une communication claire à chaque étape et une réussite mesurée par vos résultats métier.",
          points: [
            "Équipes dédiées de livraison",
            "Communication claire et régulière",
            "Planification axée sur l'impact",
          ],
          badge: "Vos objectifs d'abord",
        },
        {
          title: "Qualité",
          subtitle: "Conçu pour durer, testé pour inspirer confiance",
          text: "La qualité est intégrée à chaque étape, jamais ajoutée à la fin. Revues de code par les pairs, tests automatisés et supervision continue assurent performance et fiabilité dans la durée.",
          points: ["Revues de code par les pairs", "Tests automatisés", "Supervision des performances"],
          badge: "Relu et testé",
        },
      ],
    },
    commitment: {
      kicker: "Notre engagement",
      heading: "De la valeur d'entreprise grâce à l'ingénierie moderne.",
      body: "Nous concevons des plateformes SaaS, applications web et systèmes d'entreprise qui optimisent les opérations, réduisent la dette technique et évoluent efficacement en Inde, aux États-Unis et à l'international.",
      story: [
        {
          title: "Notre histoire",
          text: "Nous avons commencé avec un objectif simple : rendre la technologie complexe accessible et évolutive. Aujourd'hui, Roacs accompagne les organisations qui veulent dominer leur marché.",
        },
        {
          title: "Gouvernance",
          text: "Notre approche repose sur trois engagements : l'humain d'abord, la confiance technique et une gouvernance numérique éthique.",
        },
        {
          title: "Culture d'ingénierie",
          text: "Revues de code entre pairs, apprentissage continu et résolution pragmatique des problèmes guident chaque logiciel que nous livrons.",
        },
      ],
    },
  },

  es: {
    kineticHero: {
      ariaLabel: "Sobre Roacs Corporation",
      row1: ["La", "Arquitectura", "de"],
      row2: ["Sistemas", "Agénticos", "Next-Gen"],
      subtitle:
        "Desde flujos de IA de nueva generación hasta software empresarial esencial, combinamos arquitectura moderna con disciplina de ingeniería centrada en las personas.",
    },
    showcase: {
      eyebrow: "Sobre Roacs Corporation",
      watermarkLine1: "Roacs",
      watermarkLine2: "Corporation",
      titleWords: ["Tecnología", "Que", "Escala", "Contigo"],
      body: "Roacs Corporation es un socio tecnológico global que ofrece ingeniería de software a medida, arquitectura cloud, IA aplicada y consultoría TI empresarial. Ayudamos a las organizaciones a modernizar sistemas heredados, automatizar operaciones y escalar productos digitales confiables en todo el mundo.",
      capabilities: [
        "Ingeniería de IA y Datos",
        "Ingeniería de Software",
        "Cloud e Infraestructura",
        "Consultoría TI",
      ],
    },
    imageScale: {
      boxes: [
        {
          kicker: "Presencia Global",
          stat: "50+ Clientes Empresariales",
          desc: "La confianza de organizaciones en India, Norteamérica, Europa y Oriente Medio.",
        },
        {
          kicker: "Fiabilidad",
          stat: "99,98% SLA",
          desc: "Despliegues sin interrupciones y observabilidad 24/7.",
        },
        {
          kicker: "Cloud e IA",
          stat: "120+ Despliegues",
          desc: "Plataformas cloud listas para producción y automatización inteligente a escala.",
        },
        {
          kicker: "Inteligencia",
          stat: "Sistemas AI-First",
          desc: "Flujos autónomos y orquestación LLM diseñados para producción.",
        },
      ],
      topline: "Nuestros clientes logran",
      headingSuffix: "entregas a tiempo",
      body: "Ingenieros de software senior y arquitectos cloud que construyen plataformas resilientes, infraestructura moderna y automatización inteligente para empresas globales.",
      highlights: [
        { label: "Enfoque", value: "Sistemas Cloud e IA" },
        { label: "Entrega", value: "Ágil y Transparente" },
        { label: "Soporte", value: "SLA Empresarial 24/7" },
      ],
      imageAlt: "Ingeniería de Roacs Corporation",
    },
    logoCloud: {
      ariaLabel: "Clientes que confían en nosotros",
      eyebrow: "CON LA CONFIANZA DE MARCAS DE EE. UU. Y DEL MUNDO",
    },
    missionVision: {
      ariaLabel: "Misión y visión",
      missionWord: "Misión",
      missionTitle: "Nuestra misión",
      missionLead:
        "Impulsar a las empresas con tecnología escalable, confiable y fácil de usar para que operen con mayor eficiencia, sirvan mejor a sus usuarios y crezcan a largo plazo.",
      missionPoints: [
        "Agilizar procesos empresariales con automatización a medida",
        "Diseñar sistemas modulares preparados para escalar de forma continua",
        "Ofrecer retorno medible en cada inversión tecnológica",
      ],
      visionWord: "Visión",
      visionTitle: "Nuestra visión",
      visionLead:
        "Convertirnos en un socio tecnológico global de confianza que ayuda a las empresas a adaptarse, crecer y triunfar en un mundo digital en constante cambio.",
      visionPoints: [
        "Ser el socio preferido para arquitecturas digitales complejas",
        "Establecer un estándar global de entrega transparente de código",
        "Impulsar la transformación digital en mercados emergentes y consolidados",
      ],
    },
    coreValues: {
      kicker: "Nuestros valores clave",
      heading: "Cuatro valores detrás de cada línea de código.",
      subtitle: "Selecciona un valor para ver cómo define nuestra forma de trabajar.",
      items: [
        {
          title: "Innovación",
          subtitle: "Pioneros en stacks modernos y sistemas cloud-native",
          text: "Tratamos la innovación como el motor de nuestro crecimiento. Nuestro equipo explora continuamente nuevas tecnologías y prácticas modernas para mantener a nuestros clientes por delante.",
          points: ["Stacks tecnológicos modernos", "Arquitectura cloud-native", "CI/CD automatizado"],
          badge: "Cloud-native primero",
        },
        {
          title: "Integridad",
          subtitle: "Entrega transparente y gobernanza ética",
          text: "Decimos lo que vamos a construir, mostramos lo construido y avisamos a tiempo si cambian los planes. Plazos honestos, código abierto y cuidado riguroso de tus datos construyen confianza duradera.",
          points: [
            "Reportes de avance transparentes",
            "Gestión responsable de datos",
            "Plazos y estimaciones honestas",
          ],
          badge: "Transparente por defecto",
        },
        {
          title: "Enfoque al cliente",
          subtitle: "Una alianza que continúa después del lanzamiento",
          text: "Tus objetivos marcan nuestras prioridades. Trabajamos como una extensión de tu equipo, con comunicación clara en cada etapa y éxito medido en resultados reales de negocio.",
          points: [
            "Equipos de entrega dedicados",
            "Comunicación clara y periódica",
            "Planificación orientada a resultados",
          ],
          badge: "Tus metas primero",
        },
        {
          title: "Calidad",
          subtitle: "Diseñado para durar, probado para inspirar confianza",
          text: "La calidad se construye en cada paso, no al final. Revisiones por pares, pruebas automatizadas y monitoreo continuo mantienen cada sistema rápido, seguro y confiable.",
          points: ["Revisiones de código entre pares", "Pruebas automatizadas", "Monitoreo de rendimiento"],
          badge: "Revisado y probado",
        },
      ],
    },
    commitment: {
      kicker: "Nuestro compromiso",
      heading: "Valor empresarial mediante ingeniería moderna.",
      body: "Construimos plataformas SaaS, aplicaciones web y sistemas empresariales que optimizan operaciones, reducen deuda técnica y escalan con eficiencia en India, Estados Unidos y mercados internacionales.",
      story: [
        {
          title: "Nuestra historia",
          text: "Comenzamos con una meta sencilla: hacer la tecnología compleja accesible y escalable. Hoy Roacs es un socio internacional de ingeniería para empresas líderes.",
        },
        {
          title: "Gobernanza",
          text: "Nuestro enfoque se apoya en tres compromisos: las personas primero, confianza técnica y gobernanza digital ética.",
        },
        {
          title: "Cultura de ingeniería",
          text: "Revisiones de código entre pares, aprendizaje continuo y resolución honesta de problemas definen cómo construimos software empresarial.",
        },
      ],
    },
  },

  ar: {
    kineticHero: {
      ariaLabel: "عن شركة روكس",
      row1: ["هندسة", "الأنظمة", "الذكية"],
      row2: ["الوكيلة", "للجيل", "القادم"],
      subtitle:
        "من مسارات الذكاء الاصطناعي للجيل القادم إلى برمجيات المؤسسات الأساسية، نجمع بين البنية المعمارية الحديثة والانضباط الهندسي المتمحور حول الإنسان.",
    },
    showcase: {
      eyebrow: "عن شركة روكس",
      watermarkLine1: "روكس",
      watermarkLine2: "كوربوريشن",
      titleWords: ["تقنية", "تتوسع", "مع", "نمو", "أعمالك"],
      body: "شركة روكس شريك تقني عالمي يقدم هندسة البرمجيات المخصصة، والهندسة السحابية، والذكاء الاصطناعي التطبيقي، واستشارات تقنية المعلومات للمؤسسات. نساعد المؤسسات على تحديث الأنظمة القديمة، وأتمتة العمليات، وتوسيع المنتجات الرقمية الموثوقة عالمياً.",
      capabilities: [
        "هندسة الذكاء والبيانات",
        "هندسة البرمجيات",
        "السحابة والبنية التحتية",
        "استشارات تقنية المعلومات",
      ],
    },
    imageScale: {
      boxes: [
        {
          kicker: "انتشار عالمي",
          stat: "50+ عميل مؤسسي",
          desc: "موثوق من قِبل المؤسسات في الهند وأمريكا الشمالية وأوروبا والشرق الأوسط.",
        },
        {
          kicker: "الموثوقية",
          stat: "99.98% SLA",
          desc: "إطلاقات دون توقف ومراقبة مستمرة على مدار الساعة.",
        },
        {
          kicker: "السحابة والذكاء",
          stat: "120+ نشر إنتاجي",
          desc: "منصات سحابية جاهزة للإنتاج وأتمتة ذكية على نطاق واسع.",
        },
        {
          kicker: "الذكاء الاصطناعي",
          stat: "أنظمة AI-First",
          desc: "مسارات عمل مستقلة وتنسيق نماذج اللغة مصممة للإنتاج.",
        },
      ],
      topline: "يحقق عملاؤنا",
      headingSuffix: "تسليم في الموعد",
      body: "مهندسو برمجيات أول ومعماريو سحابة يبنون منصات مرنة، وبنية تحتية حديثة، وأتمتة ذكية للمؤسسات حول العالم.",
      highlights: [
        { label: "التركيز", value: "أنظمة السحابة والذكاء" },
        { label: "التنفيذ", value: "مرونة وشفافية" },
        { label: "الدعم", value: "اتفاقية SLA على مدار الساعة" },
      ],
      imageAlt: "هندسة شركة روكس",
    },
    logoCloud: {
      ariaLabel: "عملاء موثوقون",
      eyebrow: "موثوق به من العلامات التجارية الأمريكية والعالمية",
    },
    missionVision: {
      ariaLabel: "الرسالة والرؤية",
      missionWord: "الرسالة",
      missionTitle: "رسالتنا",
      missionLead:
        "تمكين الشركات بتقنيات قابلة للتوسع وموثوقة وسهلة الاستخدام، لتعمل بكفاءة أعلى وتخدم مستخدميها بشكل أفضل وتنمو على المدى الطويل.",
      missionPoints: [
        "تبسيط عمليات الأعمال عبر الأتمتة المخصصة",
        "هندسة أنظمة معيارية مصممة للتوسع المستمر",
        "تحقيق عائد ملموس وقابل للقياس من الاستثمار التقني",
      ],
      visionWord: "الرؤية",
      visionTitle: "رؤيتنا",
      visionLead:
        "أن نكون الشريك التقني العالمي الموثوق الذي يساعد الشركات على التكيف والنمو والنجاح في عالم رقمي سريع التغير.",
      visionPoints: [
        "أن نكون الشريك المفضل للبنى الرقمية المعقدة",
        "إرساء معيار عالمي للشفافية في تسليم الشيفرة البرمجية",
        "قيادة التحول الرقمي في الأسواق الناشئة والراسخة",
      ],
    },
    coreValues: {
      kicker: "قيمنا الأساسية",
      heading: "أربع قيم وراء كل سطر برمجي.",
      subtitle: "اختر قيمة لاستعراض كيف تشكّل أسلوب عملنا.",
      items: [
        {
          title: "الابتكار",
          subtitle: "ريادة التقنيات الحديثة والأنظمة السحابية الأصلية",
          text: "نعتبر الابتكار جوهر نمونا. يواصل فريقنا استكشاف التقنيات الناشئة وممارسات التطوير الحديثة لبناء حلول قابلة للتوسع ومستعدة للمستقبل تبقي عملاءنا في الصدارة.",
          points: ["تقنيات حديثة", "بنية سحابية أصلية", "أتمتة CI/CD"],
          badge: "السحابة أولاً",
        },
        {
          title: "النزاهة",
          subtitle: "تسليم شفاف وحوكمة أخلاقية",
          text: "نلتزم بما نعد به، ونعرض ما بنيناه بوضوح، ونبلغك مبكراً عند تغير الخطط. الجداول الزمنية الصادقة والتعامل المسؤول مع بياناتك هما أساس الثقة طويلة الأمد.",
          points: [
            "تقارير تقدم شفافة",
            "حماية ومسؤولية البيانات",
            "تقديرات وجداول زمنية صادقة",
          ],
          badge: "شفافية افتراضية",
        },
        {
          title: "التركيز على العميل",
          subtitle: "شراكة تستمر لما بعد الإطلاق",
          text: "أهدافك تحدد أولوياتنا. نعمل كامتداد لفريقك مع تواصل واضح في كل مرحلة، ونقيس نجاحنا بالنتائج الفعلية التي تحققها أعمالك.",
          points: [
            "فرق تسليم مخصصة",
            "تواصل واضح ومنتظم",
            "تخطيط قائم على النتائج",
          ],
          badge: "أهدافك أولاً",
        },
        {
          title: "الجودة",
          subtitle: "مهندسة لتدوم ومختبرة لتنال الثقة",
          text: "الجودة مدمجة في كل خطوة وليست إضافة أخيرة. مراجعات الأقران والاختبارات الآلية والمراقبة المستمرة تحافظ على سرعة أنظمتنا وأمانها وموثوقيتها.",
          points: ["مراجعات برمجية دقيقة", "اختبارات آلية شاملة", "مراقبة مستمرة للأداء"],
          badge: "مراجَع ومختبَر",
        },
      ],
    },
    commitment: {
      kicker: "التزامنا",
      heading: "قيمة مؤسسية عبر الهندسة الحديثة.",
      body: "نبني منصات SaaS وتطبيقات الويب والأنظمة المؤسسية التي تبسّط العمليات وتقلل الديون التقنية وتتوسع بكفاءة للمؤسسات والشركات سريعة النمو في الهند والولايات المتحدة والأسواق الدولية.",
      story: [
        {
          title: "قصتنا",
          text: "بدأنا بهدف بسيط: جعل التقنية المعقدة سهلة الوصول وقابلة للتوسع. واليوم أصبحت روكس شريكاً هندسياً دولياً للمؤسسات الطموحة.",
        },
        {
          title: "الحوكمة",
          text: "يرتكز نهجنا على ثلاثة التزامات: الإنسان أولاً، والثقة الهندسية، والحوكمة الرقمية الأخلاقية.",
        },
        {
          title: "ثقافة الهندسة",
          text: "المراجعات الهندسية، والتعلم المستمر، وحل المشكلات بصدق هي ما يشكّل طريقة بناء فرقنا للبرمجيات المؤسسية.",
        },
      ],
    },
  },
};
