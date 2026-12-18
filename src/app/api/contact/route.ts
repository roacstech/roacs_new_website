import nodemailer from "nodemailer";
import type { ContactFormSource } from "@/lib/contact-form";

export const runtime = "nodejs";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SOURCE_LABELS = {
  "contact-page": "Contact page",
  "contact-overlay": "Contact overlay",
  "pre-footer": "Pre-footer contact form",
  "faq-contact": "FAQ contact form",
  "product-inquiry": "Product inquiry",
} satisfies Record<ContactFormSource, string>;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readText(value: unknown): string | null {
  return typeof value === "string" ? value.trim() : null;
}

function readOptionalText(value: unknown): string | null {
  if (value === undefined || value === null) return "";
  return readText(value);
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Please submit a valid contact form." }, { status: 400 });
  }

  if (!isRecord(body)) {
    return Response.json({ error: "Please submit a valid contact form." }, { status: 400 });
  }

  const name = readText(body.name);
  const email = readText(body.email);
  const company = readOptionalText(body.company);
  const phone = readOptionalText(body.phone);
  const subject = readOptionalText(body.subject);
  const message = readText(body.message);
  const website = readOptionalText(body.website);
  const sourceKey =
    typeof body.source === "string" &&
    Object.prototype.hasOwnProperty.call(SOURCE_LABELS, body.source)
      ? (body.source as ContactFormSource)
      : null;

  if (
    !sourceKey ||
    name === null ||
    email === null ||
    message === null ||
    company === null ||
    phone === null ||
    subject === null ||
    website === null
  ) {
    return Response.json({ error: "Please submit a valid contact form." }, { status: 400 });
  }

  if (website) {
    return Response.json({ error: "Please submit a valid contact form." }, { status: 400 });
  }

  if (!name || !email || !message) {
    return Response.json(
      { error: "Please provide your name, email address, and message." },
      { status: 400 }
    );
  }

  const safeSubject = subject.replace(/[\r\n]+/g, " ");

  if (
    name.length > 120 ||
    email.length > 254 ||
    company.length > 200 ||
    phone.length > 50 ||
    safeSubject.length > 200 ||
    message.length > 10000
  ) {
    return Response.json(
      { error: "Please keep your contact details and message within the allowed length." },
      { status: 400 }
    );
  }

  if (!EMAIL_PATTERN.test(email)) {
    return Response.json({ error: "Please provide a valid email address." }, { status: 400 });
  }

  const source = SOURCE_LABELS[sourceKey];
  const user = process.env.MAIL_USER?.trim();
  const pass = process.env.MAIL_PASS;
  const host = process.env.MAIL_HOST?.trim();
  const service = process.env.MAIL_SERVICE?.trim();
  const port = Number(process.env.MAIL_PORT || 465);
  const secureValue = process.env.MAIL_SECURE?.trim().toLowerCase() || "true";

  if (
    !user ||
    !pass ||
    (!host && !service) ||
    !Number.isInteger(port) ||
    port < 1 ||
    port > 65535 ||
    !["true", "false"].includes(secureValue)
  ) {
    console.error("[Contact API] SMTP configuration is incomplete or invalid.");
    return Response.json(
      { error: "Email delivery is temporarily unavailable. Please try again later." },
      { status: 503 }
    );
  }

  const text = [
    `Source: ${source}`,
    `Name: ${name}`,
    `Email: ${email}`,
    `Company: ${company || "Not provided"}`,
    `Phone: ${phone || "Not provided"}`,
    `Subject: ${safeSubject || "Not provided"}`,
    "",
    "Message:",
    message,
  ].join("\n");

  try {
    const transporter = nodemailer.createTransport({
      ...(service ? { service } : {}),
      ...(host ? { host } : {}),
      port,
      secure: secureValue === "true",
      auth: { user, pass },
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 20000,
    });

    await transporter.sendMail({
      from: { name: "Roacs Contact Form", address: user },
      to: "roacstech@gmail.com",
      replyTo: email,
      subject: safeSubject ? `${source}: ${safeSubject}` : `${source}: New message`,
      text,
    });
  } catch {
    console.error("[Contact API] SMTP delivery failed.");
    return Response.json(
      { error: "Unable to send your message. Please try again later." },
      { status: 502 }
    );
  }

  return Response.json({ success: true });
}
