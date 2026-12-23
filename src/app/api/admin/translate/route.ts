import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import { getAdminSession } from "@/lib/admin/auth";
import {
  fixBrandInBlockItems,
  planBlockItems,
  rebuildBlockItems,
} from "@/lib/admin/translateBlocks";

export const runtime = "nodejs";

type TargetLocale = "fr" | "es" | "ar";

const LANG_NAMES: Record<TargetLocale, string> = {
  fr: "French",
  es: "Spanish",
  ar: "Arabic",
};

const TRANSLATE_MODELS = [
  "gemini-4-hydrogen",
  "gemini-3.8-flash",
] as const;

const BRAND_REGEX = /\b(ROACS|Roacs|roacs)\b/g;
const ARABIC_ROACS_REGEX = /روكس/g;

function protectBrandNames(text: string): { masked: string; tokens: string[] } {
  const tokens: string[] = [];
  const masked = text.replace(BRAND_REGEX, (match) => {
    const idx = tokens.length;
    tokens.push(match);
    return `ZXROACS${idx}XZ`;
  });
  return { masked, tokens };
}

function restoreBrandNames(text: string, tokens: string[]): string {
  let out = text.replace(/ZXROACS(\d+)XZ/gi, (_m, idxStr) => {
    const idx = Number(idxStr);
    return tokens[idx] ?? "Roacs";
  });
  out = out.replace(ARABIC_ROACS_REGEX, "Roacs");
  return out;
}

function fixBrandInText(text: string): string {
  return text.replace(ARABIC_ROACS_REGEX, "Roacs");
}

function fixBrandDeep(obj: {
  category?: string;
  displayDate?: string;
  readTime?: string;
  author?: string;
  authorRole?: string;
  title?: string;
  subtitle?: string;
  excerpt?: string;
  body?: {
    layout?: unknown;
    keyTakeaways?: unknown[];
    sections?: unknown[];
    blocks?: unknown[];
    sidebarBlocks?: unknown[];
  };
}) {
  const fixedBlocks = fixBrandInBlockItems(obj.body?.blocks, fixBrandInText);
  const fixedSidebarBlocks = fixBrandInBlockItems(
    obj.body?.sidebarBlocks,
    fixBrandInText
  );
  return {
    ...obj,
    ...(obj.category ? { category: fixBrandInText(obj.category) } : {}),
    ...(obj.displayDate ? { displayDate: fixBrandInText(obj.displayDate) } : {}),
    ...(obj.readTime ? { readTime: fixBrandInText(obj.readTime) } : {}),
    ...(obj.author ? { author: fixBrandInText(obj.author) } : {}),
    ...(obj.authorRole ? { authorRole: fixBrandInText(obj.authorRole) } : {}),
    ...(obj.title ? { title: fixBrandInText(obj.title) } : {}),
    ...(obj.subtitle ? { subtitle: fixBrandInText(obj.subtitle) } : {}),
    ...(obj.excerpt ? { excerpt: fixBrandInText(obj.excerpt) } : {}),
    body: {
      ...(obj.body?.layout ? { layout: obj.body.layout } : {}),
      keyTakeaways: Array.isArray(obj.body?.keyTakeaways)
        ? obj.body!.keyTakeaways.map((k) => fixBrandInText(String(k ?? "")))
        : [],
      ...(fixedBlocks ? { blocks: fixedBlocks } : {}),
      ...(fixedSidebarBlocks ? { sidebarBlocks: fixedSidebarBlocks } : {}),
      sections: Array.isArray(obj.body?.sections)
        ? obj.body!.sections.map((raw) => {
            const s = raw as Record<string, unknown>;
            const cs = s.codeSnippet as { label?: unknown; code?: unknown } | undefined;
            return {
              ...s,
              heading: fixBrandInText(String(s.heading ?? "")),
              ...(s.html ? { html: fixBrandInText(String(s.html)) } : {}),
              ...(cs && cs.code
                ? {
                    codeSnippet: {
                      label: fixBrandInText(String(cs.label ?? "Code")),
                      code: String(cs.code),
                    },
                  }
                : {}),
            };
          })
        : [],
    },
  };
}

