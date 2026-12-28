export const ENQUIRY_TYPE_OPTIONS = [
  "Custom Software & Enterprise Platforms",
  "AI Solutions & Private LLMs",
  "Mobile & Flutter App Development",
  "IT Staff Augmentation / Dedicated Developers",
  "Travel Portals & GDS Integration",
  "Product Demo (Knowledge AI, Material, EHS, Towing)",
  "Cloud Architecture & DevOps",
  "General Consultation",
] as const;

const ENQUIRY_TYPE_TRANSLATIONS: Record<string, readonly string[]> = {
  en: ENQUIRY_TYPE_OPTIONS,
  fr: [
    "Logiciels sur mesure & plateformes d'entreprise",
    "Solutions IA & LLM privés",
    "Développement mobile & Flutter",
    "Renfort d'équipe IT / Développeurs dédiés",
    "Portails de voyage & intégration GDS",
    "Démo produit (Knowledge AI, Material, EHS, Towing)",
    "Architecture Cloud & DevOps",
    "Consultation générale",
  ],
  es: [
    "Software a medida y plataformas empresariales",
    "Soluciones de IA y LLM privados",
    "Desarrollo móvil y Flutter",
    "Staff Augmentation / Desarrolladores dedicados",
    "Portales de viajes e integración GDS",
    "Demo de producto (Knowledge AI, Material, EHS, Towing)",
    "Arquitectura Cloud y DevOps",
    "Consulta general",
  ],
  ar: [
    "برمجيات مخصصة ومنصات مؤسسية",
    "حلول الذكاء الاصطناعي والنماذج الخاصة",
    "تطوير تطبيقات الجوال و Flutter",
    "توسيع الفرق التقنية / مطورون مخصصون",
    "بوابات السفر وتكامل أنظمة GDS",
    "عرض تجريبي للمنتجات (Knowledge AI، Material، EHS، Towing)",
    "البنية السحابية و DevOps",
    "استشارة عامة",
  ],
};

export const ENQUIRY_PLACEHOLDER: Record<string, string> = {
  en: "Service / Enquiry Type (Optional)",
  fr: "Service / Type de demande (Optionnel)",
  es: "Servicio / Tipo de consulta (Opcional)",
  ar: "الخدمة / نوع الاستفسار (اختياري)",
};

export const CONTACT_PAGE_H1: Record<string, string> = {
  en: "Contact Roacs Corporation",
  fr: "Contacter Roacs Corporation",
  es: "Contactar a Roacs Corporation",
  ar: "تواصل مع Roacs Corporation",
};

export function getLocalizedEnquiryOptions(locale: string) {
  const labels = ENQUIRY_TYPE_TRANSLATIONS[locale] ?? ENQUIRY_TYPE_OPTIONS;
  return ENQUIRY_TYPE_OPTIONS.map((value, idx) => ({
    value,
    label: labels[idx] ?? value,
  }));
}

export type ContactFormSource =
  | "contact-page"
  | "contact-overlay"
  | "pre-footer"
  | "faq-contact"
  | "product-inquiry";

export interface ContactFormSubmission {
  name: string;
  email: string;
  message: string;
  source: ContactFormSource;
  company?: string;
  phone?: string;
  subject?: string;
  website?: string;
}

interface ContactFormApiResponse {
  success?: boolean;
  error?: string;
}

function isContactFormApiResponse(value: unknown): value is ContactFormApiResponse {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function getContactHoneypot(form: HTMLFormElement): string {
  const value = new FormData(form).get("website");
  return typeof value === "string" ? value : "";
}

export async function submitContactForm(submission: ContactFormSubmission) {
  const response = await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(submission),
  });
  let result: ContactFormApiResponse | null = null;

  try {
    const body: unknown = await response.json();
    if (isContactFormApiResponse(body)) {
      result = body;
    }
  } catch {
    // The endpoint may return a non-JSON error during a server failure.
  }

  if (!response.ok) {
    throw new Error(
      result?.error || "Unable to send your message. Please try again."
    );
  }

  if (result?.success !== true) {
    throw new Error(
      result?.error || "Unable to confirm delivery. Please try again."
    );
  }
}
