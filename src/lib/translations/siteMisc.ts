import type { Locale } from "@/lib/i18n";

export interface SiteMiscTranslation {
  cookie: {
    ariaLabel: string;
    title: string;
    bodyPrefix: string;
    policyLink: string;
    accept: string;
    customise: string;
    modalAria: string;
    modalTitle: string;
    closeAria: string;
    essentialTitle: string;
    essentialDesc: string;
    analyticsTitle: string;
    analyticsDesc: string;
    marketingTitle: string;
    marketingDesc: string;
    reject: string;
    save: string;
  };
  notFound: {
    title: string;
    description: string;
    homeBtn: string;
    servicesBtn: string;
  };
  faqPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    sectionEyebrow: string;
    sectionTitle: string;
    sectionDesc: string;
    items: { question: string; answer: string }[];
    bannerTitle: string;
    bannerDesc: string;
    bannerBtn: string;
  };
  contactLocations: {
    globalPresenceTitle: string;
    ourLocationsTitle: string;
    countries: Record<string, { country: string; city: string }>;
  };
  contactCta: {
    heading: string;
    subtitle: string;
    startBtn: string;
    exploreBtn: string;
    backHeading: string;
    backSub: string;
    backBtn: string;
    nameLabel: string;
    emailLabel: string;
    phoneLabel: string;
    messageLabel: string;
    submitBtn: string;
    successTitle: string;
    successDesc: string;
  };
}

