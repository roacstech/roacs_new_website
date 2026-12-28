import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import { getAdminSession } from "@/lib/admin/auth";
import type { InsightLocaleDraft } from "@/lib/admin/insightTypes";

export const runtime = "nodejs";

type TargetLocale = "fr" | "es" | "ar";

const LANG_NAMES: Record<TargetLocale, string> = {
  fr: "French",
  es: "Spanish",
  ar: "Arabic",
};

const TRANSLATE_MODELS = ["gemini-4-hydrogen", "gemini-3.8-flash"] as const;
const BRAND_REGEX = /\b(ROACS|Roacs|roacs)\b/g;
const ARABIC_ROACS_REGEX = /روكس/g;

function fixBrand(text: string): string {
  return text.replace(ARABIC_ROACS_REGEX, "Roacs");
}

function protectBrand(text: string): { masked: string; tokens: string[] } {
  const tokens: string[] = [];
  const masked = text.replace(BRAND_REGEX, (m) => {
    const idx = tokens.length;
    tokens.push(m);
    return `ZXROACS${idx}XZ`;
  });
  return { masked, tokens };
}

function restoreBrand(text: string, tokens: string[]): string {
  return fixBrand(
    text.replace(/ZXROACS(\d+)XZ/gi, (_m, idx) => tokens[Number(idx)] ?? "Roacs")
  );
}

async function googleGtxOne(text: string, target: TargetLocale): Promise<string> {
  if (!text.trim()) return "";
  const { masked, tokens } = protectBrand(text);
  const body = new URLSearchParams({
    client: "gtx",
    sl: "en",
    tl: target,
    dt: "t",
    q: masked,
  });

  const res = await fetch("https://translate.googleapis.com/translate_a/single", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
      "User-Agent": "Mozilla/5.0",
    },
    body: body.toString(),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = (await res.json()) as unknown[];
  const chunks = Array.isArray(data[0]) ? (data[0] as unknown[][]) : [];
  return restoreBrand(chunks.map((c) => String(c[0] ?? "")).join(""), tokens);
}

async function translateBatch(
  strings: string[],
  target: TargetLocale
): Promise<string[]> {
  if (strings.length === 0) return [];
  const nonEmptyIdx: number[] = [];
  for (let i = 0; i < strings.length; i++) {
    if (strings[i].trim()) nonEmptyIdx.push(i);
  }
  if (nonEmptyIdx.length === 0) return strings.map(() => "");

  const result = strings.map(() => "");
  const protectedItems = nonEmptyIdx.map((idx) => protectBrand(strings[idx]));
  const apiKey = process.env.GEMINI_API_KEY?.trim();

  if (apiKey) {
    const ai = new GoogleGenAI({ apiKey });
    const prompt = `Translate every string in the JSON array below into natural ${LANG_NAMES[target]} ("${target}").
Rules:
1. Return ONLY valid JSON: { "items": string[] } with exact length ${protectedItems.length} in the exact same order.
2. Translate ALL fields including categories (e.g., "Applied AI", "Custom Web Application", "Cloud Solutions"), dates (month name), reading times (e.g., "5 min read"), author roles, headings, bullets, paragraphs, captions, and takeaway quotes.
3. Preserve tokens like "ZXROACS0XZ" untouched in place. Never transliterate Roacs/ROACS.
4. Keep editorial clarity.

Input:
${JSON.stringify(protectedItems.map((p) => p.masked))}`;

    for (const model of TRANSLATE_MODELS) {
      try {
        const res = await ai.models.generateContent({
          model,
          contents: prompt,
          config: {
            abortSignal: AbortSignal.timeout(20000),
            responseMimeType: "application/json",
            ...(model.includes("3.8")
              ? { thinkingConfig: { thinkingBudget: 0 } }
              : {}),
          },
        });
        const parsed = JSON.parse(res.text?.trim() ?? "{}") as {
          items?: unknown[];
        };
        if (
          Array.isArray(parsed.items) &&
          parsed.items.length === protectedItems.length
        ) {
          for (let j = 0; j < nonEmptyIdx.length; j++) {
            const origIdx = nonEmptyIdx[j];
            result[origIdx] = restoreBrand(
              String(parsed.items[j] ?? strings[origIdx]),
              protectedItems[j].tokens
            );
          }
          return result;
        }
      } catch {
        // try next model
      }
    }
  }

  // Batched Google GTX fallback using XQZ9911 chunks to avoid per-string rate-limiting
  const nonEmpty = nonEmptyIdx.map((idx) => ({
    idx,
    text: strings[idx].trim(),
  }));
  const chunks: typeof nonEmpty[] = [];
  let current: typeof nonEmpty = [];
  let len = 0;
  for (const entry of nonEmpty) {
    if (current.length > 0 && len + entry.text.length > 1100) {
      chunks.push(current);
      current = [];
      len = 0;
    }
    current.push(entry);
    len += entry.text.length + 12;
  }
  if (current.length > 0) chunks.push(current);

  const SEP = "\nXQZ9911\n";
  for (const chunk of chunks) {
    const protectedChunk = chunk.map((c) => protectBrand(c.text));
    const joined = protectedChunk.map((p) => p.masked).join(SEP);
    let translatedChunk: string[] | null = null;
    try {
      const body = new URLSearchParams({
        client: "gtx",
        sl: "en",
        tl: target,
        dt: "t",
        q: joined,
      });
      const res = await fetch(
        "https://translate.googleapis.com/translate_a/single",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
            "User-Agent": "Mozilla/5.0",
          },
          body: body.toString(),
          signal: AbortSignal.timeout(8000),
        }
      );
      if (res.ok) {
        const data = (await res.json()) as unknown[];
        const segs = Array.isArray(data[0]) ? (data[0] as unknown[][]) : [];
        const combined = segs.map((s) => String(s[0] ?? "")).join("");
        const split = combined.split(/\s*XQZ9911\s*/i);
        if (split.length === chunk.length) {
          translatedChunk = split.map((s, idx) =>
            restoreBrand(s.trim(), protectedChunk[idx].tokens)
          );
        }
      }
    } catch {
      // fall back per item below
    }

    if (!translatedChunk) {
      translatedChunk = [];
      for (const entry of chunk) {
        translatedChunk.push(await googleGtxOne(entry.text, target));
      }
    }

    for (let j = 0; j < chunk.length; j++) {
      result[chunk[j].idx] = translatedChunk[j];
    }
  }
  return result;
}

