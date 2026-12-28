import { GoogleGenAI } from "@google/genai";

export type StudioTargetLocale = "fr" | "es" | "ar";

export const STUDIO_LANG_NAMES: Record<StudioTargetLocale, string> = {
  fr: "French",
  es: "Spanish",
  ar: "Arabic",
};

const TRANSLATE_MODELS = ["gemini-4-hydrogen", "gemini-3.8-flash"] as const;
const BRAND_REGEX = /\b(ROACS|Roacs|roacs)\b/g;
const ARABIC_ROACS_REGEX = /روكس/g;
const KNOWN_UNCHANGED_TECH_TERMS =
  /\b(Roacs|ROACS|roacs|DevOps|CI\/CD|API|APIs|LLM|LLMs|ERP|SaaS|GDS|PNR|VPC|EHS|PPE|BOM|MRP|UI|UX|Flutter|React|Node\.js|Next\.js|TypeScript|PDF|URL|HTML|AWS|JSON|SQL|ISO|GDPR|SOC2)\b/g;

export function fixBrandText(text: string): string {
  return text.replace(ARABIC_ROACS_REGEX, "Roacs");
}

export function protectBrandTokens(text: string): {
  masked: string;
  tokens: string[];
} {
  const tokens: string[] = [];
  const masked = text.replace(BRAND_REGEX, (m) => {
    const idx = tokens.length;
    tokens.push(m);
    return `ZXROACS${idx}XZ`;
  });
  return { masked, tokens };
}

export function restoreBrandTokens(text: string, tokens: string[]): string {
  return fixBrandText(
    text.replace(/ZXROACS(\d+)XZ/gi, (_m, idx) => tokens[Number(idx)] ?? "Roacs")
  );
}

export function needsStudioRetry(
  original: string | undefined,
  translated: string | undefined,
  target: StudioTargetLocale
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

function expandAcronyms(text: string): string {
  return text
    .replace(/-/g, " ")
    .replace(/\bAI\b/g, "Artificial Intelligence")
    .replace(/\bIT\b/g, "Information Technology")
    .replace(/\bML\b/g, "Machine Learning")
    .replace(/\bROI\b/g, "Return on Investment");
}

export async function googleGtxTranslate(
  text: string,
  target: StudioTargetLocale
): Promise<string> {
  if (!text.trim()) return "";
  const { masked, tokens } = protectBrandTokens(text);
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
  return restoreBrandTokens(
    chunks.map((c) => String(c[0] ?? "")).join(""),
    tokens
  );
}

async function googleGtxRetryIfNeeded(
  original: string,
  translated: string,
  target: StudioTargetLocale
): Promise<string> {
  if (!needsStudioRetry(original, translated, target)) {
    return fixBrandText(translated.trim() || original);
  }
  const normalized = original.includes("-")
    ? original.replace(/-/g, " ")
    : original;
  try {
    const first = await googleGtxTranslate(normalized, target);
    if (!needsStudioRetry(normalized, first, target)) {
      return fixBrandText(first.trim());
    }
    const expanded = expandAcronyms(normalized);
    if (expanded !== normalized) {
      const second = await googleGtxTranslate(expanded, target);
      if (!needsStudioRetry(expanded, second, target)) {
        return fixBrandText(second.trim());
      }
    }
    return fixBrandText(first.trim() || translated.trim() || original);
  } catch {
    return fixBrandText(translated.trim() || original);
  }
}

export async function translateStringArrayWithFallback(
  strings: string[],
  target: StudioTargetLocale
): Promise<string[]> {
  if (strings.length === 0) return [];
  const nonEmptyIdx: number[] = [];
  for (let i = 0; i < strings.length; i++) {
    if (strings[i].trim()) nonEmptyIdx.push(i);
  }
  if (nonEmptyIdx.length === 0) return strings.map(() => "");

  const result = strings.map(() => "");
  const protectedItems = nonEmptyIdx.map((idx) =>
    protectBrandTokens(strings[idx])
  );
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  let usedGemini = false;

  if (apiKey) {
    const ai = new GoogleGenAI({ apiKey });
    const prompt = `Translate every string in the JSON array below into natural ${STUDIO_LANG_NAMES[target]} ("${target}").
Rules:
1. Return ONLY valid JSON: { "items": string[] } with exact length ${protectedItems.length} in the exact same order.
2. Translate ALL fields completely—categories, industries, titles, descriptions, challenges, solutions, results, chapters, checklists, highlights, audience roles, dates, reading times, and tags.
3. Preserve tokens like "ZXROACS0XZ" untouched in place, and translate surrounding words like "Team" or "Practice". Never transliterate Roacs/ROACS.
4. Keep enterprise editorial clarity.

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
            result[origIdx] = restoreBrandTokens(
              String(parsed.items[j] ?? strings[origIdx]),
              protectedItems[j].tokens
            );
          }
          usedGemini = true;
          break;
        }
      } catch {
        // try next model
      }
    }
  }

  if (!usedGemini) {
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
      const protectedChunk = chunk.map((c) => protectBrandTokens(c.text));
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
              "Content-Type":
                "application/x-www-form-urlencoded;charset=UTF-8",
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
              restoreBrandTokens(s.trim(), protectedChunk[idx].tokens)
            );
          }
        }
      } catch {
        // fallback below
      }

      if (!translatedChunk) {
        translatedChunk = [];
        for (const entry of chunk) {
          translatedChunk.push(await googleGtxTranslate(entry.text, target));
        }
      }

      for (let j = 0; j < chunk.length; j++) {
        result[chunk[j].idx] = translatedChunk[j];
      }
    }
  }

  return Promise.all(
    strings.map((orig, idx) =>
      orig.trim()
        ? googleGtxRetryIfNeeded(orig, result[idx] ?? "", target)
        : Promise.resolve("")
    )
  );
}
