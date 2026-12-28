export type InsightLocale = "en" | "fr" | "es" | "ar";

export interface InsightSectionDraft {
  id: string;
  title: string;
  paragraphs: string[];
}

export interface InsightLocaleDraft {
  locale: InsightLocale;
  category: string;
  title: string;
  subtitle: string;
  excerpt: string;
  author: string;
  authorRole: string;
  displayDate: string;
  readTime: string;
  tags: string[];
  bullets: string[];
  sections: InsightSectionDraft[];
  detailImage: string;
  imageCaption: string;
  takeawayTitle: string;
  takeawayText: string;
}

export interface InitialInsightEditorRecord {
  id: string | null;
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
  slug: string;
  coverImageKey: string;
  pdfFileKey: string;
  byLocale: Record<InsightLocale, InsightLocaleDraft>;
  translatedFlag: Record<InsightLocale, boolean>;
}

export function makeInsightId(prefix = "sec"): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

export function estimateReadingTime(draft: InsightLocaleDraft): string {
  const textParts = [
    draft.title,
    draft.excerpt,
    ...draft.bullets,
    ...draft.sections.flatMap((s) => [s.title, ...s.paragraphs]),
    draft.takeawayTitle,
    draft.takeawayText,
  ];
  const words = textParts.join(" ").trim().split(/\s+/).filter(Boolean).length;
  const mins = Math.max(1, Math.round(words / 220));
  if (draft.locale === "fr") return `${mins} min de lecture`;
  if (draft.locale === "es") return `${mins} min de lectura`;
  if (draft.locale === "ar") return `${mins} دقائق قراءة`;
  return `${mins} min read`;
}

