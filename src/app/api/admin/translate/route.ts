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

/**
 * Translates an array of strings in a SINGLE batched request so the VPS IP
 * never gets rate-limited by firing 20 separate HTTP calls.
 */
async function batchTranslateStrings(
  strings: string[],
  target: TargetLocale
): Promise<string[]> {
  if (strings.length === 0) return [];

  // Use a numeric marker unlikely to be altered by translators
  const SEP = "\n[[[9911]]]\n";
  const joined = strings.join(SEP);

  // Provider 1: Google Translate single batched request
  try {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${target}&dt=t&q=${encodeURIComponent(joined)}`;
    const res = await fetch(url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      },
    });
    if (res.ok) {
      const data = (await res.json()) as unknown[];
      const segments = Array.isArray(data[0]) ? (data[0] as unknown[][]) : [];
      const combined = segments.map((s) => String(s[0] ?? "")).join("");
      const split = combined.split(/\s*\[\[\[\s*9911\s*\]\]\]\s*/);
      if (split.length === strings.length) {
        return split.map((s, i) => (strings[i].trim() ? s.trim() : ""));
      }
    }
  } catch (err) {
    console.warn("Google batch translate failed:", err);
  }

  // Provider 2: Google Translate via POST (handles longer articles too)
  try {
    const body = new URLSearchParams({
      client: "gtx",
      sl: "en",
      tl: target,
      dt: "t",
      q: joined,
    });
    const res = await fetch("https://translate.googleapis.com/translate_a/single", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      },
      body: body.toString(),
    });
    if (res.ok) {
      const data = (await res.json()) as unknown[];
      const segments = Array.isArray(data[0]) ? (data[0] as unknown[][]) : [];
      const combined = segments.map((s) => String(s[0] ?? "")).join("");
      const split = combined.split(/\s*\[\[\[\s*9911\s*\]\]\]\s*/);
      if (split.length === strings.length) {
        return split.map((s, i) => (strings[i].trim() ? s.trim() : ""));
      }
    }
  } catch (err) {
    console.warn("Google POST batch translate failed:", err);
  }

  // Provider 3: Lingva public API (one item at a time only for short list, throws if unavailable)
  const out: string[] = [];
  for (const item of strings) {
    if (!item.trim()) {
      out.push("");
      continue;
    }
    const res = await fetch(
      `https://lingva.ml/api/v1/en/${target}/${encodeURIComponent(item)}`
    );
    if (!res.ok) {
      throw new Error(`Translation providers unavailable (${res.status})`);
    }
    const data = (await res.json()) as { translation?: string };
    if (!data.translation) {
      throw new Error("Empty translation from Lingva");
    }
    out.push(data.translation);
  }
  return out;
}

function extractTextAndRebuildHtml(
  html: string
): { texts: string[]; rebuild: (translated: string[]) => string } {
  const parts = html.split(/(<[^>]+>)/g);
  const texts: string[] = [];
  const slots: { isTag: boolean; value: string; textIdx?: number }[] = [];

  for (const part of parts) {
    if (!part) continue;
    if (part.startsWith("<") || !part.trim()) {
      slots.push({ isTag: true, value: part });
    } else {
      const textIdx = texts.length;
      texts.push(part);
      slots.push({ isTag: false, value: part, textIdx });
    }
  }

  return {
    texts,
    rebuild: (translated: string[]) =>
      slots
        .map((s) => (s.isTag ? s.value : translated[s.textIdx!] ?? s.value))
        .join(""),
  };
}

async function translatePayloadSafely(
  payload: TranslateRequest,
  normalizedBody: ReturnType<typeof normalizeBodyForTranslation>,
  target: TargetLocale
) {
  // Flatten EVERY string across the entire blog into ONE batch!
  const allStrings: string[] = [];
  const pushStr = (s: string) => {
    const idx = allStrings.length;
    allStrings.push(s);
    return idx;
  };

  const titleIdx = pushStr(payload.title ?? "");
  const subtitleIdx = pushStr(payload.subtitle ?? "");
  const excerptIdx = pushStr(payload.excerpt ?? "");

  const takeawayIndices = normalizedBody.keyTakeaways.map((k) => pushStr(k));

  const sectionPlans = normalizedBody.sections.map((sec) => {
    const headingIdx = pushStr(sec.heading);
    const htmlPlan = sec.html ? extractTextAndRebuildHtml(sec.html) : null;
    const htmlIndices = htmlPlan
      ? htmlPlan.texts.map((t) => pushStr(t))
      : [];
    const codeLabelIdx = sec.codeSnippet
      ? pushStr(sec.codeSnippet.label)
      : null;

    return {
      sec,
      headingIdx,
      htmlPlan,
      htmlIndices,
      codeLabelIdx,
    };
  });

  const translatedAll = await batchTranslateStrings(allStrings, target);

  // Verify the title actually changed away from English (prevents silent English overwrite!)
  const newTitle = translatedAll[titleIdx] ?? "";
  if (
    payload.title &&
    payload.title.trim().length > 4 &&
    newTitle.trim().toLowerCase() === payload.title.trim().toLowerCase()
  ) {
    throw new Error("Translator returned unchanged English text");
  }

  const keyTakeaways = takeawayIndices.map((idx) => translatedAll[idx] ?? "");

  const sections = sectionPlans.map((plan) => {
    const heading = translatedAll[plan.headingIdx] ?? "";
    const html =
      plan.htmlPlan && plan.htmlIndices.length > 0
        ? plan.htmlPlan.rebuild(
            plan.htmlIndices.map((idx) => translatedAll[idx] ?? "")
          )
        : "";
    const codeSnippet =
      plan.sec.codeSnippet && plan.codeLabelIdx !== null
        ? {
            label: translatedAll[plan.codeLabelIdx] ?? plan.sec.codeSnippet.label,
            code: plan.sec.codeSnippet.code,
          }
        : undefined;

    return {
      heading,
      ...(plan.sec.image ? { image: plan.sec.image } : {}),
      ...(html ? { html } : {}),
      ...(codeSnippet ? { codeSnippet } : {}),
      paragraphs: [] as string[],
    };
  });

  return {
    title: newTitle,
    subtitle: translatedAll[subtitleIdx] ?? "",
    excerpt: translatedAll[excerptIdx] ?? "",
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

        const actuallyTranslated =
          parsed.title &&
          parsed.title.trim().toLowerCase() !== payload.title.trim().toLowerCase();

        if (actuallyTranslated && countMatches) {
          return NextResponse.json({ ok: true, translation: parsed });
        }
      } catch (geminiErr) {
        console.warn("Gemini translate failed, using batched fallback:", geminiErr);
      }
    }

    const result = await translatePayloadSafely(payload, normalizedBody, target);
    return NextResponse.json({ ok: true, translation: result });
  } catch (err) {
    console.error("POST /api/admin/translate error:", err);
    return NextResponse.json(
      {
        error:
          "Translation service is temporarily busy — your existing text was NOT changed. Please wait a few seconds or edit manually.",
      },
      { status: 503 }
    );
  }
}
