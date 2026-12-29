export interface StaffingFaq {
  question: string;
  answer: string;
}

export interface StaffingProfileSample {
  title: string;
  experience: string;
  coreStack: string[];
  highlights: string;
}

export interface StaffingPageConfig {
  slug: string;
  path: string;
  eyebrow: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  lead: string;
  ctaLabel: string;
  keywords: string[];
  stackKicker?: string;
  stackTitle: string;
  stackGroups: { group: string; items: string[] }[];
  stepsKicker?: string;
  stepsTitle?: string;
  screeningSteps: { step: string; title: string; detail: string }[];
  engagementKicker?: string;
  engagementTitle?: string;
  engagementModels: { title: string; bestFor: string; detail: string }[];
  profilesKicker?: string;
  profilesTitle?: string;
  sampleProfiles: StaffingProfileSample[];
  faqs: StaffingFaq[];
  relatedTitle?: string;
  relatedLinks: { label: string; href: string; type: string }[];
  schemaType?: "Service" | "SoftwareApplication";
  schemaCategory?: string;
  dir?: "ltr" | "rtl";
  lang?: string;
  secondaryCtaLabel?: string;
  homeBreadcrumbLabel?: string;
  isFlutterService?: boolean;
  flutterSections?: {
    whenFlutterFits: { title: string; desc: string }[];
    architecturePillars: { title: string; desc: string }[];
  };
}

const SHARED_SCREENING_STEPS = [
  {
    step: "01",
    title: "Technical Architecture & Coding Review",
    detail:
      "Every candidate completes practical system design and live code review with Roacs senior engineers—no generic multiple-choice screening.",
  },
  {
    step: "02",
    title: "Production Readiness & Security Hygiene",
    detail:
      "We verify Git workflow discipline, automated testing habits, API error handling, and secure credential practices on real workloads.",
  },
  {
    step: "03",
    title: "Timezone Overlap & Communication Fit",
    detail:
      "Engineers are matched to your collaboration hours across USA, Canada, UAE, Singapore, Malaysia, Africa, or async LatAm workflows.",
  },
  {
    step: "04",
    title: "Fast Onboarding & Replacement Guarantee",
    detail:
      "Start with vetted profiles within days, backed by NDA/IP assignment and replacement support if project needs shift.",
  },
];

const SHARED_ENGAGEMENT_MODELS = [
  {
    title: "Individual Dedicated Engineer",
    bestFor: "Teams needing 1–3 specialists embedded in daily standups",
    detail:
      "Works directly inside your Slack, Jira, and Git repositories on a monthly allocation with full overlap hours.",
  },
  {
    title: "Managed Engineering Pod",
    bestFor: "Product roadmaps needing frontend, backend, QA & DevOps together",
    detail:
      "A cross-functional squad led by a technical lead delivering sprint milestones with Roacs delivery governance.",
  },
  {
    title: "Scale-Up / Long-Term Extension",
    bestFor: "Growing enterprises expanding capacity without local hiring delays",
    detail:
      "Predictable long-term engineering capacity with transparent billing, IP protection, and seamless knowledge retention.",
  },
];

