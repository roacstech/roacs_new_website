import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import { getAdminSession } from "@/lib/admin/auth";
import type { InsightLocaleDraft } from "@/lib/admin/insightTypes";
import { INSIGHT_CATEGORY_TRANSLATIONS } from "@/lib/translations/insightsPage";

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

const KNOWN_UNCHANGED_TECH_TERMS =
  /\b(Roacs|ROACS|roacs|DevOps|CI\/CD|API|APIs|LLM|LLMs|ERP|SaaS|GDS|PNR|VPC|EHS|PPE|BOM|MRP|UI|UX|Flutter|React|Node\.js|Next\.js|TypeScript|PDF|URL|HTML|AWS)\b/g;

function needsTranslationRetry(
  original: string | undefined,
  translated: string | undefined,
  target: TargetLocale
): boolean {
  const orig = (original ?? "").trim();
  if (!orig || !/[a-zA-Z]/.test(orig)) return false;

  const strippedOrig = orig
    .replace(KNOWN_UNCHANGED_TECH_TERMS, "")
    .replace(/[^a-zA-Z]/g, "")
    .trim();
  if (!strippedOrig) return false;

  const out = (translated ?? "").trim();
  if (!out) return true;

  if (target === "ar") {
    return !/[\u0600-\u06FF]/.test(out);
  }

  return strippedOrig.length > 3 && out.toLowerCase() === orig.toLowerCase();
}

function expandForRetry(text: string): string {
  return text
    .replace(/-/g, " ")
    .replace(/\bAI\b/g, "Artificial Intelligence")
    .replace(/\bIT\b/g, "Information Technology")
    .replace(/\bML\b/g, "Machine Learning")
    .replace(/\bROI\b/g, "Return on Investment");
}

async function googleGtxRetryIfNeeded(
  original: string,
  translated: string,
  target: TargetLocale
): Promise<string> {
  if (!needsTranslationRetry(original, translated, target)) {
    return translated.trim() || original;
  }

  const normalizedOrig = original.includes("-")
    ? original.replace(/-/g, " ")
    : original;
  try {
    const first = await googleGtxOne(normalizedOrig, target);
    if (!needsTranslationRetry(normalizedOrig, first, target)) {
      return first.trim();
    }
    const expanded = expandForRetry(normalizedOrig);
    if (expanded !== normalizedOrig) {
      const second = await googleGtxOne(expanded, target);
      if (!needsTranslationRetry(expanded, second, target)) {
        return second.trim();
      }
    }
    return first.trim() || translated.trim() || original;
  } catch {
    return translated.trim() || original;
  }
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
2. NEVER leave any English sentence, phrase, heading, paragraph, category name, role, date month, reading time, or tag untranslated. Even short categories ("Applied AI", "Staff Augmentation", "Mobile Engineering", "Web Security"), dates ("28 Mar, 2026"), reading times ("5 min read"), and author roles MUST be translated into natural ${LANG_NAMES[target]}.
3. Preserve tokens like "ZXROACS0XZ" untouched in place, and DO translate surrounding words like "Team" or "Practice" (for example in Arabic: "ZXROACS0XZ Team" -> "فريق ZXROACS0XZ", in French: "Équipe ZXROACS0XZ", in Spanish: "Equipo de ZXROACS0XZ"). Never transliterate Roacs/ROACS.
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
    const tagIndices = tags.map((t) => pushStr(String(t ?? "").replace(/-/g, " ")));
    const sections = Array.isArray(source.sections) ? source.sections : [];
    const secPlans = sections.map((sec) => ({
      id: sec.id,
      titleIdx: pushStr(sec.title),
      paraIndices: (Array.isArray(sec.paragraphs) ? sec.paragraphs : []).map((p) =>
        pushStr(p)
      ),
    }));

    const out = await translateBatch(strings, target);

    // Retry any single field/string left untranslated
    const verifiedOut = await Promise.all(
      strings.map((orig, idx) =>
        orig.trim()
          ? googleGtxRetryIfNeeded(orig, out[idx] ?? "", target)
          : Promise.resolve("")
      )
    );

    const catKey = (source.category ?? "").trim().toLowerCase();
    const mappedCategory = INSIGHT_CATEGORY_TRANSLATIONS[catKey]?.[target];

    const translation: InsightLocaleDraft = {
      locale: target,
      title: fixBrand(verifiedOut[titleIdx] || source.title),
      subtitle: fixBrand(verifiedOut[subtitleIdx] || source.subtitle),
      excerpt: fixBrand(verifiedOut[excerptIdx] || source.excerpt),
      category: fixBrand(
        mappedCategory || verifiedOut[categoryIdx] || source.category
      ),
      displayDate: fixBrand(verifiedOut[dateIdx] || source.displayDate),
      readTime: fixBrand(verifiedOut[readTimeIdx] || source.readTime),
      author: fixBrand(verifiedOut[authorIdx] || source.author),
      authorRole: fixBrand(verifiedOut[roleIdx] || source.authorRole),
      tags: tagIndices
        .map((idx, i) => fixBrand(verifiedOut[idx] || tags[i] || ""))
        .filter(Boolean),
      bullets: bulletIndices.map((idx) => fixBrand(verifiedOut[idx] ?? "")),
      sections: secPlans.map((sp) => ({
        id: sp.id,
        title: fixBrand(verifiedOut[sp.titleIdx] ?? ""),
        paragraphs: sp.paraIndices.map((idx) => fixBrand(verifiedOut[idx] ?? "")),
      })),
      detailImage: source.detailImage || "",
      imageCaption: fixBrand(verifiedOut[captionIdx] || source.imageCaption),
      takeawayTitle: fixBrand(
        verifiedOut[takeawayTitleIdx] || source.takeawayTitle
      ),
      takeawayText: fixBrand(verifiedOut[takeawayTextIdx] || source.takeawayText),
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
