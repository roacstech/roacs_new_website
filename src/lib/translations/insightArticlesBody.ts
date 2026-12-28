import type { Locale } from "../i18n";

export interface LocalizedInsightBody {
  imageCaption: string;
  bullets: string[];
  sections: { title: string; paragraphs: string[] }[];
  takeawayTitle: string;
  takeawayText: string;
}

export const INSIGHT_ARTICLES_BODY: Record<
  string,
  Record<Exclude<Locale, "en">, LocalizedInsightBody>
> = {
  "why-your-business-needs-a-custom-web-application-in-2026": {
    fr: {
      imageCaption:
        "Architecture d'application web sur mesure moderne avec flux adaptés, composants réactifs et mise à l'échelle cloud-native.",
      bullets: [
        "Des flux opérationnels sur mesure qui épousent vos processus métier sans compromis.",
        "Une maîtrise totale de la gouvernance des données, de la sécurité et de la conformité.",
        "La suppression des coûts cumulés par utilisateur des abonnements SaaS à mesure que les équipes grandissent.",
        "Une intégration fluide avec vos bases internes, ERP et systèmes existants.",
      ],
      sections: [
        {
          title: "Du SaaS générique à l'infrastructure numérique sur mesure",
          paragraphs: [
            "Dans les opérations d'entreprise modernes, les logiciels prêts à l'emploi finissent toujours par créer des frictions. Les plateformes SaaS commerciales sont conçues pour le plus petit dénominateur commun de milliers d'entreprises. Lorsque votre modèle ou vos processus vous différencient, les forcer dans des moules rigides crée des goulots d'étranglement et des silos de données.",
            "Les applications web sur mesure sont conçues dès le départ autour de votre logique métier, de vos parcours utilisateurs et de vos exigences de conformité. Au lieu d'adapter vos opérations aux limites d'un éditeur, votre infrastructure s'adapte dynamiquement à vos objectifs stratégiques.",
          ],
        },
        {
          title: "Pourquoi les abonnements SaaS monolithiques freinent à grande échelle",
          paragraphs: [
            "Au-delà des frictions opérationnelles, les modèles par abonnement posent un défi économique cumulatif. À mesure que vos équipes s'élargissent, les licences par siège augmentent linéairement, indépendamment de l'usage réel, et vos demandes d'évolution restent dépendantes de la feuille de route d'un tiers.",
            "En développant des applications propriétaires, les organisations gagnent une prévisibilité financière durable tout en conservant la pleine propriété intellectuelle. Les technologies cloud-native permettent de maintenir des plateformes à fort débit avec une charge d'infrastructure maîtrisée.",
          ],
        },
        {
          title: "Fondations architecturales : frameworks modernes et vélocité edge",
          paragraphs: [
            "Développer sur mesure en 2026 ne signifie pas réinventer les briques de base. S'appuyer sur Next.js, TypeScript et l'infrastructure serverless edge garantit une réactivité instantanée et une tolérance aux pannes intégrée.",
            "Chez Roacs, notre pratique d'ingénierie associe micro-frontends découplés et microservices backend robustes pour lancer des plateformes sécurisées, performantes et horizontalement scalables.",
          ],
        },
      ],
      takeawayTitle: "Point clé pour les dirigeants technologiques",
      takeawayText:
        "Un logiciel standard est conçu pour tout le monde, donc optimisé pour personne. Une application sur mesure transforme votre interface numérique d'une charge récurrente en un avantage concurrentiel durable.",
    },
    es: {
      imageCaption:
        "Arquitectura moderna de aplicación web a medida con flujos propios, componentes reactivos y escalado cloud-native.",
      bullets: [
        "Flujos operativos a medida que se adaptan a tus procesos de negocio sin concesiones.",
        "Control total sobre la gobernanza de datos, parámetros de seguridad y marcos de cumplimiento.",
        "Eliminación de costes crecientes por licencia SaaS a medida que crece la plantilla.",
        "Integración fluida con bases de datos internas, ERP y sistemas heredados.",
      ],
      sections: [
        {
          title: "Del SaaS genérico a la infraestructura digital a medida",
          paragraphs: [
            "En la operación empresarial moderna, el software estándar introduce fricción operativa inevitablemente. Las plataformas SaaS comerciales se diseñan para el mínimo común denominador de miles de empresas. Cuando tus procesos te diferencian en el mercado, forzarlos en moldes rígidos genera cuellos de botella y silos de datos.",
            "Las aplicaciones web a medida se diseñan desde cero en torno a tu lógica de negocio, recorridos de usuario y requisitos de cumplimiento. En lugar de adaptar tu operación a un proveedor, tu infraestructura evoluciona con tu estrategia.",
          ],
        },
        {
          title: "Por qué las suscripciones SaaS monolíticas se rompen al escalar",
          paragraphs: [
            "Más allá de la fricción operativa, los modelos de suscripción generan un sobrecoste acumulativo. Al crecer los equipos, las licencias por asiento escalan linealmente sin importar el uso real, y las mejoras estratégicas dependen de la hoja de ruta de un tercero.",
            "Al construir aplicaciones propias, las organizaciones obtienen previsibilidad de costes a largo plazo y retienen la propiedad intelectual completa sobre plataformas cloud-native de alto rendimiento.",
          ],
        },
        {
          title: "Bases arquitectónicas: frameworks modernos y velocidad edge",
          paragraphs: [
            "Desarrollar software a medida en 2026 no implica reinventar utilidades básicas. Aprovechar Next.js, TypeScript e infraestructura serverless edge aporta respuesta instantánea y tolerancia a fallos integrada.",
            "En Roacs combinamos micro-frontends desacoplados con microservicios backend robustos para lanzar plataformas seguras, rápidas y escalables horizontalmente.",
          ],
        },
      ],
      takeawayTitle: "Conclusión clave para líderes tecnológicos",
      takeawayText:
        "El software estándar está hecho para todos, lo que significa que no está optimizado para nadie. Una aplicación a medida convierte tu interfaz digital en una ventaja competitiva defendible.",
    },
    ar: {
      imageCaption:
        "بنية تطبيق ويب مخصص حديثة مع مسارات عمل مصممة خصيصاً ومكونات تفاعلية وتوسع سحابي.",
      bullets: [
        "مسارات عمل تشغيلية مخصصة تطابق عملياتك الخاصة دون تنازلات.",
        "ملكية كاملة لحوكمة البيانات ومعايير الأمان وأطر الامتثال.",
        "التخلص من تكاليف اشتراكات SaaS المتزايدة لكل مستخدم مع توسع الفريق.",
        "تكامل سلس مع قواعد البيانات الداخلية وأنظمة ERP والأنظمة القائمة.",
      ],
      sections: [
        {
          title: "التحول من SaaS العام إلى البنية الرقمية المخصصة",
          paragraphs: [
            "في العمليات المؤسسية الحديثة، تفرض البرمجيات الجاهزة احتكاكاً تشغيلياً لا مفر منه. صُممت منصات SaaS التجارية لتناسب القاسم المشترك الأدنى لآلاف الشركات، وعندما يميزك نموذج عملك في السوق فإن حصره في قوالب جامدة يخلق اختناقات وصوامع بيانات.",
            "تُصمم تطبيقات الويب المخصصة من الأساس حول منطق عملك الدقيق ورحلات المستخدمين ومتطلبات الامتثال، فتتكيف بنيتك الرقمية لدعم أهدافك الاستراتيجية بدلاً من تقييدها.",
          ],
        },
        {
          title: "لماذا تنكسر اشتراكات SaaS الأحادية عند التوسع المؤسسي",
          paragraphs: [
            "إلى جانب احتكاك سير العمل، تفرض نماذج الاشتراك القياسية تحديات اقتصادية متراكمة؛ إذ ترتفع رسوم التراخيص لكل مقعد خطياً مع توسع الفرق بغض النظر عن الاستخدام الفعلي، وتبقى الميزات الاستراتيجية رهينة لخارطة طريق مورد خارجي.",
            "من خلال هندسة تطبيقات ويب مملوكة بالكامل، تحقق المؤسسات قابلية التنبؤ بالتكاليف على المدى الطويل مع الاحتفاظ بالملكية الفكرية الكاملة على منصات سحابية عالية الإنتاجية.",
          ],
        },
        {
          title: "الأسس المعمارية: الأطر الحديثة وسرعة الحافة",
          paragraphs: [
            "تطوير برمجيات مخصصة في 2026 لا يعني إعادة اختراع الأساسيات؛ فالاعتماد على Next.js و TypeScript والبنية السحابية الطرفية يمنح استجابة فورية وتحملاً مدمجاً للأخطاء.",
            "في Roacs نجمع بين واجهات معيارية مفصولة وخدمات خلفية متينة لإطلاق منصات رقمية آمنة وعالية الأداء وقابلة للتوسع الأفقي.",
          ],
        },
      ],
      takeawayTitle: "الخلاصة الرئيسية لقادة التقنية",
      takeawayText:
        "البرمجيات الجاهزة مبنية للجميع، مما يعني أنها غير محسّنة لأحد. التطبيق المخصص يحوّل واجهتك الرقمية من عبء تشغيلي متكرر إلى ميزة تنافسية مستدامة.",
    },
  },
  "top-7-benefits-of-using-react-and-nodejs-for-scalable-apps": {
    fr: {
      imageCaption:
        "Orchestration full-stack distribuée entre services événementiels Node.js et composants clients React.",
      bullets: [
        "Stack linguistique unifié client/serveur réduisant la charge cognitive des équipes.",
        "Entrées/sorties asynchrones non bloquantes capables de gérer des dizaines de milliers de connexions simultanées.",
        "Architecture UI par composants favorisant la réutilisation modulaire et les tests rapides.",
        "Rendu côté serveur (SSR) et streaming pour des Core Web Vitals et un SEO optimaux.",
      ],
      sections: [
        {
          title: "1. Un stack linguistique unifié entre client et serveur",
          paragraphs: [
            "L'un des avantages majeurs de l'association React et Node.js est l'unification complète du code sous JavaScript et TypeScript, éliminant les changements de contexte entre langages distincts.",
            "Les ingénieurs full-stack partagent directement modèles de données, schémas de validation et contrats d'API, réduisant fortement les défauts d'intégration.",
          ],
        },
        {
          title: "2. E/S asynchrones non bloquantes pour une forte concurrence",
          paragraphs: [
            "Node.js repose sur une boucle d'événements non bloquante, idéale pour les applications modernes à fort débit dominées par les opérations d'E/S.",
            "Qu'il s'agisse de WebSockets en temps réel, de streaming analytique ou de requêtes multi-locataires, Node.js soutient une forte concurrence avec une empreinte mémoire réduite.",
          ],
        },
        {
          title: "3. Architecture UI modulaire par composants & React 19",
          paragraphs: [
            "Le modèle déclaratif de React favorise la réutilisabilité et les tests unitaires isolés. Avec les React Server Components (RSC), les calculs lourds s'exécutent côté serveur.",
            "Cette synergie assure des chargements initiaux ultra-rapides, d'excellents scores Largest Contentful Paint (LCP) et une expérience fluide sur ordinateur comme sur mobile.",
          ],
        },
      ],
      takeawayTitle: "Recommandation architecturale",
      takeawayText:
        "La synergie React et Node.js est le choix de référence pour les équipes exigeant vélocité, faible latence d'exécution et maintenabilité sur plusieurs années.",
    },
    es: {
      imageCaption:
        "Orquestación full-stack distribuida entre servicios orientados a eventos en Node.js y componentes React.",
      bullets: [
        "Stack de lenguaje unificado entre cliente y servidor que reduce la carga cognitiva.",
        "E/S asíncrona no bloqueante capaz de gestionar decenas de miles de conexiones simultáneas.",
        "Arquitectura UI basada en componentes que facilita la reutilización modular y las pruebas.",
        "Renderizado en servidor (SSR) y streaming para Core Web Vitals y SEO óptimos.",
      ],
      sections: [
        {
          title: "1. Stack de lenguaje unificado en cliente y servidor",
          paragraphs: [
            "Una de las mayores ventajas de combinar React con Node.js es unificar todo el código bajo JavaScript y TypeScript, eliminando cambios de contexto entre lenguajes distintos.",
            "Los ingenieros full-stack comparten modelos de datos, esquemas de validación y contratos de API sin fricción, reduciendo drásticamente errores de integración.",
          ],
        },
        {
          title: "2. E/S asíncrona no bloqueante para alta concurrencia",
          paragraphs: [
            "Node.js opera sobre un bucle de eventos no bloqueante ideal para aplicaciones modernas de alto rendimiento limitadas por E/S.",
            "Ya sea con WebSockets en tiempo real, analítica en streaming o consultas multi-tenant, Node.js sostiene alta concurrencia con una fracción de la memoria tradicional.",
          ],
        },
        {
          title: "3. Arquitectura UI modular por componentes y React 19",
          paragraphs: [
            "El modelo declarativo de React impulsa la reutilización y las pruebas unitarias aisladas. Con React Server Components (RSC), el renderizado pesado ocurre en el servidor.",
            "Esta sinergia logra cargas iniciales ultrarrápidas, puntuaciones óptimas de Largest Contentful Paint (LCP) y una experiencia fluida en escritorio y móvil.",
          ],
        },
      ],
      takeawayTitle: "Recomendación arquitectónica",
      takeawayText:
        "La combinación de React y Node.js es la referencia para equipos que necesitan velocidad de entrega, baja latencia y mantenibilidad modular a largo plazo.",
    },
    ar: {
      imageCaption:
        "تنسيق برمجي متكامل وموزع بين خدمات Node.js المعتمدة على الأحداث ومكونات React.",
      bullets: [
        "بيئة لغة موحدة بين العميل والخادم تقلل العبء الذهني على فرق الهندسة.",
        "إدخال/إخراج غير متزامن وغير حاجب قادر على معالجة عشرات الآلاف من الاتصالات المتزامنة.",
        "بنية واجهات قائمة على المكونات تسهّل إعادة الاستخدام والاختبار السريع.",
        "تصيير من جانب الخادم (SSR) وبث متدفق لتحقيق أفضل مؤشرات Core Web Vitals و SEO.",
      ],
      sections: [
        {
          title: "1. لغة برمجة موحدة عبر العميل والخادم",
          paragraphs: [
            "من أبرز مزايا الجمع بين React و Node.js توحيد قاعدة الشيفرة بالكامل تحت JavaScript و TypeScript، مما يلغي التنقل الذهني بين لغات متباينة.",
            "يستطيع مهندسو Full-Stack مشاركة نماذج البيانات ومخططات التحقق وعقود API بسلاسة، مما يقلل أخطاء التكامل بشكل كبير.",
          ],
        },
        {
          title: "2. عمليات إدخال/إخراج غير حاجبة للتزامن العالي",
          paragraphs: [
            "يعمل Node.js على حلقة أحداث تعتمد الإدخال والإخراج غير الحاجب، مما يجعله مثالياً للتطبيقات الحديثة عالية الإنتاجية.",
            "سواء في اتصالات WebSockets الفورية أو التحليلات المتدفقة أو استعلامات قواعد البيانات متعددة المستأجرين، يحقق Node.js تزامناً عالياً باستهلاك ذاكرة منخفض.",
          ],
        },
        {
          title: "3. بنية واجهات معيارية بالمكونات و React 19",
          paragraphs: [
            "يعزز نموذج React التصريحي إعادة الاستخدام والاختبار المعزول، ومع React Server Components (RSC) تتم عمليات التصيير الثقيلة على الخادم.",
            "يحقق هذا التكامل تحميلاً أولياً فائق السرعة ومؤشرات Largest Contentful Paint (LCP) مثالية وتجربة سلسة عبر جميع الأجهزة.",
          ],
        },
      ],
      takeawayTitle: "التوصية المعمارية",
      takeawayText:
        "يمثل التكامل بين React و Node.js الخيار المعياري للفرق الهندسية التي تتطلب سرعة تطوير عالية وزمن استجابة منخفضاً وقابلية صيانة طويلة المدى.",
    },
  },
  "how-cloud-deployment-improves-business-performance": {
    fr: {
      imageCaption:
        "Topologie cloud multi-régions avec clusters de conteneurs automatisés, équilibrage de charge et télémétrie edge.",
      bullets: [
        "Mise à l'échelle élastique dynamique alignant les coûts de calcul sur la demande réelle.",
        "Déploiements blue-green et canari sans interruption de service.",
        "Diffusion mondiale à faible latence via des points de présence CDN en périphérie.",
        "Basculement automatisé, reprise après sinistre et réplication continue garantissant 99,99 % de disponibilité.",
      ],
      sections: [
        {
          title: "Auto-scaling élastique : éliminer le gaspillage d'investissement",
          paragraphs: [
            "L'hébergement sur site traditionnel oblige à dimensionner le matériel pour des pics annuels qui n'arrivent que quelques heures par mois, laissant les ressources inactives le reste du temps.",
            "Les architectures cloud modernes provisionnent et libèrent dynamiquement les nœuds conteneurisés selon le trafic réel, réduisant les coûts tout en absorbant les hausses soudaines.",
          ],
        },
        {
          title: "Déploiement sans interruption et haute disponibilité",
          paragraphs: [
            "Atteindre une disponibilité élevée exige des mécanismes de livraison continue sans coupure utilisateur. Des orchestrateurs comme Kubernetes permettent les déploiements blue-green et canari.",
            "Les nouvelles versions sont vérifiées automatiquement et reçoivent le trafic progressivement, avec retour arrière instantané en cas d'anomalie.",
          ],
        },
        {
          title: "Distribution mondiale à faible latence via les réseaux edge",
          paragraphs: [
            "Servir des utilisateurs internationaux depuis un seul centre de données ajoute une latence qui pénalise la conversion. Les plateformes cloud s'appuient sur des CDN mondiaux et l'edge computing.",
            "Les actifs statiques et réponses API mises en cache sont servis à moins de 30 millisecondes partout dans le monde.",
          ],
        },
      ],
      takeawayTitle: "Directive cloud stratégique",
      takeawayText:
        "Migrer vers le cloud n'est pas un simple transfert de serveurs : c'est une transformation vers des plateformes automatisées et auto-réparatrices qui évoluent au rythme de l'entreprise.",
    },
    es: {
      imageCaption:
        "Topología cloud multirregión con clústeres de contenedores automatizados, balanceo de carga y telemetría edge.",
      bullets: [
        "Escalado elástico dinámico que alinea el gasto de cómputo con la demanda real.",
        "Estrategias de despliegue blue-green y canary sin tiempo de inactividad.",
        "Entrega global de baja latencia mediante puntos de presencia CDN distribuidos.",
        "Conmutación por error automatizada, recuperación ante desastres y replicación continua para un 99,99 % de disponibilidad.",
      ],
      sections: [
        {
          title: "Autoescalado elástico: eliminar el desperdicio de capital",
          paragraphs: [
            "El aprovisionamiento local tradicional obliga a comprar hardware dimensionado para picos anuales que ocurren pocas horas al mes, dejando activos ociosos el resto del tiempo.",
            "Las arquitecturas cloud modernas aprovisionan y liberan nodos en contenedores según el tráfico en tiempo real, reduciendo costes y garantizando capacidad ante picos inesperados.",
          ],
        },
        {
          title: "Despliegue sin interrupciones y alta disponibilidad",
          paragraphs: [
            "Alcanzar alta disponibilidad requiere entrega continua sin afectar al usuario durante las actualizaciones. Plataformas como Kubernetes habilitan despliegues blue-green y canary.",
            "Las nuevas versiones se validan automáticamente y reciben tráfico progresivo, revirtiendo de inmediato si surge cualquier anomalía.",
          ],
        },
        {
          title: "Distribución global de baja latencia mediante redes edge",
          paragraphs: [
            "Atender usuarios internacionales desde un centro de datos único introduce latencia que reduce la conversión. La nube moderna utiliza CDN globales y edge computing.",
            "Los recursos estáticos y cargas de API en caché se ejecutan a menos de 30 milisegundos de cualquier cliente en el mundo.",
          ],
        },
      ],
      takeawayTitle: "Directiva estratégica cloud",
      takeawayText:
        "Migrar a la nube no es mover servidores; es transformar la plataforma hacia sistemas automatizados y autorreparables que escalan al instante.",
    },
    ar: {
      imageCaption:
        "طوبولوجيا سحابية متعددة المناطق مع عناقيد حاويات مؤتمتة وموازنة أحمال وقياس عن بُعد.",
      bullets: [
        "توسع مرن ديناميكي يطابق تكلفة الحوسبة مع الطلب الفعلي في الوقت الحقيقي.",
        "استراتيجيات نشر blue-green و canary بدون توقف تقضي على انقطاعات الصيانة.",
        "تسليم عالمي منخفض الكمون عبر نقاط تواجد CDN موزعة جغرافياً.",
        "تجاوز تلقائي للأعطال وتعافٍ من الكوارث ونسخ مستمر للبيانات يضمن توافراً بنسبة 99.99%.",
      ],
      sections: [
        {
          title: "التوسع التلقائي المرن: القضاء على الهدر الرأسمالي",
          paragraphs: [
            "يفرض توفير الخوادم التقليدي شراء أجهزة باهظة مصممة لذروة حركة سنوية لا تحدث إلا لساعات قليلة، فتبقى الأصول خاملة بقية الوقت.",
            "توفر البنى السحابية الحديثة عقد الحوسبة بالحاويات وتقلصها ديناميكياً حسب ذروة الطلب الفعلي، مما يخفض التكلفة ويضمن السعة عند الارتفاعات المفاجئة.",
          ],
        },
        {
          title: "النشر بدون توقف والتوافر العالي",
          paragraphs: [
            "يتطلب تحقيق توافر فائق آليات تسليم مستمر تمنع انقطاع المستخدمين أثناء التحديثات، حيث تتيح منصات مثل Kubernetes إطلاقات blue-green و canary.",
            "يتم نشر الإصدارات الجديدة والتحقق من صحتها آلياً مع تحويل تدريجي لحركة المرور والعودة الفورية عند أي خلل.",
          ],
        },
        {
          title: "التوزيع العالمي منخفض الكمون عبر الشبكات الطرفية",
          paragraphs: [
            "تقديم الخدمة لمستخدمين دوليين من مركز بيانات مركزي يسبب تأخيراً يضر بالتفاعل والتحويل، لذا تعتمد المنصات السحابية على شبكات CDN والحوسبة الطرفية.",
            "تُنفذ الأصول الثابتة واستجابات API المخزنة مؤقتاً في نقاط تواجد تبعد أقل من 30 مللي ثانية عن أي عميل عالمياً.",
          ],
        },
      ],
      takeawayTitle: "التوجيه السحابي الاستراتيجي",
      takeawayText:
        "الانتقال إلى السحابة ليس مجرد نقل خوادم؛ بل هو تحول مؤسسي نحو منصات مؤتمتة ذاتية التعافي تتوسع فوراً مع نمو الأعمال.",
    },
  },
  "best-practices-for-secure-web-application-development": {
    fr: {
      imageCaption:
        "Périmètre de sécurité applicative Zero-Trust avec rotation cryptographique des jetons et atténuation automatisée des menaces.",
      bullets: [
        "Tests statiques automatisés (SAST) et analyse de la chaîne d'approvisionnement logicielle.",
        "Authentification Zero-Trust utilisant des JWT à durée de vie courte et des cookies HTTP-only SameSite.",
        "Politiques strictes Content Security Policy (CSP) neutralisant les vecteurs XSS.",
        "Chiffrement complet en transit via TLS 1.3 et chiffrement par enveloppe au repos.",
      ],
      sections: [
        {
          title: "1. Sécurité Shift-Left : analyse statique et chaîne d'approvisionnement",
          paragraphs: [
            "Les applications web modernes reposent sur des centaines de dépendances open-source. Intégrer la sécurité dès la revue de pull request permet de détecter les vulnérabilités en amont.",
            "Chaque commit doit passer des contrôles SAST, la détection de secrets et la vérification SBOM avant toute fusion vers les branches de livraison.",
          ],
        },
        {
          title: "2. Identité Zero-Trust et cycle de vie durci des jetons",
          paragraphs: [
            "Ne stockez jamais de jetons persistants dans localStorage ou sessionStorage. Les architectures sécurisées émettent des JWT courts associés à des cookies HTTP-only et SameSite.",
            "La rotation automatique des jetons et la détection d'anomalies empêchent toute exploitation même en cas d'interception.",
          ],
        },
        {
          title: "3. Défense en profondeur : CSP stricte et assainissement des entrées",
          paragraphs: [
            "Toute entrée client doit être considérée comme non fiable. Les requêtes paramétrées et validations ORM strictes éliminent les injections SQL et NoSQL.",
            "L'application d'en-têtes CSP stricts empêche l'exécution de scripts externes non autorisés et neutralise les attaques XSS.",
          ],
        },
      ],
      takeawayTitle: "Philosophie de sécurité fondamentale",
      takeawayText:
        "La sécurité n'est pas un audit final avant la mise en ligne : c'est une pratique architecturale continue intégrée à chaque commit, conteneur et route cloud.",
    },
    es: {
      imageCaption:
        "Perímetro de seguridad aplicativa Zero-Trust con rotación criptográfica de tokens y mitigación automatizada de amenazas.",
      bullets: [
        "Pruebas estáticas automatizadas (SAST) y análisis de dependencias de la cadena de suministro.",
        "Autenticación Zero-Trust con JWT de corta duración y cookies HTTP-only SameSite.",
        "Políticas estrictas Content Security Policy (CSP) que neutralizan vectores XSS.",
        "Cifrado integral en tránsito mediante TLS 1.3 y cifrado envolvente en reposo.",
      ],
      sections: [
        {
          title: "1. Seguridad Shift-Left: escaneo estático y de cadena de suministro",
          paragraphs: [
            "Las aplicaciones web modernas dependen de cientos de paquetes de código abierto. Integrar la seguridad desde la revisión de cada pull request detecta vulnerabilidades de forma temprana.",
            "Cada commit debe superar análisis SAST, escáneres de secretos y verificaciones SBOM antes de fusionarse en ramas de lanzamiento.",
          ],
        },
        {
          title: "2. Identidad Zero-Trust y ciclos de vida endurecidos de tokens",
          paragraphs: [
            "Nunca almacenes tokens persistentes en localStorage o sessionStorage. Las arquitecturas seguras emiten JWT de corta vida junto con cookies HTTP-only y SameSite.",
            "La rotación automática de tokens y la detección de anomalías garantizan que un token interceptado no pueda ser explotado.",
          ],
        },
        {
          title: "3. Defensa en profundidad: CSP estricta y sanitización de entradas",
          paragraphs: [
            "Toda entrada del cliente debe tratarse como no confiable. Las consultas parametrizadas con validación ORM estricta eliminan inyecciones SQL y NoSQL.",
            "Asimismo, exigir cabeceras CSP estrictas impide ejecutar scripts externos no autorizados y neutraliza ataques XSS.",
          ],
        },
      ],
      takeawayTitle: "Filosofía central de seguridad",
      takeawayText:
        "La seguridad no es una auditoría final días antes del lanzamiento; es una práctica arquitectónica continua integrada en cada commit, contenedor y ruta cloud.",
    },
    ar: {
      imageCaption:
        "محيط أمان تطبيقات Zero-Trust مع تدوير مشفر للرموز وتخفيف آلي للتهديدات.",
      bullets: [
        "فحص أمني ثابت آلي (SAST) وتحليل اعتماديات سلسلة الإمداد البرمجية.",
        "مصادقة Zero-Trust باستخدام رموز JWT قصيرة العمر وملفات تعريف HTTP-only SameSite.",
        "سياسات أمان محتوى صارمة (CSP) لتحييد هجمات البرمجة عبر المواقع (XSS).",
        "تشفير شامل أثناء النقل عبر TLS 1.3 وتشفير مغلف للبيانات الساكنة.",
      ],
      sections: [
        {
          title: "1. أمان Shift-Left: الفحص الثابت وسلسلة الإمداد",
          paragraphs: [
            "تعتمد تطبيقات الويب الحديثة على مئات الحزم مفتوحة المصدر، لذا فإن دمج الفحوصات الأمنية مباشرة في مراجعة طلبات الدمج يكشف الثغرات مبكراً.",
            "يجب أن يجتاز كل تعديل فحص SAST وفحص الأسرار وقائمة مكونات البرمجيات (SBOM) قبل دمجه في فروع الإطلاق.",
          ],
        },
        {
          title: "2. هوية Zero-Trust ودورات حياة محصّنة للرموز",
          paragraphs: [
            "لا تخزّن رموز المصادقة الدائمة في localStorage أو sessionStorage أبداً؛ بل تصدر البنى الآمنة رموز JWT قصيرة العمر مقترنة بملفات تعريف HTTP-only و SameSite.",
            "يضمن التدوير التلقائي للرموز واكتشاف الشذوذ عدم إمكانية استغلال أي رمز حتى في حال اعتراضه.",
          ],
        },
        {
          title: "3. الدفاع متعدد الطبقات: سياسات CSP الصارمة وتنقية المدخلات",
          paragraphs: [
            "يجب التعامل مع جميع مدخلات العملاء على أنها غير موثوقة؛ فاستخدام الاستعلامات ذات المعاملات مع طبقات تحقق ORM صارمة يقضي على حقن SQL و NoSQL.",
            "كما يمنع فرض رؤوس CSP صارمة تنفيذ أي نصوص برمجية خارجية غير مصرح بها ويحيّد هجمات XSS.",
          ],
        },
      ],
      takeawayTitle: "فلسفة الأمان الأساسية",
      takeawayText:
        "الأمان ليس تدقيقاً نهائياً قبل الإطلاق بأيام؛ بل هو ممارسة معمارية مستمرة مدمجة في كل التزام برمجي وكل حاوية وكل مسار سحابي.",
    },
  },
  "devops-and-cicd-speeding-up-your-software-delivery": {
    fr: {
      imageCaption:
        "Équipes d'ingénierie agiles collaborant sur des pipelines d'intégration continue et de déploiement automatisé.",
      bullets: [
        "Développement trunk-based évitant les conflits de fusion et la dérive des branches.",
        "Exécution parallèle des tests automatisés réduisant les boucles de retour à quelques minutes.",
        "Infrastructure as Code (IaC) déclarative garantissant la parité staging/production.",
        "Traçabilité distribuée et observabilité en temps réel sur chaque mise en production.",
      ],
      sections: [
        {
          title: "Développement trunk-based plutôt que branches isolées",
          paragraphs: [
            "Les fusions complexes freinent la vélocité. Lorsque des branches divergent pendant des semaines, la réconciliation crée régressions et retards.",
            "Les équipes performantes intègrent de petits commits quotidiens dans la branche principale derrière des feature flags dynamiques.",
          ],
        },
        {
          title: "Pipelines de tests déterministes en exécution parallèle",
          paragraphs: [
            "Un pipeline de 45 minutes décourage l'intégration fréquente. En conteneurisant les suites de tests et en les exécutant en parallèle, le retour descend sous quatre minutes.",
            "Des pipelines rapides offrent une validation immédiate aux développeurs.",
          ],
        },
        {
          title: "Infrastructure as Code (IaC) déclarative",
          paragraphs: [
            "Les configurations manuelles provoquent des écarts critiques entre préproduction et production.",
            "Gérer réseaux, clusters et secrets via Terraform garantit une parité à 100 % entre environnements.",
          ],
        },
      ],
      takeawayTitle: "Point clé d'excellence DevOps",
      takeawayText:
        "Les équipes performantes ne déploient pas plus vite en prenant des raccourcis, mais parce que leurs pipelines CI/CD automatisés éliminent l'erreur humaine.",
    },
    es: {
      imageCaption:
        "Equipos de ingeniería ágiles colaborando en pipelines de integración continua y despliegue automatizado.",
      bullets: [
        "Flujos trunk-based que evitan conflictos de fusión y deriva de ramas largas.",
        "Ejecución paralela de pruebas automatizadas que comprime la retroalimentación a minutos.",
        "Infrastructure as Code (IaC) declarativa que asegura paridad total entre entornos.",
        "Trazabilidad distribuida y observabilidad en tiempo real sobre cada lanzamiento.",
      ],
      sections: [
        {
          title: "Desarrollo trunk-based frente al aislamiento de ramas",
          paragraphs: [
            "Los conflictos de fusión frenan la velocidad de entrega. Cuando las ramas divergen durante semanas, reconciliar cambios genera regresiones.",
            "Los equipos de alto rendimiento integran commits pequeños diarios en la rama principal protegidos por feature toggles dinámicos.",
          ],
        },
        {
          title: "Pipelines de pruebas deterministas con ejecución paralela",
          paragraphs: [
            "Un pipeline de 45 minutos desalienta la integración frecuente. Al ejecutar pruebas unitarias, de integración y seguridad en paralelo, el ciclo baja de cuatro minutos.",
            "La validación inmediata permite corregir defectos mientras el contexto sigue fresco.",
          ],
        },
        {
          title: "Infrastructure as Code (IaC) declarativa",
          paragraphs: [
            "Las configuraciones manuales provocan fallos cuando el código se comporta distinto en staging y producción.",
            "Gestionar redes, clústeres y secretos con Terraform garantiza una paridad del 100 % entre entornos.",
          ],
        },
      ],
      takeawayTitle: "Clave de excelencia DevOps",
      takeawayText:
        "Los equipos de alto rendimiento no despliegan más rápido por tomar atajos, sino porque sus pipelines CI/CD automatizados eliminan el error humano.",
    },
    ar: {
      imageCaption:
        "فرق هندسية مرنة تتعاون على خطوط التكامل المستمر والنشر المؤتمت.",
      bullets: [
        "تطوير قائم على الجذع (Trunk-based) يمنع تعارضات الدمج وانحراف الفروع الطويلة.",
        "تنفيذ متوازٍ للاختبارات الآلية يقلص زمن التغذية الراجعة من ساعات إلى دقائق.",
        "بنية تحتية كشيفرة (IaC) تصريحية تضمن تطابقاً تاماً بين بيئة الاختبار والإنتاج.",
        "تتبع موزع ومراقبة فورية تتابع سلامة كل إطلاق تلقائياً.",
      ],
      sections: [
        {
          title: "التطوير القائم على الجذع بدلاً من عزل الفروع",
          paragraphs: [
            "تبقى تعارضات الدمج أكبر عائق أمام سرعة التسليم؛ فعندما تنفصل الفروع لأسابيع يخلق دمجها أخطاءً وتأخيراً.",
            "تعتمد الفرق عالية الأداء على دمج تغييرات صغيرة يومياً في الفرع الرئيسي خلف مفاتيح ميزات ديناميكية.",
          ],
        },
        {
          title: "خطوط اختبار حتمية بالتنفيذ المتوازي",
          paragraphs: [
            "خط التكامل الذي يستغرق 45 دقيقة يثني المطورين عن الدمج المتكرر؛ وبحاوية الاختبارات وتشغيلها بالتوازي ينخفض الزمن إلى أقل من أربع دقائق.",
            "توفر الخطوط السريعة تحققاً فورياً يتيح إصلاح العيوب فوراً.",
          ],
        },
        {
          title: "البنية التحتية كشيفرة (IaC) التصريحية",
          paragraphs: [
            "تؤدي إعدادات الخوادم اليدوية إلى فشل إنتاجي حين يختلف سلوك الشيفرة بين الاختبار والإنتاج.",
            "إدارة الشبكات والعناقيد والأسرار عبر Terraform تضمن تطابقاً بنسبة 100% بين البيئات.",
          ],
        },
      ],
      takeawayTitle: "خلاصة التميز في DevOps",
      takeawayText:
        "لا تنشر الفرق عالية الأداء بسرعة لأنها تختصر الخطوات، بل لأن خطوط CI/CD المؤتمتة تقضي على الخطأ البشري وتمنح ثقة كاملة في الإطلاق.",
    },
  },
  "common-mistakes-businesses-make-in-it-projects": {
    fr: {
      imageCaption:
        "Table de gouvernance IT stratégique alignant plans d'architecture, jalons et exigences métier.",
      bullets: [
        "Spécifications techniques floues entraînant dérive du périmètre et réécritures coûteuses.",
        "Sous-estimation de la dette technique au profit de MVP précipités.",
        "Sur-ingénierie de microservices complexes avant d'avoir validé le besoin produit.",
        "Traitement de la qualité et de la sécurité comme une phase tardive après développement.",
      ],
      sections: [
        {
          title: "1. Spécifications vagues et dérive du périmètre",
          paragraphs: [
            "La cause la plus fréquente d'échec n'est pas technique, mais l'ambiguïté des spécifications.",
            "Établir des prototypes Figma interactifs, des parcours utilisateurs clairs et des contrats d'API avant de coder évite des refontes coûteuses.",
          ],
        },
        {
          title: "2. Sous-estimer la dette technique face à des délais précipités",
          paragraphs: [
            "Sacrifier la discipline architecturale pour tenir des jalons artificiels génère une dette technique qui consomme jusqu'à 70 % des cycles futurs en corrections.",
            "Investir tôt dans des garde-fous propres accélère durablement la maintenance et la stabilité.",
          ],
        },
        {
          title: "3. Négliger l'observabilité réelle et la télémétrie précoce",
          paragraphs: [
            "Construire en vase clos pendant six mois avant toute mise en main utilisateur est la stratégie la plus risquée.",
            "Livrer tôt de fines tranches fonctionnelles permet de mesurer l'usage réel et d'ajuster la feuille de route sur des preuves concrètes.",
          ],
        },
      ],
      takeawayTitle: "Conclusion consultative",
      takeawayText:
        "La réussite d'un projet logiciel repose sur la clarté, la validation incrémentale et des choix architecturaux disciplinés alignés sur les jalons métier.",
    },
    es: {
      imageCaption:
        "Mesa de gobierno TI estratégico que alinea planos arquitectónicos, hitos y requisitos de negocio.",
      bullets: [
        "Especificaciones técnicas vagas que provocan expansión del alcance y reescrituras costosas.",
        "Subestimar la deuda técnica por acelerar productos mínimos viables sin validar.",
        "Sobreingeniería de microservicios complejos antes de confirmar requisitos de mercado.",
        "Tratar la calidad y la seguridad como una fase posterior al desarrollo.",
      ],
      sections: [
        {
          title: "1. Especificaciones vagas y deriva del alcance",
          paragraphs: [
            "La causa más común de fracaso en proyectos TI no es técnica, sino la ambigüedad en los requisitos.",
            "Definir prototipos en Figma, flujos de usuario y contratos de API antes de programar evita rediseños costosos a mitad del proyecto.",
          ],
        },
        {
          title: "2. Subestimar la deuda técnica por plazos apresurados",
          paragraphs: [
            "Sacrificar la disciplina arquitectónica por cumplir fechas artificiales crea deuda técnica que puede consumir hasta el 70 % del tiempo futuro en regresiones.",
            "Invertir pronto en bases limpias multiplica la velocidad de mantenimiento y estabilidad.",
          ],
        },
        {
          title: "3. Descuidar la observabilidad real y la telemetría temprana",
          paragraphs: [
            "Construir durante seis meses en aislamiento antes de mostrar el producto a usuarios reales es la estrategia de mayor riesgo.",
            "Entregar cortes verticales funcionales tempranos permite medir métricas reales y ajustar el rumbo con evidencia.",
          ],
        },
      ],
      takeawayTitle: "Conclusión de asesoría",
      takeawayText:
        "El éxito en la entrega de software exige claridad, validación incremental y decisiones arquitectónicas disciplinadas alineadas con el negocio.",
    },
    ar: {
      imageCaption:
        "طاولة حوكمة تقنية استراتيجية توائم المخططات المعمارية ومعالم المشروع ومتطلبات الأعمال.",
      bullets: [
        "مواصفات تقنية غامضة تؤدي إلى توسع غير منضبط في النطاق وإعادة كتابة مكلفة.",
        "الاستهانة بالديون التقنية لصالح التسرع في إطلاق منتجات أولية غير مختبرة.",
        "الإفراط في هندسة الخدمات المصغرة المعقدة قبل تثبيت متطلبات المنتج والسوق.",
        "التعامل مع ضمان الجودة والأمان كمرحلة لاحقة بعد اكتمال التطوير.",
      ],
      sections: [
        {
          title: "1. المواصفات التقنية الغامضة وانحراف النطاق",
          paragraphs: [
            "السبب الأكثر شيوعاً لفشل مشاريع تقنية المعلومات ليس ضعفاً تقنياً، بل غموض المواصفات وعدم ترجمتها إلى عقود معمارية واضحة.",
            "إعداد نماذج Figma التفاعلية وخرائط رحلة المستخدم ومواصفات API قبل البرمجة يمنع إعادة التصميم المكلفة.",
          ],
        },
        {
          title: "2. الاستهانة بالديون التقنية لصالح مواعيد متسرعة",
          paragraphs: [
            "التضحية بالانضباط المعماري للوفاء بمواعيد مصطنعة يراكم ديوناً تقنية قد تستهلك حتى 70% من وقت الهندسة المستقبلي في إصلاح التراجعات.",
            "الاستثمار المبكر في ضوابط معمارية نظيفة يحقق عوائد مضاعفة في سرعة الصيانة والاستقرار.",
          ],
        },
        {
          title: "3. إهمال المراقبة الفعلية والقياس المبكر",
          paragraphs: [
            "بناء أنظمة معقدة بمعزل عن المستخدمين لستة أشهر قبل الإطلاق هو الاستراتيجية الأعلى مخاطرة.",
            "إطلاق شرائح وظيفية صغيرة مبكراً يتيح جمع قياسات سلوك حقيقية وتعديل خارطة الطريق بناءً على أدلة ملموسة.",
          ],
        },
      ],
      takeawayTitle: "الخلاصة الاستشارية",
      takeawayText:
        "نجاح تسليم البرمجيات هو انضباط في الوضوح والتحقق التدريجي والاختيارات المعمارية المتوافقة مع معالم الأعمال لتحقيق أعلى عائد على الاستثمار.",
    },
  },
  "staff-augmentation-vs-outsourcing": {
    fr: {
      imageCaption: "Choisir entre renforcement d'équipe intégré et externalisation gérée selon votre leadership technique interne.",
      bullets: [
        "Le renforcement d'équipes intègre des ingénieurs qualifiés directement dans vos sprints, Jira et dépôts GitHub.",
        "L'externalisation transfère l'exécution des jalons à un responsable de livraison externe.",
        "Les deux modèles doivent garantir 100 % de propriété du code source au client.",
        "Les pods hybrides associent un Product Owner interne à une escouade dédiée.",
      ],
      sections: [
        {
          title: "Quand le renforcement d'équipes IT est le meilleur choix",
          paragraphs: [
            "Si vous disposez déjà d'un CTO ou d'un lead technique, le renforcement d'équipes vous permet d'ajouter des profils Full Stack, Java, .NET, Flutter ou AWS sans longs cycles de recrutement.",
            "Les ingénieurs intégrés participent à vos rituels quotidiens et livrent directement dans vos dépôts.",
          ],
        },
        {
          title: "Quand l'externalisation clé en main est préférable",
          paragraphs: [
            "Lorsque le périmètre est bien défini et que vous souhaitez un partenaire gérant la planification, la QA et l'architecture de bout en bout, la livraison gérée réduit la charge de coordination.",
          ],
        },
      ],
      takeawayTitle: "Règle de décision",
      takeawayText: "Choisissez le renforcement d'équipes pour garder le contrôle technique quotidien ; choisissez l'externalisation lorsque vous déléguez la livraison de bout en bout.",
    },
    es: {
      imageCaption: "Cómo elegir entre ampliación de equipos integrada y outsourcing gestionado según tu liderazgo técnico interno.",
      bullets: [
        "La ampliación de equipos integra ingenieros evaluados directamente en tus sprints, Jira y repositorios GitHub.",
        "El outsourcing gestionado transfiere la ejecución de hitos a un líder de entrega externo.",
        "Ambos modelos deben garantizar el 100 % de propiedad intelectual del código para el cliente.",
        "Los pods híbridos combinan un Product Owner interno con una escuadra de ingeniería dedicada.",
      ],
      sections: [
        {
          title: "Cuándo encaja mejor la ampliación de equipos",
          paragraphs: [
            "Si ya cuentas con un CTO o tech lead que define la arquitectura, ampliar tu equipo con perfiles Full Stack, Java, .NET, Flutter o AWS evita procesos de contratación locales de seis meses.",
          ],
        },
        {
          title: "Cuándo tiene más sentido el outsourcing llave en mano",
          paragraphs: [
            "Si tienes un alcance bien definido y buscas un socio que lidere planificación, QA y arquitectura de principio a fin, la entrega gestionada reduce la sobrecarga de coordinación.",
          ],
        },
      ],
      takeawayTitle: "Regla de decisión",
      takeawayText: "Elige ampliación de equipos para mantener control técnico diario; elige entrega gestionada para delegar hitos de principio a fin.",
    },
    ar: {
      imageCaption: "الاختيار بين تعزيز الفرق المدمجة والإسناد الخارجي المُدار وفق القيادة الهندسية الداخلية.",
      bullets: [
        "يدمج تعزيز الكوادر مهندسين مختبرين مباشرة داخل سباقات العمل ومستودعات GitHub الخاصة بك.",
        "ينقل الإسناد المُدار تنفيذ المراحل إلى قائد تسليم خارجي عند غياب القيادة التقنية الداخلية.",
        "يجب أن يضمن كلا النموذجين ملكية العميل الكاملة للشيفرة البرمجية بنسبة 100%.",
        "الفرق الهجينة تجمع مالك منتج داخلي مع فريق هندسي متفرغ.",
      ],
      sections: [
        {
          title: "متى يكون تعزيز الكوادر التقنية هو الخيار الأقوى",
          paragraphs: [
            "إذا كان لديك بالفعل مدير تقني أو قائد هندسي يحدد التوجه المعماري، يتيح لك تعزيز الكوادر إضافة مهندسي Full Stack أو Java أو .NET أو Flutter أو AWS دون دورات توظيف طويلة.",
          ],
        },
        {
          title: "متى يكون التسليم المتكامل أكثر ملاءمة",
          paragraphs: [
            "عند وجود نطاق منتج محدد بوضوح ورغبة في شريك يتولى التخطيط وضمان الجودة والبنية المعمارية من البداية للنهاية، يقلل التسليم المُدار عبء التنسيق.",
          ],
        },
      ],
      takeawayTitle: "قاعدة القرار",
      takeawayText: "اختر تعزيز الكوادر للتحكم اليومي المباشر، واختر التسليم المُدار عندما تريد شريكاً يدير المعالم بالكامل.",
    },
  },
  "cost-of-hiring-developers-india": {
    fr: {
      imageCaption: "Comparer le coût total de possession entre profils intermédiaires, seniors et leads.",
      bullets: [
        "Évaluez le coût mensuel total plutôt que le tarif horaire affiché seul.",
        "Des ingénieurs seniors solides réduisent les reprises coûteuses.",
        "Les créneaux de chevauchement horaire maintiennent une vélocité élevée.",
      ],
      sections: [
        {
          title: "Comprendre les niveaux tarifaires selon l'expérience",
          paragraphs: [
            "Les tarifs varient selon l'ancienneté et la stack technique (React/Node.js, Java, .NET, Flutter, AWS DevOps).",
          ],
        },
      ],
      takeawayTitle: "Principe budgétaire",
      takeawayText: "Mesurez le coût par fonctionnalité livrée et maintenable, pas uniquement le tarif horaire.",
    },
    es: {
      imageCaption: "Comparativa de coste total de propiedad entre perfiles semi-senior, senior y tech lead.",
      bullets: [
        "Evalúa el coste mensual total incluyendo incorporación y soporte de retención.",
        "Ingenieros senior con buen diseño de sistemas evitan retrabajos costosos.",
        "Las franjas de solapamiento horario mantienen alta velocidad de entrega.",
      ],
      sections: [
        {
          title: "Niveles tarifarios por rol y experiencia",
          paragraphs: [
            "Las tarifas varían según experiencia y stack (React/Node.js, Java, .NET, Flutter, AWS DevOps).",
          ],
        },
      ],
      takeawayTitle: "Principio presupuestario",
      takeawayText: "Mide el coste por funcionalidad entregada y mantenible, no solo el precio por hora.",
    },
    ar: {
      imageCaption: "مقارنة التكلفة الإجمالية للملكية بين المطورين المتوسطين والخبراء والقادة التقنيين.",
      bullets: [
        "قيّم التكلفة الشهرية الشاملة بما فيها الإعداد وضمانات الاستبدال بدلاً من السعر الساعي فقط.",
        "المهندسون الخبراء في تصميم الأنظمة يوفرون تكلفة إعادة العمل.",
        "ساعات العمل المتداخلة مع الولايات المتحدة والإمارات وسنغافورة وأوروبا تحافظ على سرعة الإنجاز.",
      ],
      sections: [
        {
          title: "فهم مستويات الأسعار حسب الدور والخبرة",
          paragraphs: [
            "تختلف التكلفة حسب مستوى الخبرة والتقنيات مثل React/Node.js و Java و .NET و Flutter و AWS DevOps.",
          ],
        },
      ],
      takeawayTitle: "مبدأ الميزانية",
      takeawayText: "قس التكلفة الهندسية بكل ميزة منجزة وقابلة للصيانة وليس بالساعة فقط.",
    },
  },
  "amadeus-vs-galileo": {
    fr: {
      imageCaption: "Comparer les flux Amadeus REST/SOAP et Travelport Galileo XML/JSON.",
      bullets: [
        "Choisissez selon les accords IATA ou consolidateurs de votre marché.",
        "Les deux GDS exigent revalidation tarifaire, gestion des files PNR et certification.",
        "Associez GDS, LCC et NDC derrière une couche de recherche unifiée.",
      ],
      sections: [
        {
          title: "Présence régionale et adéquation commerciale",
          paragraphs: [
            "Au Moyen-Orient, en Europe et en APAC, le choix dépend souvent des Office ID / PCC et des commissions compagnies.",
          ],
        },
      ],
      takeawayTitle: "Conseil d'architecture",
      takeawayText: "Concevez un schéma interne agnostique au fournisseur pour intégrer Amadeus, Galileo ou NDC sans réécrire l'interface.",
    },
    es: {
      imageCaption: "Comparativa entre flujos Amadeus REST/SOAP y Travelport Galileo XML/JSON.",
      bullets: [
        "La elección suele depender de acuerdos comerciales IATA o consolidadores locales.",
        "Ambos GDS exigen revalidación de tarifas, colas PNR y certificación antes de producción.",
        "Las agencias modernas combinan GDS con agregadores LCC y NDC en una búsqueda unificada.",
      ],
      sections: [
        {
          title: "Fuerza regional y encaje comercial",
          paragraphs: [
            "Antes de fijar la arquitectura, confirma derechos de emisión y reglas BSP/ARC con tu representante GDS.",
          ],
        },
      ],
      takeawayTitle: "Consejo de arquitectura",
      takeawayText: "Diseña un esquema interno agnóstico al proveedor para añadir Amadeus, Galileo o NDC sin reescribir la UI.",
    },
    ar: {
      imageCaption: "مقارنة تدفقات Amadeus REST/SOAP و Travelport Galileo XML/JSON لبوابات السفر.",
      bullets: [
        "تختار معظم الوكالات Amadeus أو Galileo بناءً على اتفاقيات IATA ومزودي التذاكر في منطقتها.",
        "يتطلب كلا النظامين إعادة التحقق من السعر وإدارة قوائم الانتظار والاعتماد الرسمي.",
        "البوابات الحديثة تجمع بين GDS ومزودي LCC و NDC خلف محرك بحث موحد.",
      ],
      sections: [
        {
          title: "القوة الإقليمية والمواءمة التجارية",
          paragraphs: [
            "في الشرق الأوسط وأوروبا وأفريقيا، تعتمد الوكالات على معرفات PCC أو Office ID حسب هياكل العمولات وشركات الطيران.",
          ],
        },
      ],
      takeawayTitle: "نصيحة معمارية",
      takeawayText: "صمّم نموذج حجز داخلياً مستقلاً عن المزود بحيث يسهل إضافة Amadeus أو Galileo أو NDC لاحقاً.",
    },
  },
  "gds-integration-checklist": {
    fr: {
      imageCaption: "Jalons complets d'intégration GDS des identifiants sandbox à la certification.",
      bullets: [
        "Validez votre PCC / Office ID et droits de billetterie dès le premier sprint.",
        "Séparez la création PNR de la capture paiement avec clés d'idempotence.",
        "Testez annulations, remboursements et files de modification avant mise en ligne.",
      ],
      sections: [
        {
          title: "Pourquoi les portails voyage prennent du retard",
          paragraphs: [
            "Les blocages surviennent surtout lors de la re-tarification, gestion des expirations de paiement et ratios look-to-book.",
          ],
        },
      ],
      takeawayTitle: "Préparation au lancement",
      takeawayText: "Traitez la certification GDS et les flux de remboursement dès le premier jour d'ingénierie.",
    },
    es: {
      imageCaption: "Hitos completos de integración GDS desde entorno sandbox hasta certificación en producción.",
      bullets: [
        "Confirma PCC / Office ID y permisos de emisión antes del primer sprint.",
        "Separa creación de PNR y cobro con claves de idempotencia.",
        "Prueba cancelaciones, reembolsos y colas de cambio de horario.",
      ],
      sections: [
        {
          title: "Por qué se retrasan los lanzamientos de portales",
          paragraphs: [
            "La mayoría de los retrasos aparecen en la revalidación de precios, reembolsos y cumplimiento de ratio look-to-book.",
          ],
        },
      ],
      takeawayTitle: "Preparación de lanzamiento",
      takeawayText: "Trata la certificación GDS, reembolsos y monitoreo de colas como requisitos de ingeniería desde el día uno.",
    },
    ar: {
      imageCaption: "مراحل تكامل GDS من بيانات الاختبار حتى الاعتماد الرسمي والإطلاق.",
      bullets: [
        "تأكد من معرف PCC وصلاحيات الإصدار وبيانات الاختبار قبل بدء التطوير.",
        "افصل إنشاء سجل PNR عن تحصيل الدفع باستخدام مفاتيح منع التكرار.",
        "اختبر الإلغاء والاسترداد وتعديلات الجداول أثناء مرحلة الاعتماد.",
      ],
      sections: [
        {
          title: "لماذا تتأخر بوابات السفر قبيل الإطلاق",
          paragraphs: [
            "تحدث معظم التأخيرات أثناء إعادة تسعير الرحلات واسترداد المدفوعات الفاشلة والتزام نسب البحث إلى الحجز.",
          ],
        },
      ],
      takeawayTitle: "الجاهزية للإطلاق",
      takeawayText: "تعامل مع اعتماد GDS ومسارات الاسترداد ومراقبة القوائم كمتطلبات هندسية منذ اليوم الأول.",
    },
  },
  "how-flight-booking-engines-work": {
    fr: {
      imageCaption: "Cycle d'une requête dans un moteur de réservation multi-fournisseurs.",
      bullets: [
        "La recherche parallèle interroge GDS, LCC et NDC simultanément.",
        "Le moteur applique marges, remises et conversions de devises.",
        "L'orchestration sécurise paiement, création PNR et émission e-ticket.",
      ],
      sections: [
        {
          title: "De l'agrégation de recherche à la revalidation",
          paragraphs: [
            "Un moteur performant normalise bagages et tarifs en moins de deux secondes puis revalide le prix avant paiement.",
          ],
        },
      ],
      takeawayTitle: "Principe fondamental",
      takeawayText: "Un moteur de réservation fiable est une machine à états atomique garantissant la cohérence paiement-PNR-billet.",
    },
    es: {
      imageCaption: "Ciclo de vida de una solicitud en un motor moderno multifuente.",
      bullets: [
        "Búsqueda paralela en proveedores GDS, LCC y NDC eliminando duplicados.",
        "Motor de precios para márgenes de agencia, descuentos y divisas.",
        "Orquestación segura de cobro, creación de PNR y emisión de billetes.",
      ],
      sections: [
        {
          title: "De la búsqueda paralela a la revalidación",
          paragraphs: [
            "Un motor rápido consulta proveedores en paralelo en menos de dos segundos y revalida la tarifa en vivo antes del pago.",
          ],
        },
      ],
      takeawayTitle: "Principio básico",
      takeawayText: "Un motor de reservas fiable es una máquina de estados atómica entre pago, PNR y emisión.",
    },
    ar: {
      imageCaption: "دورة حياة الطلب داخل محرك حجز طيران حديث متعدد المصادر.",
      bullets: [
        "توزيع البحث بالتوازي على مزودي GDS و LCC و NDC مع إزالة الرحلات المكررة.",
        "تطبيق قواعد الهوامش والخصومات وتحويل العملات بدقة عبر محرك التسعير.",
        "حماية تحصيل الدفع وإنشاء PNR وإصدار التذاكر الإلكترونية والقيود المحاسبية.",
      ],
      sections: [
        {
          title: "من البحث المتوازي إلى إعادة التحقق الفوري",
          paragraphs: [
            "يستعلم محرك الحجز السريع من عدة مزودين بالتوازي ويوحد قواعد الأمتعة في أقل من ثانيتين مع التحقق الحي من السعر قبل الدفع.",
          ],
        },
      ],
      takeawayTitle: "المبدأ الأساسي",
      takeawayText: "محرك الحجز الموثوق هو آلة حالات ذرية لا تسمح بنجاح الدفع دون حالة PNR وإصدار واضحة.",
    },
  },
  "towing-dispatch-efficiency": {
    fr: {
      imageCaption: "Carte flotte en temps réel, sélection d'unités et preuve mobile d'intervention.",
      bullets: [
        "Filtrez les dépanneuses par capacité et proximité GPS en un coup d'œil.",
        "Envoyez coordonnées et notes de danger directement sur l'app chauffeur.",
        "Les liens ETA par SMS réduisent les appels clients entrants.",
      ],
      sections: [
        {
          title: "Supprimer les échanges téléphoniques entre dispatch et chauffeurs",
          paragraphs: [
            "Le logiciel moderne envoie des fiches d'intervention structurées directement sur le mobile du chauffeur.",
          ],
        },
      ],
      takeawayTitle: "Gain opérationnel",
      takeawayText: "Relier le dispatch GPS à une app chauffeur hors ligne accélère chaque intervention avec preuve photo horodatée.",
    },
    es: {
      imageCaption: "Mapa de flota en vivo, asignación por capacidad y prueba móvil de servicio.",
      bullets: [
        "Filtra grúas por tipo de plataforma, tonelaje y cercanía GPS.",
        "Envía coordenadas exactas y notas de riesgo directo a la app del operador.",
        "Enlaces SMS con ETA reducen llamadas entrantes de seguimiento.",
      ],
      sections: [
        {
          title: "Eliminar llamadas repetitivas entre despacho y conductores",
          paragraphs: [
            "El software de despacho moderno envía órdenes estructuradas directamente al teléfono del conductor.",
          ],
        },
      ],
      takeawayTitle: "Ventaja operativa",
      takeawayText: "Conectar el despacho GPS en vivo con una app offline acelera cada servicio con respaldo fotográfico.",
    },
    ar: {
      imageCaption: "خريطة الأسطول الحية ومطابقة الشاحنات وتطبيق السائق لتوثيق الخدمة.",
      bullets: [
        "تصفية الشاحنات حسب نوع السطحة والحمولة والقرب الجغرافي عبر GPS.",
        "إرسال الإحداثيات وملاحظات السلامة مباشرة إلى تطبيق السائق.",
        "روابط SMS للوقت المتوقع للوصول تقلل المكالمات الواردة من العملاء.",
      ],
      sections: [
        {
          title: "إنهاء التأخير الهاتفي بين غرفة التوجيه والسائقين",
          paragraphs: [
            "يدفع برنامج الإرسال الحديث بيانات البلاغ المهيكلة مباشرة إلى هاتف السائق دون أخطاء في العنوان.",
          ],
        },
      ],
      takeawayTitle: "مكسب تشغيلي",
      takeawayText: "ربط التوجيه المباشر بالخريطة مع تطبيق يعمل دون إنترنت يسرّع كل عملية سحب ويحفظ الأدلة المصورة.",
    },
  },
  "ppe-detection-accuracy": {
    fr: {
      imageCaption: "Angles de caméra, zones d'exclusion et temporisation d'alertes pour la détection EPI.",
      bullets: [
        "La hauteur, l'angle et le contre-jour comptent plus que les mégapixels.",
        "Le lissage temporel multi-images supprime les faux positifs.",
        "L'inférence locale garde les flux RTSP dans votre réseau interne.",
      ],
      sections: [
        {
          title: "Obtenir une détection fiable sur vos caméras existantes",
          paragraphs: [
            "L'audit des points d'accès et quais de chargement garantit la visibilité des casques et gilets avant calibration.",
          ],
        },
      ],
      takeawayTitle: "Réalité terrain",
      takeawayText: "Une détection EPI fiable combine inférence multi-images, filtrage intelligent des alertes et respect de la vie privée.",
    },
    es: {
      imageCaption: "Ángulos de cámara, zonas de exclusión y ventanas de alerta para detección de EPP.",
      bullets: [
        "La altura, ángulo y contraluz importan más que los megapíxeles.",
        "La confirmación multifotograma elimina falsas alarmas puntuales.",
        "La inferencia local en borde mantiene el vídeo RTSP dentro de tu red.",
      ],
      sections: [
        {
          title: "Lograr detección fiable sobre CCTV existente",
          paragraphs: [
            "Auditar accesos y zonas de carga garantiza visibilidad clara de cascos, chalecos y guantes antes de calibrar.",
          ],
        },
      ],
      takeawayTitle: "Realidad de campo",
      takeawayText: "Un sistema confiable equilibra precisión multifotograma, control de fatiga de alertas y privacidad.",
    },
    ar: {
      imageCaption: "تصميم زوايا الكاميرات ومناطق الاستثناء وتهدئة التنبيهات لاكتشاف معدات السلامة.",
      bullets: [
        "ارتفاع الكاميرا وزاويتها والإضاءة أهم من مجرد عدد الميجابكسل.",
        "التأكيد عبر عدة إطارات متتالية يزيل الإنذارات الكاذبة اللحظية.",
        "المعالجة الطرفية المحلية تُبقي بث RTSP داخل شبكة المنشأة.",
      ],
      sections: [
        {
          title: "تحقيق دقة موثوقة على كاميرات المراقبة الحالية",
          paragraphs: [
            "فحص بوابات الدخول ومناطق التحميل يضمن وضوح الخوذات والسترات والقفازات قبل ضبط عتبات النموذج.",
          ],
        },
      ],
      takeawayTitle: "واقع الميدان",
      takeawayText: "برامج اكتشاف السلامة الموثوقة توازن بين الدقة عبر إطارات متعددة وتقليل إرهاق التنبيهات وخصوصية العمال.",
    },
  },
  "ehs-software-buying-guide": {
    fr: {
      imageCaption: "Évaluer l'ergonomie mobile, le mode hors ligne et le suivi CAPA d'un logiciel HSE.",
      bullets: [
        "Vérifiez que la saisie d'incident mobile prend moins de 60 secondes.",
        "Exigez un mode hors ligne complet pour les zones sans réseau.",
        "Suivez responsables, délais et preuves photo de clôture CAPA.",
      ],
      sections: [
        {
          title: "Pourquoi les portails HSE classiques restent inutilisés",
          paragraphs: [
            "Les outils pensés uniquement pour le bureau freinent la remontée terrain.",
          ],
        },
      ],
      takeawayTitle: "Liste d'évaluation",
      takeawayText: "Choisissez une plateforme HSE que vos équipes terrain utiliseront réellement chaque jour.",
    },
    es: {
      imageCaption: "Evaluar usabilidad móvil, soporte sin conexión y trazabilidad CAPA en software EHS.",
      bullets: [
        "Comprueba que reportar un incidente móvil tome menos de 60 segundos.",
        "Verifica funcionamiento offline en sótanos, obras remotas o plantas blindadas.",
        "Asegura responsables, plazos y cierre fotográfico en cada acción CAPA.",
      ],
      sections: [
        {
          title: "Por qué los portales EHS tradicionales quedan sin uso",
          paragraphs: [
            "Las herramientas rígidas de escritorio fallan cuando los supervisores no pueden registrar hallazgos en campo al instante.",
          ],
        },
      ],
      takeawayTitle: "Lista de compra",
      takeawayText: "Elige software EHS que tus operarios y supervisores realmente usen a diario.",
    },
    ar: {
      imageCaption: "تقييم سهولة التطبيق المحمول والعمل دون إنترنت ومتابعة إغلاق CAPA في برامج السلامة.",
      bullets: [
        "اختبر سرعة الإبلاغ عبر الجوال — إذا تجاوز 60 ثانية ينخفض استخدامه في الموقع.",
        "تحقق من العمل دون إنترنت في الأقبية والمواقع النائية والمنشآت.",
        "تأكد من تتبع المسؤولين والمواعيد النهائية وإثبات الإغلاق بالصور.",
      ],
      sections: [
        {
          title: "لماذا تبقى أنظمة السلامة التقليدية مهجورة",
          paragraphs: [
            "الأدوات المكتبية المعقدة تفشل عندما يعجز المشرفون في الميدان عن تسجيل الملاحظات بسرعة.",
          ],
        },
      ],
      takeawayTitle: "قائمة المشتري",
      takeawayText: "اختر برنامج سلامة يستخدمه مشغلو المصنع والمشرفون فعلياً كل يوم.",
    },
  },
  "construction-material-wastage": {
    fr: {
      imageCaption: "Suivi des demandes, transferts entre chantiers et sorties par code BOQ.",
      bullets: [
        "Vérifiez les surplus du dépôt central avant d'émettre un nouveau bon de commande.",
        "Exigez une réception mobile avec photo à l'entrée du chantier.",
        "Rattachez chaque sortie à un poste BOQ et au sous-traitant destinataire.",
      ],
      sections: [
        {
          title: "Où se produisent les fuites budgétaires matériaux",
          paragraphs: [
            "Les transferts non enregistrés et achats d'urgence grignotent discrètement les marges.",
          ],
        },
      ],
      takeawayTitle: "Maîtrise des marges",
      takeawayText: "La visibilité entre dépôts, camions et magasins de chantier protège les marges en temps réel.",
    },
    es: {
      imageCaption: "Control de requisiciones, traslados de almacén y salidas por partida BOQ en obra.",
      bullets: [
        "Revisa excedentes en patio central u obras vecinas antes de aprobar compras.",
        "Exige verificación móvil con foto en puerta para cada recepción (GRN).",
        "Vincula cada entrega a un código BOQ y subcontratista.",
      ],
      sections: [
        {
          title: "Dónde se fuga el presupuesto de materiales",
          paragraphs: [
            "Los traslados sin registro, compras urgentes y salidas sin trazabilidad erosionan el margen del proyecto.",
          ],
        },
      ],
      takeawayTitle: "Control de margen",
      takeawayText: "La visibilidad entre patios, camiones y almaceneros convierte el control de materiales en ahorro vivo.",
    },
    ar: {
      imageCaption: "تتبع الطلبات والتحويلات بين المستودع والمواقع وصرف المواد حسب بنود BOQ.",
      bullets: [
        "تحقق من فائض الساحة المركزية والمواقع المجاورة قبل اعتماد طلبات شراء جديدة.",
        "اشترط توثيق الاستلام الميداني بالصور عند بوابات الموقع.",
        "اربط كل عملية صرف ببند تكلفة ومقاول باطن محدد.",
      ],
      sections: [
        {
          title: "أين يتسرب ميزانية مواد البناء",
          paragraphs: [
            "التحويلات غير المسجلة والمشتريات الطارئة تلتهم هوامش ربح المشروع بصمت.",
          ],
        },
      ],
      takeawayTitle: "حماية الهامش",
      takeawayText: "الرؤية اللحظية عبر المستودعات والشاحنات وأمناء المخازن تحول مراقبة المواد إلى حماية فورية للميزانية.",
    },
  },
  "bom-material-planning": {
    fr: {
      imageCaption: "Relier les besoins BOM multi-niveaux aux emplacements de stock et délais fournisseurs.",
      bullets: [
        "Éclatez automatiquement les nomenclatures multi-niveaux sur le stock réel.",
        "Conservez la traçabilité des lots de la réception jusqu'à l'ordre de fabrication.",
        "Synchronisez les écritures propres avec SAP, Tally ou votre ERP.",
      ],
      sections: [
        {
          title: "Pourquoi Excel casse en cours de production",
          paragraphs: [
            "Le temps de réconcilier un tableur, les lignes d'atelier ont déjà consommé les lots.",
          ],
        },
      ],
      takeawayTitle: "Préparation industrielle",
      takeawayText: "La préparation BOM en direct et la lecture code-barres évitent les arrêts de ligne.",
    },
    es: {
      imageCaption: "Conexión de demanda BOM multinivel con stock por ubicación y plazos de proveedor.",
      bullets: [
        "Explosiona listas BOM multinivel frente a inventario en vivo y órdenes abiertas.",
        "Preserva trazabilidad por lote desde recepción hasta kitting de planta.",
        "Sincroniza movimientos limpios con SAP, Tally o tu ERP actual.",
      ],
      sections: [
        {
          title: "Por qué las hojas de cálculo fallan en turno de producción",
          paragraphs: [
            "Para cuando concilias un Excel, las líneas de planta ya movieron materiales y generaron discrepancias.",
          ],
        },
      ],
      takeawayTitle: "Madurez fabril",
      takeawayText: "El kitting BOM en tiempo real y recepción por código de barras evitan paros inesperados de línea.",
    },
    ar: {
      imageCaption: "ربط طلبات قوائم المواد متعددة المستويات بالمخزون الفعلي ومهل التوريد.",
      bullets: [
        "تفكيك قوائم BOM متعددة المستويات تلقائياً مقابل أرصدة المخازن وأوامر الشراء.",
        "حفظ تتبع الدفعات والتشغيلات من بوابة الاستلام حتى خط الإنتاج.",
        "مزامنة القيود والمخزون بسلاسة مع SAP أو Tally أو أنظمة ERP.",
      ],
      sections: [
        {
          title: "لماذا تنهار جداول Excel أثناء نوبات الإنتاج",
          paragraphs: [
            "بحلول وقت مطابقة ملف Excel، تكون خطوط الإنتاج وبوابات الاستلام قد حركت المخزون بالفعل.",
          ],
        },
      ],
      takeawayTitle: "جاهزية المصنع",
      takeawayText: "تجهيز BOM الفوري والاستلام بالباركود يمنعان توقفات الخط المفاجئة دون تضخيم رأس المال العامل.",
    },
  },
  "private-llm-vs-public-ai": {
    fr: {
      imageCaption: "Comparer outils IA publics et architectures LLM privées sur VPC ou sur site.",
      bullets: [
        "Les chats publics manquent de contrôle d'accès par document et de journaux d'audit.",
        "Un LLM privé tourne dans votre VPC sans aucune réutilisation pour l'entraînement.",
        "Le RAG synchronisé aux droits applique vos ACL SharePoint/Drive à chaque requête.",
      ],
      sections: [
        {
          title: "Le risque caché du copier-coller vers l'IA publique",
          paragraphs: [
            "Coller des contrats ou du code source dans des outils grand public expose vos actifs critiques.",
          ],
        },
      ],
      takeawayTitle: "Standard d'entreprise",
      takeawayText: "Passez des prompts publics non contrôlés à des LLM privés respectant vos droits et citations sources.",
    },
    es: {
      imageCaption: "Comparativa entre IA pública y arquitecturas LLM privadas en VPC u on-premise.",
      bullets: [
        "Los chats públicos carecen de control de acceso por documento y trazabilidad centralizada.",
        "Los LLM privados se despliegan en tu VPC o servidor propio sin retención externa.",
        "El RAG con permisos aplica listas ACL en cada consulta.",
      ],
      sections: [
        {
          title: "El riesgo oculto de copiar y pegar en IA pública",
          paragraphs: [
            "Cuando se pegan contratos o código fuente en herramientas abiertas se pierde visibilidad sobre dónde viajan los datos.",
          ],
        },
      ],
      takeawayTitle: "Estándar empresarial",
      takeawayText: "Pasa de consultas públicas sin control a LLM privados con permisos, citas verificadas y auditoría.",
    },
    ar: {
      imageCaption: "مقارنة أدوات الذكاء الاصطناعي العامة مع بنية النماذج الخاصة داخل VPC أو الخوادم المحلية.",
      bullets: [
        "تفتقر الدردشات العامة إلى التحكم بالصلاحيات على مستوى المستند وسجلات التدقيق المركزية.",
        "تعمل النماذج الخاصة داخل شبكة VPC أو خوادمك دون أي استخدام لبياناتك في التدريب.",
        "يطبق بحث RAG المعتمد على الصلاحيات ضوابط الوصول في كل استعلام.",
      ],
      sections: [
        {
          title: "الخطر الخفي لنسخ البيانات إلى الأدوات العامة",
          paragraphs: [
            "لصق العقود أو الشيفرات البرمجية في أدوات عامة يفقد المؤسسة الرؤية والتحكم في مسار بياناتها السرية.",
          ],
        },
      ],
      takeawayTitle: "معيار المؤسسات",
      takeawayText: "انتقل من المحادثات العامة غير المراقبة إلى نماذج لغوية خاصة بضوابط وصول واستشهادات دقيقة.",
    },
  },
  "flutter-vs-react-native-vs-native": {
    fr: {
      imageCaption: "Évaluer le moteur Impeller de Flutter, React Native JSI et le développement natif.",
      bullets: [
        "Flutter compile en code ARM natif avec rendu Impeller fluide sur iOS et Android.",
        "React Native convient aux équipes déjà centrées sur React/TypeScript web.",
        "Le natif Swift/Kotlin reste idéal pour l'AR ou l'audio/vidéo bas niveau.",
      ],
      sections: [
        {
          title: "Quand Flutter l'emporte sur vitesse et homogénéité",
          paragraphs: [
            "Pour les apps métier, portails voyage et fintech, Flutter offre 60/120fps depuis une base Dart unique.",
          ],
        },
      ],
      takeawayTitle: "Recommandation technique",
      takeawayText: "Choisissez Flutter pour livrer rapidement des apps iOS et Android cohérentes sans sacrifier le hors ligne.",
    },
    es: {
      imageCaption: "Evaluación del motor Impeller de Flutter, React Native JSI y nativo puro.",
      bullets: [
        "Flutter compila a código ARM nativo con renderizado consistente en iOS y Android.",
        "React Native encaja en equipos fuertemente invertidos en TypeScript y React web.",
        "Swift/Kotlin nativo destaca en RA especializada o audio/vídeo de bajo nivel.",
      ],
      sections: [
        {
          title: "Cuándo gana Flutter en velocidad y consistencia",
          paragraphs: [
            "Para apps de campo B2B, viajes y salud, Flutter ofrece 60/120fps fluidos desde un solo código Dart.",
          ],
        },
      ],
      takeawayTitle: "Recomendación de stack",
      takeawayText: "Elige Flutter cuando quieras un equipo entregando iOS y Android rápidos y consistentes desde una sola base.",
    },
    ar: {
      imageCaption: "تقييم محرك Impeller في Flutter و React Native JSI والتطوير الأصيل.",
      bullets: [
        "يترجم Flutter الشيفرة إلى ARM أصلي مع أداء رسم متناسق على iOS و Android.",
        "يناسب React Native الفرق المعتمدة بكثافة على TypeScript و React للويب.",
        "يبقى Swift/Kotlin مثالياً لتطبيقات الواقع المعزز أو معالجة الصوت والفيديو منخفضة المستوى.",
      ],
      sections: [
        {
          title: "متى يتفوق Flutter في السرعة والتناسق",
          paragraphs: [
            "لتطبيقات الميدان للشركات وبوابات السفر والصحة، يقدم Flutter أداء 60/120 إطاراً من قاعدة شيفرة Dart واحدة.",
          ],
        },
      ],
      takeawayTitle: "توصية التقنية",
      takeawayText: "اختر Flutter عندما تريد فريقاً واحداً يطلق تطبيقات iOS و Android سريعة ومتطابقة دون التنازل عن العمل دون إنترنت.",
    },
  },
};