export const STAFF_AUGMENTATION_HUB: StaffingPageConfig = {
  slug: "staff-augmentation",
  path: "/services/staff-augmentation",
  eyebrow: "Dedicated Engineering Teams",
  seoTitle: "IT Staff Augmentation Services India | Roacs Corporation",
  metaDescription:
    "IT staff augmentation services in India: vetted full stack, Java, .NET, Flutter and AWS engineers, fast onboarding, timezone overlap and replacement support.",
  h1: "IT Staff Augmentation Services in India",
  lead: "Extend your engineering team with vetted Full Stack, Java, .NET, Flutter, and AWS developers from India—with real timezone overlap, full IP ownership, and rapid onboarding.",
  ctaLabel: "Hire Dedicated Developers",
  keywords: [
    "IT staff augmentation services India",
    "hire dedicated developers India",
    "dedicated development team India",
    "software developer staff augmentation",
  ],
  stackTitle: "Core Engineering Roles Available",
  stackGroups: [
    {
      group: "Application & Web Engineering",
      items: ["TypeScript & Next.js", "React & Node.js", "PostgreSQL & Redis", "GraphQL & REST APIs"],
    },
    {
      group: "Enterprise Backend Systems",
      items: ["Java & Spring Boot", ".NET & ASP.NET Core", "Microservices & Kafka", "SQL Server & Oracle"],
    },
    {
      group: "Mobile & Cross-Platform",
      items: ["Flutter & Dart", "Riverpod & Bloc", "iOS & Android Release", "Offline-First Sync"],
    },
    {
      group: "Cloud & DevOps",
      items: ["AWS Architecture", "Terraform & OpenTofu", "Docker & Kubernetes", "CI/CD & Observability"],
    },
  ],
  screeningSteps: SHARED_SCREENING_STEPS,
  engagementModels: SHARED_ENGAGEMENT_MODELS,
  sampleProfiles: [
    {
      title: "Senior Full Stack Engineer",
      experience: "6+ Years Production Experience",
      coreStack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "AWS"],
      highlights: "Built multi-tenant B2B portals, Stripe billing, and high-throughput API gateways.",
    },
    {
      title: "Lead Java & Spring Boot Architect",
      experience: "8+ Years Enterprise Experience",
      coreStack: ["Java 21", "Spring Boot", "Kafka", "Kubernetes", "PostgreSQL"],
      highlights: "Led core banking/ERP API modernization and event-driven microservice cutovers.",
    },
    {
      title: "Senior Flutter Mobile Developer",
      experience: "5+ Years Mobile Experience",
      coreStack: ["Flutter", "Dart", "Bloc/Riverpod", "SQLite", "Firebase"],
      highlights: "Shipped cross-platform iOS/Android field apps with offline sync, maps, and payments.",
    },
  ],
  faqs: [
    {
      question: "How is Roacs IT staff augmentation different from traditional body shopping?",
      answer:
        "Traditional body shopping places unvetted resumes with minimal oversight. Roacs pre-vets engineers through senior architectural reviews, provides ongoing engineering support, ensures real timezone overlap, and includes replacement protection.",
    },
    {
      question: "How quickly can dedicated developers from India onboard into our team?",
      answer:
        "We typically share vetted, role-matched profiles within 3–5 business days and complete onboarding into your repositories, Jira, and communication channels within 1–2 weeks.",
    },
    {
      question: "What timezone overlap do you provide for USA, UAE, Singapore, and LatAm?",
      answer:
        "Our Coimbatore engineering hub overlaps 4–6 hours daily with US/Canada morning windows, full business hours with UAE/GCC, Singapore/Malaysia, and East/South Africa, and structured async + overlap handoffs for Mexico and Chile.",
    },
    {
      question: "Who owns the code, IP, and security access?",
      answer:
        "Your company retains 100% ownership of all source code and intellectual property under signed NDA and MSA agreements. Engineers work directly inside your Git repositories and access-controlled environments.",
    },
  ],
  relatedLinks: [
    { type: "Role", label: "Hire Full Stack Developers India", href: "/services/hire-full-stack-developers" },
    { type: "Role", label: "Hire Java Developers India", href: "/services/hire-java-developers" },
    { type: "Role", label: "Hire .NET Developers India", href: "/services/hire-dotnet-developers" },
    { type: "Role", label: "Hire AWS Engineers India", href: "/services/hire-aws-engineers" },
    { type: "Role", label: "Hire Flutter Developers India", href: "/services/hire-flutter-developers" },
    { type: "Service", label: "Custom Software Development", href: "/services/custom-software-development" },
  ],
};