export function formatTodayDisplayDate(locale: InsightLocale = "en"): string {
  const now = new Date();
  if (locale === "en") {
    return now.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  }
  const tag = locale === "ar" ? "ar" : locale === "fr" ? "fr-FR" : "es-ES";
  return now.toLocaleDateString(tag, {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function createStarterInsightLocaleDraft(
  locale: InsightLocale = "en",
  isNew = false
): InsightLocaleDraft {
  if (locale !== "en") {
    return {
      locale,
      category: "",
      title: "",
      subtitle: "",
      excerpt: "",
      author: "Roacs Team",
      authorRole: "",
      displayDate: "",
      readTime: "",
      tags: [],
      bullets: isNew ? ["", "", ""] : [""],
      sections: [
        {
          id: makeInsightId("sec"),
          title: "",
          paragraphs: [""],
        },
        ...(isNew
          ? [
              {
                id: makeInsightId("sec"),
                title: "",
                paragraphs: [""],
              },
            ]
          : []),
      ],
      detailImage: "",
      imageCaption: "",
      takeawayTitle: "",
      takeawayText: "",
    };
  }

  return {
    locale: "en",
    category: "Engineering & AI",
    title: "",
    subtitle: "",
    excerpt: "",
    author: "Roacs Team",
    authorRole: "Engineering & Cloud Practice",
    displayDate: formatTodayDisplayDate("en"),
    readTime: "5 min read",
    tags: [],
    bullets: ["", "", ""],
    sections: [
      {
        id: makeInsightId("sec"),
        title: "",
        paragraphs: ["", ""],
      },
      {
        id: makeInsightId("sec"),
        title: "",
        paragraphs: [""],
      },
    ],
    detailImage: "",
    imageCaption: "",
    takeawayTitle: "Key Takeaway for Technology Leaders",
    takeawayText: "",
  };
}

export function draftToInsightBody(
  draft: InsightLocaleDraft
): Record<string, unknown> {
  const cleanBullets = draft.bullets.map((b) => b.trim()).filter(Boolean);
  const cleanSections = draft.sections
    .map((s) => ({
      title: s.title.trim(),
      heading: s.title.trim(),
      paragraphs: s.paragraphs.map((p) => p.trim()).filter(Boolean),
    }))
    .filter((s) => s.title || s.paragraphs.length > 0);

  return {
    category: draft.category.trim(),
    displayDate: draft.displayDate.trim(),
    readTime: draft.readTime.trim(),
    author: draft.author.trim() || "Roacs Team",
    authorRole: draft.authorRole.trim(),
    tags: draft.tags.map((t) => t.trim()).filter(Boolean),
    detailImage: draft.detailImage.trim(),
    imageCaption: draft.imageCaption.trim(),
    bullets: cleanBullets,
    keyTakeaways: cleanBullets,
    sections: cleanSections,
    takeawayTitle: draft.takeawayTitle.trim(),
    takeawayText: draft.takeawayText.trim(),
  };
}

const BRAND_REGEX = /\b(ROACS|Roacs|roacs)\b/g;
const ARABIC_ROACS_REGEX = /روكس/g;

function protectBrand(text: string): { masked: string; tokens: string[] } {
  const tokens: string[] = [];
  const masked = text.replace(BRAND_REGEX, (match) => {
    const idx = tokens.length;
    tokens.push(match);
    return `ZXROACS${idx}XZ`;
  });
  return { masked, tokens };
}

function restoreBrand(text: string, tokens: string[]): string {
  return text
    .replace(/ZXROACS(\d+)XZ/gi, (_m, idxStr) => {
      const idx = Number(idxStr);
      return tokens[idx] ?? "Roacs";
    })
    .replace(ARABIC_ROACS_REGEX, "Roacs");
}

async function googleBrowserOne(
  text: string,
  target: "fr" | "es" | "ar"
): Promise<string> {
  if (!text.trim()) return "";
  const { masked, tokens } = protectBrand(text);
  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${target}&dt=t&q=${encodeURIComponent(masked)}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = (await res.json()) as unknown[];
  const segments = Array.isArray(data[0]) ? (data[0] as unknown[][]) : [];
  return restoreBrand(
    segments.map((s) => String(s[0] ?? "")).join(""),
    tokens
  );
}

export async function browserTranslateInsight(
  source: InsightLocaleDraft,
  target: "fr" | "es" | "ar"
): Promise<InsightLocaleDraft> {
  const strings: string[] = [];
  const pushStr = (v: string) => {
    const idx = strings.length;
    strings.push(v);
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
  const bulletIndices = source.bullets.map((b) => pushStr(b));
  const tagIndices = source.tags.map((t) => pushStr(t));
  const secPlans = source.sections.map((s) => ({
    id: s.id,
    titleIdx: pushStr(s.title),
    paraIndices: s.paragraphs.map((p) => pushStr(p)),
  }));

  const out = new Array<string>(strings.length).fill("");
  const nonEmpty = strings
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
      const combined = await googleBrowserOne(joined, target);
      const split = combined.split(/\s*XQZ9911\s*/i);
      if (split.length === chunk.length) {
        translatedChunk = split.map((s) => s.trim());
      }
    } catch {
      // fall through
    }
    if (!translatedChunk) {
      translatedChunk = [];
      for (const item of chunk) {
        translatedChunk.push(await googleBrowserOne(item.text, target));
      }
    }
    for (let j = 0; j < chunk.length; j++) {
      out[chunk[j].idx] = translatedChunk[j];
    }
  }

  return {
    locale: target,
    title: out[titleIdx] || source.title,
    subtitle: out[subtitleIdx] || source.subtitle,
    excerpt: out[excerptIdx] || source.excerpt,
    category: out[categoryIdx] || source.category,
    displayDate: out[dateIdx] || source.displayDate,
    readTime: out[readTimeIdx] || source.readTime,
    author: (out[authorIdx] || source.author).replace(ARABIC_ROACS_REGEX, "Roacs"),
    authorRole: out[roleIdx] || source.authorRole,
    tags: tagIndices.map((idx, i) => out[idx] || source.tags[i]).filter(Boolean),
    bullets: bulletIndices.map((idx) => out[idx] ?? ""),
    sections: secPlans.map((sp) => ({
      id: sp.id,
      title: out[sp.titleIdx] ?? "",
      paragraphs: sp.paraIndices.map((idx) => out[idx] ?? ""),
    })),
    detailImage: source.detailImage,
    imageCaption: out[captionIdx] || source.imageCaption,
    takeawayTitle: out[takeawayTitleIdx] || source.takeawayTitle,
    takeawayText: out[takeawayTextIdx] || source.takeawayText,
  };
}
