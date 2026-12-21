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

interface TranslateRequest {
  targetLocale?: TargetLocale;
  title?: string;
  subtitle?: string;
  excerpt?: string;
  body?: Record<string, unknown>;
}

async function freeTranslateText(
  text: string,
  target: TargetLocale
): Promise<string> {
  if (!text.trim()) return text;

  // 1. Try Google Translate free endpoint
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

  // 2. Backup: MyMemory free translation API
  const mmUrl = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text.slice(0, 480))}&langpair=en|${target}`;
  const mmRes = await fetch(mmUrl);
  if (!mmRes.ok) throw new Error(`Translate HTTP ${mmRes.status}`);
  const mmData = (await mmRes.json()) as {
    responseData?: { translatedText?: string };
  };
  return mmData.responseData?.translatedText || text;
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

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
      out.push(await freeTranslateText(part, target));
      await sleep(80);
    }
  }
  return out.join("");
}

async function fallbackTranslatePayload(
  payload: TranslateRequest,
  target: TargetLocale
) {
  const [title, subtitle, excerpt] = await Promise.all([
    freeTranslateText(payload.title ?? "", target),
    freeTranslateText(payload.subtitle ?? "", target),
    freeTranslateText(payload.excerpt ?? "", target),
  ]);

  const rawBody = (payload.body ?? {}) as {
    keyTakeaways?: unknown[];
    sections?: {
      heading?: string;
      image?: string;
      html?: string;
      paragraphs?: string[];
    }[];
  };

  const keyTakeaways = Array.isArray(rawBody.keyTakeaways)
    ? await Promise.all(
        rawBody.keyTakeaways.map((k) => freeTranslateText(String(k ?? ""), target))
      )
    : [];

  const sections = Array.isArray(rawBody.sections)
    ? await Promise.all(
        rawBody.sections.map(async (sec) => ({
          heading: await freeTranslateText(String(sec.heading ?? ""), target),
          ...(sec.image ? { image: sec.image } : {}),
          ...(sec.html
            ? { html: await translateHtmlPreservingTags(sec.html, target) }
            : {}),
          paragraphs: Array.isArray(sec.paragraphs)
            ? await Promise.all(
                sec.paragraphs.map((p) => freeTranslateText(String(p), target))
              )
            : [],
        }))
      )
    : [];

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

    const apiKey = process.env.GEMINI_API_KEY?.trim();

    if (apiKey) {
      try {
        const ai = new GoogleGenAI({ apiKey });
        const prompt = `Translate the following English JSON into ${LANG_NAMES[target]} ("${target}").
Rules:
1. Return ONLY valid JSON: { "title": string, "subtitle": string, "excerpt": string, "body": object }.
2. Never translate brand names like ROACS or Roacs.
3. Preserve all HTML tags and keep any "image" or "codeSnippet.code" values unchanged.

Input:
${JSON.stringify({
  title: payload.title ?? "",
  subtitle: payload.subtitle ?? "",
  excerpt: payload.excerpt ?? "",
  body: payload.body ?? {},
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
          body?: Record<string, unknown>;
        };

        if (parsed.title) {
          return NextResponse.json({ ok: true, translation: parsed });
        }
      } catch (geminiErr) {
        console.warn("Gemini translate failed, using free fallback:", geminiErr);
      }
    }

    // Automatic free fallback when Gemini is unavailable
    const fallback = await fallbackTranslatePayload(payload, target);
    return NextResponse.json({ ok: true, translation: fallback });
  } catch (err) {
    console.error("POST /api/admin/translate error:", err);
    return NextResponse.json(
      { error: "Translation failed — you can still enter translations manually." },
      { status: 500 }
    );
  }
}