export async function POST(req: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await req.json()) as {
      targetLocale?: TargetLocale;
      source?: InsightLocaleDraft;
    };

    const target = body.targetLocale;
    if (target !== "fr" && target !== "es" && target !== "ar") {
      return NextResponse.json(
        { error: "Target language must be fr, es, or ar." },
        { status: 400 }
      );
    }

    const source = body.source;
    if (!source || !source.title?.trim()) {
      return NextResponse.json(
        { error: "English title is required before translating." },
        { status: 400 }
      );
    }

    const strings: string[] = [];
    const pushStr = (v: string | undefined) => {
      const idx = strings.length;
      strings.push(v ?? "");
      return idx;
    };

    const titleIdx = pushStr(source.title);
    const subtitleIdx = pushStr(source.subtitle);
    const excerptIdx = pushStr(source.excerpt);
    const categoryIdx = pushStr(source.category);
    const dateIdx = pushStr(source.displayDate);
    const readTimeIdx = pushStr(source.readTime);
    const authorIdx = pushStr(source.author);
    const roleIdx = pushStr(source.authorRole);
    const captionIdx = pushStr(source.imageCaption);
    const takeawayTitleIdx = pushStr(source.takeawayTitle);
    const takeawayTextIdx = pushStr(source.takeawayText);
    const bullets = Array.isArray(source.bullets) ? source.bullets : [];
    const bulletIndices = bullets.map((b) => pushStr(b));
    const tags = Array.isArray(source.tags) ? source.tags : [];
    const tagIndices = tags.map((t) => pushStr(t));
    const sections = Array.isArray(source.sections) ? source.sections : [];
    const secPlans = sections.map((sec) => ({
      id: sec.id,
      titleIdx: pushStr(sec.title),
      paraIndices: (Array.isArray(sec.paragraphs) ? sec.paragraphs : []).map((p) =>
        pushStr(p)
      ),
    }));

    const out = await translateBatch(strings, target);

    const translation: InsightLocaleDraft = {
      locale: target,
      title: fixBrand(out[titleIdx] || source.title),
      subtitle: fixBrand(out[subtitleIdx] || source.subtitle),
      excerpt: fixBrand(out[excerptIdx] || source.excerpt),
      category: fixBrand(out[categoryIdx] || source.category),
      displayDate: fixBrand(out[dateIdx] || source.displayDate),
      readTime: fixBrand(out[readTimeIdx] || source.readTime),
      author: fixBrand(out[authorIdx] || source.author),
      authorRole: fixBrand(out[roleIdx] || source.authorRole),
      tags: tagIndices
        .map((idx, i) => fixBrand(out[idx] || tags[i] || ""))
        .filter(Boolean),
      bullets: bulletIndices.map((idx) => fixBrand(out[idx] ?? "")),
      sections: secPlans.map((sp) => ({
        id: sp.id,
        title: fixBrand(out[sp.titleIdx] ?? ""),
        paragraphs: sp.paraIndices.map((idx) => fixBrand(out[idx] ?? "")),
      })),
      detailImage: source.detailImage || "",
      imageCaption: fixBrand(out[captionIdx] || source.imageCaption),
      takeawayTitle: fixBrand(out[takeawayTitleIdx] || source.takeawayTitle),
      takeawayText: fixBrand(out[takeawayTextIdx] || source.takeawayText),
    };

    return NextResponse.json({ ok: true, translation });
  } catch (err) {
    console.error("POST /api/admin/insights/translate error:", err);
    return NextResponse.json(
      { error: "Translation service is busy. Try again or edit manually." },
      { status: 503 }
    );
  }
}