export const STAFF_ROLE_PAGES: Record<string, StaffingPageConfig> = {
  "hire-full-stack-developers": {
    slug: "hire-full-stack-developers",
    path: "/services/hire-full-stack-developers",
    eyebrow: "Dedicated Full Stack Engineers",
    seoTitle: "Hire Full Stack Developers India | Roacs Corporation",
    metaDescription:
      "Hire dedicated full stack developers in India skilled in modern frontend, backend APIs, databases and cloud deployment, with fast, managed onboarding.",
    h1: "Hire Full Stack Developers in India",
    lead: "Dedicated TypeScript, React, Next.js, Node.js, and Python full stack engineers who ship end-to-end features—from responsive UI to relational databases and cloud CI/CD.",
    ctaLabel: "Get Developer Profiles",
    keywords: [
      "hire full stack developers India",
      "dedicated full stack developers",
      "remote full stack developers for hire",
      "full stack developer staff augmentation",
    ],
    stackTitle: "Full Stack Technology Matrix",
    stackGroups: [
      {
        group: "Frontend & UI Systems",
        items: ["React 19 & Next.js", "TypeScript", "Tailwind & Design Systems", "Accessible WCAG UI"],
      },
      {
        group: "Backend & APIs",
        items: ["Node.js & NestJS", "Python & FastAPI", "REST, GraphQL & WebSockets", "OAuth2 / RBAC Auth"],
      },
      {
        group: "Data & Persistence",
        items: ["PostgreSQL & Prisma", "MySQL & SQL Tuning", "MongoDB & Redis", "Queue & Worker Jobs"],
      },
      {
        group: "Cloud & Quality",
        items: ["Docker & GitHub Actions", "AWS / Vercel Deployments", "Playwright & Vitest", "OpenTelemetry Logging"],
      },
    ],
    screeningSteps: SHARED_SCREENING_STEPS,
    engagementModels: SHARED_ENGAGEMENT_MODELS,
    sampleProfiles: [
      {
        title: "Senior Next.js & Node.js Engineer",
        experience: "6+ Years Experience",
        coreStack: ["Next.js App Router", "TypeScript", "PostgreSQL", "Docker", "AWS"],
        highlights: "Architected SaaS customer portals, SSR SEO optimization, and Stripe subscription billing.",
      },
      {
        title: "Full Stack Python & React Developer",
        experience: "5+ Years Experience",
        coreStack: ["React", "FastAPI", "PostgreSQL", "Redis", "Playwright"],
        highlights: "Delivered internal operations dashboards, RAG integrations, and automated E2E test suites.",
      },
    ],
    faqs: [
      {
        question: "What seniority levels of full stack developers can we hire?",
        answer:
          "We provide Mid-Level (3–5 years), Senior (5–8 years), and Lead/Principal (8+ years) full stack engineers depending on whether you need feature velocity or architectural ownership.",
      },
      {
        question: "Do your full stack developers write automated tests and handle deployments?",
        answer:
          "Yes. Every vetted full stack developer is tested on unit/integration coverage, database migrations, and CI/CD container workflows—not only UI components.",
      },
      {
        question: "Can we interview engineers directly before onboarding?",
        answer:
          "Yes. You review anonymized capability profiles and run live technical/team-fit interviews with every shortlisted engineer before confirming.",
      },
      {
        question: "Can we scale from 1 developer to a full pod later?",
        answer:
          "Yes. Many clients start with one senior full stack engineer and add QA, DevOps, or mobile engineers seamlessly as product scope expands.",
      },
    ],
    relatedLinks: [
      { type: "Pillar", label: "IT Staff Augmentation Services India", href: "/services/staff-augmentation" },
      { type: "Role", label: "Hire Java Developers India", href: "/services/hire-java-developers" },
      { type: "Role", label: "Hire .NET Developers India", href: "/services/hire-dotnet-developers" },
      { type: "Service", label: "Web Application Development", href: "/services/web-development" },
    ],
  },
  "hire-java-developers": {
    slug: "hire-java-developers",
    path: "/services/hire-java-developers",
    eyebrow: "Dedicated Java & Spring Boot Engineers",
    seoTitle: "Hire Java Developers India | Roacs Corporation",
    metaDescription:
      "Hire dedicated Java and Spring Boot developers in India for enterprise APIs, microservices and modernisation, vetted and ready to onboard quickly.",
    h1: "Hire Java Developers in India",
    lead: "Vetted Java 17/21, Spring Boot, microservices, and enterprise database engineers ready to modernize core APIs and build high-throughput backend systems.",
    ctaLabel: "Get Java Developer Profiles",
    keywords: [
      "hire Java developers India",
      "dedicated Java developers",
      "Java Spring Boot developers for hire",
      "Java developer staff augmentation",
    ],
    stackTitle: "Java & Backend Ecosystem",
    stackGroups: [
      {
        group: "Core Java & Frameworks",
        items: ["Java 17 / 21 LTS", "Spring Boot 3 & Spring Security", "Hibernate / JPA", "Maven & Gradle"],
      },
      {
        group: "Distributed Systems",
        items: ["REST & gRPC Services", "Apache Kafka & RabbitMQ", "Resilience4j & Circuit Breakers", "OAuth2 / Keycloak"],
      },
      {
        group: "Databases & Caching",
        items: ["PostgreSQL & Oracle", "SQL Query Optimization", "Redis Distributed Cache", "Flyway / Liquibase"],
      },
      {
        group: "Testing & Containers",
        items: ["JUnit 5 & Mockito", "Testcontainers", "Docker & Kubernetes", "OpenTelemetry Tracing"],
      },
    ],
    screeningSteps: SHARED_SCREENING_STEPS,
    engagementModels: SHARED_ENGAGEMENT_MODELS,
    sampleProfiles: [
      {
        title: "Senior Java Spring Boot Engineer",
        experience: "7+ Years Experience",
        coreStack: ["Java 21", "Spring Boot", "Kafka", "PostgreSQL", "Docker"],
        highlights: "Built multi-currency payment & booking APIs with idempotency and sub-50ms p95 latency.",
      },
      {
        title: "Lead Java Modernization Architect",
        experience: "9+ Years Experience",
        coreStack: ["Java", "Spring Cloud", "Oracle/Postgres", "Kubernetes", "JUnit"],
        highlights: "Migrated monolithic ERP modules into fault-tolerant microservices via Strangler Fig.",
      },
    ],
    faqs: [
      {
        question: "Are your Java developers experienced with legacy monolith modernization?",
        answer:
          "Yes. Our senior Java engineers specialize in incremental Strangler Fig migrations, CDC database sync, and extracting clean Spring Boot APIs without disrupting daily operations.",
      },
      {
        question: "Do your Java engineers cover concurrency, caching, and SQL tuning?",
        answer:
          "Yes. Technical screening tests JVM memory/thread profiling, connection pooling, JPA N+1 prevention, indexing strategies, and Redis caching patterns.",
      },
      {
        question: "Can Java engineers work alongside our existing DevOps or frontend teams?",
        answer:
          "Yes. They follow your OpenAPI contracts, Git branching model, CI quality gates, and Agile ceremonies seamlessly.",
      },
      {
        question: "How fast can we onboard a dedicated Java team?",
        answer:
          "Shortlisted Java profiles are typically ready within 3–5 business days, with onboarding completed in 1–2 weeks.",
      },
    ],
    relatedLinks: [
      { type: "Pillar", label: "IT Staff Augmentation Services India", href: "/services/staff-augmentation" },
      { type: "Role", label: "Hire Full Stack Developers India", href: "/services/hire-full-stack-developers" },
      { type: "Service", label: "Legacy System Modernization", href: "/services/legacy-system-modernization" },
      { type: "Service", label: "API & System Integration", href: "/services/api-system-integration" },
    ],
  },
  "hire-dotnet-developers": {
    slug: "hire-dotnet-developers",
    path: "/services/hire-dotnet-developers",
    eyebrow: "Dedicated .NET & ASP.NET Core Engineers",
    seoTitle: "Hire .NET Developers India | Roacs Corporation",
    metaDescription:
      "Hire dedicated .NET and ASP.NET Core developers in India for enterprise web apps, APIs and Azure-ready systems, with managed onboarding and support.",
    h1: "Hire .NET Developers in India",
    lead: "Experienced C#, .NET 8, ASP.NET Core, Entity Framework, SQL Server, and Azure engineers for enterprise applications, API integrations, and legacy .NET Framework upgrades.",
    ctaLabel: "Get .NET Developer Profiles",
    keywords: [
      "hire .NET developers India",
      "dedicated .NET developers",
      "ASP.NET Core developers for hire",
      ".NET developer staff augmentation",
    ],
    stackTitle: ".NET & Microsoft Stack Expertise",
    stackGroups: [
      {
        group: ".NET & Web Frameworks",
        items: ["C# & .NET 8 LTS", "ASP.NET Core Web API", "Blazor & Razor Pages", "gRPC & SignalR"],
      },
      {
        group: "Data & Persistence",
        items: ["SQL Server (T-SQL)", "Entity Framework Core & Dapper", "PostgreSQL on .NET", "Azure Service Bus"],
      },
      {
        group: "Frontend & Enterprise Integration",
        items: ["React / Angular + .NET", "Microsoft Entra ID / SAML", "SAP / ERP Connectors", "Background Workers"],
      },
      {
        group: "Testing & Cloud",
        items: ["xUnit & Integration Tests", "Azure DevOps & GitHub CI", "Docker & AKS", "Application Insights"],
      },
    ],
    screeningSteps: SHARED_SCREENING_STEPS,
    engagementModels: SHARED_ENGAGEMENT_MODELS,
    sampleProfiles: [
      {
        title: "Senior .NET & SQL Server Engineer",
        experience: "7+ Years Experience",
        coreStack: [".NET 8", "ASP.NET Core", "EF Core", "SQL Server", "Azure"],
        highlights: "Delivered high-volume logistics, invoicing, and multi-tenant ERP portals on Azure.",
      },
      {
        title: "Full Stack .NET & React Developer",
        experience: "5+ Years Experience",
        coreStack: ["C#", "ASP.NET Core", "React", "TypeScript", "Azure DevOps"],
        highlights: "Modernized legacy .NET Framework applications to clean .NET Core APIs + React UI.",
      },
    ],
    faqs: [
      {
        question: "Can your .NET developers migrate legacy .NET Framework apps to .NET 8?",
        answer:
          "Yes. Our engineers handle incremental upgrades from legacy WebForms/WCF/.NET Framework to cross-platform ASP.NET Core and .NET 8 without big-bang downtime.",
      },
      {
        question: "Do they have experience with SQL Server performance tuning?",
        answer:
          "Yes. Candidates are screened on execution plans, indexing, stored procedure optimization, and avoiding Entity Framework query bottlenecks.",
      },
      {
        question: "Can they integrate Microsoft Entra ID (Azure AD) and enterprise SSO?",
        answer:
          "Yes. We regularly implement Entra ID, OAuth2/OIDC, SAML SSO, and role-based permissions in .NET enterprise portals.",
      },
      {
        question: "How does ongoing support work after onboarding?",
        answer:
          "Engineers join your daily standups and Azure DevOps/GitHub workflows directly, backed by Roacs delivery management and replacement coverage.",
      },
    ],
    relatedLinks: [
      { type: "Pillar", label: "IT Staff Augmentation Services India", href: "/services/staff-augmentation" },
      { type: "Role", label: "Hire Full Stack Developers India", href: "/services/hire-full-stack-developers" },
      { type: "Service", label: "Custom Software Development", href: "/services/custom-software-development" },
      { type: "Service", label: "Legacy System Modernization", href: "/services/legacy-system-modernization" },
    ],
  },
  "hire-aws-engineers": {
    slug: "hire-aws-engineers",
    path: "/services/hire-aws-engineers",
    eyebrow: "Dedicated AWS & DevOps Engineers",
    seoTitle: "Hire AWS Engineers India | Roacs Corporation",
    metaDescription:
      "Hire dedicated AWS and DevOps engineers in India for cloud migration, Kubernetes, CI/CD, security and cost optimisation, with flexible engagement models.",
    h1: "Hire AWS Engineers in India",
    lead: "Dedicated AWS cloud, Infrastructure as Code, Kubernetes, CI/CD, and FinOps engineers who harden production infrastructure, cut cloud waste, and automate zero-downtime releases.",
    ctaLabel: "Get AWS Engineer Profiles",
    keywords: [
      "hire AWS engineers India",
      "dedicated AWS engineers",
      "AWS DevOps engineers for hire",
      "AWS cloud engineer staff augmentation",
    ],
    stackTitle: "AWS & Cloud Engineering Capabilities",
    stackGroups: [
      {
        group: "Core AWS Services",
        items: ["VPC, EC2, ECS & Lambda", "RDS PostgreSQL & Aurora", "S3, CloudFront & WAF", "IAM & KMS Governance"],
      },
      {
        group: "Containers & IaC",
        items: ["Amazon EKS & Karpenter", "Terraform & OpenTofu", "Docker & Helm", "Crossplane & GitOps"],
      },
      {
        group: "CI/CD & Automation",
        items: ["GitHub Actions & GitLab CI", "CodePipeline & ArgoCD", "OIDC Workload Identity", "Blue/Green Deployments"],
      },
      {
        group: "Security & Observability",
        items: ["CloudWatch & OpenTelemetry", "Prometheus & Grafana", "GuardDuty & Security Hub", "FinOps Cost Controls"],
      },
    ],
    screeningSteps: SHARED_SCREENING_STEPS,
    engagementModels: SHARED_ENGAGEMENT_MODELS,
    sampleProfiles: [
      {
        title: "Senior AWS & Terraform Engineer",
        experience: "6+ Years Cloud Experience",
        coreStack: ["AWS VPC/EKS", "Terraform", "GitHub Actions", "RDS", "IAM"],
        highlights: "Designed multi-account AWS landing zones, automated CI/CD, and zero-downtime RDS cutovers.",
      },
      {
        title: "Cloud FinOps & SRE Specialist",
        experience: "7+ Years DevOps Experience",
        coreStack: ["AWS", "Kubernetes", "OpenTelemetry", "Grafana", "WAF"],
        highlights: "Reduced compute/egress overhead with Karpenter autoscaling and SLO burn-rate alerting.",
      },
    ],
    faqs: [
      {
        question: "Should we hire a dedicated AWS engineer or book a Cloud & DevOps project?",
        answer:
          "Hire dedicated AWS engineers when you want ongoing daily infrastructure, CI/CD, and FinOps support inside your sprint team; choose Cloud & DevOps consulting for scoped migrations or landing-zone builds.",
      },
      {
        question: "Do your AWS engineers work with Terraform or OpenTofu?",
        answer:
          "Yes. Infrastructure changes are managed declaratively in modular Terraform, OpenTofu, or CDK with automated plan checks in CI rather than manual console clicks.",
      },
      {
        question: "How do you protect AWS account access and secrets?",
        answer:
          "Engineers operate under least-privilege IAM roles, short-lived OIDC tokens, MFA enforcement, and centralized secret managers—all inside your AWS Organization.",
      },
      {
        question: "Can they help optimize our monthly AWS bill?",
        answer:
          "Yes. Our AWS engineers audit idle resources, storage tiers, NAT/egress traffic, and autoscaling policies to eliminate avoidable cloud spend.",
      },
    ],
    relatedLinks: [
      { type: "Pillar", label: "IT Staff Augmentation Services India", href: "/services/staff-augmentation" },
      { type: "Service", label: "Cloud Architecture & DevOps", href: "/services/cloud-devops" },
      { type: "Service", label: "Kubernetes & Containerization", href: "/services/kubernetes-containerization" },
      { type: "Service", label: "Infrastructure as Code", href: "/services/infrastructure-as-code" },
    ],
  },
  "hire-flutter-developers": {
    slug: "hire-flutter-developers",
    path: "/services/hire-flutter-developers",
    eyebrow: "Dedicated Flutter & Dart Engineers",
    seoTitle: "Hire Flutter Developers India | Roacs Corporation",
    metaDescription:
      "Hire dedicated Flutter developers in India for cross-platform iOS and Android apps, vetted for Dart, state management and API integration, ready to onboard.",
    h1: "Hire Flutter Developers in India",
    lead: "Vetted Dart and Flutter engineers skilled in Riverpod/Bloc architecture, offline-first sync, native platform channels, payments, maps, and smooth Play Store & App Store releases.",
    ctaLabel: "Get Flutter Developer Profiles",
    keywords: [
      "hire Flutter developers India",
      "dedicated Flutter developers",
      "Flutter developer staff augmentation",
      "remote Flutter developers for hire",
      "hire Dart developers",
    ],
    stackTitle: "Flutter & Dart Technical Matrix",
    stackGroups: [
      {
        group: "Dart & Architecture",
        items: ["Flutter 3.x & Impeller", "Dart 3 Null-Safe Patterns", "Riverpod, Bloc & Provider", "Clean Feature Modules"],
      },
      {
        group: "Offline, Maps & Hardware",
        items: ["Drift / SQLite Local DB", "Background Queue Sync", "Google Maps & Geolocation", "Camera, QR & Biometrics"],
      },
      {
        group: "Integrations & Auth",
        items: ["REST, GraphQL & WebSockets", "Firebase Auth & FCM Push", "Stripe / Razorpay / Apple Pay", "OAuth2 & Secure Storage"],
      },
      {
        group: "Testing & App Store Ops",
        items: ["Widget & Integration Tests", "Fastlane & Codemagic CI", "Crashlytics & Telemetry", "App Store & Play Console"],
      },
    ],
    screeningSteps: SHARED_SCREENING_STEPS,
    engagementModels: SHARED_ENGAGEMENT_MODELS,
    sampleProfiles: [
      {
        title: "Senior Flutter Mobile Architect",
        experience: "6+ Years Mobile / 5+ Years Flutter",
        coreStack: ["Flutter", "Dart", "Bloc", "Drift SQLite", "Firebase"],
        highlights: "Built offline-capable field dispatch and warehouse scanning apps for Android and iOS.",
      },
      {
        title: "Dedicated Flutter UI & API Engineer",
        experience: "4+ Years Flutter Experience",
        coreStack: ["Flutter", "Riverpod", "REST/GraphQL", "Stripe", "Fastlane"],
        highlights: "Delivered multi-language consumer booking apps with custom animations and automated CI releases.",
      },
    ],
    faqs: [
      {
        question: "What state management approaches do your Flutter developers use?",
        answer:
          "Our engineers are experienced with Bloc/Cubit, Riverpod, and Provider—adapting cleanly to your existing architecture or recommending scalable modular patterns for greenfield apps.",
      },
      {
        question: "Can your Flutter developers build native Swift or Kotlin bridges when needed?",
        answer:
          "Yes. When an app needs custom Bluetooth, RFID, background location, or SDK wrappers, our engineers write clean MethodChannel/PlatformChannel integrations.",
      },
      {
        question: "Do they handle offline sync and poor field connectivity?",
        answer:
          "Yes. We use local SQLite/Drift databases with optimistic UI updates and reliable retry queues so field, fleet, and warehouse workflows keep working offline.",
      },
      {
        question: "Should we hire Flutter developers or outsource full Flutter app delivery?",
        answer:
          "Hire dedicated Flutter developers if you already have product/backend leadership and want daily sprint velocity; choose our Flutter App Development service for turnkey end-to-end delivery.",
      },
    ],
    relatedLinks: [
      { type: "Pillar", label: "IT Staff Augmentation Services India", href: "/services/staff-augmentation" },
      { type: "Service", label: "Flutter App Development Company", href: "/services/flutter-app-development" },
      { type: "Service", label: "Mobile App Development", href: "/services/mobile-development" },
      { type: "Role", label: "Hire Full Stack Developers India", href: "/services/hire-full-stack-developers" },
    ],
  },
};

