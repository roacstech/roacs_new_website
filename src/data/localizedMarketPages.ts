import type { StaffingPageConfig } from "./staffAugmentation";

export interface LocalizedPageEntry {
  config: StaffingPageConfig;
  ogLocale: string;
  languages: Record<string, string>;
  parentBreadcrumb: { name: string; path: string };
}

export const LOCALIZED_MARKET_PAGES: Record<string, LocalizedPageEntry> = {
  "es-mexico": {
    ogLocale: "es_MX",
    languages: {
      "es-MX": "/es/software-development-company-mexico",
      es: "/es/software-development-company-mexico",
      en: "/software-development-company-mexico",
      "x-default": "/software-development-company-mexico",
    },
    parentBreadcrumb: { name: "Inicio", path: "/" },
    config: {
      slug: "es-software-development-company-mexico",
      path: "/es/software-development-company-mexico",
      dir: "ltr",
      lang: "es-MX",
      eyebrow: "México · Entrega Remota desde India",
      seoTitle: "Empresa de Desarrollo de Software en México | Roacs",
      metaDescription:
        "Roacs desarrolla software a medida, aplicaciones Flutter, comercio electrónico en español, sistemas de IA y equipos dedicados para empresas en México.",
      h1: "Empresa de Desarrollo de Software para Empresas en México",
      lead: "Acompañamos a empresas en México con plataformas web y móviles en español, sistemas ERP, automatización con IA, portales de viajes GDS y desarrolladores dedicados entregados de forma remota desde nuestra sede en India.",
      ctaLabel: "Agendar Llamada de Descubrimiento",
      secondaryCtaLabel: "Ver Casos de Éxito",
      homeBreadcrumbLabel: "Inicio",
      keywords: [
        "empresa de desarrollo de software en México",
        "desarrollo de aplicaciones Flutter México",
        "desarrollo de software a medida México",
        "comercio electrónico en español",
      ],
      stackKicker: "Capacidades para México",
      stackTitle: "Ingeniería de Software, IA y Equipos Remotos para México",
      stackGroups: [
        {
          group: "Soluciones Clave",
          items: [
            "Plataformas Web y ERP a Medida",
            "Comercio Electrónico Bilingüe ES/EN",
            "Aplicaciones Móviles Flutter (iOS/Android)",
            "LLM Privados y Automatización IA",
          ],
        },
        {
          group: "Tecnología e Industria",
          items: [
            "Software para Manufactura y Materiales",
            "Seguridad Industrial EHS y Visión IA",
            "Portales de Viajes Amadeus y Galileo",
            "Integraciones con SAP, ERP y Pagos",
          ],
        },
        {
          group: "Modelo de Trabajo Asíncrono",
          items: [
            "Entrega Continua (Follow-the-Sun)",
            "Ventanas de Reunión en Horario CST",
            "Repositorios y CI/CD en Tu Cuenta",
            "Propiedad Total del Código Fuente",
          ],
        },
        {
          group: "Contacto Directo",
          items: [
            "Atención Remota desde India HQ",
            "Tel. EE. UU. / Américas: +1 320-316-2929",
            "Tel. India HQ: +91 93632 82216",
            "Correo: info@roacs.com",
          ],
        },
      ],
      stepsKicker: "Proceso de Entrega",
      stepsTitle: "Cómo Trabajamos con Equipos en México",
      screeningSteps: [
        {
          step: "01",
          title: "Alcance y Arquitectura Clara",
          detail:
            "Definimos requisitos, integraciones ERP y horarios de coincidencia CST antes de iniciar el primer sprint.",
        },
        {
          step: "02",
          title: "Sprints Asíncronos + Demos Quincenales",
          detail:
            "Nuestro equipo avanza mientras tu oficina descansa y entrega código revisado listo cada mañana.",
        },
        {
          step: "03",
          title: "Calidad, Seguridad y Bilingüismo",
          detail:
            "Interfaces en español e inglés, pruebas automatizadas y control estricto de acceso a datos.",
        },
        {
          step: "04",
          title: "Lanzamiento y Propiedad Total",
          detail:
            "Conservas el 100 % de la propiedad intelectual, documentación técnica y soporte continuo.",
        },
      ],
      engagementKicker: "Modelos de Colaboración",
      engagementTitle: "Opciones Flexibles para Empresas Mexicanas",
      engagementModels: [
        {
          title: "Proyectos Llave en Mano",
          bestFor: "Empresas que lanzan portales, e-commerce o sistemas IA",
          detail:
            "Entrega por hitos con diseño UX/UI, desarrollo backend/móvil, QA y despliegue en la nube.",
        },
        {
          title: "Desarrolladores Dedicados",
          bestFor: "Equipos internos que necesitan escalar capacidad técnica",
          detail:
            "Ingenieros Full Stack, Java, .NET, Flutter y AWS integrados a tus tableros de Jira y GitHub.",
        },
        {
          title: "Plataformas Empresariales Roacs",
          bestFor: "Control de materiales, seguridad EHS IA o software de grúas",
          detail:
            "Implementación adaptada a tus flujos operativos e integraciones contables.",
        },
      ],
      profilesKicker: "Capacidades Técnicas",
      profilesTitle: "Células Listas para Proyectos en México",
      sampleProfiles: [
        {
          title: "Célula Full Stack y ERP",
          experience: "Web y Nube",
          coreStack: ["Next.js / React", "Java / .NET", "PostgreSQL", "AWS"],
          highlights: "Portales B2B, comercio electrónico multilingüe e integraciones con sistemas administrativos.",
        },
        {
          title: "Equipo Móvil Flutter",
          experience: "iOS y Android",
          coreStack: ["Flutter / Dart", "Modo Offline", "Pagos Locales", "App Stores"],
          highlights: "Una sola base de código para aplicaciones de campo, logística y clientes finales.",
        },
        {
          title: "IA Aplicada y Automatización",
          experience: "LLM Privados",
          coreStack: ["RAG Empresarial", "OCR Documental", "VPC Privada", "Auditoría"],
          highlights: "Asistentes internos con citas verificables y automatización de facturas y órdenes.",
        },
      ],
      faqs: [
        {
          question: "¿Roacs tiene oficina física en México?",
          answer:
            "No. Atendemos a empresas en México de forma remota desde nuestra sede de ingeniería en India (con oficina regional en Chile y EE. UU.), combinando trabajo asíncrono con ventanas de reunión en horario de México.",
        },
        {
          question: "¿Desarrollan plataformas y tiendas en línea completamente en español?",
          answer:
            "Sí. Diseñamos aplicaciones web, móviles y tiendas de comercio electrónico en español e inglés, con múltiples monedas y SEO técnico.",
        },
        {
          question: "¿Quién conserva los derechos del código fuente?",
          answer:
            "El cliente conserva el 100 % del código fuente y la propiedad intelectual en sus propios repositorios desde el primer día.",
        },
        {
          question: "¿Cómo podemos iniciar un proyecto desde México?",
          answer:
            "Escríbenos a info@roacs.com, llama al +1 320-316-2929 o agenda una reunión desde nuestra página de Contacto.",
        },
      ],
      relatedTitle: "Páginas Relacionadas",
      relatedLinks: [
        { label: "Software a Medida (ES)", href: "/es/custom-software-development", type: "Servicio" },
        { label: "México (Versión en Inglés)", href: "/software-development-company-mexico", type: "EN" },
        { label: "Chile (Español)", href: "/es/software-development-company-chile", type: "LatAm" },
        { label: "Contacto", href: "/contact", type: "Consulta" },
      ],
    },
  },

  "es-chile": {
    ogLocale: "es_CL",
    languages: {
      "es-CL": "/es/software-development-company-chile",
      es: "/es/software-development-company-chile",
      en: "/software-development-company-chile",
      "x-default": "/software-development-company-chile",
    },
    parentBreadcrumb: { name: "Inicio", path: "/" },
    config: {
      slug: "es-software-development-company-chile",
      path: "/es/software-development-company-chile",
      dir: "ltr",
      lang: "es-CL",
      eyebrow: "Chile · Oficina en Santiago + Ingeniería en India",
      seoTitle: "Empresa de Desarrollo de Software en Chile | Roacs",
      metaDescription:
        "Roacs atiende a empresas en Chile con oficina en Santiago y equipo de ingeniería en India: software a medida, EHS IA, gestión de materiales y Flutter.",
      h1: "Empresa de Desarrollo de Software en Chile",
      lead: "Con oficina en Santiago (860, Santiago, Región Metropolitana de Santiago) y centro de ingeniería en India, desarrollamos software a medida, IA de seguridad EHS, control de materiales, aplicaciones Flutter y equipos dedicados para empresas chilenas.",
      ctaLabel: "Conversar con Nuestro Equipo en Chile",
      secondaryCtaLabel: "Ver Casos de Éxito",
      homeBreadcrumbLabel: "Inicio",
      keywords: [
        "empresa de desarrollo de software en Chile",
        "desarrollo de software a medida Chile",
        "software EHS Chile",
        "desarrollo Flutter Chile",
      ],
      stackKicker: "Soluciones para Chile",
      stackTitle: "Software Empresarial, Seguridad Industrial e IA en Español",
      stackGroups: [
        {
          group: "Industria y Operaciones",
          items: [
            "EHS IA y Detección de EPP",
            "Gestión de Materiales en Minería y Obra",
            "Software para Manufactura y Construcción",
            "Integraciones ERP y Trazabilidad",
          ],
        },
        {
          group: "Desarrollo a Medida",
          items: [
            "E-commerce Multilingüe en Español",
            "Aplicaciones Móviles Flutter Offline",
            "Portales de Viajes Amadeus y Galileo",
            "LLM Privados con Control de Acceso",
          ],
        },
        {
          group: "Presencia en Santiago",
          items: [
            "860, Santiago, Región Metropolitana",
            "Coordinación Local y Remota",
            "Horarios Compartidos CLT / IST",
            "100 % Propiedad del Código",
          ],
        },
        {
          group: "Canales de Contacto",
          items: [
            "Correo: info@roacs.com",
            "Tel. Américas: +1 320-316-2929",
            "Tel. India HQ: +91 93632 82216",
            "Formulario en /contact",
          ],
        },
      ],
      stepsKicker: "Metodología",
      stepsTitle: "Entrega Transparente para Empresas en Chile",
      screeningSteps: [
        {
          step: "01",
          title: "Levantamiento de Procesos",
          detail:
            "Analizamos flujos de faena, bodega, seguridad o plataforma comercial antes de proponer arquitectura.",
        },
        {
          step: "02",
          title: "Diseño UX en Español y Modo Offline",
          detail:
            "Aplicaciones rápidas listas para terrenos con baja conectividad y operación multi-sucursal.",
        },
        {
          step: "03",
          title: "Entregas Incrementales Revisadas",
          detail:
            "Avances visibles cada dos semanas directamente en tus repositorios con pruebas automatizadas.",
        },
        {
          step: "04",
          title: "Puesta en Marcha y Soporte",
          detail:
            "Despliegue seguro en la nube o VPC privada, capacitación y continuidad operativa.",
        },
      ],
      engagementKicker: "Modalidades",
      engagementTitle: "Modelos Adaptados al Mercado Chileno",
      engagementModels: [
        {
          title: "Software a Medida e Integraciones",
          bestFor: "Empresas que modernizan sistemas internos o portales B2B",
          detail:
            "Desarrollo completo desde arquitectura hasta producción con propiedad total del código.",
        },
        {
          title: "EHS IA y Gestión de Materiales",
          bestFor: "Construcción, industria, logística y faenas",
          detail:
            "Control de inventario en terreno, inspecciones móviles y monitoreo de EPP con visión computacional.",
        },
        {
          title: "Equipos Dedicados (Staff Augmentation)",
          bestFor: "Áreas TI que amplían capacidad en Java, .NET, Full Stack o Flutter",
          detail:
            "Ingenieros verificados integrados a tu flujo diario de trabajo.",
        },
      ],
      profilesKicker: "Especialidades",
      profilesTitle: "Capacidades Disponibles para Chile",
      sampleProfiles: [
        {
          title: "Seguridad EHS e Inventario en Faena",
          experience: "Operación en Terreno",
          coreStack: ["App Offline", "Códigos QR", "Visión EPP", "Reportes CAPA"],
          highlights: "Control de bodegas, transferencias entre obras e inspecciones de seguridad en español.",
        },
        {
          title: "Desarrollo Web y Flutter",
          experience: "Multiplataforma",
          coreStack: ["Next.js", "Flutter / Dart", "PostgreSQL", "AWS"],
          highlights: "Portales corporativos y aplicaciones iOS/Android con diseño limpio y alto rendimiento.",
        },
        {
          title: "IA Privada para Empresas",
          experience: "Seguridad de Datos",
          coreStack: ["RAG Privado", "OCR Facturas", "Citas Verificables", "VPC"],
          highlights: "Consultas sobre documentos internos y automatización operativa con revisión humana.",
        },
      ],
      faqs: [
        {
          question: "¿Roacs cuenta con presencia en Chile?",
          answer:
            "Sí. Contamos con oficina en 860, Santiago, Región Metropolitana de Santiago, respaldada por nuestro centro principal de ingeniería en Coimbatore, India.",
        },
        {
          question: "¿Pueden desarrollar plataformas de seguridad EHS o control de materiales para faenas en Chile?",
          answer:
            "Sí. Ofrecemos tanto nuestras plataformas EHS AI y Material Management como desarrollos a medida con operación offline en terreno.",
        },
        {
          question: "¿Entregan el código fuente y la documentación en nuestros repositorios?",
          answer:
            "Sí. Cada proyecto a medida y equipo dedicado trabaja directamente en tus repositorios con 100 % de propiedad intelectual para tu empresa.",
        },
        {
          question: "¿Cómo manejan la facturación en USD/CLP y los medios de pago desde Chile?",
          answer:
            "Emitimos propuestas y facturación internacional en USD (con equivalencia referencial en CLP cuando se solicita) mediante transferencia bancaria internacional (SWIFT) o pago corporativo habilitado, con hitos claros por entregable.",
        },
        {
          question: "¿Cómo coordinamos una reunión desde Chile?",
          answer:
            "Escríbenos a info@roacs.com, llama al +1 320-316-2929 o completa el formulario en la página de Contacto (operamos con 8,5 a 9,5 horas de diferencia respecto a India, con ventanas de coordinación CLT/IST).",
        },
      ],
      relatedTitle: "Páginas Relacionadas",
      relatedLinks: [
        { label: "Chile (Versión en Inglés)", href: "/software-development-company-chile", type: "EN" },
        { label: "Software a Medida (ES)", href: "/es/custom-software-development", type: "Servicio" },
        { label: "EHS AI Software", href: "/products/ehs-ai-software", type: "Producto" },
        { label: "Contacto", href: "/contact", type: "Consulta" },
      ],
    },
  },

  "es-venezuela": {
    ogLocale: "es_VE",
    languages: {
      "es-VE": "/es/software-development-company-venezuela",
      es: "/es/software-development-company-venezuela",
      en: "/software-development-company-venezuela",
      "x-default": "/software-development-company-venezuela",
    },
    parentBreadcrumb: { name: "Inicio", path: "/" },
    config: {
      slug: "es-software-development-company-venezuela",
      path: "/es/software-development-company-venezuela",
      dir: "ltr",
      lang: "es-VE",
      eyebrow: "Venezuela · Entrega Remota desde India",
      seoTitle: "Empresa de Desarrollo de Software en Venezuela | Roacs",
      metaDescription:
        "Roacs apoya a empresas en Venezuela con aplicaciones web y Flutter ligeras en español, software de inventario y desarrollo remoto desde India.",
      h1: "Empresa de Desarrollo de Software para Empresas en Venezuela",
      lead: "Desarrollamos aplicaciones web rápidas, apps móviles Flutter ligeras con soporte offline, plataformas de comercio electrónico en español y software de inventario entregados de forma remota desde India.",
      ctaLabel: "Consultar Viabilidad de Proyecto",
      secondaryCtaLabel: "Ver Casos de Éxito",
      homeBreadcrumbLabel: "Inicio",
      keywords: [
        "empresa de desarrollo de software Venezuela",
        "desarrollo Flutter Venezuela",
        "software a medida en español",
      ],
      stackKicker: "Arquitectura Ligera",
      stackTitle: "Software Confiable y Optimizado para Conectividad Variable",
      stackGroups: [
        {
          group: "Web y Comercio",
          items: [
            "Portales Web Rápidos (Next.js)",
            "Tiendas Online en Español",
            "Catálogos Multimoneda",
            "Paneles Administrativos",
          ],
        },
        {
          group: "Aplicaciones Móviles",
          items: [
            "Flutter iOS y Android",
            "Sincronización Offline",
            "Bajo Consumo de Datos",
            "Publicación en Tiendas",
          ],
        },
        {
          group: "Operaciones e Inventario",
          items: [
            "Control de Stock y Bodegas",
            "Flujos de Facturación y Pedidos",
            "Integraciones API",
            "Reportes Operativos",
          ],
        },
        {
          group: "Entrega y Contacto",
          items: [
            "Entrega Remota desde India HQ",
            "Verificación Previa de Contratación",
            "Tel. India: +91 93632 82216",
            "Correo: info@roacs.com",
          ],
        },
      ],
      stepsKicker: "Proceso",
      stepsTitle: "Evaluación Clara Antes de Iniciar",
      screeningSteps: [
        {
          step: "01",
          title: "Validación Comercial y de Pago",
          detail:
            "Confirmamos ruta de contratación, moneda y requisitos operativos antes de comprometer hitos.",
        },
        {
          step: "02",
          title: "Alcance Modular Priorizado",
          detail:
            "Definimos una primera versión funcional enfocada en impacto operativo rápido.",
        },
        {
          step: "03",
          title: "Desarrollo Asíncrono Transparente",
          detail:
            "Entregas continuas en tu repositorio con demos grabadas y revisiones semanales.",
        },
        {
          step: "04",
          title: "Despliegue y Documentación",
          detail:
            "Entrega completa del código fuente y guías de operación.",
        },
      ],
      engagementKicker: "Modalidades",
      engagementTitle: "Cómo Podemos Colaborar",
      engagementModels: [
        {
          title: "Desarrollo de MVP y Apps Flutter",
          bestFor: "Empresas que lanzan canales digitales ligeros",
          detail:
            "Apps móviles en un solo código base con soporte offline y backend en la nube.",
        },
        {
          title: "Sistemas de Inventario y Comercio",
          bestFor: "Distribuidoras y comercios",
          detail:
            "Control de existencias, pedidos y catálogos en español.",
        },
        {
          title: "Soporte de Ingeniería Remota",
          bestFor: "Equipos técnicos que requieren refuerzo puntual",
          detail:
            "Colaboración asíncrona con documentación clara y código limpio.",
        },
      ],
      profilesKicker: "Capacidades",
      profilesTitle: "Especialidades para Proyectos en Español",
      sampleProfiles: [
        {
          title: "Apps Flutter Offline-First",
          experience: "Conectividad Variable",
          coreStack: ["Flutter", "Caché Local", "APIs REST", "Android / iOS"],
          highlights: "Diseñadas para funcionar sin interrupciones cuando la señal móvil fluctúa.",
        },
        {
          title: "Comercio Electrónico en Español",
          experience: "Multi-Moneda",
          coreStack: ["Next.js", "Catálogo ES", "Checkout Rápido", "ERP Sync"],
          highlights: "Tiendas rápidas con gestión centralizada de inventario y pedidos.",
        },
        {
          title: "Automatización Operativa",
          experience: "Control de Procesos",
          coreStack: ["Node.js / Python", "PostgreSQL", "Dashboards", "Auditoría"],
          highlights: "Reemplaza hojas de cálculo manuales por sistemas trazables en la nube.",
        },
      ],
      faqs: [
        {
          question: "¿Roacs tiene oficina física en Venezuela?",
          answer:
            "No. Todos los proyectos para Venezuela se evalúan caso a caso y se ejecutan de forma remota desde nuestra sede en India.",
        },
        {
          question: "¿Las aplicaciones funcionan en teléfonos con conectividad limitada?",
          answer:
            "Sí. Diseñamos aplicaciones Flutter ligeras con sincronización offline y cargas optimizadas.",
        },
        {
          question: "¿El código fuente queda a nombre de nuestra empresa?",
          answer:
            "Sí, entregamos el 100 % del código y la documentación en tus repositorios.",
        },
        {
          question: "¿Cómo iniciamos una conversación?",
          answer:
            "Escríbenos a info@roacs.com o envía los detalles de tu proyecto mediante la página de Contacto.",
        },
      ],
      relatedTitle: "Páginas Relacionadas",
      relatedLinks: [
        { label: "Venezuela (Versión en Inglés)", href: "/software-development-company-venezuela", type: "EN" },
        { label: "Software a Medida (ES)", href: "/es/custom-software-development", type: "Servicio" },
        { label: "Chile (Oficina Regional)", href: "/es/software-development-company-chile", type: "LatAm" },
        { label: "Contacto", href: "/contact", type: "Consulta" },
      ],
    },
  },

  "es-custom-software": {
    ogLocale: "es_419",
    languages: {
      es: "/es/custom-software-development",
      en: "/services/custom-software-development",
      "fr-CA": "/fr-ca/custom-software-development",
      "x-default": "/services/custom-software-development",
    },
    parentBreadcrumb: { name: "Servicios", path: "/services" },
    config: {
      slug: "es-custom-software-development",
      path: "/es/custom-software-development",
      dir: "ltr",
      lang: "es",
      eyebrow: "Ingeniería de Software a Medida",
      seoTitle: "Desarrollo de Software a Medida e IA | Roacs Corporation",
      metaDescription:
        "Desarrollo de software a medida, plataformas ERP/CRM, apps Flutter, automatización con IA y LLM privados con propiedad total del código.",
      h1: "Empresa de Desarrollo de Software a Medida",
      lead: "Diseñamos y construimos plataformas empresariales seguras, ERP y CRM personalizados, productos SaaS, aplicaciones Flutter e inteligencia artificial privada—con entrega transparente y propiedad total del código.",
      ctaLabel: "Iniciar una Conversación",
      secondaryCtaLabel: "Ver Casos de Éxito",
      homeBreadcrumbLabel: "Inicio",
      keywords: [
        "desarrollo de software a medida",
        "empresa de software empresarial",
        "aplicaciones Flutter en español",
        "soluciones de IA privada",
      ],
      stackKicker: "Capacidades de Ingeniería",
      stackTitle: "Plataformas Seguras, Escalables y Sin Bloqueo de Proveedor",
      stackGroups: [
        {
          group: "Software Empresarial",
          items: [
            "ERP, CRM y Portales B2B",
            "Modernización de Sistemas Legacy",
            "Arquitectura Cloud (AWS / Azure)",
            "APIs de Alto Rendimiento",
          ],
        },
        {
          group: "IA y Automatización",
          items: [
            "LLM Privados en VPC u On-Prem",
            "Búsqueda RAG con Citas",
            "Extracción Documental OCR + IA",
            "Visión Computacional EPP",
          ],
        },
        {
          group: "Móvil y Comercio",
          items: [
            "Flutter para iOS y Android",
            "Comercio Electrónico Multilingüe",
            "Portales de Viajes Amadeus / Galileo",
            "Sistemas de Control de Materiales",
          ],
        },
        {
          group: "Garantías Técnicas",
          items: [
            "100 % Propiedad del Código Fuente",
            "Pruebas Automatizadas y CI/CD",
            "Control de Acceso por Roles (RBAC)",
            "Soporte y SLA Post-Lanzamiento",
          ],
        },
      ],
      stepsKicker: "Metodología",
      stepsTitle: "De la Idea a Producción sin Sobresaltos",
      screeningSteps: [
        {
          step: "01",
          title: "Descubrimiento y Arquitectura",
          detail:
            "Aterrizamos alcance, modelo de datos, integraciones y riesgos antes de escribir código.",
        },
        {
          step: "02",
          title: "Diseño UX/UI y Prototipos",
          detail:
            "Validamos flujos clave en español, inglés o francés antes del desarrollo completo.",
        },
        {
          step: "03",
          title: "Construcción en Sprints Cortos",
          detail:
            "Entregas quincenales con demos reales y código directo en tus repositorios.",
        },
        {
          step: "04",
          title: "Pruebas, Despliegue y Traspaso",
          detail:
            "Lanzamiento controlado con monitoreo, observabilidad y transferencia clara a tu equipo.",
        },
      ],
      engagementKicker: "Modelos de Trabajo",
      engagementTitle: "Flexibilidad Según Tu Etapa",
      engagementModels: [
        {
          title: "Desarrollo de Plataforma Completa",
          bestFor: "Empresas que necesitan un sistema nuevo o modernización",
          detail:
            "Célula multidisciplinaria responsable de diseño, ingeniería, QA y puesta en producción.",
        },
        {
          title: "Staff Augmentation TI",
          bestFor: "Escalar equipos internos con desarrolladores senior",
          detail:
            "Especialistas en Full Stack, Java, .NET, Flutter y AWS integrados a tus sprints.",
        },
        {
          title: "Productos Roacs Personalizados",
          bestFor: "Material Management, EHS AI, Knowledge AI y Towing",
          detail:
            "Acelera el despliegue usando nuestras plataformas base probadas.",
        },
      ],
      profilesKicker: "Stack Principal",
      profilesTitle: "Tecnologías que Dominamos en Producción",
      sampleProfiles: [
        {
          title: "Web y Backend Empresarial",
          experience: "Alta Escalabilidad",
          coreStack: ["Next.js / TypeScript", "Java Spring Boot", ".NET Core", "PostgreSQL"],
          highlights: "Sistemas transaccionales robustos con APIs limpias y trazabilidad completa.",
        },
        {
          title: "Móvil Multiplataforma",
          experience: "iOS y Android",
          coreStack: ["Flutter / Dart", "Offline Sync", "Notificaciones Push", "CI/CD Móvil"],
          highlights: "Aplicaciones rápidas de campo y consumo desde una sola base de código.",
        },
        {
          title: "IA Privada y Cloud",
          experience: "Seguridad Corporativa",
          coreStack: ["RAG con Permisos", "Docker / Kubernetes", "AWS", "Observabilidad"],
          highlights: "Soluciones de IA sin exponer datos confidenciales a modelos públicos.",
        },
      ],
      faqs: [
        {
          question: "¿Conservamos la propiedad total del código fuente?",
          answer:
            "Sí. Todo el desarrollo se aloja en tus repositorios y la propiedad intelectual pertenece 100 % a tu empresa.",
        },
        {
          question: "¿Pueden integrarse con nuestro ERP o software actual?",
          answer:
            "Sí. Construimos conectores API, webhooks y procesos de sincronización con SAP, sistemas contables y bases de datos existentes.",
        },
        {
          question: "¿Trabajan con empresas en México, Chile y toda Latinoamérica?",
          answer:
            "Sí. Contamos con oficina en Santiago de Chile, oficina en EE. UU. y sede principal de ingeniería en India, atendiendo a clientes en toda la región.",
        },
        {
          question: "¿Cómo solicitamos una cotización o llamada técnica?",
          answer:
            "Escríbenos a info@roacs.com o agenda directamente desde la página de Contacto.",
        },
      ],
      relatedTitle: "Explorar Páginas en Español",
      relatedLinks: [
        { label: "México (Español)", href: "/es/software-development-company-mexico", type: "Mercado" },
        { label: "Chile (Español)", href: "/es/software-development-company-chile", type: "Mercado" },
        { label: "Custom Software (English)", href: "/services/custom-software-development", type: "EN" },
        { label: "Contacto", href: "/contact", type: "Consulta" },
      ],
    },
  },

  "ar-uae": {
    ogLocale: "ar_AE",
    languages: {
      "ar-AE": "/ar/software-development-company-uae",
      ar: "/ar/software-development-company-uae",
      en: "/software-development-company-uae",
      "x-default": "/software-development-company-uae",
    },
    parentBreadcrumb: { name: "الرئيسية", path: "/" },
    config: {
      slug: "ar-software-development-company-uae",
      path: "/ar/software-development-company-uae",
      dir: "rtl",
      lang: "ar-AE",
      eyebrow: "الإمارات العربية المتحدة · خدمة عن بُعد لجميع الإمارات السبع",
      seoTitle: "شركة تطوير برمجيات في الإمارات | Roacs Corporation",
      metaDescription:
        "تخدم Roacs الشركات في الإمارات (دبي، أبوظبي، الشارقة وباقي الإمارات) بالبرمجيات المخصصة، بوابات السفر GDS، تطبيقات Flutter وحلول الذكاء الاصطناعي.",
      h1: "شركة تطوير برمجيات للشركات في الإمارات",
      lead: "نخدم المؤسسات في جميع إمارات الدولة السبع — دبي، أبوظبي، الشارقة، عجمان، رأس الخيمة، الفجيرة وأم القيوين — بتطوير البرمجيات المخصصة، المنصات العربية (RTL)، بوابات السفر وحجز الطيران، تطبيقات Flutter، والذكاء الاصطناعي عن بُعد من الهند.",
      ctaLabel: "احجز استشارة تقنية",
      secondaryCtaLabel: "استعرض دراسات الحالة",
      homeBreadcrumbLabel: "الرئيسية",
      keywords: [
        "شركة تطوير برمجيات في الإمارات",
        "تطوير برمجيات دبي وأبوظبي",
        "تطوير بوابات السفر الإمارات",
        "تطوير تطبيقات Flutter الإمارات",
      ],
      stackKicker: "الخدمات والقطاعات في الإمارات",
      stackTitle: "حلول برمجية وذكاء اصطناعي متوافقة مع اللغة العربية (RTL)",
      stackGroups: [
        {
          group: "بوابات السفر والتجارة",
          items: [
            "بوابات حجز الطيران B2B و B2C",
            "تكامل Amadeus و Travelport Galileo",
            "متاجر إلكترونية عربية (RTL) متعددة العملات",
            "ربط بوابات الدفع الإقليمية",
          ],
        },
        {
          group: "الذكاء الاصطناعي والسلامة",
          items: [
            "نماذج لغوية خاصة (Private LLM / RAG)",
            "منصة السلامة المهنية EHS AI",
            "كشف معدات الوقاية PPE بالرؤية الحاسوبية",
            "إدارة المواد والمخزون للمشاريع والمصانع",
          ],
        },
        {
          group: "الفرق المخصصة و Flutter",
          items: [
            "تطبيقات Flutter لنظامي iOS و Android",
            "مطورون مخصصون (Full Stack / Java / .NET)",
            "مهندسو AWS والبنية السحابية",
            "تداخل يومي كامل مع توقيت الإمارات (GST)",
          ],
        },
        {
          group: "نموذج العمل والتواصل",
          items: [
            "تسليم عن بُعد من المقر الهندسي في الهند",
            "ملكية كاملة للكود المصدري 100%",
            "الهاتف: +91 93632 82216",
            "البريد الإلكتروني: info@roacs.com",
          ],
        },
      ],
      stepsKicker: "آلية التنفيذ",
      stepsTitle: "تواصل مباشر مع ساعات عمل الإمارات السبع",
      screeningSteps: [
        {
          step: "01",
          title: "تحديد المتطلبات والمعمارية",
          detail:
            "دراسة شاملة لتدفق العمل، دعم العربية (RTL)، والتكاملات المطلوبة قبل بدء التنفيذ.",
        },
        {
          step: "02",
          title: "تزامن يومي مع توقيت الإمارات",
          detail:
            "بفارق ساعة ونصف فقط عن الهند، نحقق تداخلاً عملياً كاملاً للاجتماعات والمراجعات اليومية.",
        },
        {
          step: "03",
          title: "تطوير مرحلي وشفافية كاملة",
          detail:
            "تحديثات أسبوعية وعروض كل أسبوعين مباشرة داخل مستودعات الكود الخاصة بك.",
        },
        {
          step: "04",
          title: "الإطلاق والدعم المستمر",
          detail:
            "اختبارات شاملة للأداء والأمان مع نقل كامل للملكية الفكرية وخيارات دعم مستمر.",
        },
      ],
      engagementKicker: "نماذج التعاقد",
      engagementTitle: "خيارات مرنة للشركات في دبي وأبوظبي وجميع الإمارات",
      engagementModels: [
        {
          title: "تطوير أنظمة متكاملة",
          bestFor: "المؤسسات التي تبني بوابات سفر أو أنظمة تشغيل خاصة",
          detail:
            "تنفيذ كامل من تصميم الواجهات العربية والإنجليزية حتى الإطلاق السحابي.",
        },
        {
          title: "توسيع الفرق التقنية عن بُعد",
          bestFor: "الشركات التي تحتاج لمطوري Flutter أو Java أو .NET أو AWS",
          detail:
            "انضمام سريع لمهندسين مجتازين للتقييم الفني داخل اجتماعات فريقك اليومية.",
        },
        {
          title: "تطبيق منصات Roacs الجاهزة",
          bestFor: "إدارة المواد للمقاولات والمصانع، أو السلامة الذكية EHS AI",
          detail:
            "تهيئة سريعة وربط مباشر مع أنظمة ERP والمحاسبة القائمة.",
        },
      ],
      profilesKicker: "تغطية الإمارات السبع",
      profilesTitle: "حلول مخصصة لكل إمارة",
      sampleProfiles: [
        {
          title: "دبي والشارقة وعجمان",
          experience: "السفر والتجارة والمؤسسات",
          coreStack: ["بوابات GDS", "متاجر RTL", "تطبيقات Flutter", "SaaS"],
          highlights: "بوابات حجز الطيران لوكالات السفر ومنصات التجارة الإلكترونية ثنائية اللغة.",
        },
        {
          title: "أبوظبي ورأس الخيمة والفجيرة",
          experience: "الصناعة والإنشاءات واللوجستيات",
          coreStack: ["EHS AI", "إدارة المواد", "رؤية PPE", "LLM خاص"],
          highlights: "أنظمة إدارة مخزون المواقع والمصانع وحلول السلامة المهنية والذكاء الاصطناعي الخاص.",
        },
        {
          title: "أم القيوين والمشاريع النامية",
          experience: "حلول رقمية مرنة",
          coreStack: ["تطبيقات الأعمال", "أتمتة العمليات", "الفوترة", "فرق عن بُعد"],
          highlights: "برامج تشغيل وإدارة مخصصة تنمو مع توسع أعمالك.",
        },
      ],
      faqs: [
        {
          question: "هل لدى Roacs مكتب فعلي في دولة الإمارات؟",
          answer:
            "لا — نخدم عملاءنا في دبي وأبوظبي وجميع الإمارات عن بُعد من مقرنا الهندسي في الهند، مع تداخل يومي كامل مع ساعات العمل في الإمارات وملكية كاملة للكود.",
        },
        {
          question: "هل تدعمون تصميم المواقع والتطبيقات باللغة العربية (RTL) بالكامل؟",
          answer:
            "نعم. نبني واجهات ثنائية اللغة (العربية RTL والإنجليزية) في الويب وتطبيقات Flutter والتجارة الإلكترونية.",
        },
        {
          question: "هل تقدمون خدمات تكامل Amadeus و Galileo لوكالات السفر في الإمارات؟",
          answer:
            "نعم. نطور بوابات حجز الطيران B2B و B2C مع تكاملات GDS و LCC و NDC وإدارة المحافظ والعمولات.",
        },
        {
          question: "كيف يمكننا التواصل لبدء مشروع في الإمارات؟",
          answer:
            "راسلنا عبر info@roacs.com أو اتصل على +91 93632 82216 أو أرسل طلبك عبر صفحة تواصل معنا.",
        },
      ],
      relatedTitle: "صفحات ذات صلة",
      relatedLinks: [
        { label: "دبي (بالعربية)", href: "/ar/software-development-company-dubai", type: "إمارة" },
        { label: "أبوظبي (بالعربية)", href: "/ar/software-development-company-abu-dhabi", type: "إمارة" },
        { label: "بوابات السفر GDS (بالعربية)", href: "/ar/travel-software-development", type: "السفر" },
        { label: "النسخة الإنجليزية للإمارات", href: "/software-development-company-uae", type: "EN" },
      ],
    },
  },

  "ar-dubai": {
    ogLocale: "ar_AE",
    languages: {
      "ar-AE": "/ar/software-development-company-dubai",
      ar: "/ar/software-development-company-dubai",
      en: "/software-development-company-dubai",
      "x-default": "/software-development-company-dubai",
    },
    parentBreadcrumb: { name: "الإمارات", path: "/ar/software-development-company-uae" },
    config: {
      slug: "ar-software-development-company-dubai",
      path: "/ar/software-development-company-dubai",
      dir: "rtl",
      lang: "ar-AE",
      eyebrow: "دبي · خدمات برمجية عن بُعد",
      seoTitle: "شركة تطوير برمجيات في دبي | Roacs Corporation",
      metaDescription:
        "خدمات تطوير البرمجيات، بوابات حجز الطيران Amadeus و Galileo، المتاجر العربية وتطبيقات Flutter للشركات في دبي عن بُعد من الهند.",
      h1: "شركة تطوير برمجيات للشركات في دبي",
      lead: "ندعم شركات السياحة والسفر، قطاع الإنشاءات والعقارات، والتجارة الإلكترونية في دبي بتطوير أنظمة مخصصة، بوابات حجز الطيران، تطبيقات Flutter، وحلول الذكاء الاصطناعي عن بُعد من الهند.",
      ctaLabel: "ناقش مشروعك في دبي",
      secondaryCtaLabel: "استعرض دراسات الحالة",
      homeBreadcrumbLabel: "الرئيسية",
      keywords: [
        "شركة تطوير برمجيات في دبي",
        "تطوير بوابات السفر دبي",
        "تطوير تطبيقات Flutter دبي",
        "متاجر إلكترونية عربية دبي",
      ],
      stackKicker: "حلول موجهة لسوق دبي",
      stackTitle: "تطوير أنظمة السفر والتجارة الإلكترونية والتطبيقات الذكية",
      stackGroups: [
        {
          group: "تكنولوجيا السفر والطيران",
          items: [
            "بوابات حجز الطيران B2B / B2C",
            "تكامل Amadeus و Galileo GDS",
            "محافظ الوكلاء وقواعد العمولات",
            "إصدار التذاكر والاسترداد الآلي",
          ],
        },
        {
          group: "التجارة الإلكترونية والويب",
          items: [
            "متاجر عربية وإنجليزية (RTL / LTR)",
            "الدفع متعدد العملات (AED / USD)",
            "تحسين محركات البحث الدولي",
            "ربط أنظمة ERP والمخزون",
          ],
        },
        {
          group: "تطبيقات الجوال والذكاء الاصطناعي",
          items: [
            "تطبيقات Flutter لنظامي iOS و Android",
            "حلول الذكاء الاصطناعي للرعاية الصحية",
            "توفير مطورين مخصصين (Staff Augmentation)",
            "نماذج الذكاء الاصطناعي الخاصة (RAG)",
          ],
        },
        {
          group: "التسليم والتواصل",
          items: [
            "تسليم عن بُعد من المقر الهندسي في الهند",
            "فارق توقيت 1.5 ساعة عن الهند (تداخل كامل)",
            "الهاتف: +91 93632 82216",
            "البريد الإلكتروني: info@roacs.com",
          ],
        },
      ],
      stepsKicker: "مسار التنفيذ",
      stepsTitle: "تنفيذ سريع ومتزامن مع فريقك في دبي",
      screeningSteps: [
        {
          step: "01",
          title: "تحليل نموذج العمل والتكاملات",
          detail:
            "مواءمة قواعد التسعير، بوابات الدفع، أو تكاملات GDS والأنظمة الداخلية قبل البدء.",
        },
        {
          step: "02",
          title: "تصميم ثنائي اللغة (AR / EN)",
          detail:
            "تجربة مستخدم سلسة باللغتين العربية والإنجليزية على الويب والجوال.",
        },
        {
          step: "03",
          title: "برمجة واختبار مستمر",
          detail:
            "إصدارات دورية كل أسبوعين مع اختبارات أمان وأداء عالية.",
        },
        {
          step: "04",
          title: "الإطلاق والملكية الكاملة",
          detail:
            "استلام كامل للكود المصدري مع دعم فني مستمر حسب الاتفاق.",
        },
      ],
      engagementKicker: "نماذج التعاون",
      engagementTitle: "شراكة مرنة للشركات الناشئة والمؤسسات في دبي",
      engagementModels: [
        {
          title: "تطوير بوابات السفر والمنصات",
          bestFor: "وكالات السفر وشركات التجارة في دبي",
          detail:
            "بناء متكامل للبوابة مع تكاملات GDS وربط المدفوعات.",
        },
        {
          title: "توظيف مطورين مخصصين",
          bestFor: "توسيع فرق التقنية بسرعة",
          detail:
            "مهندسو Flutter و Full Stack و Java و .NET و AWS متاحون للانضمام الفوري.",
        },
        {
          title: "الذكاء الاصطناعي الخاص للشركات",
          bestFor: "أتمتة المعرفة والمستندات داخل بيئة آمنة",
          detail:
            "نشر داخل السحابة الخاصة (VPC) مع صلاحيات وصول دقيقة.",
        },
      ],
      profilesKicker: "قدرات مخصصة لدبي",
      profilesTitle: "فرق جاهزة لمشاريع دبي",
      sampleProfiles: [
        {
          title: "فريق أنظمة السفر GDS",
          experience: "بوابات الحجز",
          coreStack: ["Amadeus", "Galileo", "NDC / LCC", "PNR & Ticketing"],
          highlights: "تنفيذ تدفق البحث والحجز وإصدار التذاكر والاسترداد بدقة.",
        },
        {
          title: "فريق التجارة العربية (RTL)",
          experience: "متاجر متعددة اللغات",
          coreStack: ["Next.js", "RTL UI", "Multi-Currency", "ERP Sync"],
          highlights: "متاجر سريعة التحميل مصممة لتجربة شراء مريحة باللغة العربية.",
        },
        {
          title: "فريق Flutter والأنظمة المؤسسية",
          experience: "تطبيقات الجوال",
          coreStack: ["Flutter", "REST APIs", "Offline Mode", "App Store"],
          highlights: "تطبيقات خدمات العملاء والفرق الميدانية بكود موحد.",
        },
      ],
      faqs: [
        {
          question: "هل تقدمون خدمات تطوير البرمجيات في دبي عن بُعد أم بمكتب محلي؟",
          answer:
            "نقدم خدماتنا لشركات دبي عن بُعد من مقرنا الهندسي في الهند دون الادعاء بوجود مكتب محلي، مع تداخل يومي كامل مع توقيت دبي.",
        },
        {
          question: "هل تطورون بوابات حجز الطيران لوكالات السفر في دبي؟",
          answer:
            "نعم، نبني بوابات B2B و B2C متكاملة مع Amadeus و Travelport Galileo ومجمّعات الرحلات.",
        },
        {
          question: "هل تحتفظ شركتنا بملكية الكود المصدري؟",
          answer:
            "نعم، جميع الالتزامات البرمجية تتم داخل مستودعاتكم مع ملكية كاملة 100%.",
        },
        {
          question: "كيف نتواصل معكم؟",
          answer:
            "راسلنا على info@roacs.com أو اتصل على +91 93632 82216 أو عبر صفحة تواصل معنا.",
        },
      ],
      relatedTitle: "صفحات ذات صلة",
      relatedLinks: [
        { label: "مركز الإمارات (جميع الإمارات)", href: "/ar/software-development-company-uae", type: "UAE" },
        { label: "أبوظبي (بالعربية)", href: "/ar/software-development-company-abu-dhabi", type: "إمارة" },
        { label: "بوابات السفر GDS", href: "/ar/travel-software-development", type: "السفر" },
        { label: "دبي (بالإنجليزية)", href: "/software-development-company-dubai", type: "EN" },
      ],
    },
  },

  "ar-abu-dhabi": {
    ogLocale: "ar_AE",
    languages: {
      "ar-AE": "/ar/software-development-company-abu-dhabi",
      ar: "/ar/software-development-company-abu-dhabi",
      en: "/software-development-company-abu-dhabi",
      "x-default": "/software-development-company-abu-dhabi",
    },
    parentBreadcrumb: { name: "الإمارات", path: "/ar/software-development-company-uae" },
    config: {
      slug: "ar-software-development-company-abu-dhabi",
      path: "/ar/software-development-company-abu-dhabi",
      dir: "rtl",
      lang: "ar-AE",
      eyebrow: "أبوظبي · حلول المؤسسات والصناعة عن بُعد",
      seoTitle: "شركة تطوير برمجيات في أبوظبي | Roacs Corporation",
      metaDescription:
        "خدمات البرمجيات المؤسسية، الذكاء الاصطناعي الخاص، برامج السلامة المهنية EHS، وإدارة المواد للشركات في أبوظبي عن بُعد من الهند.",
      h1: "شركة تطوير برمجيات للشركات في أبوظبي",
      lead: "نساعد المؤسسات وشركات المقاولات والصناعة والخدمات في أبوظبي على بناء أنظمة تشغيل مخصصة، ذكاء اصطناعي خاص داخل السحابة (VPC)، وحلول السلامة المهنية وإدارة المواد عن بُعد من الهند.",
      ctaLabel: "تواصل مع فريقنا",
      secondaryCtaLabel: "استعرض دراسات الحالة",
      homeBreadcrumbLabel: "الرئيسية",
      keywords: [
        "شركة تطوير برمجيات في أبوظبي",
        "برامج السلامة المهنية أبوظبي",
        "ذكاء اصطناعي خاص للشركات الإمارات",
      ],
      stackKicker: "حلول المؤسسات في أبوظبي",
      stackTitle: "الذكاء الاصطناعي الآمن، السلامة الصناعية والأنظمة المخصصة",
      stackGroups: [
        {
          group: "الذكاء الاصطناعي الخاص",
          items: [
            "حلول الذكاء الاصطناعي للرعاية الصحية",
            "نشر نماذج LLM داخل VPC",
            "بحث معرفي موثق بالمصادر (RAG)",
            "صلاحيات وصول وسجلات تدقيق",
          ],
        },
        {
          group: "الصناعة والإنشاءات",
          items: [
            "منصة إدارة السلامة EHS AI",
            "كشف معدات الوقاية PPE بالكاميرات",
            "تتبع المواد والمخزون للمشاريع",
            "تطبيقات ميدانية تعمل بدون إنترنت",
          ],
        },
        {
          group: "البرمجيات المؤسسية",
          items: [
            "بوابات الموظفين والعملاء (RTL/LTR)",
            "تحديث الأنظمة القديمة (Legacy)",
            "مطورو Java و .NET و AWS",
            "تطبيقات Flutter للمؤسسات",
          ],
        },
        {
          group: "التواصل والتسليم",
          items: [
            "تسليم عن بُعد من مقر الهند",
            "فارق توقيت 1.5 ساعة عن الهند (تداخل كامل)",
            "الهاتف: +91 93632 82216",
            "البريد: info@roacs.com",
          ],
        },
      ],
      stepsKicker: "منهجية العمل",
      stepsTitle: "حوكمة وأمان في كل مرحلة تسليم",
      screeningSteps: [
        {
          step: "01",
          title: "تقييم الأمان والمتطلبات",
          detail:
            "تحديد ضوابط البيانات والخصوصية والتكامل مع الأنظمة المؤسسية القائمة.",
        },
        {
          step: "02",
          title: "هندسة معيارية قابلة للتوسع",
          detail:
            "بناء خدمات واضحة العقود مع واجهات عربية وإنجليزية متكاملة.",
        },
        {
          step: "03",
          title: "مراجعات سبرينت منتظمة",
          detail:
            "اختبارات تلقائية وعروض عملية كل أسبوعين.",
        },
        {
          step: "04",
          title: "التشغيل ونقل المعرفة",
          detail:
            "توثيق كامل، تسليم الكود المصدري، ودعم فني مستمر.",
        },
      ],
      engagementKicker: "نماذج العمل",
      engagementTitle: "خيارات تناسب مشاريع أبوظبي",
      engagementModels: [
        {
          title: "نشر الذكاء الاصطناعي الخاص",
          bestFor: "المؤسسات الحريصة على سرية البيانات",
          detail:
            "تشغيل أنظمة المعرفة والأتمتة داخل سحابتك الخاصة دون مشاركة البيانات خارجياً.",
        },
        {
          title: "منظومة EHS وإدارة المواد",
          bestFor: "شركات الإنشاءات والصناعة والخدمات الميدانية",
          detail:
            "توحيد التفتيش الميداني وتتبع المخزون عبر المواقع.",
        },
        {
          title: "فرق هندسية مخصصة",
          bestFor: "تطوير أنظمة ERP وبوابات الأعمال",
          detail:
            "مطورون أصحاب خبرة يعملون بتوقيت أبوظبي.",
        },
      ],
      profilesKicker: "قدرات مخصصة",
      profilesTitle: "حلول تقنية متكاملة لأبوظبي",
      sampleProfiles: [
        {
          title: "فريق الذكاء الاصطناعي الخاص",
          experience: "أمان البيانات",
          coreStack: ["Private RAG", "VPC / On-Prem", "RBAC", "Audit Logs"],
          highlights: "مساعدات ذكية تجيب من مستندات الشركة مع روابط المصادر وصلاحيات المستخدم.",
        },
        {
          title: "منصة السلامة والمواد الميدانية",
          experience: "الإنشاءات والصناعة",
          coreStack: ["EHS Inspections", "PPE Vision", "Barcode GRN", "Offline App"],
          highlights: "مراقبة الامتثال للسلامة وتتبع حركة المواد بين المستودعات والمواقع.",
        },
        {
          title: "هندسة الأنظمة السحابية",
          experience: "Java / .NET / AWS",
          coreStack: ["Spring Boot", ".NET Core", "Kubernetes", "CI/CD"],
          highlights: "بناء وتحديث المنصات المؤسسية عالية الاعتمادية.",
        },
      ],
      faqs: [
        {
          question: "هل تدعمون استضافة الذكاء الاصطناعي داخل سحابة الشركة الخاصة في الإمارات؟",
          answer:
            "نعم، نصمم أنظمة Private LLM و RAG لتعمل داخل بيئتكم السحابية الخاصة (VPC) أو خوادمكم المحلية دون تدريب نماذج عامة على بياناتكم.",
        },
        {
          question: "هل توجد مكاتب محلية في أبوظبي؟",
          answer:
            "نخدم مؤسسات أبوظبي عن بُعد من مركزنا الهندسي في الهند مع تداخل يومي كامل في ساعات العمل.",
        },
        {
          question: "هل تتوفر واجهات عربية لإدارة المواد والسلامة EHS؟",
          answer:
            "نعم، نوفر دعماً للغة العربية (RTL) والإنجليزية حسب متطلبات الفرق الميدانية والإدارية.",
        },
        {
          question: "كيف نبدأ التقييم الفني؟",
          answer:
            "تواصل معنا عبر info@roacs.com أو +91 93632 82216 أو صفحة تواصل معنا.",
        },
      ],
      relatedTitle: "صفحات ذات صلة",
      relatedLinks: [
        { label: "مركز الإمارات (بالعربية)", href: "/ar/software-development-company-uae", type: "UAE" },
        { label: "دبي (بالعربية)", href: "/ar/software-development-company-dubai", type: "إمارة" },
        { label: "أبوظبي (بالإنجليزية)", href: "/software-development-company-abu-dhabi", type: "EN" },
        { label: "تواصل معنا", href: "/contact", type: "استفسار" },
      ],
    },
  },

  "ar-travel": {
    ogLocale: "ar_AE",
    languages: {
      ar: "/ar/travel-software-development",
      en: "/services/travel-software-development",
      "x-default": "/services/travel-software-development",
    },
    parentBreadcrumb: { name: "الإمارات", path: "/ar/software-development-company-uae" },
    config: {
      slug: "ar-travel-software-development",
      path: "/ar/travel-software-development",
      dir: "rtl",
      lang: "ar",
      eyebrow: "تكنولوجيا السفر والطيران · دعم العربية RTL",
      seoTitle: "تطوير بوابات السفر وحجز الطيران | Roacs Corporation",
      metaDescription:
        "شركة تطوير بوابات حجز الطيران B2B و B2C باللغتين العربية والإنجليزية مع تكامل Amadeus و Travelport Galileo و LCC و NDC.",
      h1: "تطوير بوابات السفر وحجز الطيران",
      lead: "نبني بوابات حجز طيران سريعة وموثوقة لوكالات السفر وشركات السياحة في الإمارات والشرق الأوسط باللغتين العربية (RTL) والإنجليزية، مع تكامل Amadeus و Galileo ومحافظ الوكلاء وقواعد التسعير.",
      ctaLabel: "ناقش بوابة السفر الخاصة بك",
      secondaryCtaLabel: "استعرض دراسات الحالة",
      homeBreadcrumbLabel: "الرئيسية",
      keywords: [
        "تطوير بوابات السفر",
        "نظام حجز طيران لوكالات السفر",
        "تكامل Amadeus و Galileo",
        "تطوير موقع حجز طيران بالعربية",
      ],
      stackKicker: "قدرات بوابات السفر",
      stackTitle: "منظومة حجز متكاملة لوكالات السفر B2B و B2C",
      stackGroups: [
        {
          group: "تكامل أنظمة GDS و NDC",
          items: [
            "ربط Amadeus و Travelport Galileo",
            "دمج شركات الطيران الاقتصادي LCC و NDC",
            "توحيد وإزالة تكرار نتائج البحث",
            "إعادة تسعير فورية قبل الدفع",
          ],
        },
        {
          group: "إدارة الوكلاء والعمولات",
          items: [
            "محافظ ائتمانية وحدود للوكلاء B2B",
            "قواعد هوامش وعمولات مرنة",
            "فواتير وتذاكر إلكترونية PDF",
            "تقارير المبيعات والتسويات",
          ],
        },
        {
          group: "الحجز وخدمات ما بعد البيع",
          items: [
            "إنشاء PNR وإصدار التذاكر الآلي",
            "طلبات الأمتعة والمقاعد والوجبات SSR",
            "إلغاء واسترداد وتعديل التذاكر",
            "إدارة طوابير التغييرات من شركات الطيران",
          ],
        },
        {
          group: "التجربة العربية والأمان",
          items: [
            "واجهات عربية RTL وإنجليزية سريعة",
            "بوابات دفع إقليمية وعالمية",
            "سجلات تدقيق كاملة لمعاملات GDS",
            "جاهزية لاختبارات الاعتماد (Certification)",
          ],
        },
      ],
      stepsKicker: "مراحل الإطلاق",
      stepsTitle: "من الاعتماد التجاري إلى البوابة الحية",
      screeningSteps: [
        {
          step: "01",
          title: "مراجعة بيانات GDS والعقود",
          detail:
            "التحقق من معرفات PCC/Office ID وصلاحيات الإصدار وقواعد العملات والعمولات.",
        },
        {
          step: "02",
          title: "معمارية البحث والتسعير",
          detail:
            "تصميم محرك بحث سريع مع سياسات تخزين مؤقت (Caching) متوافقة مع حدود GDS.",
        },
        {
          step: "03",
          title: "الحجز والدفع والاعتماد",
          detail:
            "فصل إنشاء PNR عن خصم الدفع بأمان واجتياز اختبارات اعتماد Amadeus أو Galileo.",
        },
        {
          step: "04",
          title: "الإطلاق والمراقبة",
          detail:
            "متابعة الطوابير، تقارير الوكلاء، وتوسيع المحتوى نحو الفنادق أو الباقات لاحقاً.",
        },
      ],
      engagementKicker: "نماذج البناء",
      engagementTitle: "مصممة لوكالات السفر ومجمّعي المحتوى",
      engagementModels: [
        {
          title: "بوابة وكلاء سفر B2B",
          bestFor: "الوكالات التي تدير شبكة وكلاء فرعيين",
          detail:
            "محافظ، حدود ائتمان، صلاحيات مستخدمين، وقواعد هوامش حسب كل وكيل.",
        },
        {
          title: "منصة حجز للعملاء B2C",
          bestFor: "شركات السياحة التي تبيع مباشرة عبر الويب و Flutter",
          detail:
            "تجربة بحث وحجز سريعة باللغتين العربية والإنجليزية.",
        },
        {
          title: "تطوير تكامل GDS مخصص",
          bestFor: "المنصات القائمة التي تضيف Amadeus أو Galileo",
          detail:
            "بناء طبقة API نظيفة للبحث والحجز وخدمات التذاكر.",
        },
      ],
      profilesKicker: "مكونات النظام",
      profilesTitle: "تقنيات موثوقة في قطاع الطيران",
      sampleProfiles: [
        {
          title: "محرك البحث والأسعار",
          experience: "استجابة سريعة",
          coreStack: ["Multi-Source", "Fare Families", "Re-Pricing", "Caching"],
          highlights: "مقارنة فئات الأجرة والأمتعة عبر عدة مزودين في شاشة واحدة.",
        },
        {
          title: "إدارة PNR والتذاكر",
          experience: "دقة تشغيلية",
          coreStack: ["PNR Creation", "Auto Ticketing", "SSR", "Refunds & Voids"],
          highlights: "حماية المعاملات ضد الحجز المكرر وتسهيل إدارة التعديلات.",
        },
        {
          title: "بوابة عربية RTL",
          experience: "تجربة إقليمية",
          coreStack: ["Next.js", "Arabic RTL", "Flutter App", "Payment Gateways"],
          highlights: "واجهة مهيأة بالكامل للمستخدم العربي مع عملات دول الخليج.",
        },
      ],
      faqs: [
        {
          question: "ما المتطلبات الأساسية للبدء بتكامل Amadeus أو Galileo؟",
          answer:
            "تحتاج الوكالة إلى عقد تجاري ساري وبيانات اعتماد اختبارية وإنتاجية (PCC أو Office ID) وصلاحية إصدار التذاكر عبر IATA أو وكيل موحد.",
        },
        {
          question: "هل تدعم البوابة اللغتين العربية (RTL) والإنجليزية معاً؟",
          answer:
            "نعم، نبني البوابة بتبديل سلس بين العربية RTL والإنجليزية مع دعم العملات الإقليمية.",
        },
        {
          question: "هل يمكن دمج أكثر من مصدر طيران في شاشة بحث واحدة؟",
          answer:
            "نعم، ندمج محتوى GDS مع شركات الطيران الاقتصادي LCC وواجهات NDC في محرك واحد.",
        },
        {
          question: "هل تساعدوننا في فحص جاهزية متطلبات GDS؟",
          answer:
            "نعم، تواصل معنا عبر /contact لمراجعة جميع متطلبات الاعتماد والتكامل الفني مع فريق هندسة السفر لدينا.",
        },
      ],
      relatedTitle: "روابط السفر والخدمات",
      relatedLinks: [
        { label: "Travel Portal (English)", href: "/services/travel-software-development", type: "EN" },
        { label: "خدمات الإمارات (بالعربية)", href: "/ar/software-development-company-uae", type: "UAE" },
        { label: "تواصل معنا", href: "/contact", type: "استفسار" },
      ],
    },
  },

  "fr-ca-canada": {
    ogLocale: "fr_CA",
    languages: {
      "fr-CA": "/fr-ca/software-development-company-canada",
      "en-CA": "/software-development-company-canada",
      en: "/software-development-company-canada",
      "x-default": "/software-development-company-canada",
    },
    parentBreadcrumb: { name: "Accueil", path: "/" },
    config: {
      slug: "fr-ca-software-development-company-canada",
      path: "/fr-ca/software-development-company-canada",
      dir: "ltr",
      lang: "fr-CA",
      eyebrow: "Canada & Québec · Livraison à distance depuis l'Inde",
      seoTitle: "Développement logiciel au Canada et Québec | Roacs",
      metaDescription:
        "Roacs accompagne les entreprises au Canada et au Québec avec des logiciels sur mesure, applications Flutter bilingues FR/EN, IA privée et développeurs dédiés.",
      h1: "Entreprise de développement logiciel pour le Canada et le Québec",
      lead: "Nous accompagnons les organisations à Montréal, Québec, Toronto et Vancouver avec des plateformes web et mobiles bilingues (français et anglais), des systèmes d'IA privés et des développeurs dédiés livrés à distance depuis l'Inde.",
      ctaLabel: "Planifier un appel découverte",
      secondaryCtaLabel: "Voir nos réalisations",
      homeBreadcrumbLabel: "Accueil",
      keywords: [
        "développement logiciel Québec",
        "entreprise logiciel Canada français",
        "développement application Flutter Canada",
        "e-commerce bilingue français anglais",
      ],
      stackKicker: "Capacités pour le Canada",
      stackTitle: "Plateformes bilingues FR/EN, IA privée et équipes dédiées",
      stackGroups: [
        {
          group: "Plateformes Bilingues",
          items: [
            "Portails Web FR / EN et hreflang",
            "Commerce électronique bilingue (CAD)",
            "Applications mobiles Flutter iOS/Android",
            "Accessibilité WCAG et design sur mesure",
          ],
        },
        {
          group: "IA Privée & Solutions Métier",
          items: [
            "IA Santé (Healthcare AI) & Données Privées",
            "EHS IA, Gestion des Matériaux & Remorquage",
            "LLM privés en VPC et recherche RAG",
            "Journaux d'audit et révision humaine",
          ],
        },
        {
          group: "Renfort d'Équipe TI",
          items: [
            "Développeurs Full Stack, Java & .NET",
            "Spécialistes Flutter et AWS",
            "9,5–13,5 h de décalage · EST/CST + livraison continue",
            "Propriété totale du code source",
          ],
        },
        {
          group: "Livraison & Contact",
          items: [
            "Livraison à distance depuis notre siège en Inde",
            "Bureau Amérique du Nord : +1 320-316-2929",
            "Siège Inde : +91 93632 82216",
            "Courriel : info@roacs.com",
          ],
        },
      ],
      stepsKicker: "Méthode de livraison",
      stepsTitle: "Une collaboration transparente adaptée aux fuseaux canadiens",
      screeningSteps: [
        {
          step: "01",
          title: "Cadrage technique et bilinguisme",
          detail:
            "Nous définissons l'architecture, les exigences linguistiques FR/EN et la plage de synchronisation EST avant le premier sprint.",
        },
        {
          step: "02",
          title: "Livraison directe dans vos dépôts",
          detail:
            "Chaque commit, revue de code et pipeline CI/CD s'exécute directement dans votre environnement GitHub ou GitLab.",
        },
        {
          step: "03",
          title: "Contrôle qualité et sécurité",
          detail:
            "Tests automatisés, contrôle des accès et séparation claire des données clients.",
        },
        {
          step: "04",
          title: "Mise en production et transfert",
          detail:
            "Documentation complète, propriété intellectuelle à 100 % et support évolutif.",
        },
      ],
      engagementKicker: "Modèles d'engagement",
      engagementTitle: "Adaptés aux PME, SaaS et grandes entreprises canadiennes",
      engagementModels: [
        {
          title: "Développement sur mesure clé en main",
          bestFor: "Lancer une plateforme SaaS, un portail B2B ou une boutique FR/EN",
          detail:
            "Équipe complète couvrant UX/UI, backend, mobile Flutter, QA et déploiement infonuagique.",
        },
        {
          title: "Équipes dédiées (Staff Augmentation)",
          bestFor: "Accélérer votre feuille de route interne",
          detail:
            "Développeurs seniors sélectionnés intégrés à vos mêlées quotidiennes et outils Jira/Slack.",
        },
        {
          title: "Solutions IA & Produits Roacs",
          bestFor: "Knowledge AI, EHS AI et gestion de matériaux",
          detail:
            "Déploiement sécurisé en nuage privé avec intégration ERP.",
        },
      ],
      profilesKicker: "Profils & Escouades",
      profilesTitle: "Équipes prêtes pour vos projets au Canada",
      sampleProfiles: [
        {
          title: "Escouade Web & Commerce Bilingue",
          experience: "FR / EN & Multidevises",
          coreStack: ["Next.js", "PostgreSQL", "Stripe CAD", "SEO hreflang"],
          highlights: "Sites rapides et boutiques conformes aux attentes linguistiques du Québec et du Canada.",
        },
        {
          title: "Escouade Mobile Flutter",
          experience: "iOS & Android",
          coreStack: ["Flutter / Dart", "Sync hors ligne", "APIs sécurisées", "App Stores"],
          highlights: "Applications de terrain, santé ou grand public à partir d'une seule base de code.",
        },
        {
          title: "Architecture IA Privée",
          experience: "Confidentialité",
          coreStack: ["RAG Privé", "VPC AWS/Azure", "RBAC", "Journal d'audit"],
          highlights: "Copilotes internes documentés sans entraîner de modèles publics avec vos données.",
        },
      ],
      faqs: [
        {
          question: "Roacs possède-t-il un bureau physique au Canada ?",
          answer:
            "Non — nous accompagnons les entreprises canadiennes à distance depuis notre centre d'ingénierie en Inde (avec un bureau américain à Saint Cloud, MN), tout en assurant une plage horaire quotidienne compatible EST/CST.",
        },
        {
          question: "Pouvez-vous concevoir des applications et sites entièrement bilingues (FR/EN) ?",
          answer:
            "Oui. Nous développons des plateformes web, mobiles Flutter et e-commerce bilingues français/anglais avec balisage hreflang complet.",
        },
        {
          question: "Qui détient le code source développé ?",
          answer:
            "Votre organisation conserve 100 % de la propriété intellectuelle et du code source dès le premier jour.",
        },
        {
          question: "Comment démarrer un projet au Québec ou ailleurs au Canada ?",
          answer:
            "Écrivez-nous à info@roacs.com, appelez le +1 320-316-2929 ou utilisez notre page Contact.",
        },
      ],
      relatedTitle: "Pages associées",
      relatedLinks: [
        { label: "Canada (Version anglaise)", href: "/software-development-company-canada", type: "EN" },
        { label: "Développement sur mesure (FR)", href: "/fr-ca/custom-software-development", type: "Service" },
        { label: "Contact", href: "/contact", type: "Demande" },
      ],
    },
  },

  "fr-ca-custom-software": {
    ogLocale: "fr_CA",
    languages: {
      "fr-CA": "/fr-ca/custom-software-development",
      es: "/es/custom-software-development",
      en: "/services/custom-software-development",
      "x-default": "/services/custom-software-development",
    },
    parentBreadcrumb: { name: "Canada (FR)", path: "/fr-ca/software-development-company-canada" },
    config: {
      slug: "fr-ca-custom-software-development",
      path: "/fr-ca/custom-software-development",
      dir: "ltr",
      lang: "fr-CA",
      eyebrow: "Ingénierie logicielle sur mesure",
      seoTitle: "Développement de logiciels sur mesure | Roacs Corporation",
      metaDescription:
        "Développement de logiciels sur mesure, plateformes ERP/CRM, applications Flutter, infonuagique et IA privée avec pleine propriété du code.",
      h1: "Développement de logiciels sur mesure",
      lead: "Concevez des plateformes d'entreprise sécurisées, portails B2B, produits SaaS, applications mobiles Flutter et systèmes d'IA privés—livrés en toute transparence avec pleine propriété du code.",
      ctaLabel: "Démarrer une conversation",
      secondaryCtaLabel: "Voir nos réalisations",
      homeBreadcrumbLabel: "Accueil",
      keywords: [
        "développement de logiciels sur mesure",
        "logiciel d'entreprise Québec",
        "application Flutter Canada",
        "IA privée entreprise",
      ],
      stackKicker: "Expertises techniques",
      stackTitle: "Architecture moderne, sécurité et performance durable",
      stackGroups: [
        {
          group: "Plateformes d'Entreprise",
          items: [
            "ERP, CRM et portails métiers",
            "Modernisation de systèmes existants",
            "APIs haute disponibilité",
            "Bases de données PostgreSQL / SQL",
          ],
        },
        {
          group: "Mobile & Design UX",
          items: [
            "Applications Flutter iOS & Android",
            "Synchronisation hors ligne",
            "Systèmes de design accessibles",
            "Expériences bilingues FR / EN",
          ],
        },
        {
          group: "IA & Automatisation",
          items: [
            "LLM privés en VPC ou sur site",
            "Recherche RAG avec citations",
            "Extraction et validation de documents",
            "Supervision humaine intégrée",
          ],
        },
        {
          group: "Infonuagique & Qualité",
          items: [
            "AWS, Azure et Kubernetes",
            "Pipelines CI/CD automatisés",
            "Contrôle d'accès RBAC & SSO",
            "100 % propriété du code source",
          ],
        },
      ],
      stepsKicker: "Processus",
      stepsTitle: "Une livraison structurée du prototype à la production",
      screeningSteps: [
        {
          step: "01",
          title: "Découverte & Architecture",
          detail:
            "Validation des cas d'usage, schémas de données, intégrations et budget avant de coder.",
        },
        {
          step: "02",
          title: "Prototypage UX/UI",
          detail:
            "Validation des écrans bilingues et des parcours utilisateurs clés.",
        },
        {
          step: "03",
          title: "Itérations toutes les deux semaines",
          detail:
            "Démonstrations régulières et code livré directement dans vos dépôts.",
        },
        {
          step: "04",
          title: "Déploiement & Accompagnement",
          detail:
            "Mise en ligne sécurisée, observabilité et soutien technique continu.",
        },
      ],
      engagementKicker: "Modèles",
      engagementTitle: "Choisissez le rythme adapté à votre équipe",
      engagementModels: [
        {
          title: "Produit ou plateforme clé en main",
          bestFor: "Projets stratégiques avec périmètre défini",
          detail:
            "Prise en charge complète de l'architecture au déploiement.",
        },
        {
          title: "Renfort d'équipe dédiée",
          bestFor: "Entreprises ayant déjà un directeur technique",
          detail:
            "Intégration directe de nos ingénieurs dans vos rituels agiles.",
        },
        {
          title: "Modernisation progressive",
          bestFor: "Remplacement de logiciels vieillissants sans interruption",
          detail:
            "Migration modulaire sécurisée étape par étape.",
        },
      ],
      profilesKicker: "Technologies",
      profilesTitle: "Socle technique éprouvé",
      sampleProfiles: [
        {
          title: "Full Stack & Infonuagique",
          experience: "Web & API",
          coreStack: ["Next.js / TypeScript", "Java / .NET", "PostgreSQL", "AWS"],
          highlights: "Plateformes rapides, évolutives et faciles à maintenir à long terme.",
        },
        {
          title: "Mobile Flutter",
          experience: "Multiplateforme",
          coreStack: ["Flutter / Dart", "Offline-First", "Notifications", "App Stores"],
          highlights: "Applications mobiles iOS et Android performantes à partir d'un code unique.",
        },
        {
          title: "IA d'Entreprise",
          experience: "Sécurité & Contrôle",
          coreStack: ["Private LLM", "Hybrid RAG", "OCR", "Audit Trails"],
          highlights: "Automatisation et copilotes documentaires conformes à vos règles internes.",
        },
      ],
      faqs: [
        {
          question: "Conservons-nous l'entière propriété du code source ?",
          answer:
            "Oui, tout le code est livré dans vos propres dépôts avec 100 % de propriété intellectuelle.",
        },
        {
          question: "Pouvez-vous connecter le logiciel à notre ERP ou CRM actuel ?",
          answer:
            "Oui, nous développons des API et synchronisations fiables avec vos outils existants.",
        },
        {
          question: "Offrez-vous un soutien après le lancement ?",
          answer:
            "Oui, nous proposons des contrats de maintenance SLA, évolution produit ou transfert complet à votre équipe.",
        },
        {
          question: "Comment demander une estimation ?",
          answer:
            "Écrivez à info@roacs.com ou planifiez un appel via la page Contact.",
        },
      ],
      relatedTitle: "Explorer d'autres pages",
      relatedLinks: [
        { label: "Canada & Québec (FR)", href: "/fr-ca/software-development-company-canada", type: "Marché" },
        { label: "Custom Software (English)", href: "/services/custom-software-development", type: "EN" },
        { label: "Version espagnole", href: "/es/custom-software-development", type: "ES" },
        { label: "Contact", href: "/contact", type: "Demande" },
      ],
    },
  },
};
