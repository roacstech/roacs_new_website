export interface HtmlTranslationPlan {
  texts: string[];
  rebuild: (translated: string[]) => string;
}

const SIMPLE_TEXT_KEYS = [
  "heading",
  "caption",
  "title",
  "text",
  "label",
  "description",
  "buttonText",
] as const;

const HTML_KEYS = ["html", "leftHtml", "rightHtml"] as const;

export function fixBrandInBlockItems(
  items: unknown[] | undefined,
  fixText: (text: string) => string
): unknown[] | undefined {
  if (!Array.isArray(items) || items.length === 0) return undefined;

  return items.map((raw) => {
    const b = { ...(raw as Record<string, unknown>) };
    const type = String(b.type ?? "");

    for (const key of SIMPLE_TEXT_KEYS) {
      if (typeof b[key] === "string" && b[key]) {
        b[key] = fixText(b[key]);
      }
    }

    for (const key of HTML_KEYS) {
      if (typeof b[key] === "string" && b[key]) {
        b[key] = fixText(b[key]);
      }
    }

    const cs = b.codeSnippet as { label?: unknown; code?: unknown } | undefined;
    if (cs && cs.code) {
      b.codeSnippet = {
        label: fixText(String(cs.label ?? "Code")),
        code: String(cs.code),
      };
    }

    if (type === "gallery" && Array.isArray(b.images)) {
      b.images = b.images.map((img) => {
        const row = img as Record<string, unknown>;
        return {
          ...row,
          ...(typeof row.caption === "string" && row.caption
            ? { caption: fixText(row.caption) }
            : {}),
        };
      });
    }

    if (type === "checklist" && Array.isArray(b.items)) {
      b.items = b.items.map((it) => fixText(String(it ?? "")));
    }

    if (type === "table") {
      if (Array.isArray(b.headers)) {
        b.headers = b.headers.map((h) => fixText(String(h ?? "")));
      }
      if (Array.isArray(b.rows)) {
        b.rows = b.rows.map((row) =>
          Array.isArray(row) ? row.map((cell) => fixText(String(cell ?? ""))) : []
        );
      }
    }

    if (type === "accordion" && Array.isArray(b.items)) {
      b.items = b.items.map((it) => {
        const row = it as Record<string, unknown>;
        return {
          ...row,
          question: fixText(String(row.question ?? "")),
          answer: fixText(String(row.answer ?? "")),
        };
      });
    }

    if ((type === "buttons" || type === "links") && Array.isArray(b.items)) {
      b.items = b.items.map((it) => {
        const row = it as Record<string, unknown>;
        return {
          ...row,
          label: fixText(String(row.label ?? "")),
        };
      });
    }

    if (type === "stats" && Array.isArray(b.items)) {
      b.items = b.items.map((it) => {
        const row = it as Record<string, unknown>;
        return {
          value: String(row.value ?? ""),
          label: fixText(String(row.label ?? "")),
        };
      });
    }

    return b;
  });
}

export interface PlannedBlockItem {
  raw: Record<string, unknown>;
  type: string;
  simpleIndices: Partial<Record<(typeof SIMPLE_TEXT_KEYS)[number], number>>;
  htmlEntries: Array<{
    key: (typeof HTML_KEYS)[number];
    plan: HtmlTranslationPlan;
    indices: number[];
  }>;
  codeLabelIdx: number | null;
  galleryCaptions: Array<{ row: Record<string, unknown>; captionIdx: number | null }>;
  checklistIndices: number[];
  tableHeaderIndices: number[];
  tableRowIndices: number[][];
  accordionItems: Array<{
    row: Record<string, unknown>;
    questionIdx: number;
    answerIdx: number;
  }>;
  labeledLinkItems: Array<{ row: Record<string, unknown>; labelIdx: number }>;
  statItems: Array<{ value: string; labelIdx: number }>;
}

