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