async function generateJsonWithGemini(
  ai: GoogleGenAI,
  prompt: string
): Promise<Record<string, unknown>> {
  let lastErr: unknown;
  for (const model of TRANSLATE_MODELS) {
    try {
      const response = await ai.models.generateContent({
        model,
        contents: prompt,
        config: {
          abortSignal: AbortSignal.timeout(15000),
          responseMimeType: "application/json",
          ...(model.includes("3.8")
            ? { thinkingConfig: { thinkingBudget: 0 } }
            : {}),
        },
      });
      const text = response.text?.trim() ?? "{}";
      return JSON.parse(text) as Record<string, unknown>;
    } catch (err) {
      lastErr = err;
    }
  }
  throw lastErr ?? new Error("All Gemini translation models failed");
}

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
  category?: string;
  displayDate?: string;
  readTime?: string;
  author?: string;
  authorRole?: string;
  tags?: string[];
  body?: {
    layout?: string;
    keyTakeaways?: unknown[];
    sections?: RawSection[];
    blocks?: Record<string, unknown>[];
    sidebarBlocks?: Record<string, unknown>[];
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
  const layout =
    rawBody?.layout === "left-sidebar" ||
    rawBody?.layout === "wide" ||
    rawBody?.layout === "minimal" ||
    rawBody?.layout === "split-hero"
      ? rawBody.layout
      : "classic";

  const keyTakeaways = Array.isArray(rawBody?.keyTakeaways)
    ? rawBody.keyTakeaways.map((k) => String(k ?? "")).filter((k) => k.trim())
    : [];

  const blocks = Array.isArray(rawBody?.blocks) ? rawBody.blocks : [];
  const sidebarBlocks = Array.isArray(rawBody?.sidebarBlocks)
    ? rawBody.sidebarBlocks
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

  return { layout, keyTakeaways, blocks, sidebarBlocks, sections };
}

/**
 * Translates an array of strings in a SINGLE batched request so the VPS IP
 * never gets rate-limited by firing 20 separate HTTP calls.
 */
async function translateSingleText(
  text: string,
  target: TargetLocale
): Promise<string> {
  if (!text.trim()) return "";

  const { masked, tokens } = protectBrandNames(text);

  const body = new URLSearchParams({
    client: "gtx",
    sl: "en",
    tl: target,
    dt: "t",
    q: masked,
  });

  try {
    const res = await fetch("https://translate.googleapis.com/translate_a/single", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      },
      body: body.toString(),
      signal: AbortSignal.timeout(8000),
    });
    if (res.ok) {
      const data = (await res.json()) as unknown[];
      const segments = Array.isArray(data[0]) ? (data[0] as unknown[][]) : [];
      const out = segments.map((s) => String(s[0] ?? "")).join("");
      if (out.trim()) return restoreBrandNames(out, tokens);
    }
  } catch {
    // fall through
  }

  const mmRes = await fetch(
    `https://api.mymemory.translated.net/get?q=${encodeURIComponent(masked.slice(0, 480))}&langpair=en|${target}`,
    { signal: AbortSignal.timeout(8000) }
  );
  if (!mmRes.ok) throw new Error(`Translate HTTP ${mmRes.status}`);
  const mmData = (await mmRes.json()) as {
    responseStatus?: number;
    responseData?: { translatedText?: string };
  };
  if (mmData.responseStatus && mmData.responseStatus !== 200) {
    throw new Error(`MyMemory HTTP ${mmData.responseStatus}`);
  }
  const translated = mmData.responseData?.translatedText;
  if (!translated) throw new Error("Empty translation");
  return restoreBrandNames(translated, tokens);
}

/**
 * Translates an array of strings cleanly: skips empty items, chunks into ~1200-char
 * POST batches with alphanumeric separator XQZ9911, and falls back per-chunk if needed.
 */
