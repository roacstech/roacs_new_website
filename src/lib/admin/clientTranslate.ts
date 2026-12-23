import { planBlockItems, rebuildBlockItems } from "@/lib/admin/translateBlocks";

export type TargetLocale = "fr" | "es" | "ar";

interface RawSection {
  heading?: string;
  image?: string;
  html?: string;
  paragraphs?: string[];
  bullets?: string[];
  callout?: string;
  codeSnippet?: { label?: string; code?: string };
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

function extractTextAndRebuildHtml(html: string) {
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
  return text
    .replace(/ZXROACS(\d+)XZ/gi, (_m, idxStr) => {
      const idx = Number(idxStr);
      return tokens[idx] ?? "Roacs";
    })
    .replace(ARABIC_ROACS_REGEX, "Roacs");
}

async function googleBrowserTranslateOne(
  text: string,
  target: TargetLocale
): Promise<string> {
  if (!text.trim()) return "";
  const { masked, tokens } = protectBrandNames(text);
  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${target}&dt=t&q=${encodeURIComponent(masked)}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = (await res.json()) as unknown[];
  const segments = Array.isArray(data[0]) ? (data[0] as unknown[][]) : [];
  return restoreBrandNames(
    segments.map((s) => String(s[0] ?? "")).join(""),
    tokens
  );
}

function needsBrowserRetry(
  original: string | undefined,
  translated: string | undefined,
  target: TargetLocale
): boolean {
  const orig = (original ?? "").trim();
  if (!orig || !/[a-zA-Z]/.test(orig)) return false;
  const out = (translated ?? "").trim();
  if (!out) return true;
  if (target === "ar") return !/[\u0600-\u06FF]/.test(out);
  return orig.length > 3 && out.toLowerCase() === orig.toLowerCase();
}

async function retryBrowserField(
  original: string | undefined,
  translated: string | undefined,
  target: TargetLocale
): Promise<string> {
  const fallback = (translated ?? "").trim() || (original ?? "").trim();
  if (!needsBrowserRetry(original, translated, target)) return fallback;

  const orig = (original ?? "").trim();
  try {
    const first = await googleBrowserTranslateOne(orig, target);
    if (!needsBrowserRetry(orig, first, target)) return first.trim();

    const expanded = orig.replace(/\bAI\b/g, "Artificial Intelligence");
    if (expanded !== orig) {
      const second = await googleBrowserTranslateOne(expanded, target);
      if (!needsBrowserRetry(expanded, second, target)) return second.trim();
    }
    return first.trim() || fallback;
  } catch {
    return fallback;
  }
}

/**
 * Browser-side fallback translation (uses visitor's browser IP instead of VPS IP,
 * avoiding datacenter IP blocks if Gemini is temporarily overloaded).
 */
export async function browserTranslateBlog(params: {
  targetLocale: TargetLocale;
  title: string;
  subtitle: string;
  excerpt: string;
  category?: string;
  displayDate?: string;
  readTime?: string;
  author?: string;
  authorRole?: string;
  tags?: string[];
  body: {
    layout?: string;
    keyTakeaways?: unknown[];
    sections?: RawSection[];
    blocks?: Record<string, unknown>[];
    sidebarBlocks?: Record<string, unknown>[];
  };
}) {
  const { targetLocale } = params;
  const allStrings: string[] = [];
  const pushStr = (s: string) => {
    const idx = allStrings.length;
    allStrings.push(s);
    return idx;
  };

  const titleIdx = pushStr(params.title ?? "");
  const subtitleIdx = pushStr(params.subtitle ?? "");
  const excerptIdx = pushStr(params.excerpt ?? "");
  const categoryIdx = pushStr(params.category ?? "");
  const displayDateIdx = pushStr(params.displayDate ?? "");
  const readTimeIdx = pushStr(params.readTime ?? "");
  const authorIdx = pushStr(params.author ?? "");
  const authorRoleIdx = pushStr(params.authorRole ?? "");
  const rawTags = Array.isArray(params.tags)
    ? params.tags.map((t) => String(t ?? "").trim()).filter(Boolean)
    : [];

  const rawTakeaways = Array.isArray(params.body?.keyTakeaways)
    ? params.body.keyTakeaways.map((k) => String(k ?? "")).filter((k) => k.trim())
    : [];
  const takeawayIndices = rawTakeaways.map((k) => pushStr(k));

  const rawSections = Array.isArray(params.body?.sections)
    ? params.body.sections
    : [];
  const sectionPlans = rawSections.map((sec) => {
    const htmlStr = normalizeSectionToHtml(sec);
    const htmlPlan = htmlStr ? extractTextAndRebuildHtml(htmlStr) : null;
    return {
      sec,
      headingIdx: pushStr(String(sec.heading ?? "")),
      htmlPlan,
      htmlIndices: htmlPlan ? htmlPlan.texts.map((t) => pushStr(t)) : [],
      codeLabelIdx: sec.codeSnippet?.code
        ? pushStr(String(sec.codeSnippet.label ?? "Code"))
        : null,
    };
  });

  const rawBlocks = Array.isArray(params.body?.blocks) ? params.body.blocks : [];
  const blockPlans = planBlockItems(
    rawBlocks,
    pushStr,
    extractTextAndRebuildHtml
  );
  const rawSidebarBlocks = Array.isArray(params.body?.sidebarBlocks)
    ? params.body.sidebarBlocks
    : [];
  const sidebarPlans = planBlockItems(
    rawSidebarBlocks,
    pushStr,
    extractTextAndRebuildHtml
  );

  // Translate non-empty strings in small ~900-char chunks using XQZ9911
  const result = new Array<string>(allStrings.length).fill("");
  const nonEmpty = allStrings
    .map((text, idx) => ({ idx, text: text.trim() }))
    .filter((x) => x.text.length > 0);

  const chunks: typeof nonEmpty[] = [];
  let current: typeof nonEmpty = [];
  let len = 0;
  for (const item of nonEmpty) {
    if (current.length > 0 && len + item.text.length > 900) {
      chunks.push(current);
      current = [];
      len = 0;
    }
    current.push(item);
    len += item.text.length + 12;
  }
  if (current.length > 0) chunks.push(current);

  const SEP = "\nXQZ9911\n";
  for (const chunk of chunks) {
    const joined = chunk.map((c) => c.text).join(SEP);
    let translatedChunk: string[] | null = null;
    try {
      const combined = await googleBrowserTranslateOne(joined, targetLocale);
      const split = combined.split(/\s*XQZ9911\s*/i);
      if (split.length === chunk.length) {
        translatedChunk = split.map((s) => s.trim());
      }
    } catch {
      // fallback per item
    }

    if (!translatedChunk) {
      translatedChunk = [];
      for (const item of chunk) {
        translatedChunk.push(
          await googleBrowserTranslateOne(item.text, targetLocale)
        );
      }
    }

    for (let j = 0; j < chunk.length; j++) {
      result[chunk[j].idx] = translatedChunk[j];
    }
  }

  const [
    fixedTitle,
    fixedSubtitle,
    fixedExcerpt,
    fixedCategory,
    fixedDate,
    fixedReadTime,
    fixedAuthorRole,
  ] = await Promise.all([
    retryBrowserField(params.title, result[titleIdx], targetLocale),
    retryBrowserField(params.subtitle, result[subtitleIdx], targetLocale),
    retryBrowserField(params.excerpt, result[excerptIdx], targetLocale),
    retryBrowserField(params.category, result[categoryIdx], targetLocale),
    retryBrowserField(params.displayDate, result[displayDateIdx], targetLocale),
    retryBrowserField(params.readTime, result[readTimeIdx], targetLocale),
    retryBrowserField(params.authorRole, result[authorRoleIdx], targetLocale),
  ]);

  return {
    title: fixedTitle,
    subtitle: fixedSubtitle,
    excerpt: fixedExcerpt,
    category: fixedCategory,
    displayDate: fixedDate,
    readTime: fixedReadTime,
    author: (result[authorIdx] || params.author || "").replace(ARABIC_ROACS_REGEX, "Roacs"),
    authorRole: fixedAuthorRole,
    tags: rawTags,
    body: {
      ...(params.body?.layout ? { layout: params.body.layout } : {}),
      keyTakeaways: takeawayIndices.map((idx) => result[idx] ?? ""),
      ...(blockPlans.length > 0
        ? {
            blocks: rebuildBlockItems(blockPlans, result, (s) =>
              s.replace(ARABIC_ROACS_REGEX, "Roacs")
            ),
          }
        : {}),
      ...(sidebarPlans.length > 0
        ? {
            sidebarBlocks: rebuildBlockItems(sidebarPlans, result, (s) =>
              s.replace(ARABIC_ROACS_REGEX, "Roacs")
            ),
          }
        : {}),
      sections: sectionPlans.map((plan) => ({
        heading: result[plan.headingIdx] ?? "",
        ...(plan.sec.image ? { image: plan.sec.image } : {}),
        ...(plan.htmlPlan && plan.htmlIndices.length > 0
          ? {
              html: plan.htmlPlan.rebuild(
                plan.htmlIndices.map((idx) => result[idx] ?? "")
              ),
            }
          : {}),
        ...(plan.sec.codeSnippet?.code && plan.codeLabelIdx !== null
          ? {
              codeSnippet: {
                label: result[plan.codeLabelIdx] || plan.sec.codeSnippet.label,
                code: plan.sec.codeSnippet.code,
              },
            }
          : {}),
        paragraphs: [] as string[],
      })),
    },
  };
}
