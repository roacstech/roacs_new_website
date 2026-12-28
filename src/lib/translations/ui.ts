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
  modernizeBanner: {
    ariaLabel: string;
    eyebrow: string;
    line1LightStart: string;
    line1Bold: string;
    line1LightEnd: string;
    line2Bold: string;
    line2Light: string;
    description: string;
    cta: string;
  };
  latestHighlights: {
    heading: string;
    techTag: string;
    techTitle: string;
    spotlight: string;
    teamTag: string;
    teamTitle: string;
    teamMeta: string;
    corporateTag: string;
    corporateTitle: string;
    corporateDesc: string;
    learnMore: string;
    rightItems: { source: string; title: string }[];
  };
  solutionsCurtain: {
    ariaLabel: string;
    heading: string;
    cards: { title: string; description: string; ctaLabel: string }[];
  };
  caseStudies: {
    eyebrow: string;
    heading: string;
    allCaseStudies: string;
    impactLabel: string;
    metricLabel: string;
    metricValue: string;
    items: { category: string; title: string; description: string }[];
  };
  whyChooseUs: {
    eyebrow: string;
    heading: string;
    description: string;
    partnerLabel: string;
    testimonials: { quote: string; author: string; region: string }[];
    cards: { num: string; title: string; description: string }[];
  };
  homeInsights: {
    eyebrow: string;
    heading: string;
    readArticle: string;
    readPerspective: string;
    exploreInsight: string;
    moreInsights: string;
    items: { category: string; title: string }[];
  };
  engineeringSplit: {
    eyebrow: string;
    heading: string;
    copy: string;
    cta: string;
  };
  globalPresence: {
    eyebrow: string;
    headingLine1: string;
    headingLine2: string;
    description: string;
    mapAriaLabel: string;
    legendText: string;
    offices: Record<string, { name: string; city: string }>;
    markerLabels: { reunion: string; indiaHq: string };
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
        "Custom Software and AI Systems for Growing Enterprises",
        "Building Autonomous AI Agents",
        "Scalable AI & Cloud Platforms",
        "Next-Gen AI Engineering",
        "Architecting the AI Enterprise",
      ],
    },
    modernizeBanner: {
      ariaLabel: "Future-Proof Your Business With AI-Infused Digital Solution",
      eyebrow: "Ready To Modernize Your Business?",
      line1LightStart: "Future-Proof",
      line1Bold: "Your Business",
      line1LightEnd: "With",
      line2Bold: "AI-Infused",
      line2Light: "Digital Solution",
      description:
        "We can help you in embracing the latest technologies to digitize your business and expand globally, driving growth and innovation at every step of your journey.",
      cta: "Partner With Us",
    },
    latestHighlights: {
      heading: "Latest Highlights",
      techTag: "Technology",
      techTitle: "Private LLMs & Sovereign AI for Regulated Industries",
      spotlight: "Spotlight",
      teamTag: "Engineering",
      teamTitle:
        "“...it opens a completely new chapter of scalable cloud delivery...”",
      teamMeta: "Case Study",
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
    solutionsCurtain: {
      ariaLabel: "Enterprise Solutions",
      heading: "Scalable digital solutions to power your enterprise",
      cards: [
        {
          title: "Industries",
          description: "Select your industry. Discover our impact.",
          ctaLabel: "Discover industries",
        },
        {
          title: "Services",
          description: "Experience our services. Transform your business.",
          ctaLabel: "Explore our services",
        },
        {
          title: "Products and Platforms",
          description: "Explore our products. Accelerate your performance.",
          ctaLabel: "View platforms",
        },
      ],
    },
    caseStudies: {
      eyebrow: "Case studies",
      heading: "Software that delivers real outcomes.",
      allCaseStudies: "All case studies",
      impactLabel: "Impact",
      metricLabel: "Live Platform · Smart Housing",
      metricValue: "Production",
      items: [
        {
          category: "Web & Digital Platform",
          title: "Smart Modular Housing Platform",
          description:
            "An interactive digital platform showcasing precision modular housing, smart energy integration, and virtual construction configurations.",
        },
        {
          category: "Enterprise Web Solution",
          title: "Global Corporate Enterprise Platform",
          description:
            "A high-performance multilingual enterprise hub unifying services, governance, and regional operations under one scalable architecture.",
        },
        {
          category: "Trade & Commerce System",
          title: "AI-Assisted Global Export Portal",
          description:
            "Smart catalog search, automated RFQ routing, and compliance documentation built for high-volume international trade.",
        },
        {
          category: "Safety & Compliance Engineering",
          title: "Industrial Safety & Compliance Platform",
          description:
            "Centralized safety protocol libraries, field audit tracking, and automated reporting for regulated industrial operations.",
        },
      ],
    },
    whyChooseUs: {
      eyebrow: "Why Us",
      heading: "Custom Software, Enterprise AI & Cloud Systems Built for Scale",
      description:
        "From private LLMs and Knowledge AI copilots to Flutter mobile apps, travel portals, and multi-warehouse operations software, our engineering team delivers production systems with full code ownership and 24/7 reliability.",
      partnerLabel: "Enterprise Partner",
      testimonials: [
        {
          quote:
            "We are very fortunate to have chosen Roacs Corporation to engineer our enterprise platform. The creative process, technical depth, and ongoing support exceeded every expectation.",
          author: "Marcus Vance",
          region: "US",
        },
        {
          quote:
            "Their customer service, architectural know-how, and accountability on our digital transformation project were unmatched. Our team could not be more satisfied.",
          author: "Elena Rostova",
          region: "Chile",
        },
      ],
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
    homeInsights: {
      eyebrow: "Insights",
      heading: "Latest Insights",
      readArticle: "Read article",
      readPerspective: "Read perspective",
      exploreInsight: "Explore insight",
      moreInsights: "More insights",
      items: [
        {
          category: "Custom Web Application",
          title: "Why Your Business Needs a Custom Web Application in 2026",
        },
        {
          category: "Applied AI",
          title: "Practical AI Integration: Connecting LLMs to Your Existing Stack",
        },
        {
          category: "Cloud Solutions",
          title: "How Cloud Deployment Improves Business Performance",
        },
      ],
    },
    engineeringSplit: {
      eyebrow: "OUR ENGINEERING",
      heading: "Software and AI systems engineered to perform",
      copy: "From custom AI integrations to resilient cloud backends, our team builds dependable technology that moves your business forward.",
      cta: "Explore our work",
    },
    globalPresence: {
      eyebrow: "Global Presence",
      headingLine1: "Across the world,",
      headingLine2: "with one shared goal.",
      description:
        "In the countries where Roacs operates and builds partnerships, we help businesses make their engineering more scalable, intelligent, and efficient.",
      mapAriaLabel:
        "World map highlighting Roacs office locations in USA, Chile, Réunion, and India Headquarters",
      legendText:
        "Projects Delivered Across · USA · India · Réunion Island · Kenya · Chile · Venezuela · Central African Republic · Australia",
      offices: {
        "840": { name: "USA", city: "Enterprise Software & Cloud Delivery" },
        "356": { name: "India", city: "Engineering & AI Delivery Hub" },
        "404": { name: "Kenya", city: "Digital Transformation & Platforms" },
        "152": { name: "Chile", city: "Enterprise Systems & Automation" },
        "862": { name: "Venezuela", city: "Custom Software & Solutions" },
        "140": {
          name: "Central African Republic",
          city: "Infrastructure & Digital Solutions",
        },
        "036": { name: "Australia", city: "Cloud & SaaS Engineering" },
        reunion: {
          name: "Réunion Island",
          city: "Enterprise Web & Platform Delivery",
        },
      },
      markerLabels: {
        reunion: "Réunion · Saint-André",
        indiaHq: "India · Coimbatore, Tamil Nadu (Headquarters)",
      },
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
    modernizeBanner: {
      ariaLabel: "Préparez votre entreprise pour l'avenir grâce aux solutions numériques IA",
      eyebrow: "Prêt à moderniser votre entreprise ?",
      line1LightStart: "Préparez",
      line1Bold: "Votre Entreprise",
      line1LightEnd: "Avec",
      line2Bold: "L'IA Numérique",
      line2Light: "Sur Mesure",
      description:
        "Nous vous accompagnons dans l'adoption des dernières technologies pour digitaliser vos activités et vous développer à l'international, en stimulant la croissance et l'innovation à chaque étape.",
      cta: "Devenir Partenaire",
    },
    latestHighlights: {
      heading: "Actualités à la une",
      techTag: "Technologie",
      techTitle: "LLM privés et IA souveraine pour les secteurs réglementés",
      spotlight: "Focus",
      teamTag: "Ingénierie",
      teamTitle:
        "« ...cela ouvre un tout nouveau chapitre de livraison cloud évolutive... »",
      teamMeta: "Étude de cas",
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
    solutionsCurtain: {
      ariaLabel: "Solutions d'entreprise",
      heading: "Des solutions numériques évolutives pour propulser votre entreprise",
      cards: [
        {
          title: "Secteurs",
          description: "Sélectionnez votre secteur. Découvrez notre impact.",
          ctaLabel: "Découvrir les secteurs",
        },
        {
          title: "Services",
          description: "Découvrez nos services. Transformez votre entreprise.",
          ctaLabel: "Explorer nos services",
        },
        {
          title: "Produits et Plateformes",
          description: "Explorez nos produits. Accélérez votre performance.",
          ctaLabel: "Voir les plateformes",
        },
      ],
    },
    caseStudies: {
      eyebrow: "Études de cas",
      heading: "Des logiciels qui produisent des résultats concrets.",
      allCaseStudies: "Toutes les études de cas",
      impactLabel: "Impact",
      metricLabel: "En Production · Habitat Modulaire",
      metricValue: "En production",
      items: [
        {
          category: "Plateforme Web & Numérique",
          title: "Plateforme d'Habitat Modulaire Intelligent",
          description:
            "Une plateforme interactive présentant des logements modulaires de précision, l'intégration énergétique et la configuration virtuelle.",
        },
        {
          category: "Solution Web d'Entreprise",
          title: "Plateforme Corporate Internationale",
          description:
            "Un portail multilingue haute performance unifiant services, gouvernance et opérations régionales sur une architecture évolutive.",
        },
        {
          category: "Système Commerce & Export",
          title: "Portail d'Exportation Assisté par IA",
          description:
            "Catalogue intelligent, routage automatisé des devis (RFQ) et conformité documentaire pour le commerce international.",
        },
        {
          category: "Ingénierie Sécurité & Conformité",
          title: "Plateforme de Sécurité Industrielle",
          description:
            "Protocoles de sécurité centralisés, suivi des audits terrain et rapports automatisés pour les sites industriels réglementés.",
        },
      ],
    },
    whyChooseUs: {
      eyebrow: "Pourquoi Nous",
      heading: "Nous Maîtrisons Tous Les Métiers Des Services IT Professionnels",
      description:
        "Nous offrons un accompagnement d'excellence pour l'ensemble de vos services IT. Une équipe d'ingénieurs dédiés et rigoureux vous permet de vous concentrer sur votre activité, avec un support 24/7 et une architecture évolutive.",
      partnerLabel: "Partenaire Entreprise",
      testimonials: [
        {
          quote:
            "Nous sommes ravis d'avoir choisi Roacs Corporation pour concevoir notre plateforme d'entreprise. La démarche créative, la profondeur technique et le suivi ont dépassé toutes nos attentes.",
          author: "Marcus Vance",
          region: "États-Unis",
        },
        {
          quote:
            "Leur sens du service, leur expertise architecturale et leur engagement sur notre projet de transformation numérique ont été remarquables. Notre équipe est pleinement satisfaite.",
          author: "Elena Rostova",
          region: "Chili",
        },
      ],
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
    homeInsights: {
      eyebrow: "Perspectives",
      heading: "Dernières Analyses",
      readArticle: "Lire l'article",
      readPerspective: "Lire la perspective",
      exploreInsight: "Explorer l'analyse",
      moreInsights: "Plus d'analyses",
      items: [
        {
          category: "Application Web Sur Mesure",
          title: "Pourquoi votre entreprise a besoin d'une application web sur mesure en 2026",
        },
        {
          category: "IA Appliquée",
          title: "Intégration IA pratique : connecter les LLM à votre stack existante",
        },
        {
          category: "Solutions Cloud",
          title: "Comment le déploiement cloud améliore les performances de l'entreprise",
        },
      ],
    },
    engineeringSplit: {
      eyebrow: "NOTRE INGÉNIERIE",
      heading: "Des systèmes logiciels et IA conçus pour performer",
      copy: "Des intégrations IA sur mesure aux infrastructures cloud résilientes, notre équipe conçoit des technologies fiables qui font progresser votre activité.",
      cta: "Découvrir nos réalisations",
    },
    globalPresence: {
      eyebrow: "Présence Mondiale",
      headingLine1: "À travers le monde,",
      headingLine2: "avec un objectif commun.",
      description:
        "Dans les pays où Roacs opère et noue des partenariats, nous aidons les entreprises à rendre leur ingénierie plus évolutive, intelligente et performante.",
      mapAriaLabel:
        "Carte du monde présentant les implantations de Roacs aux États-Unis, au Chili, à La Réunion et au siège en Inde",
      legendText:
        "Projets Livrés · États-Unis · Inde · La Réunion · Kenya · Chili · Venezuela · République Centrafricaine · Australie",
      offices: {
        "840": {
          name: "États-Unis",
          city: "Logiciels d'entreprise et Cloud",
        },
        "356": {
          name: "Inde",
          city: "Centre d'ingénierie et IA (Siège)",
        },
        "404": {
          name: "Kenya",
          city: "Transformation numérique et plateformes",
        },
        "152": {
          name: "Chili",
          city: "Systèmes d'entreprise et automatisation",
        },
        "862": {
          name: "Venezuela",
          city: "Logiciels et solutions sur mesure",
        },
        "140": {
          name: "République Centrafricaine",
          city: "Infrastructure et solutions numériques",
        },
        "036": {
          name: "Australie",
          city: "Ingénierie Cloud et SaaS",
        },
        reunion: {
          name: "Île de La Réunion",
          city: "Plateformes et applications web d'entreprise",
        },
      },
      markerLabels: {
        reunion: "La Réunion · Saint-André",
        indiaHq: "Inde · Coimbatore, Tamil Nadu (Siège social)",
      },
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
    modernizeBanner: {
      ariaLabel: "Prepara tu negocio para el futuro con soluciones digitales impulsadas por IA",
      eyebrow: "¿Listo para modernizar tu negocio?",
      line1LightStart: "Impulsa",
      line1Bold: "Tu Negocio",
      line1LightEnd: "Con",
      line2Bold: "Soluciones Digitales",
      line2Light: "con IA",
      description:
        "Te ayudamos a adoptar las últimas tecnologías para digitalizar tu empresa y expandirte globalmente, impulsando el crecimiento y la innovación en cada paso de tu camino.",
      cta: "Asóciate con Nosotros",
    },
    latestHighlights: {
      heading: "Últimos Destacados",
      techTag: "Tecnología",
      techTitle: "LLM privados e IA soberana para industrias reguladas",
      spotlight: "Destacado",
      teamTag: "Ingeniería",
      teamTitle:
        "«...abre un capítulo completamente nuevo de entrega cloud escalable...»",
      teamMeta: "Caso de estudio",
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
    solutionsCurtain: {
      ariaLabel: "Soluciones Empresariales",
      heading: "Soluciones digitales escalables para impulsar tu empresa",
      cards: [
        {
          title: "Industrias",
          description: "Selecciona tu sector. Descubre nuestro impacto.",
          ctaLabel: "Descubrir industrias",
        },
        {
          title: "Servicios",
          description: "Experimenta nuestros servicios. Transforma tu negocio.",
          ctaLabel: "Explorar servicios",
        },
        {
          title: "Productos y Plataformas",
          description: "Explora nuestros productos. Acelera tu rendimiento.",
          ctaLabel: "Ver plataformas",
        },
      ],
    },
    caseStudies: {
      eyebrow: "Casos de estudio",
      heading: "Software que genera resultados reales.",
      allCaseStudies: "Todos los casos de estudio",
      impactLabel: "Impacto",
      metricLabel: "En Producción · Vivienda Modular",
      metricValue: "En producción",
      items: [
        {
          category: "Plataforma Web y Digital",
          title: "Plataforma de Vivienda Modular Inteligente",
          description:
            "Una plataforma digital interactiva de vivienda modular de precisión, integración energética y configuración virtual.",
        },
        {
          category: "Solución Web Empresarial",
          title: "Plataforma Corporativa Global",
          description:
            "Un portal multilingüe de alto rendimiento que unifica servicios, gobernanza y operaciones regionales en una arquitectura escalable.",
        },
        {
          category: "Sistema Comercial y Exportación",
          title: "Portal de Exportación Asistido por IA",
          description:
            "Catálogo inteligente, enrutamiento automatizado de cotizaciones (RFQ) y documentación para comercio internacional.",
        },
        {
          category: "Ingeniería de Seguridad y Cumplimiento",
          title: "Plataforma de Seguridad Industrial",
          description:
            "Bibliotecas centralizadas de protocolos de seguridad, seguimiento de auditorías e informes automatizados.",
        },
      ],
    },
    whyChooseUs: {
      eyebrow: "Por Qué Nosotros",
      heading: "Cubrimos Todos Los Aspectos De Los Servicios De TI Profesionales",
      description:
        "Brindamos asistencia de máxima calidad en todos los servicios de TI. Un equipo dedicado de ingenieros te da la confianza para enfocarte en tu negocio, respaldado por soporte 24/7 y arquitectura escalable.",
      partnerLabel: "Socio Empresarial",
      testimonials: [
        {
          quote:
            "Tuvimos la suerte de elegir a Roacs Corporation para diseñar nuestra plataforma empresarial. El proceso creativo, la profundidad técnica y el soporte continuo superaron cada expectativa.",
          author: "Marcus Vance",
          region: "EE. UU.",
        },
        {
          quote:
            "Su atención al cliente, experiencia arquitectónica y responsabilidad en nuestro proyecto de transformación digital fueron incomparables. Nuestro equipo no podría estar más satisfecho.",
          author: "Elena Rostova",
          region: "Chile",
        },
      ],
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
    homeInsights: {
      eyebrow: "Perspectivas",
      heading: "Últimos Análisis",
      readArticle: "Leer artículo",
      readPerspective: "Leer perspectiva",
      exploreInsight: "Explorar análisis",
      moreInsights: "Más análisis",
      items: [
        {
          category: "Aplicación Web a Medida",
          title: "Por qué tu empresa necesita una aplicación web a medida en 2026",
        },
        {
          category: "IA Aplicada",
          title: "Integración práctica de IA: conectando LLM a tu stack actual",
        },
        {
          category: "Soluciones Cloud",
          title: "Cómo el despliegue en la nube mejora el rendimiento empresarial",
        },
      ],
    },
    engineeringSplit: {
      eyebrow: "NUESTRA INGENIERÍA",
      heading: "Software y sistemas de IA diseñados para rendir",
      copy: "Desde integraciones de IA a medida hasta backends cloud resilientes, nuestro equipo construye tecnología confiable que impulsa su negocio.",
      cta: "Explorar nuestro trabajo",
    },
    globalPresence: {
      eyebrow: "Presencia Global",
      headingLine1: "En todo el mundo,",
      headingLine2: "con un objetivo común.",
      description:
        "En los países donde Roacs opera y construye alianzas, ayudamos a las empresas a hacer su ingeniería más escalable, inteligente y eficiente.",
      mapAriaLabel:
        "Mapa mundial destacando las ubicaciones de Roacs en EE. UU., Chile, Reunión y la sede en India",
      legendText:
        "Proyectos Entregados · EE. UU. · India · Isla Reunión · Kenia · Chile · Venezuela · República Centroafricana · Australia",
      offices: {
        "840": {
          name: "EE. UU.",
          city: "Software empresarial y entrega Cloud",
        },
        "356": {
          name: "India",
          city: "Centro de ingeniería e IA (Sede)",
        },
        "404": {
          name: "Kenia",
          city: "Transformación digital y plataformas",
        },
        "152": {
          name: "Chile",
          city: "Sistemas empresariales y automatización",
        },
        "862": {
          name: "Venezuela",
          city: "Software y soluciones a medida",
        },
        "140": {
          name: "República Centroafricana",
          city: "Infraestructura y soluciones digitales",
        },
        "036": {
          name: "Australia",
          city: "Ingeniería Cloud y SaaS",
        },
        reunion: {
          name: "Isla Reunión",
          city: "Plataformas y web empresarial",
        },
      },
      markerLabels: {
        reunion: "Reunión · Saint-André",
        indiaHq: "India · Coimbatore, Tamil Nadu (Sede central)",
      },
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
    modernizeBanner: {
      ariaLabel: "اجعل أعمالك جاهزة للمستقبل بحلول رقمية مدعومة بالذكاء الاصطناعي",
      eyebrow: "هل أنت مستعد لتحديث أعمالك؟",
      line1LightStart: "جهّز",
      line1Bold: "أعمالك للمستقبل",
      line1LightEnd: "عبر",
      line2Bold: "حلول رقمية",
      line2Light: "مدعومة بالذكاء الاصطناعي",
      description:
        "نساعدك على تبنّي أحدث التقنيات لرقمنة أعمالك والتوسع عالمياً، بما يدفع النمو والابتكار في كل مرحلة من رحلتك.",
      cta: "شاركنا النجاح",
    },
    latestHighlights: {
      heading: "أبرز المستجدات",
      techTag: "التقنية",
      techTitle: "نماذج لغوية خاصة وذكاء اصطناعي سيادي للقطاعات التنظيمية",
      spotlight: "إضاءة",
      teamTag: "الهندسة",
      teamTitle:
        "«...يفتح فصلاً جديداً كلياً من تقديم الخدمات السحابية القابلة للتوسع...»",
      teamMeta: "دراسة حالة",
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
    solutionsCurtain: {
      ariaLabel: "حلول المؤسسات",
      heading: "حلول رقمية قابلة للتوسع لدعم نمو مؤسستك",
      cards: [
        {
          title: "القطاعات",
          description: "اختر قطاعك واكتشف أثر حلولنا.",
          ctaLabel: "استكشف القطاعات",
        },
        {
          title: "الخدمات",
          description: "تعرّف على خدماتنا وحوّل أعمالك رقمياً.",
          ctaLabel: "استكشف خدماتنا",
        },
        {
          title: "المنتجات والمنصات",
          description: "تصفّح منتجاتنا وسرّع أداء مؤسستك.",
          ctaLabel: "عرض المنصات",
        },
      ],
    },
    caseStudies: {
      eyebrow: "دراسات الحالة",
      heading: "برمجيات تحقق نتائج حقيقية وملموسة.",
      allCaseStudies: "جميع دراسات الحالة",
      impactLabel: "الأثر",
      metricLabel: "منصة إنتاجية · الإسكان الذكي",
      metricValue: "قيد الإنتاج",
      items: [
        {
          category: "منصة ويب ورقمية",
          title: "منصة الإسكان المعياري الذكي",
          description:
            "منصة رقمية تفاعلية لعرض وحدات الإسكان المعياري الدقيقة، وتكامل الطاقة الذكية، وتخصيص التصاميم افتراضياً.",
        },
        {
          category: "حلول ويب مؤسسية",
          title: "منصة مؤسسية عالمية متكاملة",
          description:
            "بوابة متعددة اللغات عالية الأداء توحّد الخدمات والحوكمة والعمليات الإقليمية ضمن بنية قابلة للتوسع.",
        },
        {
          category: "نظام تجارة وتصدير",
          title: "بوابة تصدير عالمية مدعومة بالذكاء الاصطناعي",
          description:
            "بحث ذكي في الكتالوج، وتوجيه آلي لطلبات التسعير (RFQ)، وإدارة وثائق الامتثال للتجارة الدولية.",
        },
        {
          category: "هندسة السلامة والامتثال",
          title: "منصة السلامة والامتثال الصناعي",
          description:
            "مكتبات مركزية لبروتوكولات السلامة، وتتبع عمليات التدقيق الميداني، وتقارير آلية للمنشآت الصناعية.",
        },
      ],
    },
    whyChooseUs: {
      eyebrow: "لماذا نحن",
      heading: "نغطي جميع جوانب خدمات تقنية المعلومات الاحترافية",
      description:
        "نقدّم دعماً عالي الجودة لجميع خدمات تقنية المعلومات. يتيح لك فريقنا المتخصص من المهندسين التركيز بثقة على إدارة أعمالك، بدعم متواصل على مدار الساعة وبنية تقنية قابلة للتوسع.",
      partnerLabel: "شريك مؤسسي",
      testimonials: [
        {
          quote:
            "نحن محظوظون للغاية باختيار شركة Roacs لتصميم وهندسة منصتنا المؤسسية. لقد فاقت العملية الإبداعية والعمق التقني والدعم المستمر جميع توقعاتنا.",
          author: "ماركوس فانس",
          region: "الولايات المتحدة",
        },
        {
          quote:
            "كان مستوى خدمة العملاء والخبرة المعمارية والالتزام بالمسؤولية في مشروع التحول الرقمي لدينا استثنائياً. فريقنا في غاية الرضا عن النتائج.",
          author: "إيلينا روستوفا",
          region: "تشيلي",
        },
      ],
      cards: [
        {
          num: "01",
          title: "حلول ذكاء اصطناعي ذكية",
          description:
            "أنظمة LLM و RAG مخصصة لمجال عملك، وسير عمل ذكي، وبنية سحابية عالية التوافر مهيأة لمتطلبات المؤسسات.",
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
            "تطبيقات iOS و Android أصلية ومتعددة المنصات مصممة للعمل دون اتصال وأمان القياسات الحيوية وتجربة مستخدم سلسة.",
        },
        {
          num: "04",
          title: "أنظمة البرمجيات المؤسسية",
          description:
            "تكامل أنظمة ERP مخصصة، وتحديث الأنظمة القديمة، وبنيات خلفية حرجة مصممة للموثوقية على المدى الطويل.",
        },
      ],
    },
    homeInsights: {
      eyebrow: "رؤى وتحليلات",
      heading: "أحدث الرؤى والمقالات",
      readArticle: "اقرأ المقال",
      readPerspective: "اقرأ الرؤية",
      exploreInsight: "استكشف التحليل",
      moreInsights: "المزيد من الرؤى",
      items: [
        {
          category: "تطبيقات الويب المخصصة",
          title: "لماذا تحتاج مؤسستك إلى تطبيق ويب مخصص في عام 2026",
        },
        {
          category: "الذكاء الاصطناعي التطبيقي",
          title: "التكامل العملي للذكاء الاصطناعي: ربط نماذج LLM بأنظمتك الحالية",
        },
        {
          category: "الحلول السحابية",
          title: "كيف يعزّز النشر السحابي أداء الأعمال وكفاءتها",
        },
      ],
    },
    engineeringSplit: {
      eyebrow: "هندستنا",
      heading: "برمجيات وأنظمة ذكاء اصطناعي مصممة للأداء العالي",
      copy: "من تكاملات الذكاء الاصطناعي المخصصة إلى الأنظمة السحابية المرنة، يبني فريقنا تقنية موثوقة تدفع أعمالك إلى الأمام.",
      cta: "استكشف أعمالنا",
    },
    globalPresence: {
      eyebrow: "حضور عالمي",
      headingLine1: "حول العالم،",
      headingLine2: "بهدف واحد مشترك.",
      description:
        "في الدول التي تعمل فيها Roacs وتبني فيها شراكاتها، نساعد المؤسسات على جعل هندستها التقنية أكثر قابلية للتوسع وذكاءً وكفاءة.",
      mapAriaLabel:
        "خريطة العالم توضح مواقع Roacs في الولايات المتحدة وتشيلي وريونيون والمقر الرئيسي في الهند",
      legendText:
        "مشاريع منجزة في · الولايات المتحدة · الهند · جزيرة ريونيون · كينيا · تشيلي · فنزويلا · جمهورية أفريقيا الوسطى · أستراليا",
      offices: {
        "840": {
          name: "الولايات المتحدة",
          city: "برمجيات المؤسسات والحلول السحابية",
        },
        "356": {
          name: "الهند",
          city: "مركز الهندسة والذكاء الاصطناعي (المقر الرئيسي)",
        },
        "404": {
          name: "كينيا",
          city: "التحول الرقمي والمنصات",
        },
        "152": {
          name: "تشيلي",
          city: "الأنظمة المؤسسية والأتمتة",
        },
        "862": {
          name: "فنزويلا",
          city: "البرمجيات والحلول المخصصة",
        },
        "140": {
          name: "جمهورية أفريقيا الوسطى",
          city: "البنية التحتية والحلول الرقمية",
        },
        "036": {
          name: "أستراليا",
          city: "هندسة السحابة ومنصات SaaS",
        },
        reunion: {
          name: "جزيرة ريونيون",
          city: "منصات الويب المؤسسية",
        },
      },
      markerLabels: {
        reunion: "ريونيون · سانت أندريه",
        indiaHq: "الهند · كويمباتور، تاميل نادو (المقر الرئيسي)",
      },
    },
    homeCta: {
      heading: "هل أنت مستعد لتطبيق الذكاء الاصطناعي في أعمالك؟",
      subtitle:
        "تعاون مع فريق الهندسة لدينا لأتمتة سير العمل وتحديث بنيتك التقنية وإطلاق برمجيات موثوقة.",
      button: "تواصل معنا",
    },
  },
};