export function planBlockItems(
  items: Record<string, unknown>[],
  pushStr: (s: string) => number,
  buildHtmlPlan: (html: string) => HtmlTranslationPlan
): PlannedBlockItem[] {
  return items.map((b) => {
    const type = String(b.type ?? "section");
    const simpleIndices: Partial<Record<(typeof SIMPLE_TEXT_KEYS)[number], number>> =
      {};
    for (const key of SIMPLE_TEXT_KEYS) {
      if (typeof b[key] === "string" && b[key].trim()) {
        simpleIndices[key] = pushStr(b[key]);
      }
    }

    const htmlEntries: PlannedBlockItem["htmlEntries"] = [];
    for (const key of HTML_KEYS) {
      if (typeof b[key] === "string" && b[key].trim()) {
        const plan = buildHtmlPlan(b[key]);
        htmlEntries.push({
          key,
          plan,
          indices: plan.texts.map((t) => pushStr(t)),
        });
      }
    }

    const cs = b.codeSnippet as { label?: unknown; code?: unknown } | undefined;
    const codeLabelIdx = cs?.code ? pushStr(String(cs.label ?? "Code")) : null;

    const galleryCaptions =
      type === "gallery" && Array.isArray(b.images)
        ? b.images.map((img) => {
            const row = img as Record<string, unknown>;
            const cap = typeof row.caption === "string" ? row.caption : "";
            return {
              row,
              captionIdx: cap.trim() ? pushStr(cap) : null,
            };
          })
        : [];

    const checklistIndices =
      type === "checklist" && Array.isArray(b.items)
        ? b.items.map((it) => pushStr(String(it ?? "")))
        : [];

    const tableHeaderIndices =
      type === "table" && Array.isArray(b.headers)
        ? b.headers.map((h) => pushStr(String(h ?? "")))
        : [];

    const tableRowIndices =
      type === "table" && Array.isArray(b.rows)
        ? b.rows.map((row) =>
            Array.isArray(row) ? row.map((cell) => pushStr(String(cell ?? ""))) : []
          )
        : [];

    const accordionItems =
      type === "accordion" && Array.isArray(b.items)
        ? b.items.map((it) => {
            const row = it as Record<string, unknown>;
            return {
              row,
              questionIdx: pushStr(String(row.question ?? "")),
              answerIdx: pushStr(String(row.answer ?? "")),
            };
          })
        : [];

    const labeledLinkItems =
      (type === "buttons" || type === "links") && Array.isArray(b.items)
        ? b.items.map((it) => {
            const row = it as Record<string, unknown>;
            return {
              row,
              labelIdx: pushStr(String(row.label ?? "")),
            };
          })
        : [];

    const statItems =
      type === "stats" && Array.isArray(b.items)
        ? b.items.map((it) => {
            const row = it as Record<string, unknown>;
            return {
              value: String(row.value ?? ""),
              labelIdx: pushStr(String(row.label ?? "")),
            };
          })
        : [];

    return {
      raw: b,
      type,
      simpleIndices,
      htmlEntries,
      codeLabelIdx,
      galleryCaptions,
      checklistIndices,
      tableHeaderIndices,
      tableRowIndices,
      accordionItems,
      labeledLinkItems,
      statItems,
    };
  });
}

export function rebuildBlockItems(
  plans: PlannedBlockItem[],
  translatedAll: string[],
  fixText?: (text: string) => string
): Record<string, unknown>[] {
  const tr = (idx: number, fallback = "") => {
    const val = translatedAll[idx] ?? fallback;
    return fixText ? fixText(val) : val;
  };

  return plans.map((plan) => {
    const b: Record<string, unknown> = { ...plan.raw };

    for (const key of SIMPLE_TEXT_KEYS) {
      const idx = plan.simpleIndices[key];
      if (idx !== undefined) {
        b[key] = tr(idx);
      }
    }

    for (const entry of plan.htmlEntries) {
      if (entry.indices.length > 0) {
        const rebuilt = entry.plan.rebuild(
          entry.indices.map((idx) => translatedAll[idx] ?? "")
        );
        b[entry.key] = fixText ? fixText(rebuilt) : rebuilt;
      }
    }

    if (plan.codeLabelIdx !== null && b.codeSnippet) {
      const cs = b.codeSnippet as { code?: unknown };
      b.codeSnippet = {
        label: tr(plan.codeLabelIdx, "Code") || "Code",
        code: String(cs.code ?? ""),
      };
    }

    if (plan.type === "gallery" && plan.galleryCaptions.length > 0) {
      b.images = plan.galleryCaptions.map((g) => ({
        ...g.row,
        ...(g.captionIdx !== null ? { caption: tr(g.captionIdx) } : {}),
      }));
    }

    if (plan.type === "checklist") {
      b.items = plan.checklistIndices.map((idx) => tr(idx));
    }

    if (plan.type === "table") {
      if (plan.tableHeaderIndices.length > 0) {
        b.headers = plan.tableHeaderIndices.map((idx) => tr(idx));
      }
      if (plan.tableRowIndices.length > 0) {
        b.rows = plan.tableRowIndices.map((row) => row.map((idx) => tr(idx)));
      }
    }

    if (plan.type === "accordion") {
      b.items = plan.accordionItems.map((it) => ({
        ...it.row,
        question: tr(it.questionIdx),
        answer: tr(it.answerIdx),
      }));
    }

    if (plan.type === "buttons" || plan.type === "links") {
      b.items = plan.labeledLinkItems.map((it) => ({
        ...it.row,
        label: tr(it.labelIdx),
      }));
    }

    if (plan.type === "stats") {
      b.items = plan.statItems.map((st) => ({
        value: st.value,
        label: tr(st.labelIdx),
      }));
    }

    return b;
  });
}
