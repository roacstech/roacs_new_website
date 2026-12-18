export type ContactFormSource =
  | "contact-page"
  | "contact-overlay"
  | "pre-footer"
  | "home-cta"
  | "product-inquiry";

export interface ContactFormSubmission {
  name: string;
  email: string;
  message: string;
  source: ContactFormSource;
  company?: string;
  phone?: string;
  subject?: string;
}

export async function submitContactForm(submission: ContactFormSubmission) {
  const response = await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(submission),
  });
  const result = (await response.json()) as { error?: string };

  if (!response.ok) {
    throw new Error(result.error || "Unable to send your message. Please try again.");
  }
}