export const FLUTTER_SERVICE_PAGE: StaffingPageConfig = {
  slug: "flutter-app-development",
  path: "/services/flutter-app-development",
  eyebrow: "Cross-Platform Mobile Engineering",
  seoTitle: "Flutter App Development Company | Roacs Corporation",
  metaDescription:
    "Flutter app development company building cross-platform iOS and Android apps from one Dart codebase, with secure APIs, offline sync and store release support.",
  h1: "Flutter App Development Company",
  lead: "Build high-performance iOS, Android, and web applications from a single Dart codebase—engineered with clean state management, offline-first sync, secure APIs, and full store release support.",
  ctaLabel: "Plan Your Flutter App",
  keywords: [
    "Flutter app development company",
    "Flutter mobile app development services",
    "cross-platform app development with Flutter",
    "Flutter app development India",
    "Dart app development",
  ],
  stackTitle: "Flutter Engineering Stack",
  stackGroups: [
    {
      group: "UI & Rendering",
      items: ["Flutter 3.x & Impeller", "Responsive Mobile & Tablet", "RTL (Arabic) & Localization", "Custom Motion & Design Tokens"],
    },
    {
      group: "Architecture & State",
      items: ["Clean Layered Architecture", "Riverpod / Bloc State", "Type-Safe API Clients", "Modular Monorepo Packages"],
    },
    {
      group: "Device & Offline Features",
      items: ["Offline SQLite / Drift Sync", "Push Notifications (FCM/APNs)", "Payments, Maps & Geolocation", "Camera, Barcode & Biometrics"],
    },
    {
      group: "QA & Release Automation",
      items: ["Unit, Widget & Golden Tests", "Fastlane & Codemagic CI/CD", "Sentry / Crashlytics", "App Store & Play Store Ops"],
    },
  ],
  screeningSteps: [
    {
      step: "01",
      title: "Product Scope & Architecture Blueprint",
      detail:
        "We validate when Flutter fits best vs. native Swift/Kotlin, map offline and API requirements, and lock UI prototypes before writing code.",
    },
    {
      step: "02",
      title: "Single Dart Codebase With Clean State",
      detail:
        "We structure features cleanly using Riverpod or Bloc, shared design tokens, and strict lint/test standards.",
    },
    {
      step: "03",
      title: "Offline Sync, Payments & Security",
      detail:
        "Local encrypted storage, certificate pinning/OAuth2, payment gateways, maps, and push pipelines are tested on real iOS and Android devices.",
    },
    {
      step: "04",
      title: "Store Submission & Long-Term Support",
      detail:
        "We handle App Store Connect and Google Play Store review checklists, phased rollouts, crash telemetry, and OS version upgrades.",
    },
  ],
  engagementModels: SHARED_ENGAGEMENT_MODELS,
  sampleProfiles: [
    {
      title: "Enterprise Field & Logistics App",
      experience: "iOS + Android Single Codebase",
      coreStack: ["Flutter", "Drift Offline DB", "Google Maps", "Barcode Scan"],
      highlights: "Offline job dispatch, proof-of-delivery photos, and live background sync across poor cellular zones.",
    },
    {
      title: "B2B & Consumer Booking Platform",
      experience: "Multilingual + RTL Support",
      coreStack: ["Flutter", "Riverpod", "REST APIs", "Stripe/Razorpay"],
      highlights: "Real-time search, multi-currency checkout, push alerts, and automated Fastlane releases.",
    },
  ],
  isFlutterService: true,
  flutterSections: {
    whenFlutterFits: [
      {
        title: "When Flutter Fits Best",
        desc: "Ideal when you need identical branded UX on iOS and Android quickly, want one shared Dart team, or need fast iteration across mobile, tablet, and web portals.",
      },
      {
        title: "When We Pair Native Channels",
        desc: "For deep hardware SDKs, custom background telemetry, or OS-specific codecs, we write clean Swift/Kotlin platform channels while keeping 90%+ UI/business logic shared.",
      },
      {
        title: "Migrating Existing Apps to Flutter",
        desc: "We support both greenfield builds and incremental add-to-app migrations so legacy native apps modernize without disrupting active store users.",
      },
    ],
    architecturePillars: [
      {
        title: "Offline-First Sync & Local Persistence",
        desc: "Queue-backed mutations and SQLite/Drift caching keep warehouse, inspection, and driver workflows reliable without constant signal.",
      },
      {
        title: "Secure Auth, Payments & Telemetry",
        desc: "Encrypted token storage, biometrics, Stripe/Razorpay checkouts, and real-time Crashlytics monitoring built in from sprint one.",
      },
      {
        title: "Full Code Ownership & Store Handover",
        desc: "Your team receives clean Git repositories, CI/CD signing pipelines, and complete App Store / Play Console ownership.",
      },
    ],
  },
  faqs: [
    {
      question: "When should we choose Flutter over React Native or native iOS/Android?",
      answer:
        "Choose Flutter when you want pixel-consistent UI across iOS and Android from one Dart codebase, smooth 60/120fps rendering via Impeller, and lower long-term maintenance cost than maintaining two separate native apps.",
    },
    {
      question: "Can a Flutter app integrate with our existing REST, GraphQL, or ERP backend?",
      answer:
        "Yes. We connect Flutter apps cleanly to existing Next.js, Node, Java, .NET, Python, or legacy ERP APIs with typed contracts and secure OAuth2/JWT auth.",
    },
    {
      question: "Do you handle Google Play Store and Apple App Store publishing?",
      answer:
        "Yes. We manage store screenshots, metadata, privacy disclosures, TestFlight/internal testing tracks, review responses, and automated CI/CD release pipelines.",
    },
    {
      question: "Can we also hire dedicated Flutter developers from Roacs after launch?",
      answer:
        "Yes. You can either keep Roacs on a managed support/feature retainer or augment your team directly through our Hire Flutter Developers engagement model.",
    },
  ],
  relatedLinks: [
    { type: "Role", label: "Hire Flutter Developers India", href: "/services/hire-flutter-developers" },
    { type: "Service", label: "Mobile App Development", href: "/services/mobile-development" },
    { type: "Service", label: "Custom Software Development", href: "/services/custom-software-development" },
    { type: "Service", label: "UI/UX & Product Design", href: "/services/ui-ux-design" },
  ],
};

export const ALL_STAFFING_PAGES: StaffingPageConfig[] = [
  STAFF_AUGMENTATION_HUB,
  ...Object.values(STAFF_ROLE_PAGES),
  FLUTTER_SERVICE_PAGE,
];
