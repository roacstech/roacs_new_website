import type { Locale } from "@/lib/i18n";

export interface LocalizedBlogBody {
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
    callout?: string;
  }[];
  keyTakeaways: string[];
}

type BodyMap = Record<string, Record<Exclude<Locale, "en">, LocalizedBlogBody>>;

export const BLOG_ARTICLES_BODY: BodyMap = {
  "private-enterprise-rag-copilot-architecture": {
    fr: {
      sections: [
        {
          heading: "Pourquoi le découpage naïf échoue en entreprise",
          paragraphs: [
            "Découper des documents techniques en blocs fixes de 500 caractères brise les tableaux, sépare les titres de leurs paragraphes et détruit le contexte. Un système RAG fiable s'appuie sur un découpage structurel respectant les sections, tableaux et métadonnées.",
          ],
          bullets: [
            "Préserver la hiérarchie des titres et les en-têtes de tableaux dans chaque bloc",
            "Associer recherche vectorielle sémantique et recherche lexicale BM25",
            "Filtrer chaque requête selon les droits RBAC avant d'injecter le contexte au LLM",
          ],
        },
        {
          heading: "Contrôle d'accès au niveau des données",
          paragraphs: [
            "Demander au LLM dans un prompt d'ignorer les documents confidentiels n'est jamais suffisant. L'identité et les groupes de l'utilisateur doivent filtrer la base vectorielle avant la génération.",
          ],
          callout:
            "Règle d'or : si un utilisateur n'a pas le droit de lire un document dans SharePoint ou Drive, ce document ne doit jamais entrer dans la fenêtre de contexte du modèle.",
        },
      ],
      keyTakeaways: [
        "Privilégiez le découpage structurel par sections plutôt que la taille fixe.",
        "Appliquez le filtrage RBAC directement dans la requête de recherche vectorielle.",
        "Exigez des citations vérifiables pointant vers la page et le paragraphe source.",
      ],
    },
    es: {
      sections: [
        {
          heading: "Por qué falla el chunking ingenuo en empresas",
          paragraphs: [
            "Dividir documentos técnicos en bloques fijos de 500 caracteres rompe tablas, separa títulos de su contenido y destruye el contexto. Un sistema RAG confiable usa división estructural que conserva secciones y metadatos.",
          ],
          bullets: [
            "Conservar jerarquía de títulos y encabezados de tabla en cada fragmento",
            "Combinar búsqueda vectorial semántica con búsqueda léxica BM25",
            "Filtrar cada consulta por permisos RBAC antes de enviar contexto al LLM",
          ],
        },
        {
          heading: "Control de acceso en la capa de datos",
          paragraphs: [
            "Pedirle al modelo en un prompt que ignore documentos confidenciales nunca es suficiente. La identidad del usuario debe filtrar el índice vectorial antes de generar la respuesta.",
          ],
          callout:
            "Regla clave: si un usuario no tiene permiso para leer un archivo en origen, ese fragmento jamás debe entrar en la ventana de contexto.",
        },
      ],
      keyTakeaways: [
        "Use chunking estructural por secciones en lugar de tamaños fijos.",
        "Aplique filtros RBAC directamente en la consulta vectorial.",
        "Exija citas verificables que enlacen a la página y párrafo exactos.",
      ],
    },
    ar: {
      sections: [
        {
          heading: "لماذا يفشل التقطيع العشوائي للنصوص في المؤسسات",
          paragraphs: [
            "تقسيم المستندات التقنية إلى أجزاء ثابتة من 500 حرف يكسر الجداول ويفصل العناوين عن فقراتها ويدمر السياق. تعتمد أنظمة RAG الموثوقة على التقطيع الهيكلي الذي يحفظ الأقسام والجداول والبيانات الوصفية.",
          ],
          bullets: [
            "الحفاظ على تسلسل العناوين ورؤوس الجداول داخل كل مقطع",
            "الدمج بين البحث الدلالي بالمتجهات والبحث النصي BM25",
            "تصفية كل استعلام بصلاحيات RBAC قبل تمرير السياق إلى النموذج",
          ],
        },
        {
          heading: "ضوابط الوصول على مستوى البيانات",
          paragraphs: [
            "الطلب من النموذج اللغوي تجاهل الملفات السرية عبر التعليمات النصية غير كافٍ أبداً. يجب تطبيق صلاحيات المستخدم ومجموعاته مباشرة على قاعدة المتجهات قبل توليد الإجابة.",
          ],
          callout:
            "قاعدة أساسية: إذا لم يكن للمستخدم صلاحية قراءة مستند في مصدره الأصلي، فيجب ألا يدخل ذلك المستند أبداً في نافذة سياق النموذج.",
        },
      ],
      keyTakeaways: [
        "اعتمد التقطيع الهيكلي حسب الأقسام بدلاً من الأحجام الثابتة.",
        "طبّق تصفية الصلاحيات RBAC مباشرة في استعلام قاعدة المتجهات.",
        "الزم النظام بعرض مصادر موثقة تشير إلى الصفحة والفقرة الأصلية.",
      ],
    },
  },

  "real-time-ai-ppe-detection-at-the-edge": {
    fr: {
      sections: [
        {
          heading: "Inférence locale vs streaming cloud",
          paragraphs: [
            "Envoyer des dizaines de flux HD en continu vers le cloud sature la bande passante du site et s'effondre à la moindre coupure réseau. L'inférence Edge quantifiée (TensorRT / INT8) maintient la latence sous 45 ms en local.",
          ],
          bullets: [
            "Dimensionner la mémoire GPU selon le nombre de flux RTSP simultanés",
            "Mettre en tampon de courts clips locaux avant d'envoyer les alertes",
            "Surveiller automatiquement la santé des caméras et l'obstruction des lentilles",
          ],
        },
        {
          heading: "Réduire la fatigue des alertes",
          paragraphs: [
            "Le lissage temporel sur plusieurs images et les délais de refroidissement par personne évitent les faux positifs et garantissent la confiance des équipes sécurité.",
          ],
        },
      ],
      keyTakeaways: [
        "Exécutez l'inférence vidéo sur site pour rester sous 45 ms.",
        "Utilisez le lissage temporel pour éliminer les fausses alertes.",
        "N'envoyez vers le cloud que les événements vérifiés et horodatés.",
      ],
    },
    es: {
      sections: [
        {
          heading: "Inferencia en el borde vs. streaming en la nube",
          paragraphs: [
            "Transmitir decenas de cámaras HD a la nube satura el enlace de planta y falla ante cortes de red. La inferencia local cuantizada (TensorRT / INT8) mantiene la latencia por debajo de 45 ms.",
          ],
          bullets: [
            "Dimensionar memoria GPU según flujos RTSP y tamaño de lote",
            "Almacenar clips breves localmente antes de subir alertas",
            "Monitorear salud de cámaras y obstrucción de lentes automáticamente",
          ],
        },
        {
          heading: "Reducir la fatiga de alertas",
          paragraphs: [
            "El suavizado temporal entre varios cuadros y las zonas restringidas independientes evitan falsas alarmas y ganan la confianza de los supervisores.",
          ],
        },
      ],
      keyTakeaways: [
        "Ejecute la inferencia de video en el borde por debajo de 45 ms.",
        "Aplique suavizado temporal para eliminar falsos positivos.",
        "Envíe a la nube solo eventos verificados con marca de tiempo.",
      ],
    },
    ar: {
      sections: [
        {
          heading: "المعالجة المحلية على الحافة مقابل البث السحابي",
          paragraphs: [
            "بث عشرات الكاميرات عالية الدقة باستمرار إلى السحابة يستهلك شبكة المصنع ويتوقف عند انقطاع الإنترنت. تضمن المعالجة المحلية (TensorRT / INT8) زمن استجابة أقل من 45 مللي ثانية.",
          ],
          bullets: [
            "تحديد سعة ذاكرة GPU بناءً على عدد تدفقات RTSP المتزامنة",
            "حفظ مقاطع قصيرة محلياً قبل رفع أدلة التنبيهات",
            "مراقبة حالة الكاميرات وتشويش العدسات تلقائياً",
          ],
        },
        {
          heading: "تقليل إجهاد التنبيهات الكاذبة",
          paragraphs: [
            "يساعد التنعيم الزمني عبر عدة إطارات متتالية وفصل مناطق الخطر على تقليل الإنذارات الخاطئة وكسب ثقة مشرفي السلامة.",
          ],
        },
      ],
      keyTakeaways: [
        "شغّل نماذج الرؤية محلياً على الحافة لتحقيق استجابة أقل من 45 مللي ثانية.",
        "استخدم التنعيم الزمني لمنع التنبيهات الكاذبة.",
        "ارفع إلى السحابة الأحداث الموثقة فقط.",
      ],
    },
  },

  "production-cicd-pipeline-kubernetes-github-actions": {
    fr: {
      sections: [
        {
          heading: "Construire une fois, promouvoir par digest",
          paragraphs: [
            "Recompiler des images Docker par environnement introduit des dérives subtiles. Compilez, testez, scannez et signez votre conteneur une seule fois sur main, puis promouvez le même digest SHA-256 vers staging et production.",
          ],
          bullets: [
            "Épingler les images de base par digest et exécuter Trivy/Grype en CI",
            "Utiliser la fédération OIDC entre GitHub Actions et votre cloud sans secrets statiques",
            "Publier automatiquement les artefacts SBOM pour chaque tag de production",
          ],
        },
        {
          heading: "Migrations de base de données sans coupure",
          paragraphs: [
            "Les pods Kubernetes basculent facilement, mais une migration SQL destructive peut casser les anciens pods actifs. Appliquez le schéma Expand-and-Contract en deux étapes rétrocompatibles.",
          ],
        },
      ],
      keyTakeaways: [
        "Construisez l'image une seule fois et promouvez le même digest immuable.",
        "Découplez toujours les migrations SQL rétrocompatibles du déploiement applicatif.",
        "Liez les sondes de disponibilité et rollbacks Canary aux SLO d'erreur.",
      ],
    },
    es: {
      sections: [
        {
          heading: "Construir una vez, promover por digest",
          paragraphs: [
            "Reconstruir imágenes Docker por entorno genera desvíos sutiles. Compile, pruebe, escanee y firme el contenedor una sola vez en main, y promueva el mismo digest SHA-256 entre staging y producción.",
          ],
          bullets: [
            "Fijar imágenes base por digest y ejecutar escaneos Trivy/Grype en CI",
            "Usar federación OIDC entre GitHub Actions y su nube sin secretos estáticos",
            "Publicar artefactos SBOM automáticamente en cada etiqueta de lanzamiento",
          ],
        },
        {
          heading: "Migraciones de base de datos sin caídas",
          paragraphs: [
            "Los pods de Kubernetes rotan sin problemas, pero un cambio SQL destructivo rompe pods antiguos activos. Aplique el patrón Expand-and-Contract compatible hacia atrás.",
          ],
        },
      ],
      keyTakeaways: [
        "Construya la imagen una vez y promueva exactamente el mismo digest.",
        "Desacople migraciones compatibles hacia atrás del despliegue de la app.",
        "Vincule sondas y rollbacks Canary directamente a sus SLOs de error.",
      ],
    },
    ar: {
      sections: [
        {
          heading: "ابنِ الصورة مرة واحدة وعمّمها بالبصمة الرقمية",
          paragraphs: [
            "إعادة بناء صور Docker لكل بيئة تسبب تبايناً غير متوقع في الاعتماديات. قم بالبناء والاختبار والفحص والتوقيع مرة واحدة عند الدمج في main، ثم عمّم نفس بصمة SHA-256 عبر بيئات الاختبار والإنتاج.",
          ],
          bullets: [
            "تثبيت الصور الأساسية ببصمتها وتشغيل فحوصات الثغرات Trivy/Grype في CI",
            "استخدام ربط OIDC بين GitHub Actions ومزود السحابة دون مفاتيح ثابتة",
            "إصدار حزم SBOM تلقائياً مع كل وسم إطلاق إنتاجي",
          ],
        },
        {
          heading: "ترحيل قواعد البيانات دون توقف",
          paragraphs: [
            "تتحدث حاويات Kubernetes بسلاسة، لكن التعديلات المدمرة في SQL قد تعطل النسخ القديمة قيد التشغيل. استخدم نمط التوسع ثم التقليص المتوافق مع الإصدارات السابقة.",
          ],
        },
      ],
      keyTakeaways: [
        "ابنِ صورة الحاوية مرة واحدة وعمّم نفس البصمة الثابتة عبر البيئات.",
        "افصل دائماً ترحيل قواعد البيانات المتوافق عن خطوات إطلاق التطبيق.",
        "اربط فحوصات الجاهزية والتراجع التلقائي بمؤشرات الأخطاء SLOs.",
      ],
    },
  },

  "multi-tenant-saas-database-patterns": {
    fr: {
      sections: [
        {
          heading: "Schéma partagé avec Row-Level Security",
          paragraphs: [
            "Pour la majorité des SaaS B2B, un schéma partagé avec PostgreSQL Row-Level Security (RLS) offre le meilleur équilibre entre isolation stricte, pooling de connexions efficace et migrations simples.",
          ],
          bullets: [
            "Injecter tenant_id dans chaque session via variable locale de transaction",
            "Utiliser PgBouncer en mode transaction pour supporter des milliers de locataires",
            "Réserver les schémas dédiés aux grands comptes exigeant une isolation physique",
          ],
        },
      ],
      keyTakeaways: [
        "Le schéma partagé + PostgreSQL RLS reste idéal jusqu'à des milliers de clients.",
        "Toujours indexer tenant_id en première colonne des index composites.",
        "Testez l'isolation inter-locataires automatiquement dans votre suite CI.",
      ],
    },
    es: {
      sections: [
        {
          heading: "Esquema compartido con Row-Level Security",
          paragraphs: [
            "Para la mayoría de productos SaaS B2B, un esquema compartido con PostgreSQL Row-Level Security (RLS) logra el mejor equilibrio entre aislamiento estricto, pooling eficiente y migraciones simples.",
          ],
          bullets: [
            "Establecer tenant_id por transacción mediante variable local de sesión",
            "Usar PgBouncer en modo transacción para escalar conexiones",
            "Reservar esquemas dedicados solo para cuentas enterprise reguladas",
          ],
        },
      ],
      keyTakeaways: [
        "Esquema compartido + PostgreSQL RLS escala con limpieza a miles de clientes.",
        "Indexe siempre tenant_id al inicio de sus índices compuestos.",
        "Valide el aislamiento entre inquilinos en sus pruebas automáticas.",
      ],
    },
    ar: {
      sections: [
        {
          heading: "المخطط المشترك مع أمان مستوى الصفوف RLS",
          paragraphs: [
            "لمعظم منصات SaaS للشركات، يوفر المخطط المشترك مع ميزة Row-Level Security (RLS) في PostgreSQL أفضل توازن بين العزل الصارم وكفاءة الاتصالات وسهولة الترحيل.",
          ],
          bullets: [
            "تمرير معرف المستأجر tenant_id داخل كل معاملة عبر متغير جلسة محلي",
            "استخدام PgBouncer في وضع المعاملات لدعم آلاف المستأجرين",
            "تخصيص مخططات منفصلة فقط لعملاء المؤسسات ذوي المتطلبات التنظيمية الخاصة",
          ],
        },
      ],
      keyTakeaways: [
        "المخطط المشترك مع PostgreSQL RLS مثالي لمعظم تطبيقات SaaS.",
        "ضع tenant_id دائماً في مقدمة الفهارس المركبة.",
        "اختبر عزل البيانات بين العملاء آلياً في اختبارات CI.",
      ],
    },
  },

  "zero-trust-owasp-checklist-nextjs": {
    fr: {
      sections: [
        {
          heading: "Sécuriser les Server Actions et routes API",
          paragraphs: [
            "Les Server Actions Next.js sont des endpoints HTTP publics : chaque action doit vérifier la session, valider le schéma d'entrée avec Zod et contrôler les permissions RBAC côté serveur.",
          ],
          bullets: [
            "Valider toutes les entrées avec des schémas stricts avant accès base",
            "Configurer des cookies HttpOnly, Secure et SameSite=Lax",
            "Appliquer des en-têtes CSP, HSTS et X-Frame-Options stricts",
          ],
        },
      ],
      keyTakeaways: [
        "Traitez chaque Server Action comme une route API publique.",
        "Ne faites jamais confiance aux champs cachés ou IDs envoyés par le client.",
        "Automatisez les audits de dépendances et en-têtes de sécurité en CI.",
      ],
    },
    es: {
      sections: [
        {
          heading: "Endurecer Server Actions y rutas API",
          paragraphs: [
            "Las Server Actions de Next.js son endpoints HTTP públicos: cada acción debe verificar la sesión, validar entradas con Zod y comprobar permisos RBAC en el servidor.",
          ],
          bullets: [
            "Validar cada entrada con esquemas estrictos antes de consultar datos",
            "Configurar cookies HttpOnly, Secure y SameSite=Lax",
            "Aplicar cabeceras CSP, HSTS y X-Frame-Options",
          ],
        },
      ],
      keyTakeaways: [
        "Trate cada Server Action como un endpoint público más.",
        "Nunca confíe en IDs o campos ocultos provenientes del cliente.",
        "Automatice el escaneo de dependencias y cabeceras en CI.",
      ],
    },
    ar: {
      sections: [
        {
          heading: "تحصين إجراءات الخادم Server Actions ومسارات API",
          paragraphs: [
            "إجراءات الخادم في Next.js هي نقاط HTTP عامة؛ لذا يجب أن يتحقق كل إجراء من الجلسة، ويفحص المدخلات عبر Zod، ويتأكد من صلاحيات RBAC على الخادم.",
          ],
          bullets: [
            "التحقق من كافة المدخلات بمخططات صارمة قبل الوصول لقاعدة البيانات",
            "تفعيل خصائص HttpOnly و Secure و SameSite=Lax لملفات الجلسات",
            "تطبيق رؤوس الأمان CSP و HSTS و X-Frame-Options",
          ],
        },
      ],
      keyTakeaways: [
        "تعامل مع كل Server Action كمسار API عام يتطلب تحققاً كاملاً.",
        "لا تثق أبداً بالمعرّفات أو الحقول المخفية القادمة من المتصفح.",
        "أتمت فحص الثغرات ورؤوس الأمان داخل خطوط CI.",
      ],
    },
  },

  "modernizing-citizen-portals-e-governance": {
    fr: {
      sections: [
        {
          heading: "Accessibilité, identité numérique et traçabilité",
          paragraphs: [
            "Les portails publics doivent rester rapides sur appareils modestes, conformes WCAG AA, connectés aux fournisseurs d'identité nationaux (OIDC/SAML) et dotés de journaux d'audit immuables.",
          ],
          bullets: [
            "Formulaires progressifs avec sauvegarde automatique et suivi de dossier",
            "Prise en charge multilingue et RTL native dès la conception",
            "Journaux d'audit horodatés pour chaque validation administrative",
          ],
        },
      ],
      keyTakeaways: [
        "Concevez d'abord pour l'accessibilité WCAG AA et les réseaux lents.",
        "Unifiez l'authentification citoyenne via OIDC/SAML.",
        "Tracez chaque action administrative pour garantir la transparence.",
      ],
    },
    es: {
      sections: [
        {
          heading: "Accesibilidad, identidad digital y trazabilidad",
          paragraphs: [
            "Los portales públicos deben funcionar con fluidez en dispositivos modestos, cumplir WCAG AA, integrarse con identidad digital nacional (OIDC/SAML) y registrar auditorías inmutables.",
          ],
          bullets: [
            "Trámites por pasos con guardado automático y seguimiento de folio",
            "Soporte multilingüe y RTL nativo desde el diseño",
            "Registros auditables con marca de tiempo para cada aprobación",
          ],
        },
      ],
      keyTakeaways: [
        "Priorice accesibilidad WCAG AA y rendimiento en redes lentas.",
        "Centralice la identidad ciudadana mediante OIDC/SAML.",
        "Mantenga trazabilidad completa en cada trámite.",
      ],
    },
    ar: {
      sections: [
        {
          heading: "إتاحة الوصول والهوية الرقمية وسجلات التدقيق",
          paragraphs: [
            "يجب أن تعمل بوابات الخدمات الحكومية بسلاسة على الأجهزة المتوسطة، وأن تلتزم بمعايير WCAG AA، وتتكامل مع الهوية الرقمية الوطنية (OIDC/SAML) مع سجلات تدقيق غير قابلة للتعديل.",
          ],
          bullets: [
            "نماذج إلكترونية متدرجة مع حفظ تلقائي وتتبع حالة الطلب",
            "دعم أصيل لتعدد اللغات واتجاه RTL منذ التصميم",
            "سجلات تدقيق موثقة بالتوقيت لكل إجراء واعتماد إداري",
          ],
        },
      ],
      keyTakeaways: [
        "صمّم وفق معايير WCAG AA والأداء السريع على الشبكات الضعيفة.",
        "وحّد تسجيل دخول المواطنين عبر بروتوكولات OIDC/SAML.",
        "وثّق كل معاملة إدارية لضمان الشفافية والحوكمة.",
      ],
    },
  },

  "real-time-fleet-supply-chain-dashboards-iot": {
    fr: {
      sections: [
        {
          heading: "Du capteur IoT au tableau de bord fluide",
          paragraphs: [
            "Afficher des milliers de positions GPS et alertes capteurs en direct exige d'agréger les flux côté serveur (WebSockets / MQTT) et de limiter le re-rendu côté interface.",
          ],
          bullets: [
            "Regrouper les mises à jour télémétriques par fenêtres de 500 ms",
            "Conserver les alertes critiques en priorité (température, retard, géofencing)",
            "Archiver les séries temporelles pour l'analyse prédictive",
          ],
        },
      ],
      keyTakeaways: [
        "Agrégez la télémétrie côté serveur avant de la diffuser au navigateur.",
        "Mettez en avant les anomalies plutôt que le bruit brut des capteurs.",
        "Archivez les historiques pour entraîner vos modèles de prévision.",
      ],
    },
    es: {
      sections: [
        {
          heading: "Del sensor IoT al panel operativo fluido",
          paragraphs: [
            "Mostrar miles de posiciones GPS y alertas en vivo requiere agrupar flujos en servidor (WebSockets / MQTT) y evitar re-renderizados innecesarios en la interfaz.",
          ],
          bullets: [
            "Agrupar actualizaciones de telemetría en ventanas de 500 ms",
            "Priorizar alertas críticas de temperatura, retraso o geocercas",
            "Almacenar series temporales para analítica predictiva",
          ],
        },
      ],
      keyTakeaways: [
        "Agregue la telemetría en servidor antes de enviarla al navegador.",
        "Destaque anomalías accionables en lugar de ruido crudo.",
        "Conserve históricos para entrenar modelos de pronóstico.",
      ],
    },
    ar: {
      sections: [
        {
          heading: "من مستشعرات IoT إلى لوحة متابعة سلسة",
          paragraphs: [
            "عرض آلاف المواقع الجغرافية وتنبيهات المستشعرات لحظياً يتطلب تجميع البيانات على الخادم (WebSockets / MQTT) وتقليل إعادة تصيير الواجهة.",
          ],
          bullets: [
            "تجميع تحديثات القياس عن بُعد في نوافذ زمنية كل 500 مللي ثانية",
            "إبراز التنبيهات الحرجة مثل الحرارة والتأخير وتجاوز النطاق الجغرافي",
            "أرشفة السلاسل الزمنية لدعم التحليلات التنبؤية",
          ],
        },
      ],
      keyTakeaways: [
        "جمّع بيانات المستشعرات على الخادم قبل بثها للمتصفح.",
        "أبرز التنبيهات القابلة للتنفيذ بدلاً من ضجيج القراءات الخام.",
        "احتفظ بالسجلات التاريخية لتغذية نماذج التنبؤ.",
      ],
    },
  },
};
