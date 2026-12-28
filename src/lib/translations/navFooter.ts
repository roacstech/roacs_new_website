import type { Locale } from "@/lib/i18n";

export interface NavFooterTranslations {
  footer: {
    contactIntro: string;
    privacyPolicy: string;
    termsOfService: string;
    newsletterHeading: string;
    newsletterPlaceholder: string;
    newsletterConsentPrefix: string;
    newsletterConsentBold: string;
    newsletterUnavailable: string;
    send: string;
    copyrightPrefix: string;
    copyrightSuffix: string;
  };
  preFooterContact: {
    ariaLabel: string;
    title: string;
    subtitle: string;
    copyPrefix: string;
    namePlaceholder: string;
    companyPlaceholder: string;
    emailPlaceholder: string;
    phonePlaceholder: string;
    messagePlaceholder: string;
    sendButton: string;
    successTitle: string;
    successDesc: string;
    sendAnother: string;
    mailSubjectPrefix: string;
  };
  industryColumns: Record<string, string>;
  industryItems: Record<string, { label: string; desc: string }>;
  resourceColumns: Record<string, { title: string; ctaLabel: string }>;
}

export const NAV_FOOTER_TRANSLATIONS: Record<Locale, NavFooterTranslations> = {
  en: {
    footer: {
      contactIntro: "You can always contact us directly:",
      privacyPolicy: "Privacy Policy",
      termsOfService: "Terms of Service",
      newsletterHeading: "Stay with us for useful business and tech tips",
      newsletterPlaceholder: "Enter your email...",
      newsletterConsentPrefix:
        "By sending the email, I agree to the processing of my personal data",
      newsletterConsentBold: "in accordance with the Privacy Policy of Roacs*",
      newsletterUnavailable:
        "Newsletter registration is currently unavailable. Please try again later.",
      send: "SEND",
      copyrightPrefix: "Roacs Corporation",
      copyrightSuffix: "All rights reserved",
    },
    preFooterContact: {
      ariaLabel: "Contact Us",
      title: "Contact us",
      subtitle: "Got an interesting project?",
      copyPrefix: "We can help you with it! Just write us at",
      namePlaceholder: "Name",
      companyPlaceholder: "Company (Optional)",
      emailPlaceholder: "Email",
      phonePlaceholder: "Phone Number (Optional)",
      messagePlaceholder: "Message",
      sendButton: "Send Message",
      successTitle: "Message sent successfully",
      successDesc:
        "Thank you for reaching out. Our engineering team will get back to you shortly.",
      sendAnother: "Send Another Message",
      mailSubjectPrefix: "Project Inquiry from",
    },
    industryColumns: {
      "Essential Sectors": "Essential Sectors",
      "Industrial & Core": "Industrial & Core",
      "Innovation & Digital": "Innovation & Digital",
    },
    industryItems: {
      "Healthcare & Wellness": {
        label: "Healthcare & Wellness",
        desc: "Clinical portals, telemedicine & privacy-first workflows",
      },
      "FinTech & Banking": {
        label: "FinTech & Banking",
        desc: "Secure payment rails & compliance systems",
      },
      "eCommerce & Retail": {
        label: "eCommerce & Retail",
        desc: "High-volume storefronts & omnichannel ERP",
      },
      "Global Logistics": {
        label: "Global Logistics",
        desc: "Fleet tracking & supply chain automation",
      },
      "E-Governance & Public Sector": {
        label: "E-Governance & Public Sector",
        desc: "Citizen portals, digital identity & regulatory workflows",
      },
      "Prefab & Smart Housing": {
        label: "Prefab & Smart Housing",
        desc: "Modular construction & digital configurators",
      },
      "Manufacturing & IoT": {
        label: "Manufacturing & IoT",
        desc: "Predictive maintenance & plant dashboards",
      },
      "Industrial Safety & EHS": {
        label: "Industrial Safety & EHS",
        desc: "AI PPE detection & incident reporting",
      },
      "Global Trade": {
        label: "Global Trade",
        desc: "Cross-border commerce & customs portals",
      },
      "AI & Intelligent Systems": {
        label: "AI & Intelligent Systems",
        desc: "Private RAG assistants & OCR pipelines",
      },
      "Travel & Hospitality": {
        label: "Travel & Hospitality",
        desc: "Real-time booking engines & itinerary apps",
      },
      "Digital Media & Streaming": {
        label: "Digital Media & Streaming",
        desc: "Low-latency video & content platforms",
      },
      "Enterprise SaaS": {
        label: "Enterprise SaaS",
        desc: "Multi-tenant cloud platforms built to scale",
      },
    },
    resourceColumns: {
      BLOGS: { title: "BLOGS", ctaLabel: "All Blogs" },
      "CASE STUDIES": { title: "CASE STUDIES", ctaLabel: "All Case Studies" },
      INSIGHTS: { title: "INSIGHTS", ctaLabel: "All Insights" },
      WHITEPAPERS: { title: "WHITEPAPERS", ctaLabel: "All Whitepapers" },
    },
  },

  fr: {
    footer: {
      contactIntro: "Vous pouvez toujours nous contacter directement :",
      privacyPolicy: "Politique de confidentialité",
      termsOfService: "Conditions d'utilisation",
      newsletterHeading:
        "Restez informé de nos conseils business et technologiques",
      newsletterPlaceholder: "Entrez votre adresse e-mail...",
      newsletterConsentPrefix:
        "En envoyant mon adresse e-mail, j'accepte le traitement de mes données personnelles",
      newsletterConsentBold:
        "conformément à la Politique de confidentialité de Roacs*",
      newsletterUnavailable:
        "L'inscription à la newsletter est actuellement indisponible. Veuillez réessayer plus tard.",
      send: "ENVOYER",
      copyrightPrefix: "Roacs Corporation",
      copyrightSuffix: "Tous droits réservés",
    },
    preFooterContact: {
      ariaLabel: "Contactez-nous",
      title: "Contactez-nous",
      subtitle: "Vous avez un projet intéressant ?",
      copyPrefix: "Nous pouvons vous aider ! Écrivez-nous simplement à",
      namePlaceholder: "Nom",
      companyPlaceholder: "Entreprise (Optionnel)",
      emailPlaceholder: "E-mail",
      phonePlaceholder: "Téléphone (Optionnel)",
      messagePlaceholder: "Message",
      sendButton: "Envoyer le message",
      successTitle: "Message envoyé avec succès",
      successDesc:
        "Merci de nous avoir contactés. Notre équipe d'ingénierie vous répondra très prochainement.",
      sendAnother: "Envoyer un autre message",
      mailSubjectPrefix: "Demande de projet de",
    },
    industryColumns: {
      "Essential Sectors": "Secteurs Essentiels",
      "Industrial & Core": "Industrie & Cœur de Métier",
      "Innovation & Digital": "Innovation & Numérique",
    },
    industryItems: {
      "Healthcare & Wellness": {
        label: "Santé & Bien-être",
        desc: "Portails cliniques, télémédecine et confidentialité",
      },
      "FinTech & Banking": {
        label: "FinTech & Banque",
        desc: "Paiements sécurisés et systèmes de conformité",
      },
      "eCommerce & Retail": {
        label: "e-Commerce & Retail",
        desc: "Boutiques à fort trafic et ERP omnicanal",
      },
      "Global Logistics": {
        label: "Logistique Mondiale",
        desc: "Suivi de flotte et automatisation supply chain",
      },
      "E-Governance & Public Sector": {
        label: "E-Gouvernance & Secteur Public",
        desc: "Portails citoyens, identité numérique et conformité",
      },
      "Prefab & Smart Housing": {
        label: "Habitat Préfabriqué & Intelligent",
        desc: "Construction modulaire et configurateurs numériques",
      },
      "Manufacturing & IoT": {
        label: "Industrie & IoT",
        desc: "Maintenance prédictive et tableaux de bord d'usine",
      },
      "Industrial Safety & EHS": {
        label: "Sécurité Industrielle & HSE",
        desc: "Détection IA des EPI et gestion des incidents",
      },
      "Global Trade": {
        label: "Commerce International",
        desc: "Portails douaniers et échanges transfrontaliers",
      },
      "AI & Intelligent Systems": {
        label: "IA & Systèmes Intelligents",
        desc: "Assistants RAG privés et pipelines OCR",
      },
      "Travel & Hospitality": {
        label: "Voyage & Hôtellerie",
        desc: "Moteurs de réservation en temps réel et itinéraires",
      },
      "Digital Media & Streaming": {
        label: "Médias Numériques & Streaming",
        desc: "Plateformes vidéo et contenu à faible latence",
      },
      "Enterprise SaaS": {
        label: "SaaS d'Entreprise",
        desc: "Plateformes cloud multi-locataires évolutives",
      },
    },
    resourceColumns: {
      BLOGS: { title: "BLOGS", ctaLabel: "Voir tous les blogs" },
      "CASE STUDIES": {
        title: "ÉTUDES DE CAS",
        ctaLabel: "Voir toutes les études de cas",
      },
      INSIGHTS: { title: "ANALYSES", ctaLabel: "Voir toutes les analyses" },
      WHITEPAPERS: {
        title: "LIVRES BLANCS",
        ctaLabel: "Voir tous les livres blancs",
      },
    },
  },

  es: {
    footer: {
      contactIntro: "Siempre puede contactarnos directamente:",
      privacyPolicy: "Política de Privacidad",
      termsOfService: "Términos de Servicio",
      newsletterHeading:
        "Manténgase al día con consejos útiles de negocio y tecnología",
      newsletterPlaceholder: "Ingrese su correo electrónico...",
      newsletterConsentPrefix:
        "Al enviar mi correo electrónico, acepto el tratamiento de mis datos personales",
      newsletterConsentBold:
        "de acuerdo con la Política de Privacidad de Roacs*",
      newsletterUnavailable:
        "El registro al boletín no está disponible actualmente. Inténtalo de nuevo más tarde.",
      send: "ENVIAR",
      copyrightPrefix: "Roacs Corporation",
      copyrightSuffix: "Todos los derechos reservados",
    },
    preFooterContact: {
      ariaLabel: "Contáctenos",
      title: "Contáctenos",
      subtitle: "¿Tiene un proyecto interesante?",
      copyPrefix: "¡Podemos ayudarle! Escríbanos directamente a",
      namePlaceholder: "Nombre",
      companyPlaceholder: "Empresa (Opcional)",
      emailPlaceholder: "Correo electrónico",
      phonePlaceholder: "Teléfono (Opcional)",
      messagePlaceholder: "Mensaje",
      sendButton: "Enviar Mensaje",
      successTitle: "Mensaje enviado correctamente",
      successDesc:
        "Gracias por contactarnos. Nuestro equipo de ingeniería le responderá en breve.",
      sendAnother: "Enviar otro mensaje",
      mailSubjectPrefix: "Consulta de proyecto de",
    },
    industryColumns: {
      "Essential Sectors": "Sectores Esenciales",
      "Industrial & Core": "Industrial y Operativo",
      "Innovation & Digital": "Innovación y Digital",
    },
    industryItems: {
      "Healthcare & Wellness": {
        label: "Salud y Bienestar",
        desc: "Portales clínicos, telemedicina y flujos seguros",
      },
      "FinTech & Banking": {
        label: "FinTech y Banca",
        desc: "Pasarelas de pago seguras y cumplimiento normativo",
      },
      "eCommerce & Retail": {
        label: "Comercio Electrónico y Retail",
        desc: "Tiendas de alto volumen y ERP omnicanal",
      },
      "Global Logistics": {
        label: "Logística Global",
        desc: "Seguimiento de flotas y automatización logística",
      },
      "E-Governance & Public Sector": {
        label: "E-Gobernanza y Sector Público",
        desc: "Portales ciudadanos, identidad digital y flujos regulatorios",
      },
      "Prefab & Smart Housing": {
        label: "Vivienda Prefabricada e Inteligente",
        desc: "Construcción modular y configuradores digitales",
      },
      "Manufacturing & IoT": {
        label: "Manufactura e IoT",
        desc: "Mantenimiento predictivo y paneles de planta",
      },
      "Industrial Safety & EHS": {
        label: "Seguridad Industrial y EHS",
        desc: "Detección de EPP con IA y reporte de incidentes",
      },
      "Global Trade": {
        label: "Comercio Global",
        desc: "Comercio transfronterizo y portales aduaneros",
      },
      "AI & Intelligent Systems": {
        label: "IA y Sistemas Inteligentes",
        desc: "Asistentes RAG privados y pipelines OCR",
      },
      "Travel & Hospitality": {
        label: "Viajes y Hospitalidad",
        desc: "Motores de reserva en tiempo real y apps de itinerario",
      },
      "Digital Media & Streaming": {
        label: "Medios Digitales y Streaming",
        desc: "Plataformas de video y contenido de baja latencia",
      },
      "Enterprise SaaS": {
        label: "SaaS Empresarial",
        desc: "Plataformas cloud multi-inquilino escalables",
      },
    },
    resourceColumns: {
      BLOGS: { title: "BLOGS", ctaLabel: "Ver todos los blogs" },
      "CASE STUDIES": {
        title: "CASOS DE ESTUDIO",
        ctaLabel: "Ver todos los casos de estudio",
      },
      INSIGHTS: { title: "PERSPECTIVAS", ctaLabel: "Ver todas las perspectivas" },
      WHITEPAPERS: {
        title: "DOCUMENTOS TÉCNICOS",
        ctaLabel: "Ver todos los documentos",
      },
    },
  },

  ar: {
    footer: {
      contactIntro: "يمكنك دائماً التواصل معنا مباشرةً:",
      privacyPolicy: "سياسة الخصوصية",
      termsOfService: "شروط الخدمة",
      newsletterHeading: "ابقَ على اطلاع بأحدث النصائح التقنية وتطوير الأعمال",
      newsletterPlaceholder: "أدخل بريدك الإلكتروني...",
      newsletterConsentPrefix:
        "بإرسال البريد الإلكتروني، أوافق على معالجة بياناتي الشخصية",
      newsletterConsentBold: "وفقاً لسياسة الخصوصية الخاصة بشركة Roacs*",
      newsletterUnavailable:
        "التسجيل في النشرة الإخبارية غير متاح حالياً. يرجى المحاولة لاحقاً.",
      send: "إرسال",
      copyrightPrefix: "Roacs Corporation",
      copyrightSuffix: "جميع الحقوق محفوظة",
    },
    preFooterContact: {
      ariaLabel: "تواصل معنا",
      title: "تواصل معنا",
      subtitle: "هل لديك مشروع مميز؟",
      copyPrefix: "يمكننا مساعدتك في تحقيقه! ما عليك سوى مراسلتنا على",
      namePlaceholder: "الاسم",
      companyPlaceholder: "الشركة (اختياري)",
      emailPlaceholder: "البريد الإلكتروني",
      phonePlaceholder: "رقم الهاتف (اختياري)",
      messagePlaceholder: "الرسالة",
      sendButton: "إرسال الرسالة",
      successTitle: "تم إرسال الرسالة بنجاح",
      successDesc:
        "شكراً لتواصلك معنا. سيتواصل معك فريق الهندسة لدينا في أقرب وقت.",
      sendAnother: "إرسال رسالة أخرى",
      mailSubjectPrefix: "استفسار مشروع من",
    },
    industryColumns: {
      "Essential Sectors": "القطاعات الأساسية",
      "Industrial & Core": "الصناعة والعمليات",
      "Innovation & Digital": "الابتكار والتحول الرقمي",
    },
    industryItems: {
      "Healthcare & Wellness": {
        label: "الرعاية الصحية والعافية",
        desc: "بوابات العيادات والتطبيب عن بُعد وحماية الخصوصية",
      },
      "FinTech & Banking": {
        label: "التقنية المالية والمصارف",
        desc: "قنوات دفع آمنة وأنظمة الامتثال المالي",
      },
      "eCommerce & Retail": {
        label: "التجارة الإلكترونية والتجزئة",
        desc: "متاجر عالية الكثافة وأنظمة ERP متعددة القنوات",
      },
      "Global Logistics": {
        label: "اللوجستيات العالمية",
        desc: "تتبع الأساطيل وأتمتة سلاسل الإمداد",
      },
      "E-Governance & Public Sector": {
        label: "الحوكمة الإلكترونية والقطاع العام",
        desc: "بوابات المواطنين والهوية الرقمية والامتثال التنظيمي",
      },
      "Prefab & Smart Housing": {
        label: "الإسكان الذكي والمسبق الصنع",
        desc: "البناء المعياري وأدوات التهيئة الرقمية",
      },
      "Manufacturing & IoT": {
        label: "التصنيع وإنترنت الأشياء",
        desc: "الصيانة التنبؤية ولوحات متابعة المصانع",
      },
      "Industrial Safety & EHS": {
        label: "السلامة الصناعية وEHS",
        desc: "كشف معدات الحماية بالذكاء الاصطناعي وتقارير الحوادث",
      },
      "Global Trade": {
        label: "التجارة العالمية",
        desc: "التجارة العابرة للحدود وبوابات الجمارك",
      },
      "AI & Intelligent Systems": {
        label: "الذكاء الاصطناعي والأنظمة الذكية",
        desc: "مساعدو RAG الخاصون وخطوط OCR",
      },
      "Travel & Hospitality": {
        label: "السفر والضيافة",
        desc: "محركات حجز فورية وتطبيقات تنظيم الرحلات",
      },
      "Digital Media & Streaming": {
        label: "الإعلام الرقمي والبث",
        desc: "منصات فيديو ومحتوى بزمن استجابة منخفض",
      },
      "Enterprise SaaS": {
        label: "منصات SaaS للمؤسسات",
        desc: "منصات سحابية متعددة المستأجرين قابلة للتوسع",
      },
    },
    resourceColumns: {
      BLOGS: { title: "المدونة", ctaLabel: "عرض جميع المقالات" },
      "CASE STUDIES": {
        title: "دراسات الحالة",
        ctaLabel: "عرض جميع دراسات الحالة",
      },
      INSIGHTS: { title: "الرؤى", ctaLabel: "عرض جميع الرؤى" },
      WHITEPAPERS: {
        title: "الأوراق البيضاء",
        ctaLabel: "عرض جميع الأوراق البيضاء",
      },
    },
  },
};