async function batchTranslateStrings(
  strings: string[],
  target: TargetLocale
): Promise<string[]> {
  if (strings.length === 0) return [];

  const result = new Array<string>(strings.length).fill("");
  const nonEmpty: { idx: number; text: string }[] = [];
  for (let i = 0; i < strings.length; i++) {
    if (strings[i].trim()) {
      nonEmpty.push({ idx: i, text: strings[i].trim() });
    }
  }
  if (nonEmpty.length === 0) return result;

  // Group into chunks under ~1200 chars
  const chunks: typeof nonEmpty[] = [];
  let current: typeof nonEmpty = [];
  let currentLen = 0;
  for (const item of nonEmpty) {
    if (current.length > 0 && currentLen + item.text.length > 1200) {
      chunks.push(current);
      current = [];
      currentLen = 0;
    }
    current.push(item);
    currentLen += item.text.length + 12;
  }
  if (current.length > 0) chunks.push(current);

  const SEP = "\nXQZ9911\n";

  for (const chunk of chunks) {
    const protectedItems = chunk.map((c) => protectBrandNames(c.text));
    const joined = protectedItems.map((p) => p.masked).join(SEP);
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
            "User-Agent":
              "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
          },
          body: body.toString(),
          signal: AbortSignal.timeout(8000),
        }
      );
      if (res.ok) {
        const data = (await res.json()) as unknown[];
        const segments = Array.isArray(data[0]) ? (data[0] as unknown[][]) : [];
        const combined = segments.map((s) => String(s[0] ?? "")).join("");
        const split = combined.split(/\s*XQZ9911\s*/i);
        if (split.length === chunk.length) {
          translatedChunk = split.map((s, idx) =>
            restoreBrandNames(s.trim(), protectedItems[idx].tokens)
          );
        }
      }
    } catch (err) {
      console.warn("Google batch chunk failed:", err);
    }

    if (!translatedChunk) {
      translatedChunk = [];
      for (const item of chunk) {
        translatedChunk.push(await translateSingleText(item.text, target));
      }
    }

    for (let j = 0; j < chunk.length; j++) {
      result[chunk[j].idx] = translatedChunk[j];
    }
  }

  return result;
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

function needsTranslationRetry(
  original: string | undefined,
  translated: string | undefined,
  target: TargetLocale
): boolean {
  const orig = (original ?? "").trim();
  if (!orig || !/[a-zA-Z]/.test(orig)) return false;

  const out = (translated ?? "").trim();
  if (!out) return true;

  if (target === "ar") {
    // Arabic translations of English words/phrases must contain Arabic script
    return !/[\u0600-\u06FF]/.test(out);
  }

  return orig.length > 3 && out.toLowerCase() === orig.toLowerCase();
}

function expandAcronymsForRetry(text: string): string {
  return text.replace(/\bAI\b/g, "Artificial Intelligence");
}

async function translateSingleFieldWithRetry(
  text: string,
  target: TargetLocale
): Promise<string> {
  const first = await translateSingleText(text, target);
  if (!needsTranslationRetry(text, first, target)) return first;

  const expanded = expandAcronymsForRetry(text);
  if (expanded !== text) {
    const second = await translateSingleText(expanded, target);
    if (!needsTranslationRetry(expanded, second, target)) return second;
  }
  return first;
}