export const SITE_MISC_TRANSLATIONS: Record<Locale, SiteMiscTranslation> = {
  en: {
    cookie: {
      ariaLabel: "Cookie Consent",
      title: "Accept Cookies & Privacy Policy?",
      bodyPrefix:
        "We use cookies to enable website functionality, understand the performance of our site, and serve more relevant content to you. For more information, please review our",
      policyLink: "Privacy Policy and Cookies Policy",
      accept: "Accept All",
      customise: "Customise Cookies",
      modalAria: "Customise Cookie Preferences",
      modalTitle: "Cookie Preferences",
      closeAria: "Close",
      essentialTitle: "Essential Cookies",
      essentialDesc: "Required for core site functionality.",
      analyticsTitle: "Analytics & Performance",
      analyticsDesc: "Helps us measure traffic and improve UX.",
      marketingTitle: "Marketing & Personalisation",
      marketingDesc: "Used to deliver relevant content and campaigns.",
      reject: "Reject Non-Essential",
      save: "Save Preferences",
    },
    notFound: {
      title: "System Endpoint Not Found",
      description:
        "The requested route does not exist or has been restructured under the modern Roacs engineering architecture. Please verify the URL or return to our homepage.",
      homeBtn: "Return Home",
      servicesBtn: "Browse Services",
    },
    faqPage: {
      eyebrow: "Support & Knowledge Base",
      title: "Frequently Asked Questions.",
      subtitle:
        "Explore detailed answers regarding our engineering capabilities, software delivery timelines, security standards, and intellectual property terms.",
      sectionEyebrow: "Frequently Asked Questions",
      sectionTitle: "Clear answers on our engineering process, pricing, and timelines.",
      sectionDesc:
        "Everything you need to know about partnering with Roacs Corporation. We prioritize upfront clarity, transparent contracts, and predictable software delivery.",
      items: [
        {
          question: "What services does Roacs IT Consulting provide?",
          answer:
            "Roacs Corporation offers end-to-end IT consulting and engineering services, including custom software development, modern web applications (Next.js/React), native and cross-platform mobile apps, cloud infrastructure (AWS/DevOps), UI/UX product design, and dedicated post-launch technical support with guaranteed SLAs.",
        },
        {
          question: "Do you build custom web applications and SaaS platforms?",
          answer:
            "Yes, we specialize in building full-scale, customized web applications and multi-tenant SaaS platforms tailored to specific enterprise workflows using Next.js 16, React 19, Node.js, distributed microservices, and modern cloud database architectures.",
        },
        {
          question: "Can you upgrade, modernize, or maintain existing software?",
          answer:
            "Absolutely. We routinely modernize legacy software systems, migrate monolithic applications to decoupled cloud architectures, optimize database query performance, remediate technical debt, and provide continuous SLA-backed maintenance and feature enhancements.",
        },
        {
          question: "How long does it typically take to develop a web application or software system?",
          answer:
            "Project timelines depend on feature complexity and architectural requirements. A focused MVP or custom web application typically delivers in 3–6 weeks, while extensive enterprise software systems with third-party ERP integrations and custom microservices span 8–16 weeks with transparent weekly milestone sprints.",
        },
        {
          question: "Do you handle cloud hosting, DevOps automation, and deployment?",
          answer:
            "Yes, our engineering team manages complete cloud infrastructure deployment across AWS, Google Cloud, Docker container clusters, and VPS environments. We implement automated CI/CD deployment pipelines, zero-downtime rolling updates, SSL security, and proactive APM telemetry.",
        },
        {
          question: "Who owns the Intellectual Property (IP) and source code?",
          answer:
            "You own 100% of all intellectual property, design assets, and source code upon project completion. We execute strict Non-Disclosure Agreements (NDAs) prior to project kickoff, and deliver the complete Git repository, documentation, and deployment runbooks directly to your organization.",
        },
      ],
      bannerTitle: "Have a unique requirement?",
      bannerDesc:
        "Our technical directors are ready to review your project scope, evaluate tech stack options, and provide a tailored consultation without obligation.",
      bannerBtn: "Speak With an Engineer",
    },
    contactLocations: {
      globalPresenceTitle: "Our Global Presence",
      ourLocationsTitle: "OUR LOCATIONS",
      countries: {
        india: { country: "India", city: "COIMBATORE" },
        chile: { country: "Chile", city: "SANTIAGO" },
        reunion: { country: "Réunion", city: "SAINT-ANDRÉ" },
        usa: { country: "United States", city: "SAINT CLOUD" },
      },
    },
    contactCta: {
      heading: "Let's build what's next.",
      subtitle:
        "Whether you are architecting a new enterprise SaaS platform, modernizing mission-critical legacy software, or scaling cloud infrastructure, our engineering teams are ready to collaborate.",
      startBtn: "Start a Conversation",
      exploreBtn: "Explore Our Services",
      backHeading: "Tell us about your project",
      backSub: "Our senior engineers respond within one business day.",
      backBtn: "Back",
      nameLabel: "Full Name",
      emailLabel: "Work Email",
      phoneLabel: "Phone (Optional)",
      messageLabel: "Project Scope & Requirements",
      submitBtn: "Send Inquiry",
      successTitle: "Inquiry Sent",
      successDesc: "Your message has been sent to Roacs. Our team will be in touch shortly.",
    },
  },

  fr: {
    cookie: {
      ariaLabel: "Consentement aux cookies",
      title: "Accepter les cookies et la politique de confidentialité ?",
      bodyPrefix:
        "Nous utilisons des cookies pour assurer le bon fonctionnement du site, mesurer les performances et vous proposer des contenus pertinents. Pour en savoir plus, consultez notre",
      policyLink: "Politique de confidentialité et des cookies",
      accept: "Tout accepter",
      customise: "Personnaliser",
      modalAria: "Personnaliser les préférences de cookies",
      modalTitle: "Préférences de cookies",
      closeAria: "Fermer",
      essentialTitle: "Cookies essentiels",
      essentialDesc: "Indispensables au fonctionnement de base du site.",
      analyticsTitle: "Analytique & Performance",
      analyticsDesc: "Nous aide à mesurer l'audience et améliorer l'expérience.",
      marketingTitle: "Marketing & Personnalisation",
      marketingDesc: "Utilisés pour proposer des contenus et campagnes adaptés.",
      reject: "Refuser les non essentiels",
      save: "Enregistrer",
    },
    notFound: {
      title: "Page ou point d'accès introuvable",
      description:
        "La route demandée n'existe pas ou a été réorganisée dans la nouvelle architecture Roacs. Veuillez vérifier l'URL ou revenir à l'accueil.",
      homeBtn: "Retour à l'accueil",
      servicesBtn: "Voir les services",
    },
    faqPage: {
      eyebrow: "Support & Base de connaissances",
      title: "Questions fréquentes.",
      subtitle:
        "Retrouvez des réponses claires sur nos capacités d'ingénierie, nos délais de livraison, nos standards de sécurité et la propriété intellectuelle.",
      sectionEyebrow: "Foire aux questions",
      sectionTitle: "Des réponses claires sur notre approche, nos tarifs et nos délais.",
      sectionDesc:
        "Tout ce qu'il faut savoir avant de collaborer avec Roacs Corporation : transparence contractuelle et livraison logicielle prévisible.",
      items: [
        {
          question: "Quels services propose Roacs IT Consulting ?",
          answer:
            "Roacs Corporation propose un accompagnement complet en conseil et ingénierie IT : développement logiciel sur mesure, applications web modernes (Next.js/React), apps mobiles natives et multiplateformes, infrastructure cloud (AWS/DevOps), design UI/UX et support post-lancement sous SLA.",
        },
        {
          question: "Développez-vous des applications web sur mesure et des plateformes SaaS ?",
          answer:
            "Oui, nous sommes spécialisés dans la conception d'applications web complètes et de plateformes SaaS multi-locataires adaptées aux processus d'entreprise avec Next.js, React, Node.js et des architectures cloud distribuées.",
        },
        {
          question: "Pouvez-vous moderniser ou maintenir un logiciel existant ?",
          answer:
            "Tout à fait. Nous modernisons régulièrement des systèmes existants, migrons des monolithes vers le cloud, optimisons les bases de données, réduisons la dette technique et assurons une maintenance évolutive sous SLA.",
        },
        {
          question: "Combien de temps faut-il pour développer une application web ou un système logiciel ?",
          answer:
            "Les délais dépendent du périmètre fonctionnel : un MVP ciblé est livré en 3 à 6 semaines, tandis qu'une plateforme d'entreprise complète avec intégrations ERP et microservices demande 8 à 16 semaines avec des livrables hebdomadaires.",
        },
        {
          question: "Gérez-vous l'hébergement cloud, l'automatisation DevOps et le déploiement ?",
          answer:
            "Oui, notre équipe gère l'infrastructure complète sur AWS, Google Cloud, clusters Docker et VPS avec pipelines CI/CD automatisés, mises à jour sans interruption, sécurité SSL et télémétrie APM proactive.",
        },
        {
          question: "À qui appartiennent la propriété intellectuelle (PI) et le code source ?",
          answer:
            "Vous détenez 100 % de la propriété intellectuelle, des ressources graphiques et du code source. Nous signons des accords de confidentialité (NDA) dès le départ et livrons l'intégralité du dépôt Git et de la documentation.",
        },
      ],
      bannerTitle: "Un besoin spécifique ?",
      bannerDesc:
        "Nos directeurs techniques analysent votre périmètre, évaluent les options d'architecture et vous conseillent sans engagement.",
      bannerBtn: "Parler à un ingénieur",
    },
    contactLocations: {
      globalPresenceTitle: "Notre présence mondiale",
      ourLocationsTitle: "NOS IMPLANTATIONS",
      countries: {
        india: { country: "Inde", city: "COIMBATORE" },
        chile: { country: "Chili", city: "SANTIAGO" },
        reunion: { country: "La Réunion", city: "SAINT-ANDRÉ" },
        usa: { country: "États-Unis", city: "SAINT CLOUD" },
      },
    },
    contactCta: {
      heading: "Construisons la suite ensemble.",
      subtitle:
        "Que vous conceviez une nouvelle plateforme SaaS, modernisiez un logiciel critique ou déployiez votre cloud à l'échelle, nos équipes d'ingénierie sont prêtes.",
      startBtn: "Démarrer une discussion",
      exploreBtn: "Explorer nos services",
      backHeading: "Parlez-nous de votre projet",
      backSub: "Nos ingénieurs seniors répondent sous un jour ouvré.",
      backBtn: "Retour",
      nameLabel: "Nom complet",
      emailLabel: "E-mail professionnel",
      phoneLabel: "Téléphone (optionnel)",
      messageLabel: "Périmètre & besoins du projet",
      submitBtn: "Envoyer la demande",
      successTitle: "Demande envoyée",
      successDesc: "Votre message a été envoyé à Roacs. Notre équipe vous contactera prochainement.",
    },
  },

  es: {
    cookie: {
      ariaLabel: "Consentimiento de cookies",
      title: "¿Aceptar cookies y política de privacidad?",
      bodyPrefix:
        "Usamos cookies para habilitar funciones esenciales, medir el rendimiento del sitio y ofrecerte contenido relevante. Para más detalles, revisa nuestra",
      policyLink: "Política de Privacidad y Cookies",
      accept: "Aceptar todo",
      customise: "Personalizar",
      modalAria: "Personalizar preferencias de cookies",
      modalTitle: "Preferencias de cookies",
      closeAria: "Cerrar",
      essentialTitle: "Cookies esenciales",
      essentialDesc: "Necesarias para el funcionamiento básico del sitio.",
      analyticsTitle: "Analítica y rendimiento",
      analyticsDesc: "Nos ayuda a medir el tráfico y mejorar la experiencia.",
      marketingTitle: "Marketing y personalización",
      marketingDesc: "Se utiliza para mostrar contenido y campañas relevantes.",
      reject: "Rechazar no esenciales",
      save: "Guardar preferencias",
    },
    notFound: {
      title: "Ruta del sistema no encontrada",
      description:
        "La ruta solicitada no existe o fue reestructurada dentro de la arquitectura moderna de Roacs. Verifica la URL o vuelve a la página principal.",
      homeBtn: "Volver al inicio",
      servicesBtn: "Explorar servicios",
    },
    faqPage: {
      eyebrow: "Soporte y base de conocimiento",
      title: "Preguntas frecuentes.",
      subtitle:
        "Encuentra respuestas claras sobre nuestras capacidades de ingeniería, plazos de entrega, estándares de seguridad y propiedad intelectual.",
      sectionEyebrow: "Preguntas frecuentes",
      sectionTitle: "Respuestas claras sobre nuestro proceso, costos y plazos.",
      sectionDesc:
        "Todo lo que necesitas saber para colaborar con Roacs Corporation: claridad contractual y entregas predecibles.",
      items: [
        {
          question: "¿Qué servicios ofrece Roacs IT Consulting?",
          answer:
            "Roacs Corporation ofrece consultoría e ingeniería TI integral: desarrollo de software a medida, aplicaciones web modernas (Next.js/React), apps móviles nativas y multiplataforma, infraestructura cloud (AWS/DevOps), diseño UI/UX y soporte post-lanzamiento con SLA garantizado.",
        },
        {
          question: "¿Desarrollan aplicaciones web a medida y plataformas SaaS?",
          answer:
            "Sí, nos especializamos en crear aplicaciones web completas y plataformas SaaS multi-inquilino adaptadas a flujos empresariales con Next.js, React, Node.js y arquitecturas de bases de datos cloud.",
        },
        {
          question: "¿Pueden actualizar, modernizar o mantener software existente?",
          answer:
            "Por supuesto. Modernizamos sistemas heredados, migramos monolitos a arquitecturas cloud desacopladas, optimizamos bases de datos, reducimos deuda técnica y ofrecemos mantenimiento continuo bajo SLA.",
        },
        {
          question: "¿Cuánto tiempo toma desarrollar una aplicación web o sistema?",
          answer:
            "Depende de la complejidad: un MVP enfocado suele entregarse en 3–6 semanas, mientras que plataformas empresariales con integraciones ERP y microservicios toman entre 8 y 16 semanas con entregas semanales.",
        },
        {
          question: "¿Gestionan el alojamiento cloud, la automatización DevOps y el despliegue?",
          answer:
            "Sí, gestionamos el despliegue completo en AWS, Google Cloud, clústeres Docker y entornos VPS, implementando pipelines CI/CD automatizados, actualizaciones sin tiempo de inactividad, SSL y monitoreo APM.",
        },
        {
          question: "¿Quién es propietario de la Propiedad Intelectual (PI) y el código fuente?",
          answer:
            "Tú eres dueño del 100 % de la propiedad intelectual, diseños y código fuente al finalizar el proyecto. Firmamos acuerdos de confidencialidad (NDA) previos y entregamos el repositorio Git y la documentación completa.",
        },
      ],
      bannerTitle: "¿Tienes un requerimiento específico?",
      bannerDesc:
        "Nuestros directores técnicos revisarán tu alcance, evaluarán opciones de arquitectura y te ofrecerán una consulta sin compromiso.",
      bannerBtn: "Hablar con un ingeniero",
    },
    contactLocations: {
      globalPresenceTitle: "Nuestra presencia global",
      ourLocationsTitle: "NUESTRAS SEDES",
      countries: {
        india: { country: "India", city: "COIMBATORE" },
        chile: { country: "Chile", city: "SANTIAGO" },
        reunion: { country: "Reunión", city: "SAINT-ANDRÉ" },
        usa: { country: "Estados Unidos", city: "SAINT CLOUD" },
      },
    },
    contactCta: {
      heading: "Construyamos lo que sigue.",
      subtitle:
        "Ya sea que estés diseñando una nueva plataforma SaaS empresarial, modernizando software crítico o escalando tu infraestructura cloud, nuestros equipos están listos.",
      startBtn: "Iniciar conversación",
      exploreBtn: "Explorar servicios",
      backHeading: "Cuéntanos sobre tu proyecto",
      backSub: "Nuestros ingenieros senior responden en un día hábil.",
      backBtn: "Volver",
      nameLabel: "Nombre completo",
      emailLabel: "Correo corporativo",
      phoneLabel: "Teléfono (opcional)",
      messageLabel: "Alcance y requisitos del proyecto",
      submitBtn: "Enviar consulta",
      successTitle: "Consulta enviada",
      successDesc: "Tu mensaje se ha enviado a Roacs. Nuestro equipo se pondrá en contacto contigo pronto.",
    },
  },

  ar: {
    cookie: {
      ariaLabel: "الموافقة على ملفات تعريف الارتباط",
      title: "هل توافق على ملفات تعريف الارتباط وسياسة الخصوصية؟",
      bodyPrefix:
        "نستخدم ملفات تعريف الارتباط لتشغيل وظائف الموقع الأساسية، وفهم الأداء، وتقديم محتوى أكثر ملاءمة لك. لمزيد من التفاصيل، يرجى مراجعة",
      policyLink: "سياسة الخصوصية وملفات تعريف الارتباط",
      accept: "قبول الكل",
      customise: "تخصيص التفضيلات",
      modalAria: "تخصيص تفضيلات ملفات تعريف الارتباط",
      modalTitle: "تفضيلات ملفات تعريف الارتباط",
      closeAria: "إغلاق",
      essentialTitle: "ملفات أساسية",
      essentialDesc: "ضرورية لتشغيل الوظائف الأساسية للموقع.",
      analyticsTitle: "التحليلات والأداء",
      analyticsDesc: "تساعدنا على قياس الزيارات وتحسين تجربة المستخدم.",
      marketingTitle: "التسويق والتخصيص",
      marketingDesc: "تُستخدم لتقديم محتوى وحملات أكثر صلة باهتماماتك.",
      reject: "رفض غير الأساسية",
      save: "حفظ التفضيلات",
    },
    notFound: {
      title: "لم يتم العثور على الصفحة المطلوبة",
      description:
        "المسار المطلوب غير موجود أو تم تحديثه ضمن البنية الهندسية الحديثة لروكس. يرجى التحقق من الرابط أو العودة إلى الصفحة الرئيسية.",
      homeBtn: "العودة للرئيسية",
      servicesBtn: "تصفح الخدمات",
    },
    faqPage: {
      eyebrow: "الدعم وقاعدة المعرفة",
      title: "الأسئلة الشائعة.",
      subtitle:
        "اطلع على إجابات واضحة حول قدراتنا الهندسية، والجداول الزمنية لتسليم البرمجيات، ومعايير الأمان، وحقوق الملكية الفكرية.",
      sectionEyebrow: "الأسئلة الشائعة",
      sectionTitle: "إجابات واضحة حول آلية العمل والتسعير والجداول الزمنية.",
      sectionDesc:
        "كل ما تحتاج معرفته حول الشراكة مع شركة روكس: وضوح تعاقدي مسبق وتسليم برمجي موثوق.",
      items: [
        {
          question: "ما الخدمات التي تقدمها استشارات روكس لتقنية المعلومات؟",
          answer:
            "تقدم شركة روكس خدمات هندسة واستشارات تقنية متكاملة تشمل تطوير البرمجيات المخصصة، وتطبيقات الويب الحديثة (Next.js/React)، وتطبيقات الجوال، والبنية السحابية (AWS/DevOps)، وتصميم واجهات UI/UX، والدعم الفني بعد الإطلاق وفق اتفاقيات SLA مضمونة.",
        },
        {
          question: "هل تقومون ببناء تطبيقات ويب مخصصة ومنصات SaaS؟",
          answer:
            "نعم، نحن متخصصون في بناء تطبيقات الويب المتكاملة ومنصات SaaS متعددة المستأجرين المصممة خصيصاً لسير العمل المؤسسي باستخدام Next.js و React و Node.js وقواعد البيانات السحابية الحديثة.",
        },
        {
          question: "هل يمكنكم ترقية أو تحديث أو صيانة البرمجيات الحالية؟",
          answer:
            "بالتأكيد. نقوم بتحديث الأنظمة القديمة، وترحيل التطبيقات المتجانسة إلى بنى سحابية مرنة، وتحسين أداء قواعد البيانات، وتقديم صيانة مستمرة وتطوير ميزات جديدة وفق SLA.",
        },
        {
          question: "كم من الوقت يستغرق تطوير تطبيق ويب أو نظام برمجي؟",
          answer:
            "تعتمد المدة على التعقيد والمتطلبات المعمارية؛ غالباً ما يتم تسليم نموذج أولي MVP خلال 3–6 أسابيع، بينما تستغرق أنظمة المؤسسات الكبيرة المزودة بتكاملات ERP ما بين 8 إلى 16 أسبوعاً مع تسليمات أسبوعية.",
        },
        {
          question: "هل تتولون الاستضافة السحابية وأتمتة DevOps والنشر؟",
          answer:
            "نعم، يدير فريقنا الهندسي النشر الكامل على AWS و Google Cloud و Docker و VPS مع خطوط CI/CD مؤتمتة، وتحديثات دون توقف، وحماية SSL، ومراقبة استباقية للأداء.",
        },
        {
          question: "من يمتلك حقوق الملكية الفكرية والشيفرة المصدرية؟",
          answer:
            "تمتلك مؤسستك 100% من حقوق الملكية الفكرية وأصول التصميم والشيفرة المصدرية عند اكتمال المشروع. نوقّع اتفاقيات عدم إفصاح (NDA) قبل البدء ونسلّم مستودع Git والوثائق كاملة.",
        },
      ],
      bannerTitle: "هل لديك متطلب خاص؟",
      bannerDesc:
        "مديرونا التقنيون مستعدون لمراجعة نطاق مشروعك وتقييم الخيارات التقنية وتقديم استشارة مخصصة دون التزام.",
      bannerBtn: "تحدث مع مهندس",
    },
    contactLocations: {
      globalPresenceTitle: "تواجدنا العالمي",
      ourLocationsTitle: "مواقعنا",
      countries: {
        india: { country: "الهند", city: "كويمباتور" },
        chile: { country: "تشيلي", city: "سانتياغو" },
        reunion: { country: "لا ريونيون", city: "سانت أندريه" },
        usa: { country: "الولايات المتحدة", city: "سانت كلاود" },
      },
    },
    contactCta: {
      heading: "لنبنِ المرحلة القادمة معاً.",
      subtitle:
        "سواء كنت تصمم منصة SaaS مؤسسية جديدة، أو تحدّث برمجيات حيوية، أو توسّع بنيتك السحابية، فإن فرقنا الهندسية جاهزة للتعاون.",
      startBtn: "ابدأ محادثة",
      exploreBtn: "استكشف خدماتنا",
      backHeading: "أخبرنا عن مشروعك",
      backSub: "يرد مهندسونا الأوائل خلال يوم عمل واحد.",
      backBtn: "رجوع",
      nameLabel: "الاسم الكامل",
      emailLabel: "البريد الإلكتروني للعمل",
      phoneLabel: "الهاتف (اختياري)",
      messageLabel: "نطاق المشروع والمتطلبات",
      submitBtn: "إرسال الاستفسار",
      successTitle: "تم إرسال الاستفسار",
      successDesc: "تم إرسال رسالتك إلى روكس. سيتواصل معك فريقنا قريباً.",
    },
  },
};
