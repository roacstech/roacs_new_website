import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import type { ComponentData, Data } from "@puckeditor/core";
import { getAdminSession } from "@/lib/admin/auth";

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
    const i = tokens.length;
    tokens.push(m);
    return `ZXROACS${i}XZ`;
  });
  return { masked, tokens };
}

function restoreBrand(text: string, tokens: string[]): string {
  return fixBrand(
    text.replace(/ZXROACS(\d+)XZ/gi, (_m, i) => tokens[Number(i)] ?? "Roacs")
  );
}

const TRANSLATABLE_SIMPLE_KEYS = [
  "title",
  "excerpt",
  "category",
  "date",
  "readTime",
  "authorRole",
  "text",
  "heading",
  "label",
  "alt",
  "caption",
  "codeLabel",
  "headersText",
  "buttonText",
  "description",
] as const;

const TRANSLATABLE_HTML_KEYS = ["content", "body", "html"] as const;

interface TextSlotRef {
  apply: (translated: string) => void;
}

function collectTranslatableFields(
  data: Data,
  target: TargetLocale
): {
  cloned: Data;
  strings: string[];
  refs: TextSlotRef[];
} {
  const cloned = JSON.parse(JSON.stringify(data)) as Data;
  const strings: string[] = [];
  const refs: TextSlotRef[] = [];

  const pushString = (val: string, apply: (t: string) => void) => {
    if (!val.trim()) return;
    strings.push(val);
    refs.push({ apply });
  };

  const normalizeHtmlForLocale = (html: string): string => {
    if (target !== "ar") return html;
    return html
      .replace(/\sdir=(["'])ltr\1/gi, "")
      .replace(/text-align\s*:\s*left/gi, "text-align: right");
  };

  const walkComponent = (item: ComponentData) => {
    const props = (item.props ?? {}) as Record<string, unknown>;

    if (target === "ar") {
      if (props.align === "left") props.align = "start";
      if (props.blockAlign === "left") props.blockAlign = "left";
    }

    for (const k of TRANSLATABLE_SIMPLE_KEYS) {
      if (typeof props[k] === "string" && (props[k] as string).trim()) {
        // Keep CodeBlock label concise or translate label cleanly; never touch `code`
        pushString(props[k] as string, (t) => {
          props[k] = t;
        });
      }
    }

    for (const k of TRANSLATABLE_HTML_KEYS) {
      if (typeof props[k] === "string" && (props[k] as string).trim()) {
        pushString(props[k] as string, (t) => {
          props[k] = normalizeHtmlForLocale(t);
        });
      }
    }

    if (Array.isArray(props.items)) {
      for (const rawEntry of props.items) {
        if (!rawEntry || typeof rawEntry !== "object") continue;
        const entry = rawEntry as Record<string, unknown>;
        for (const subKey of ["text", "label", "question", "answer"] as const) {
          if (typeof entry[subKey] === "string" && (entry[subKey] as string).trim()) {
            pushString(entry[subKey] as string, (t) => {
              entry[subKey] = t;
            });
          }
        }
      }
    }

    if (Array.isArray(props.rows)) {
      for (const rawRow of props.rows) {
        if (!rawRow || typeof rawRow !== "object") continue;
        const row = rawRow as Record<string, unknown>;
        if (typeof row.cells === "string" && row.cells.trim()) {
          pushString(row.cells, (t) => {
            row.cells = t;
          });
        }
      }
    }

    if (Array.isArray(props.images)) {
      for (const rawImg of props.images) {
        if (!rawImg || typeof rawImg !== "object") continue;
        const img = rawImg as Record<string, unknown>;
        if (typeof img.caption === "string" && img.caption.trim()) {
          pushString(img.caption, (t) => {
            img.caption = t;
          });
        }
      }
    }

    const slotKeys = [
      "leftColumn",
      "rightColumn",
      "col3",
      "col4",
      "col5",
      "col6",
      "content",
      "cell1",
      "cell2",
      "cell3",
      "cell4",
      "cell5",
      "cell6",
      "cell7",
      "cell8",
      "cell9",
      "cell10",
      "cell11",
      "cell12",
      "cell13",
      "cell14",
      "cell15",
      "cell16",
    ] as const;
    for (const slotKey of slotKeys) {
      if (Array.isArray(props[slotKey])) {
        for (const nested of props[slotKey] as ComponentData[]) {
          walkComponent(nested);
        }
      }
    }
  };

  const rootProps = (cloned.root?.props ?? {}) as Record<string, unknown>;
  for (const k of [
    "title",
    "excerpt",
    "category",
    "date",
    "readTime",
    "authorRole",
    "tagsCsv",
  ] as const) {
    if (typeof rootProps[k] === "string" && (rootProps[k] as string).trim()) {
      pushString(rootProps[k] as string, (t) => {
        rootProps[k] = t;
      });
    }
  }
  if (typeof rootProps.author === "string" && rootProps.author.trim()) {
    pushString(rootProps.author, (t) => {
      rootProps.author = t;
    });
  }
  if (Array.isArray(rootProps.sidebar)) {
    for (const sb of rootProps.sidebar as ComponentData[]) {
      walkComponent(sb);
    }
  }

  if (Array.isArray(rootProps.afterSidebar)) {
    for (const ab of rootProps.afterSidebar as ComponentData[]) {
      walkComponent(ab);
    }
  }

  for (const comp of cloned.content || []) {
    walkComponent(comp);
  }

  return { cloned, strings, refs };
}

async function googleGtxTranslateOne(
  text: string,
  target: TargetLocale
): Promise<string> {
  if (!text.trim()) return text;
  const { masked, tokens } = protectBrand(text);
  const body = new URLSearchParams({
    client: "gtx",
    sl: "en",
    tl: target,
    dt: "t",
    q: masked,
  });
  const res = await fetch(
    `https://translate.googleapis.com/translate_a/single?${body.toString()}`,
    { headers: { "User-Agent": "Mozilla/5.0" } }
  );
  if (!res.ok) throw new Error(`Translate HTTP ${res.status}`);
  const data = (await res.json()) as unknown[];
  const chunks = Array.isArray(data?.[0]) ? (data[0] as unknown[][]) : [];
  const joined = chunks
    .map((part) => (Array.isArray(part) ? String(part[0] ?? "") : ""))
    .join("");
  return restoreBrand(joined || masked, tokens);
}

async function translateBatchWithGemini(
  strings: string[],
  target: TargetLocale
): Promise<string[]> {
  if (strings.length === 0) return strings;
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  const protectedList = strings.map(protectBrand);

  if (apiKey) {
    const ai = new GoogleGenAI({ apiKey });
    const prompt = `Translate every item in the JSON string array below into natural ${LANG_NAMES[target]} ("${target}").
Rules:
1. Return ONLY a valid JSON object: { "items": string[] } with the EXACT same length (${protectedList.length}) in the exact same order.
2. Translate ALL human-readable fields completely into ${LANG_NAMES[target]} — including category names (such as "IT Services", "Applied AI", "Web Security", "Cloud Native", "Case Study", "Custom SaaS", "Engineering"), titles, subtitles, excerpts, read-time labels, dates, author roles, tags, buttons, and body text. Do NOT leave English category names untranslated.
3. Preserve any HTML tags (<p>, <strong>, <em>, <a>, <ul>, <li>, <blockquote>, <code>) and any pipe "|" separators intact; only translate human-readable text.
4. Preserve tokens like "ZXROACS0XZ" untouched in place.
5. Keep formatting concise and editorial.

Input array:
${JSON.stringify(protectedList.map((p) => p.masked))}`;

    for (const model of TRANSLATE_MODELS) {
      try {
        const response = await ai.models.generateContent({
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
        const raw = JSON.parse(response.text?.trim() ?? "{}") as {
          items?: unknown[];
        };
        if (Array.isArray(raw.items) && raw.items.length === strings.length) {
          return raw.items.map((val, idx) =>
            restoreBrand(String(val ?? strings[idx]), protectedList[idx].tokens)
          );
        }
      } catch {
        // try next model
      }
    }
  }

  return Promise.all(strings.map((s) => googleGtxTranslateOne(s, target)));
}

export async function POST(req: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await req.json()) as {
      targetLocale?: TargetLocale;
      puckData?: Data;
      subtitle?: string;
    };
    const target = body.targetLocale;
    if (target !== "fr" && target !== "es" && target !== "ar") {
      return NextResponse.json(
        { error: "Target language must be fr, es, or ar." },
        { status: 400 }
      );
    }
    if (!body.puckData || !Array.isArray(body.puckData.content)) {
      return NextResponse.json(
        { error: "Valid Puck data is required." },
        { status: 400 }
      );
    }

    const enCategory =
      typeof (body.puckData.root?.props as Record<string, unknown>)?.category ===
      "string"
        ? String(
            (body.puckData.root?.props as Record<string, unknown>).category
          ).trim()
        : "";

    const { cloned, strings, refs } = collectTranslatableFields(
      body.puckData,
      target
    );

    let translatedSubtitle =
      typeof body.subtitle === "string" ? body.subtitle.trim() : "";
    if (translatedSubtitle) {
      strings.push(translatedSubtitle);
      refs.push({
        apply: (t: string) => {
          translatedSubtitle = t;
        },
      });
    }

    const translated = await translateBatchWithGemini(strings, target);
    for (let i = 0; i < refs.length; i++) {
      refs[i].apply(fixBrand(translated[i] ?? strings[i]));
    }

    if (cloned.root?.props) {
      const rp = cloned.root.props as Record<string, unknown>;
      rp.locale = target;
      const curCat = typeof rp.category === "string" ? rp.category.trim() : "";
      if (enCategory && (!curCat || curCat.toLowerCase() === enCategory.toLowerCase())) {
        try {
          const catGtx = await googleGtxTranslateOne(enCategory, target);
          if (catGtx.trim()) {
            rp.category = fixBrand(catGtx.trim());
          }
        } catch {
          // keep fallback if network translation fails
        }
      }
    }

    return NextResponse.json({
      ok: true,
      puckData: cloned,
      ...(translatedSubtitle ? { subtitle: translatedSubtitle } : {}),
    });
  } catch (err) {
    console.error("POST /api/admin/puck-test/translate error:", err);
    return NextResponse.json(
      { error: "Failed to translate Puck article JSON." },
      { status: 503 }
    );
  }
}