async function ensureMetadataTranslated(
  fields: {
    category: string;
    displayDate: string;
    readTime: string;
    subtitle: string;
    authorRole: string;
    title: string;
    excerpt: string;
  },
  originals: {
    category?: string;
    displayDate?: string;
    readTime?: string;
    subtitle?: string;
    authorRole?: string;
    title?: string;
    excerpt?: string;
  },
  target: TargetLocale,
  ai?: GoogleGenAI
) {
  const keys = [
    "category",
    "displayDate",
    "readTime",
    "subtitle",
    "authorRole",
    "title",
    "excerpt",
  ] as const;

  const missing: Partial<Record<(typeof keys)[number], string>> = {};
  for (const k of keys) {
    if (needsTranslationRetry(originals[k], fields[k], target)) {
      missing[k] = originals[k]!.trim();
    }
  }

  if (Object.keys(missing).length === 0) return fields;

  const result = { ...fields };

  if (ai) {
    try {
      const fixPrompt = `Translate every JSON value into natural ${LANG_NAMES[target]} ("${target}").
Do NOT leave any value in English. For example, in Arabic translate "Applied AI" as "الذكاء الاصطناعي التطبيقي", "Edge Vision" as "الرؤية على الحافة", "Dec 2026" as "ديسمبر 2026", "7 min read" as "7 دقائق قراءة".
CRITICAL: NEVER translate or transliterate "ROACS" or "Roacs" (never write "روكس" or "Rox"); keep "ROACS"/"Roacs" in exact Latin characters.
Return ONLY valid JSON with the exact same keys:
${JSON.stringify(missing)}`;

      const fixed = (await generateJsonWithGemini(ai, fixPrompt)) as Record<
        string,
        string
      >;
      for (const k of Object.keys(missing) as (typeof keys)[number][]) {
        if (fixed[k] && !needsTranslationRetry(missing[k], fixed[k], target)) {
          result[k] = fixBrandInText(fixed[k].trim());
          delete missing[k];
        }
      }
    } catch {
      // fall through to single-text retry
    }
  }

  const remainingKeys = Object.keys(missing) as (typeof keys)[number][];
  await Promise.all(
    remainingKeys.map(async (k) => {
      try {
        const retried = await translateSingleFieldWithRetry(missing[k]!, target);
        if (retried.trim()) {
          result[k] = retried.trim();
        }
      } catch {
        // keep existing value if single retry fails
      }
    })
  );

  return result;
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
  const categoryIdx = pushStr(payload.category ?? "");
  const displayDateIdx = pushStr(payload.displayDate ?? "");
  const readTimeIdx = pushStr(payload.readTime ?? "");
  const authorIdx = pushStr(payload.author ?? "");
  const authorRoleIdx = pushStr(payload.authorRole ?? "");
  const rawTags = Array.isArray(payload.tags)
    ? payload.tags.map((t) => String(t ?? "").trim()).filter(Boolean)
    : [];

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

  const blockPlans = planBlockItems(
    normalizedBody.blocks,
    pushStr,
    extractTextAndRebuildHtml
  );
  const sidebarPlans = planBlockItems(
    normalizedBody.sidebarBlocks,
    pushStr,
    extractTextAndRebuildHtml
  );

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

  const repaired = await ensureMetadataTranslated(
    {
      title: newTitle,
      subtitle: translatedAll[subtitleIdx] ?? "",
      excerpt: translatedAll[excerptIdx] ?? "",
      category: translatedAll[categoryIdx] ?? payload.category ?? "",
      displayDate: translatedAll[displayDateIdx] ?? payload.displayDate ?? "",
      readTime: translatedAll[readTimeIdx] ?? payload.readTime ?? "",
      authorRole: translatedAll[authorRoleIdx] ?? payload.authorRole ?? "",
    },
    payload,
    target
  );

  const blocks = rebuildBlockItems(blockPlans, translatedAll, fixBrandInText);
  const sidebarBlocks = rebuildBlockItems(
    sidebarPlans,
    translatedAll,
    fixBrandInText
  );

  return {
    title: fixBrandInText(repaired.title),
    subtitle: fixBrandInText(repaired.subtitle),
    excerpt: fixBrandInText(repaired.excerpt),
    category: fixBrandInText(repaired.category),
    displayDate: fixBrandInText(repaired.displayDate),
    readTime: fixBrandInText(repaired.readTime),
    author: fixBrandInText(translatedAll[authorIdx] ?? payload.author ?? ""),
    authorRole: fixBrandInText(repaired.authorRole),
    tags: rawTags,
    body: {
      layout: normalizedBody.layout,
      keyTakeaways,
      ...(blocks.length > 0 ? { blocks } : {}),
      ...(sidebarBlocks.length > 0 ? { sidebarBlocks } : {}),
      sections,
    },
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

    const rawTags = Array.isArray(payload.tags)
      ? payload.tags.map((t) => String(t ?? "").trim()).filter(Boolean)
      : [];

    if (apiKey) {
      try {
        const ai = new GoogleGenAI({ apiKey });
        const prompt = `Translate the following English JSON into ${LANG_NAMES[target]} ("${target}").
Rules:
1. Return ONLY valid JSON: { "category": string, "displayDate": string, "readTime": string, "author": string, "authorRole": string, "title": string, "subtitle": string, "excerpt": string, "body": { "layout": string, "keyTakeaways": string[], "blocks": [...], "sidebarBlocks": [...], "sections": [...] } }.
2. Keep the EXACT same number of items in "keyTakeaways" (${normalizedBody.keyTakeaways.length}), "blocks" (${normalizedBody.blocks.length}), "sidebarBlocks" (${normalizedBody.sidebarBlocks.length}), and "sections" (${normalizedBody.sections.length}). Never merge or omit blocks, sidebarBlocks, or sections.
3. CRITICAL COMPANY NAME RULE: "ROACS" / "Roacs" is our company name. NEVER translate, transliterate (NEVER write "روكس" or "Rox"), or change its spelling in ANY language—always keep "ROACS" or "Roacs" in exact Latin letters everywhere (for example in Arabic: "ممارسة Roacs للذكاء الاصطناعي").
4. ALWAYS translate "category", "displayDate" (month name), "readTime" (e.g. "7 min read"), "authorRole", "title", "subtitle", "excerpt", and all block, sidebarBlock, and section text fields ("heading", "html", "leftHtml", "rightHtml", "caption", "title", "text", "label", "description", "buttonText", "images[].caption", "items[]" strings, "items[].label", "items[].question", "items[].answer", "headers[]", "rows[][]") and "keyTakeaways" into ${LANG_NAMES[target]}. For "author", translate descriptive practice/team words (like "Practice", "Team") while keeping "Roacs" / "ROACS" and personal names unchanged.
5. Preserve all HTML tags in "html", "leftHtml", and "rightHtml", and keep "layout", block "id", "type", "url", "image", "images[].url", "href", "buttonHref", "width", "imagePosition", "columns", "style", "variant", "theme", "align", "headingLevel", "code", "codeSnippet.code", and "items[].value" unchanged.

Input:
${JSON.stringify({
  category: payload.category ?? "",
  displayDate: payload.displayDate ?? "",
  readTime: payload.readTime ?? "",
  author: payload.author ?? "",
  authorRole: payload.authorRole ?? "",
  title: payload.title ?? "",
  subtitle: payload.subtitle ?? "",
  excerpt: payload.excerpt ?? "",
  body: normalizedBody,
})}`;

        const parsed = (await generateJsonWithGemini(ai, prompt)) as {
          category?: string;
          displayDate?: string;
          readTime?: string;
          author?: string;
          authorRole?: string;
          title?: string;
          subtitle?: string;
          excerpt?: string;
          body?: {
            layout?: unknown;
            keyTakeaways?: unknown[];
            blocks?: unknown[];
            sidebarBlocks?: unknown[];
            sections?: unknown[];
          };
        };

        const returnedSections = parsed.body?.sections;
        const returnedBlocks = parsed.body?.blocks;
        const returnedSidebar = parsed.body?.sidebarBlocks;
        const countMatches =
          Array.isArray(returnedSections) &&
          returnedSections.length === normalizedBody.sections.length &&
          (normalizedBody.blocks.length === 0 ||
            (Array.isArray(returnedBlocks) &&
              returnedBlocks.length === normalizedBody.blocks.length)) &&
          (normalizedBody.sidebarBlocks.length === 0 ||
            (Array.isArray(returnedSidebar) &&
              returnedSidebar.length === normalizedBody.sidebarBlocks.length));

        const actuallyTranslated =
          parsed.title &&
          parsed.title.trim().toLowerCase() !== payload.title.trim().toLowerCase();

        if (actuallyTranslated && countMatches) {
          const repaired = await ensureMetadataTranslated(
            {
              category: parsed.category ?? "",
              displayDate: parsed.displayDate ?? "",
              readTime: parsed.readTime ?? "",
              subtitle: parsed.subtitle ?? "",
              authorRole: parsed.authorRole ?? "",
              title: parsed.title ?? "",
              excerpt: parsed.excerpt ?? "",
            },
            payload,
            target,
            ai
          );
          const cleaned = fixBrandDeep({
            ...parsed,
            ...repaired,
            body: {
              ...parsed.body,
              layout: normalizedBody.layout,
            },
          });
          return NextResponse.json({
            ok: true,
            translation: {
              ...cleaned,
              tags: rawTags,
            },
          });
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
