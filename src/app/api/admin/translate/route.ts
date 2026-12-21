import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import { getAdminSession } from "@/lib/admin/auth";

export const runtime = "nodejs";

type TargetLocale = "fr" | "es" | "ar";

const LANG_NAMES: Record<TargetLocale, string> = {
  fr: "French",
  es: "Spanish",
  ar: "Arabic",
};

interface RawSection {
  heading?: string;
  image?: string;
  html?: string;
  paragraphs?: string[];
  bullets?: string[];
  callout?: string;
  codeSnippet?: { label?: string; code?: string };
}

interface TranslateRequest {
  targetLocale?: TargetLocale;
  title?: string;
  subtitle?: string;
  excerpt?: string;
  body?: {
    keyTakeaways?: unknown[];
    sections?: RawSection[];
  };
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function normalizeSectionToHtml(sec: RawSection): string {
  if (sec.html && sec.html.trim()) return sec.html;
  const parts: string[] = [];
  if (Array.isArray(sec.paragraphs)) {
    for (const p of sec.paragraphs) {
      const t = String(p ?? "").trim();
      if (t) parts.push(`<p>${escapeHtml(t)}</p>`);
    }
  }
  if (Array.isArray(sec.bullets) && sec.bullets.length > 0) {
    const items = sec.bullets
      .map((b) => String(b ?? "").trim())
      .filter(Boolean)
      .map((b) => `<li>${escapeHtml(b)}</li>`)
      .join("");
    if (items) parts.push(`<ul>${items}</ul>`);
  }
  if (sec.callout && sec.callout.trim()) {
    parts.push(`<blockquote>${escapeHtml(sec.callout.trim())}</blockquote>`);
  }
  return parts.join("");
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function freeTranslateText(
  text: string,
  target: TargetLocale
): Promise<string> {
  if (!text.trim()) return text;

  try {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${target}&dt=t&q=${encodeURIComponent(text)}`;
    const res = await fetch(url);
    if (res.ok) {
      const data = (await res.json()) as unknown[];
      const segments = Array.isArray(data[0]) ? (data[0] as unknown[][]) : [];
      const out = segments.map((s) => String(s[0] ?? "")).join("");
      if (out.trim()) return out;
    }
  } catch {
    // fall through to MyMemory
  }

  const mmUrl = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text.slice(0, 480))}&langpair=en|${target}`;
  const mmRes = await fetch(mmUrl);
  if (!mmRes.ok) throw new Error(`Translate HTTP ${mmRes.status}`);
  const mmData = (await mmRes.json()) as {
    responseData?: { translatedText?: string };
  };
  return mmData.responseData?.translatedText || text;
}

async function safeTranslate(text: string, target: TargetLocale): Promise<string> {
  try {
    const out = await freeTranslateText(text, target);
    await sleep(120);
    return out;
  } catch {
    return text;
  }
}

async function translateHtmlPreservingTags(
  html: string,
  target: TargetLocale
): Promise<string> {
  if (!html.trim()) return html;
  const parts = html.split(/(<[^>]+>)/g);
  const out: string[] = [];
  for (const part of parts) {
    if (!part || part.startsWith("<") || !part.trim()) {
      out.push(part);
    } else {
      out.push(await safeTranslate(part, target));
    }
  }
  return out.join("");
}

function normalizeBodyForTranslation(rawBody?: TranslateRequest["body"]) {
  const keyTakeaways = Array.isArray(rawBody?.keyTakeaways)
    ? rawBody.keyTakeaways.map((k) => String(k ?? "")).filter((k) => k.trim())
    : [];

  const sections = Array.isArray(rawBody?.sections)
    ? rawBody.sections.map((sec) => ({
        heading: String(sec.heading ?? ""),
        ...(sec.image ? { image: sec.image } : {}),
        html: normalizeSectionToHtml(sec),
        ...(sec.codeSnippet?.code
          ? {
              codeSnippet: {
                label: String(sec.codeSnippet.label ?? "Code"),
                code: String(sec.codeSnippet.code),
              },
            }
          : {}),
        paragraphs: [] as string[],
      }))
    : [];

  return { keyTakeaways, sections };
}

async function fallbackTranslatePayload(
  payload: TranslateRequest,
  normalizedBody: ReturnType<typeof normalizeBodyForTranslation>,
  target: TargetLocale
) {
  const title = await safeTranslate(payload.title ?? "", target);
  const subtitle = await safeTranslate(payload.subtitle ?? "", target);
  const excerpt = await safeTranslate(payload.excerpt ?? "", target);

  const keyTakeaways: string[] = [];
  for (const k of normalizedBody.keyTakeaways) {
    keyTakeaways.push(await safeTranslate(k, target));
  }

  const sections = [];
  for (const sec of normalizedBody.sections) {
    const heading = await safeTranslate(sec.heading, target);
    const html = sec.html
      ? await translateHtmlPreservingTags(sec.html, target)
      : "";
    const codeSnippet = sec.codeSnippet
      ? {
          label: await safeTranslate(sec.codeSnippet.label, target),
          code: sec.codeSnippet.code,
        }
      : undefined;

    sections.push({
      heading,
      ...(sec.image ? { image: sec.image } : {}),
      ...(html ? { html } : {}),
      ...(codeSnippet ? { codeSnippet } : {}),
      paragraphs: [] as string[],
    });
  }

  return {
    title,
    subtitle,
    excerpt,
    body: { keyTakeaways, sections },
  };
}

export async function POST(req: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const payload = (await req.json()) as TranslateRequest;
    const target = payload.targetLocale;

    if (target !== "fr" && target !== "es" && target !== "ar") {
      return NextResponse.json(
        { error: "Target language must be fr, es, or ar." },
        { status: 400 }
      );
    }

    if (!payload.title?.trim()) {
      return NextResponse.json(
        { error: "English title is required before translating." },
        { status: 400 }
      );
    }

    const normalizedBody = normalizeBodyForTranslation(payload.body);
    const apiKey = process.env.GEMINI_API_KEY?.trim();

    if (apiKey) {
      try {
        const ai = new GoogleGenAI({ apiKey });
        const prompt = `Translate the following English JSON into ${LANG_NAMES[target]} ("${target}").
Rules:
1. Return ONLY valid JSON: { "title": string, "subtitle": string, "excerpt": string, "body": { "keyTakeaways": string[], "sections": [...] } }.
2. Keep the EXACT same number of items in "keyTakeaways" (${normalizedBody.keyTakeaways.length}) and "sections" (${normalizedBody.sections.length}). Never merge or omit sections.
3. Never translate brand names like ROACS or Roacs.
4. Preserve all HTML tags in "html" and keep any "image" or "codeSnippet.code" values unchanged.

Input:
${JSON.stringify({
  title: payload.title ?? "",
  subtitle: payload.subtitle ?? "",
  excerpt: payload.excerpt ?? "",
  body: normalizedBody,
})}`;

        const response = await ai.models.generateContent({
          model: "gemini-2.5-flash",
          contents: prompt,
          config: { responseMimeType: "application/json" },
        });

        const parsed = JSON.parse(response.text?.trim() ?? "{}") as {
          title?: string;
          subtitle?: string;
          excerpt?: string;
          body?: {
            keyTakeaways?: unknown[];
            sections?: unknown[];
          };
        };

        const returnedSections = parsed.body?.sections;
        const countMatches =
          Array.isArray(returnedSections) &&
          returnedSections.length === normalizedBody.sections.length;

        if (parsed.title && countMatches) {
          return NextResponse.json({ ok: true, translation: parsed });
        }
        console.warn(
          "Gemini section count mismatch, falling back to exact sequential translator."
        );
      } catch (geminiErr) {
        console.warn("Gemini translate failed, using free fallback:", geminiErr);
      }
    }

    const fallback = await fallbackTranslatePayload(
      payload,
      normalizedBody,
      target
    );
    return NextResponse.json({ ok: true, translation: fallback });
  } catch (err) {
    console.error("POST /api/admin/translate error:", err);
    return NextResponse.json(
      { error: "Translation failed — you can still enter translations manually." },
      { status: 500 }
    );
  }
}
