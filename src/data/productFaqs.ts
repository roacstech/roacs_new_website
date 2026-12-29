export interface ProductFaqItem {
  q: string;
  a: string;
}

export const PRODUCT_FAQS_BY_SLUG: Record<string, ProductFaqItem[]> = {
  "knowledge-ai": [
    {
      q: "Can Knowledge AI be deployed inside our private VPC or on-premise servers?",
      a: "Yes. Knowledge AI supports isolated VPC and on-premise deployments so proprietary documents, codebases, and internal wikis never leave your network or train public models.",
    },
    {
      q: "How does role-based access control (RBAC) work with RAG search?",
      a: "Document permissions from SharePoint, Google Drive, Confluence, or Active Directory are mirrored at retrieval time so users only receive answers grounded in files they are authorized to read.",
    },
    {
      q: "Does Knowledge AI provide citations for every answer?",
      a: "Yes. Every response includes inline page-level and section-level source links so teams can verify the underlying document before acting.",
    },
  ],
  "ppe-detection": [
    {
      q: "Does PPE Detection work with existing CCTV and RTSP camera feeds?",
      a: "Yes. It connects to standard RTSP/ONVIF IP cameras on construction sites, factory floors, and warehouses without requiring proprietary camera replacements.",
    },
    {
      q: "Can alerts run at the edge for low-connectivity sites?",
      a: "Yes. Inference models can run on local edge GPU appliances for real-time helmet, vest, glove, and restricted-zone alerts even when WAN bandwidth is limited.",
    },
    {
      q: "How are safety events reviewed and logged?",
      a: "Detected events are logged with timestamps, camera zone metadata, and configurable retention policies, and can trigger Slack, Teams, SMS, or EHS dashboard notifications.",
    },
  ],
  accupose: [
    {
      q: "Does Posture AI require wearable sensors or special hardware?",
      a: "No. AccuPose runs markerless 2D/3D pose estimation from standard camera feeds or uploaded video, avoiding wearable strap setup.",
    },
    {
      q: "What use cases is AccuPose built for?",
      a: "Teams use AccuPose for clinical physiotherapy range-of-motion tracking, workplace ergonomic risk screening, and sports/rehabilitation movement analysis.",
    },
    {
      q: "Can clinicians or safety leads export assessment reports?",
      a: "Yes. Joint-angle timelines, symmetry comparisons, and session summaries can be exported as structured reports or synced via REST API.",
    },
  ],
  "material-management": [
    {
      q: "Can Material Management track both warehouse stock and active job sites?",
      a: "Yes. It tracks central warehouses, yards, transit vehicles, and jobsite/plant stores with barcode/QR scanning, transfer notes, and consumption logs.",
    },
    {
      q: "Does it support procurement workflows from requisition to GRN?",
      a: "Yes. It covers material requests, multi-level approvals, purchase orders, Goods Receipt Notes (GRN), stock issues, and vendor performance tracking.",
    },
    {
      q: "Can it integrate with our existing ERP or accounting system?",
      a: "Yes. REST APIs and scheduled exports sync inventory movements, cost centers, and vendor invoices with SAP, Tally, Zoho, or custom ERPs.",
    },
  ],
  lms: [
    {
      q: "Can the LMS support both internal employee training and external customer academies?",
      a: "Yes. Multi-tenant portals allow separate branding, cohorts, role-based course catalogs, and completion tracking for internal teams or external learners.",
    },
    {
      q: "What content formats and assessments are supported?",
      a: "It supports video modules, SCORM/xAPI packages, interactive quizzes, timed assessments, and automated certificate generation.",
    },
    {
      q: "Are manager dashboards and compliance reminders included?",
      a: "Yes. Managers can track team completion rates, overdue certifications, and export audit-ready training records.",
    },
  ],
  "asset-management": [
    {
      q: "How are physical assets tagged and audited?",
      a: "Assets are tracked via QR codes, barcodes, or RFID tags with mobile check-in/check-out, custody history, and periodic physical audit workflows.",
    },
    {
      q: "Does it handle preventive maintenance and calibration schedules?",
      a: "Yes. You can configure time-based or usage-based maintenance schedules, work orders, spare-parts consumption, and downtime logs.",
    },
    {
      q: "Can finance teams track depreciation and lifecycle cost?",
      a: "Yes. Asset registers store purchase value, warranty dates, maintenance spend, and straight-line or written-down depreciation schedules.",
    },
  ],
  "doc-ocr-ai": [
    {
      q: "What document types can Doc OCR AI process?",
      a: "It extracts structured fields and line-item tables from invoices, bills of lading, purchase orders, receipts, IDs, and multi-page scanned PDFs.",
    },
    {
      q: "How are low-confidence extractions handled?",
      a: "Fields below configurable confidence thresholds are routed to a human-in-the-loop review queue with side-by-side document highlighting before ERP posting.",
    },
    {
      q: "Can extracted data push directly into our ERP or database?",
      a: "Yes. Validated JSON payloads can be sent via webhooks or REST APIs to accounting, ERP, or document-management systems.",
    },
  ],
  "ai-agents": [
    {
      q: "How do Roacs AI Agents safely interact with internal tools?",
      a: "Agents use scoped tool permissions, schema-validated API calls, and configurable human-approval gates before executing state-changing actions.",
    },
    {
      q: "Can agents integrate with our CRM, ticketing, and ERP systems?",
      a: "Yes. Agents connect to Jira, Salesforce, HubSpot, Zendesk, Slack, SQL databases, and custom internal REST/GraphQL endpoints.",
    },
    {
      q: "Are agent actions logged for auditability?",
      a: "Yes. Every reasoning step, tool invocation, input/output payload, and approval decision is recorded in an immutable audit log.",
    },
  ],
  "predictive-bi": [
    {
      q: "What data sources can Predictive BI connect to?",
      a: "It connects to PostgreSQL, MySQL, BigQuery, Snowflake, ERP databases, and CSV/API feeds via scheduled or streaming pipelines.",
    },
    {
      q: "Does it support both historical dashboards and forecasting?",
      a: "Yes. Teams get executive KPI dashboards alongside demand forecasting, anomaly alerts, and cohort/margin analysis.",
    },
    {
      q: "Can business users ask natural-language questions over SQL data?",
      a: "Yes. Governed text-to-SQL with schema allowlists lets non-technical leads explore approved metrics without writing SQL.",
    },
  ],
};

export function getProductFaqs(slug: string, productName: string): ProductFaqItem[] {
  const matched = PRODUCT_FAQS_BY_SLUG[slug];
  if (matched && matched.length > 0) return matched;

  return [
    {
      q: `Can ${productName} be deployed in our own cloud or VPC?`,
      a: `Yes. ${productName} supports dedicated cloud VPC and on-premise deployments with role-based access control and audit logging.`,
    },
    {
      q: `How does ${productName} integrate with our existing ERP or CRM?`,
      a: `We provide documented REST APIs, webhooks, and custom connectors to sync master data and events with your existing systems.`,
    },
    {
      q: `How do we schedule a live demo or pilot for ${productName}?`,
      a: `Reach out via our contact page to schedule a walkthrough tailored to your workflows, sample data, and deployment requirements.`,
    },
  ];
}
