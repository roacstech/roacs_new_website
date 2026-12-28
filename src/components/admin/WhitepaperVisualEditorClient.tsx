"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  CheckSquare,
  FileText,
  Loader2,
  Lock,
  Pencil,
  Plus,
  Printer,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import {
  OverwriteTranslationBanner,
  QuickSeoFixModal,
  StudioAutoTextarea,
  StudioToastBanner,
  VisualEditorTopBar,
  getStudioMediaPreviewUrl,
  useStudioIsClient,
  type SharedSeoDraft,
} from "@/components/admin/visualEditorShared";
import type { DbWhitepaperItem } from "@/lib/content/whitepapers";
import { WHITEPAPERS_PAGE_TRANSLATIONS } from "@/lib/translations/whitepapersPage";
import { computeItemSeoScore } from "@/lib/admin/seoScore";
import {
  browserTranslateWhitepaper,
  createStarterWhitepaperLocaleDraft,
  draftToWhitepaperBody,
  makeWpId,
  type InitialWhitepaperRecord,
  type WhitepaperLocale,
  type WhitepaperLocaleDraft,
  type WhitepaperTheme,
} from "@/lib/admin/whitepaperTypes";
import type { ContentStatus } from "@/lib/content/types";
import "@/components/puck/puckStudio.css";
import "@/components/whitepapers/WhitepaperReader.css";
import "@/components/admin/InsightVisualEditor.css";
import "@/components/admin/VisualEditorsExtra.css";

const LOCALES: WhitepaperLocale[] = ["en", "fr", "es", "ar"];

function getNowMs(): number {
  return Date.now();
}

interface EditorSnapshot {
  byLocale: Record<WhitepaperLocale, WhitepaperLocaleDraft>;
  code: string;
  theme: WhitepaperTheme;
  coverImageKey: string;
  pdfFileKey: string;
  slug: string;
}

export function WhitepaperVisualEditorClient({
  initialRecord,
  publishedWhitepapers,
  initialFix = null,
  userName,
  userEmail,
}: {
  initialRecord: InitialWhitepaperRecord;
  publishedWhitepapers: DbWhitepaperItem[];
  initialFix?: string | null;
  userName: string;
  userEmail: string;
}) {
  const router = useRouter();
  const isClient = useStudioIsClient();

  const [contentId, setContentId] = useState<string | null>(initialRecord.id);
  const [itemStatus, setItemStatus] = useState<ContentStatus>(initialRecord.status);
  const [slug, setSlug] = useState<string>(initialRecord.slug);
  const [code, setCode] = useState<string>(initialRecord.code);
  const [theme, setTheme] = useState<WhitepaperTheme>(initialRecord.theme);
  const [coverImageKey, setCoverImageKey] = useState<string>(
    initialRecord.coverImageKey
  );
  const [pdfFileKey, setPdfFileKey] = useState<string>(initialRecord.pdfFileKey);
  const [byLocale, setByLocale] = useState<
    Record<WhitepaperLocale, WhitepaperLocaleDraft>
  >(initialRecord.byLocale);
  const [editedLocales, setEditedLocales] = useState<
    Record<WhitepaperLocale, boolean>
  >(initialRecord.translatedFlag);

  const [activeLocale, setActiveLocale] = useState<WhitepaperLocale>("en");
  const [isPreviewMode, setIsPreviewMode] = useState(false);

  const [undoStack, setUndoStack] = useState<EditorSnapshot[]>([]);
  const [redoStack, setRedoStack] = useState<EditorSnapshot[]>([]);
  const lastEditGroupRef = useRef<{ group: string; ts: number }>({
    group: "",
    ts: 0,
  });

  const [uploadingCover, setUploadingCover] = useState(false);
  const [uploadingPdf, setUploadingPdf] = useState(false);
  const [editingSlugInline, setEditingSlugInline] = useState(false);
  const [newTagInput, setNewTagInput] = useState("");

  const [showMetaModal, setShowMetaModal] = useState(false);
  const [showSeoModal, setShowSeoModal] = useState(Boolean(initialFix));
  const [seoDraft, setSeoDraft] = useState<SharedSeoDraft>(() => ({
    title: initialRecord.byLocale.en.title,
    subtitle: initialRecord.byLocale.en.subtitle,
    excerpt: initialRecord.byLocale.en.abstract,
    tagsCsv: initialRecord.byLocale.en.tags.join(", "),
    coverImageKey: initialRecord.coverImageKey,
  }));
  const [seoUndoStack, setSeoUndoStack] = useState<SharedSeoDraft[]>([]);
  const [seoRedoStack, setSeoRedoStack] = useState<SharedSeoDraft[]>([]);
  const lastSeoEditRef = useRef<{ field: string; ts: number }>({
    field: "",
    ts: 0,
  });

  const [saving, setSaving] = useState(false);
  const [translating, setTranslating] = useState(false);
  const [overwritePrompt, setOverwritePrompt] = useState(false);
  const [statusBanner, setStatusBanner] = useState<{
    kind: "success" | "error";
    text: string;
  } | null>(null);

  const pdfInputRef = useRef<HTMLInputElement>(null);

  const currentDraft = byLocale[activeLocale];
  const isRtl = activeLocale === "ar";
  const t = WHITEPAPERS_PAGE_TRANSLATIONS[activeLocale];

  function notify(kind: "success" | "error", text: string) {
    setStatusBanner({ kind, text });
  }

  useEffect(() => {
    if (!statusBanner) return;
    const timer = window.setTimeout(() => setStatusBanner(null), 4200);
    return () => window.clearTimeout(timer);
  }, [statusBanner]);

  function pushSnapshot(group: string, force = false) {
    const now = getNowMs();
    const shouldPush =
      force ||
      lastEditGroupRef.current.group !== group ||
      now - lastEditGroupRef.current.ts > 650;
    if (shouldPush) {
      setUndoStack((prev) => [
        ...prev.slice(-34),
        { byLocale, code, theme, coverImageKey, pdfFileKey, slug },
      ]);
      setRedoStack([]);
    }
    lastEditGroupRef.current = { group, ts: now };
  }

  function handleUndo() {
    if (undoStack.length === 0) return;
    const previous = undoStack[undoStack.length - 1];
    setRedoStack((prev) => [
      ...prev,
      { byLocale, code, theme, coverImageKey, pdfFileKey, slug },
    ]);
    setUndoStack((prev) => prev.slice(0, -1));
    setByLocale(previous.byLocale);
    setCode(previous.code);
    setTheme(previous.theme);
    setCoverImageKey(previous.coverImageKey);
    setPdfFileKey(previous.pdfFileKey);
    setSlug(previous.slug);
    lastEditGroupRef.current = { group: "", ts: 0 };
  }

  function handleRedo() {
    if (redoStack.length === 0) return;
    const next = redoStack[redoStack.length - 1];
    setUndoStack((prev) => [
      ...prev,
      { byLocale, code, theme, coverImageKey, pdfFileKey, slug },
    ]);
    setRedoStack((prev) => prev.slice(0, -1));
    setByLocale(next.byLocale);
    setCode(next.code);
    setTheme(next.theme);
    setCoverImageKey(next.coverImageKey);
    setPdfFileKey(next.pdfFileKey);
    setSlug(next.slug);
    lastEditGroupRef.current = { group: "", ts: 0 };
  }

  function updateCurrentDraft(
    updater: (prev: WhitepaperLocaleDraft) => WhitepaperLocaleDraft,
    group: string,
    forceSnapshot = false
  ) {
    pushSnapshot(group, forceSnapshot);
    setByLocale((prev) => ({
      ...prev,
      [activeLocale]: updater(prev[activeLocale]),
    }));
    setEditedLocales((prev) => ({ ...prev, [activeLocale]: true }));
  }

  // Highlights CRUD
  function addHighlight() {
    updateCurrentDraft(
      (d) => ({
        ...d,
        highlights: [
          ...d.highlights,
          { id: makeWpId("hl"), label: "", value: "" },
        ],
      }),
      "add-hl",
      true
    );
  }

  function updateHighlight(
    idx: number,
    patch: Partial<{ label: string; value: string }>
  ) {
    updateCurrentDraft(
      (d) => ({
        ...d,
        highlights: d.highlights.map((h, i) => (i === idx ? { ...h, ...patch } : h)),
      }),
      `hl-${idx}`
    );
  }

  function removeHighlight(idx: number) {
    updateCurrentDraft(
      (d) => ({
        ...d,
        highlights: d.highlights.filter((_, i) => i !== idx),
      }),
      "del-hl",
      true
    );
  }

  // Audience CRUD
  function addAudienceRole() {
    updateCurrentDraft(
      (d) => ({ ...d, audience: [...d.audience, ""] }),
      "add-aud",
      true
    );
  }

  function updateAudienceRole(idx: number, val: string) {
    updateCurrentDraft(
      (d) => ({
        ...d,
        audience: d.audience.map((a, i) => (i === idx ? val : a)),
      }),
      `aud-${idx}`
    );
  }

  function removeAudienceRole(idx: number) {
    updateCurrentDraft(
      (d) => ({ ...d, audience: d.audience.filter((_, i) => i !== idx) }),
      "del-aud",
      true
    );
  }

  // Chapter CRUD
  function addChapter(afterIdx?: number) {
    updateCurrentDraft(
      (d) => {
        const nextIndex =
          typeof afterIdx === "number" ? afterIdx + 2 : d.chapters.length + 1;
        const newCh = {
          id: makeWpId("ch"),
          num: String(nextIndex).padStart(2, "0"),
          title: "",
          summary: "",
          paragraphs: [""],
          checklist: [""],
        };
        if (typeof afterIdx === "number") {
          const list = [...d.chapters];
          list.splice(afterIdx + 1, 0, newCh);
          return {
            ...d,
            chapters: list.map((c, idx) => ({
              ...c,
              num: String(idx + 1).padStart(2, "0"),
            })),
          };
        }
        return {
          ...d,
          chapters: [...d.chapters, newCh].map((c, idx) => ({
            ...c,
            num: String(idx + 1).padStart(2, "0"),
          })),
        };
      },
      "add-ch",
      true
    );
  }

  function removeChapter(cIdx: number) {
    if (currentDraft.chapters.length <= 1) {
      updateCurrentDraft(
        (d) => ({
          ...d,
          chapters: [
            {
              id: makeWpId("ch"),
              num: "01",
              title: "",
              summary: "",
              paragraphs: [""],
              checklist: [""],
            },
          ],
        }),
        "clear-ch",
        true
      );
      return;
    }
    updateCurrentDraft(
      (d) => ({
        ...d,
        chapters: d.chapters
          .filter((_, i) => i !== cIdx)
          .map((c, idx) => ({ ...c, num: String(idx + 1).padStart(2, "0") })),
      }),
      "del-ch",
      true
    );
  }

  function moveChapter(cIdx: number, dir: -1 | 1) {
    const nextIdx = cIdx + dir;
    if (nextIdx < 0 || nextIdx >= currentDraft.chapters.length) return;
    updateCurrentDraft(
      (d) => {
        const list = [...d.chapters];
        const [item] = list.splice(cIdx, 1);
        list.splice(nextIdx, 0, item);
        return {
          ...d,
          chapters: list.map((c, idx) => ({
            ...c,
            num: String(idx + 1).padStart(2, "0"),
          })),
        };
      },
      "move-ch",
      true
    );
  }

  function updateChapterField(
    cIdx: number,
    patch: Partial<{ num: string; title: string; summary: string }>
  ) {
    updateCurrentDraft(
      (d) => ({
        ...d,
        chapters: d.chapters.map((c, i) => (i === cIdx ? { ...c, ...patch } : c)),
      }),
      `ch-${cIdx}`
    );
  }

  function addChapterParagraph(cIdx: number) {
    updateCurrentDraft(
      (d) => ({
        ...d,
        chapters: d.chapters.map((c, i) =>
          i === cIdx ? { ...c, paragraphs: [...c.paragraphs, ""] } : c
        ),
      }),
      `add-chp-${cIdx}`,
      true
    );
  }

  function updateChapterParagraph(cIdx: number, pIdx: number, val: string) {
    updateCurrentDraft(
      (d) => ({
        ...d,
        chapters: d.chapters.map((c, i) =>
          i === cIdx
            ? {
                ...c,
                paragraphs: c.paragraphs.map((p, pi) => (pi === pIdx ? val : p)),
              }
            : c
        ),
      }),
      `chp-${cIdx}-${pIdx}`
    );
  }

  function removeChapterParagraph(cIdx: number, pIdx: number) {
    updateCurrentDraft(
      (d) => ({
        ...d,
        chapters: d.chapters.map((c, i) => {
          if (i !== cIdx) return c;
          if (c.paragraphs.length <= 1) return { ...c, paragraphs: [""] };
          return { ...c, paragraphs: c.paragraphs.filter((_, pi) => pi !== pIdx) };
        }),
      }),
      `del-chp-${cIdx}`,
      true
    );
  }

  function addChapterChecklist(cIdx: number) {
    updateCurrentDraft(
      (d) => ({
        ...d,
        chapters: d.chapters.map((c, i) =>
          i === cIdx ? { ...c, checklist: [...c.checklist, ""] } : c
        ),
      }),
      `add-chk-${cIdx}`,
      true
    );
  }

  function updateChapterChecklist(cIdx: number, kIdx: number, val: string) {
    updateCurrentDraft(
      (d) => ({
        ...d,
        chapters: d.chapters.map((c, i) =>
          i === cIdx
            ? {
                ...c,
                checklist: c.checklist.map((k, ki) => (ki === kIdx ? val : k)),
              }
            : c
        ),
      }),
      `chk-${cIdx}-${kIdx}`
    );
  }

  function removeChapterChecklist(cIdx: number, kIdx: number) {
    updateCurrentDraft(
      (d) => ({
        ...d,
        chapters: d.chapters.map((c, i) =>
          i === cIdx
            ? { ...c, checklist: c.checklist.filter((_, ki) => ki !== kIdx) }
            : c
        ),
      }),
      `del-chk-${cIdx}`,
      true
    );
  }

  function addTagFromInput(raw: string) {
    const clean = raw.replace(/,/g, "").trim();
    if (!clean) return;
    if (currentDraft.tags.some((tg) => tg.toLowerCase() === clean.toLowerCase())) {
      setNewTagInput("");
      return;
    }
    updateCurrentDraft(
      (d) => ({ ...d, tags: [...d.tags, clean] }),
      "add-tag",
      true
    );
    setNewTagInput("");
  }

  async function uploadAsset(file: File, kind: "cover" | "pdf") {
    if (kind === "cover") setUploadingCover(true);
    if (kind === "pdf") setUploadingPdf(true);

    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("folder", "whitepapers");
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const json = (await res.json()) as {
        ok?: boolean;
        key?: string;
        error?: string;
      };
      if (!res.ok || !json.key) {
        notify("error", json.error || "Upload failed");
        return;
      }
      if (kind === "cover") {
        pushSnapshot("upload-cover", true);
        setCoverImageKey(json.key);
        updateSeoDraft({ coverImageKey: json.key }, "cover", true);
        notify("success", "Cover thumbnail uploaded.");
      } else {
        pushSnapshot("upload-pdf", true);
        setPdfFileKey(json.key);
        notify("success", "Whitepaper PDF uploaded.");
      }
    } catch {
      notify("error", "Network error uploading file.");
    } finally {
      if (kind === "cover") setUploadingCover(false);
      if (kind === "pdf") setUploadingPdf(false);
    }
  }

  function applyTemplate(templateKey: string) {
    pushSnapshot("template", true);
    if (templateKey === "blank") {
      setByLocale((prev) => ({
        ...prev,
        [activeLocale]: createStarterWhitepaperLocaleDraft(activeLocale),
      }));
      notify("success", "Blank Whitepaper template loaded.");
      return;
    }

    setByLocale((prev) => ({
      ...prev,
      [activeLocale]: {
        locale: activeLocale,
        category: "Cloud & Architecture",
        title: "Zero-Downtime Enterprise Modernization Architecture Playbook",
        subtitle:
          "How engineering organizations migrate legacy platforms incrementally without halting business releases or corrupting production data.",
        pages: "24 pages",
        readTime: "18 min read",
        edition: "2026 Edition",
        abstract:
          "A practical architecture blueprint covering strangler-fig API routing, dual-write data reconciliation, and zero-downtime cloud cutovers.",
        audience: [
          "Chief Technology Officers",
          "Enterprise Architects",
          "VP of Engineering & Platform Leads",
        ],
        highlights: [
          { id: makeWpId("hl"), label: "Migration Pattern", value: "Strangler-Fig Cutover" },
          { id: makeWpId("hl"), label: "Target Uptime", value: "99.99% Zero-Downtime" },
          { id: makeWpId("hl"), label: "Audit Readiness", value: "Shadow Traffic Parity" },
        ],
        chapters: [
          {
            id: makeWpId("ch"),
            num: "01",
            title: "De-Risking Monolith Decomposition",
            summary:
              "Why big-bang rewrites fail in production and how incremental edge routing isolates business boundaries safely.",
            paragraphs: [
              "Replacing a core operational system in a single cutover concentrates months of schema, authorization, and integration risk into one weekend.",
              "By placing an incremental routing proxy in front of legacy endpoints, teams peel off high-value capabilities one bounded service at a time.",
            ],
            checklist: [
              "Map critical read/write dependencies before extracting any table",
              "Mirror read traffic silently to validate response parity first",
              "Automate instant feature-flag rollback at the ingress layer",
            ],
          },
          {
            id: makeWpId("ch"),
            num: "02",
            title: "Data Synchronization & Dual-Write Integrity",
            summary:
              "Maintaining consistent ledgers while legacy ERPs and modern cloud microservices share customers in parallel.",
            paragraphs: [
              "Change-data-capture (CDC) pipelines stream transactional updates safely without double-writing fragile application triggers.",
            ],
            checklist: [
              "Run nightly automated row-checksum reconciliation checks",
              "Version every domain event before decommissioning old schemas",
            ],
          },
        ],
        tags: ["Modernization", "Cloud Architecture", "Zero-Downtime"],
      },
    }));
    setEditedLocales((prev) => ({ ...prev, [activeLocale]: true }));
    notify("success", "Architecture Playbook starter loaded.");
  }

  // SEO Score
  const enDraft = byLocale.en;
  const readyLocales = LOCALES.filter((loc) =>
    loc === "en"
      ? Boolean(enDraft.title.trim())
      : Boolean(editedLocales[loc] && byLocale[loc].title.trim())
  );
  const hasLocaleContent = useMemo(
    () => ({
      en: Boolean(byLocale.en.title.trim()),
      fr: Boolean(byLocale.fr.title.trim()),
      es: Boolean(byLocale.es.title.trim()),
      ar: Boolean(byLocale.ar.title.trim()),
    }),
    [byLocale]
  );

  const seoStatus = computeItemSeoScore({
    title: enDraft.title,
    excerpt: enDraft.abstract,
    coverImageKey: coverImageKey || null,
    tagsCount: enDraft.tags.length,
    locales: readyLocales,
  });

  function openSeoModal() {
    setSeoDraft({
      title: byLocale.en.title,
      subtitle: byLocale.en.subtitle,
      excerpt: byLocale.en.abstract,
      tagsCsv: byLocale.en.tags.join(", "),
      coverImageKey,
    });
    setSeoUndoStack([]);
    setSeoRedoStack([]);
    lastSeoEditRef.current = { field: "", ts: 0 };
    setShowSeoModal(true);
  }

  function updateSeoDraft(
    patch: Partial<SharedSeoDraft>,
    fieldKey: string,
    forceSnapshot = false
  ) {
    const now = getNowMs();
    const shouldPush =
      forceSnapshot ||
      lastSeoEditRef.current.field !== fieldKey ||
      now - lastSeoEditRef.current.ts > 400;
    if (shouldPush) {
      setSeoUndoStack((u) => [...u.slice(-39), seoDraft]);
      setSeoRedoStack([]);
    }
    lastSeoEditRef.current = { field: fieldKey, ts: now };
    setSeoDraft((prev) => ({ ...prev, ...patch }));
  }

  function applySeoModalToEditor() {
    pushSnapshot("seo-modal-apply", true);
    const parsedTags = seoDraft.tagsCsv
      .split(",")
      .map((x) => x.trim())
      .filter(Boolean);
    const nextByLocale: Record<WhitepaperLocale, WhitepaperLocaleDraft> = {
      ...byLocale,
      en: {
        ...byLocale.en,
        title: seoDraft.title,
        subtitle: seoDraft.subtitle,
        abstract: seoDraft.excerpt,
        tags: parsedTags,
      },
    };
    setByLocale(nextByLocale);
    setCoverImageKey(seoDraft.coverImageKey);
    setEditedLocales((prev) => ({ ...prev, en: true }));
    setShowSeoModal(false);
    return nextByLocale;
  }

  async function translateLocaleFromEn(
    sourceEn: WhitepaperLocaleDraft,
    target: "fr" | "es" | "ar"
  ): Promise<WhitepaperLocaleDraft | null> {
    try {
      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), 24000);
      try {
        const res = await fetch("/api/admin/whitepapers/translate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify({ targetLocale: target, source: sourceEn }),
        });
        if (res.ok) {
          const json = (await res.json()) as {
            translation?: WhitepaperLocaleDraft;
          };
          if (json.translation) return json.translation;
        }
      } finally {
        window.clearTimeout(timeout);
      }
    } catch {
      // fall through
    }
    try {
      return await browserTranslateWhitepaper(sourceEn, target);
    } catch {
      return null;
    }
  }

  async function runTranslate(forceOverwrite = false) {
    if (activeLocale === "en") return;
    if (!byLocale.en.title.trim()) {
      notify("error", "Write the English (EN) title first before translating.");
      return;
    }
    const existingHasContent =
      Boolean(editedLocales[activeLocale]) &&
      Boolean(byLocale[activeLocale].title.trim());
    if (existingHasContent && !forceOverwrite) {
      setOverwritePrompt(true);
      return;
    }

    setOverwritePrompt(false);
    setTranslating(true);
    setStatusBanner(null);

    try {
      const translated = await translateLocaleFromEn(byLocale.en, activeLocale);
      if (!translated) {
        notify("error", "Translation failed. You can retry or edit manually.");
        return;
      }
      pushSnapshot(`translate-${activeLocale}`, true);
      setByLocale((prev) => ({ ...prev, [activeLocale]: translated }));
      setEditedLocales((prev) => ({ ...prev, [activeLocale]: true }));
      notify("success", `Translated Whitepaper to ${activeLocale.toUpperCase()}.`);
    } finally {
      setTranslating(false);
    }
  }

  async function handleSave(
    targetStatus: ContentStatus,
    overrideByLocale?: Record<WhitepaperLocale, WhitepaperLocaleDraft>,
    overrideCoverKey?: string
  ) {
    const workingMap = { ...(overrideByLocale ?? byLocale) };
    const workingCover = overrideCoverKey ?? coverImageKey;
    const en = workingMap.en;

    if (!en.title.trim()) {
      notify("error", "English (EN) whitepaper title is required before saving.");
      setActiveLocale("en");
      return;
    }

    setSaving(true);
    setStatusBanner(null);

    try {
      const nextEdited = { ...editedLocales, en: true };

      if (targetStatus === "PUBLISHED") {
        const missing = (["fr", "es", "ar"] as const).filter(
          (loc) => !nextEdited[loc] || !workingMap[loc].title.trim()
        );
        if (missing.length > 0) {
          const resList = await Promise.all(
            missing.map(async (loc) => ({
              loc,
              tr: await translateLocaleFromEn(en, loc),
            }))
          );
          for (const entry of resList) {
            if (entry.tr && entry.tr.title.trim()) {
              workingMap[entry.loc] = entry.tr;
              nextEdited[entry.loc] = true;
            }
          }
          setByLocale(workingMap);
          setEditedLocales(nextEdited);
        }
      }

      const titleSlug = en.title
        .toLowerCase()
        .replace(/[^a-z0-9\s-]+/g, "")
        .trim()
        .replace(/\s+/g, "-")
        .slice(0, 80);

      const cleanSlug =
        slug
          .trim()
          .toLowerCase()
          .replace(/[^a-z0-9-]+/g, "-")
          .replace(/^-+|-+$/g, "") ||
        titleSlug ||
        `whitepaper-${Date.now().toString(36)}`;

      const translationsPayload = LOCALES.filter(
        (loc) => loc === "en" || (nextEdited[loc] && workingMap[loc].title.trim())
      ).map((loc) => {
        const d = workingMap[loc];
        return {
          locale: loc,
          title: d.title.trim(),
          subtitle: d.subtitle.trim(),
          excerpt: d.abstract.trim(),
          body: draftToWhitepaperBody(d),
        };
      });

      const normalizedCover = workingCover.trim().replace(/^\/api\/media\//, "");

      const payload = {
        type: "WHITEPAPER",
        slug: cleanSlug,
        status: targetStatus,
        category: en.category.trim() || "Whitepaper",
        tags: en.tags.map((x) => x.trim()).filter(Boolean),
        author: "Roacs Research",
        author_role: "Architecture Team",
        read_time: en.readTime.trim() || "15 min read",
        cover_image_key: normalizedCover || null,
        banner_image_key: normalizedCover || null,
        pdf_file_key: pdfFileKey.trim() || null,
        metadata: {
          code: code.trim() || "WP-01",
          pages: en.pages.trim() || "18 pages",
          edition: en.edition.trim() || "2026 Edition",
          theme,
          highlights: en.highlights
            .map((h) => ({ label: h.label.trim(), value: h.value.trim() }))
            .filter((h) => h.label || h.value),
          whitepaperVisualEditor: true,
        },
        translations: translationsPayload,
      };

      const url = contentId
        ? `/api/admin/content/${contentId}`
        : "/api/admin/content";
      const method = contentId ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json()) as { id?: string; error?: string };

      if (!res.ok) {
        notify(
          "error",
          json.error ||
            (targetStatus === "PUBLISHED"
              ? "Failed to publish whitepaper."
              : "Failed to save draft.")
        );
        return;
      }

      setSlug(cleanSlug);
      setItemStatus(targetStatus);
      if (json.id && !contentId) {
        setContentId(json.id);
        window.history.replaceState(
          null,
          "",
          `/admin/whitepapers/editor?id=${json.id}`
        );
      }

      if (targetStatus === "PUBLISHED") {
        notify("success", "Whitepaper published! Redirecting...");
        router.push("/admin/whitepapers?saved=1");
        router.refresh();
        return;
      }

      router.refresh();
      notify("success", "Whitepaper draft saved.");
    } catch {
      notify("error", "Network error while saving whitepaper.");
    } finally {
      setSaving(false);
    }
  }

  const nextTeaserPaper = useMemo(
    () =>
      publishedWhitepapers.find((w) => w.slug !== slug) ??
      publishedWhitepapers[0],
    [publishedWhitepapers, slug]
  );

  const resolvedShareSlug =
    slug.trim() ||
    enDraft.title
      .toLowerCase()
      .replace(/[^a-z0-9\s-]+/g, "")
      .trim()
      .replace(/\s+/g, "-");
  const shareUrl = isClient
    ? `${window.location.origin}${resolvedShareSlug ? `/whitepapers/${resolvedShareSlug}` : "/whitepapers"}`
    : `https://www.roacs.com${resolvedShareSlug ? `/whitepapers/${resolvedShareSlug}` : "/whitepapers"}`;

  function scrollToChapter(chId: string) {
    document
      .getElementById(`wp-ed-ch-${chId}`)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className="roacs-insight-studio">
      <AdminSidebar
        userName={userName}
        userEmail={userEmail}
        collapsible
        defaultCollapsed
      />

      <div className="roacs-insight-workspace">
        <VisualEditorTopBar
          backHref="/admin/whitepapers"
          backLabel="Whitepapers"
          editorTitle="Whitepaper Editor"
          contentId={contentId}
          itemStatus={itemStatus}
          canUndo={undoStack.length > 0}
          canRedo={redoStack.length > 0}
          onUndo={handleUndo}
          onRedo={handleRedo}
          activeLocale={activeLocale}
          onSelectLocale={(loc) => {
            setActiveLocale(loc as WhitepaperLocale);
            setOverwritePrompt(false);
          }}
          hasLocaleContent={hasLocaleContent}
          translating={translating}
          onTranslate={() => void runTranslate(false)}
          seoScore={seoStatus.seoScore}
          onOpenSeo={openSeoModal}
          onOpenInfo={() => setShowMetaModal(true)}
          infoLabel="Whitepaper Info"
          isPreviewMode={isPreviewMode}
          onTogglePreview={() => setIsPreviewMode((v) => !v)}
          shareTitle={currentDraft.title || "Untitled Whitepaper"}
          shareSummary={currentDraft.abstract || ""}
          shareLiveHref={
            resolvedShareSlug ? `/whitepapers/${resolvedShareSlug}` : undefined
          }
          shareUrl={shareUrl}
          saving={saving}
          onSaveDraft={() => void handleSave("DRAFT")}
          onPublish={() => void handleSave("PUBLISHED")}
          templateOptions={[
            { value: "playbook", label: "Architecture Playbook" },
            { value: "blank", label: "Blank Whitepaper" },
          ]}
          onApplyTemplate={applyTemplate}
        />

        {overwritePrompt ? (
          <OverwriteTranslationBanner
            locale={activeLocale}
            onOverwrite={() => void runTranslate(true)}
            onKeep={() => setOverwritePrompt(false)}
          />
        ) : null}

        <input
          ref={pdfInputRef}
          type="file"
          accept="application/pdf"
          style={{ display: "none" }}
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) void uploadAsset(file, "pdf");
            e.target.value = "";
          }}
        />

        <div className="roacs-insight-canvas-scroll">
          <div className={`roacs-insight-canvas ${isPreviewMode ? "is-preview" : ""}`}>
            <article
              className="wpr-page"
              dir={isRtl ? "rtl" : "ltr"}
              lang={activeLocale}
            >
              <div className="wpr-wrap">
                <header className="wpr-header">
                  <div className="wpr-top-actions">
                    <span className="wpr-back">
                      {isRtl ? (
                        <ArrowRight size={15} aria-hidden="true" />
                      ) : (
                        <ArrowLeft size={15} aria-hidden="true" />
                      )}
                      <span>{t.reader.backToAll}</span>
                    </span>

                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        flexWrap: "wrap",
                      }}
                    >
                      {!isPreviewMode ? (
                        <>
                          <div className="roacs-in-slug-pill">
                            <span>URL: /whitepapers/</span>
                            {editingSlugInline ? (
                              <input
                                type="text"
                                dir="ltr"
                                value={slug}
                                onChange={(e) => {
                                  pushSnapshot("slug");
                                  setSlug(e.target.value);
                                }}
                                onBlur={() => setEditingSlugInline(false)}
                                placeholder="auto-generated-from-title"
                                style={{
                                  border: "1px solid #cbd5e1",
                                  borderRadius: 4,
                                  padding: "1px 6px",
                                  fontSize: 11.5,
                                  minWidth: 180,
                                  color: "#0b1528",
                                  background: "#fff",
                                }}
                                autoFocus
                              />
                            ) : (
                              <button
                                type="button"
                                onClick={() => setEditingSlugInline(true)}
                                style={{
                                  border: "none",
                                  background: "transparent",
                                  color: "#1e3a8a",
                                  fontWeight: 600,
                                  cursor: "pointer",
                                  display: "inline-flex",
                                  alignItems: "center",
                                  gap: 4,
                                  padding: 0,
                                  fontSize: 11.5,
                                }}
                              >
                                <span>{resolvedShareSlug || "auto-from-title"}</span>
                                <Pencil size={11} />
                              </button>
                            )}
                          </div>

                          <button
                            type="button"
                            disabled={uploadingPdf}
                            onClick={() => pdfInputRef.current?.click()}
                            className="roacs-wpr-pdf-badge"
                          >
                            {uploadingPdf ? (
                              <Loader2 size={13} className="animate-spin" />
                            ) : (
                              <Upload size={13} />
                            )}
                            <span>
                              {pdfFileKey ? "Replace PDF" : "Upload PDF (Optional)"}
                            </span>
                          </button>

                          {pdfFileKey ? (
                            <a
                              href={getStudioMediaPreviewUrl(pdfFileKey)}
                              target="_blank"
                              rel="noreferrer"
                              className="roacs-wpr-pdf-badge"
                            >
                              <FileText size={13} />
                              <span>Open PDF</span>
                            </a>
                          ) : null}
                        </>
                      ) : (
                        <span className="wpr-print-btn">
                          <Printer size={14} aria-hidden="true" />
                          <span>{t.reader.printSavePdf}</span>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Metadata Row: Code | Category | Edition · Pages · ReadTime */}
                  <div className="wpr-meta">
                    {!isPreviewMode ? (
                      <input
                        type="text"
                        value={code}
                        onChange={(e) => {
                          pushSnapshot("code");
                          setCode(e.target.value);
                        }}
                        aria-label="Whitepaper Code"
                        className="wpr-code"
                        style={{ border: "none", width: 78, textAlign: "center" }}
                      />
                    ) : (
                      <span className="wpr-code">{code}</span>
                    )}

                    {!isPreviewMode ? (
                      <input
                        type="text"
                        value={currentDraft.category}
                        onChange={(e) =>
                          updateCurrentDraft(
                            (d) => ({ ...d, category: e.target.value }),
                            "category"
                          )
                        }
                        placeholder="CATEGORY"
                        aria-label="Category"
                        className="roacs-in-inline-input wpr-cat"
                        style={{ maxWidth: 220 }}
                      />
                    ) : (
                      <span className="wpr-cat">{currentDraft.category}</span>
                    )}

                    {!isPreviewMode ? (
                      <div
                        className="wpr-ed"
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 6,
                          flexWrap: "wrap",
                        }}
                      >
                        <input
                          type="text"
                          value={currentDraft.edition}
                          onChange={(e) =>
                            updateCurrentDraft(
                              (d) => ({ ...d, edition: e.target.value }),
                              "edition"
                            )
                          }
                          placeholder="2026 Edition"
                          aria-label="Edition"
                          className="roacs-in-inline-input"
                          style={{ width: 108 }}
                        />
                        <span>·</span>
                        <input
                          type="text"
                          value={currentDraft.pages}
                          onChange={(e) =>
                            updateCurrentDraft(
                              (d) => ({ ...d, pages: e.target.value }),
                              "pages"
                            )
                          }
                          placeholder="18 pages"
                          aria-label="Pages"
                          className="roacs-in-inline-input"
                          style={{ width: 88 }}
                        />
                        <span>·</span>
                        <input
                          type="text"
                          value={currentDraft.readTime}
                          onChange={(e) =>
                            updateCurrentDraft(
                              (d) => ({ ...d, readTime: e.target.value }),
                              "read-time"
                            )
                          }
                          placeholder="15 min read"
                          aria-label="Read time"
                          className="roacs-in-inline-input"
                          style={{ width: 105 }}
                        />
                      </div>
                    ) : (
                      <span className="wpr-ed">
                        {currentDraft.edition} · {currentDraft.pages} ·{" "}
                        {currentDraft.readTime}
                      </span>
                    )}
                  </div>

                  {!isPreviewMode ? (
                    <StudioAutoTextarea
                      value={currentDraft.title}
                      onChange={(val) =>
                        updateCurrentDraft((d) => ({ ...d, title: val }), "title")
                      }
                      placeholder="Write your Whitepaper headline (20–68 chars for SEO)..."
                      ariaLabel="Whitepaper Title"
                      className="wpr-title"
                      minRows={2}
                    />
                  ) : (
                    <h1 className="wpr-title">
                      {currentDraft.title || "Untitled Whitepaper"}
                    </h1>
                  )}

                  {!isPreviewMode ? (
                    <StudioAutoTextarea
                      value={currentDraft.subtitle}
                      onChange={(val) =>
                        updateCurrentDraft(
                          (d) => ({ ...d, subtitle: val }),
                          "subtitle"
                        )
                      }
                      placeholder="Supporting monograph subtitle..."
                      ariaLabel="Whitepaper Subtitle"
                      className="wpr-subtitle"
                      minRows={1}
                    />
                  ) : (
                    <p className="wpr-subtitle">{currentDraft.subtitle}</p>
                  )}
                </header>

                {/* 3-Column Highlights Strip */}
                <div className="wpr-highlights">
                  {currentDraft.highlights.map((hl, idx) =>
                    isPreviewMode ? (
                      <div key={hl.id || idx}>
                        <p className="wpr-hl-label">{hl.label}</p>
                        <p className="wpr-hl-val">{hl.value}</p>
                      </div>
                    ) : (
                      <div key={hl.id || idx} className="roacs-wpr-hl-card">
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 6 }}>
                          <input
                            type="text"
                            value={hl.label}
                            onChange={(e) =>
                              updateHighlight(idx, { label: e.target.value })
                            }
                            placeholder="HIGHLIGHT LABEL"
                            aria-label={`Highlight ${idx + 1} label`}
                            className="roacs-in-inline-input wpr-hl-label"
                          />
                          {currentDraft.highlights.length > 1 ? (
                            <button
                              type="button"
                              onClick={() => removeHighlight(idx)}
                              className="roacs-in-mini-btn is-danger"
                              title="Remove highlight"
                            >
                              <Trash2 size={11} />
                            </button>
                          ) : null}
                        </div>
                        <input
                          type="text"
                          value={hl.value}
                          onChange={(e) =>
                            updateHighlight(idx, { value: e.target.value })
                          }
                          placeholder="Key value..."
                          aria-label={`Highlight ${idx + 1} value`}
                          className="roacs-in-inline-input wpr-hl-val"
                        />
                      </div>
                    )
                  )}

                  {!isPreviewMode && currentDraft.highlights.length < 6 ? (
                    <div style={{ display: "flex", alignItems: "center" }}>
                      <button
                        type="button"
                        onClick={addHighlight}
                        className="roacs-in-add-btn"
                      >
                        <Plus size={13} />
                        <span>Add Highlight</span>
                      </button>
                    </div>
                  ) : null}
                </div>

                {/* Body: Static Left TOC Sidebar + Editable Right Chapters */}
                <div className="wpr-body">
                  <aside className="wpr-toc" aria-label="Contents">
                    {!isPreviewMode ? (
                      <div className="roacs-in-static-badge">
                        <Lock size={11} />
                        <span>Static Sidebar Outline</span>
                      </div>
                    ) : null}

                    <p className="wpr-toc-title">{t.reader.chaptersTitle}</p>
                    <nav className="wpr-toc-list">
                      {currentDraft.chapters.map((ch, idx) => (
                        <a
                          key={ch.id || idx}
                          href={`#wp-ed-ch-${ch.id}`}
                          onClick={(e) => {
                            e.preventDefault();
                            scrollToChapter(ch.id);
                          }}
                          className="wpr-toc-link"
                        >
                          {ch.num || String(idx + 1).padStart(2, "0")}.{" "}
                          {ch.title.trim() || `Chapter ${idx + 1}`}
                        </a>
                      ))}
                    </nav>

                    <p className="wpr-toc-title">{t.reader.audienceTitle}</p>
                    {!isPreviewMode ? (
                      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                        {currentDraft.audience.map((role, idx) => (
                          <div
                            key={idx}
                            style={{ display: "flex", alignItems: "center", gap: 4 }}
                          >
                            <input
                              type="text"
                              value={role}
                              onChange={(e) =>
                                updateAudienceRole(idx, e.target.value)
                              }
                              placeholder={`Role #${idx + 1}...`}
                              aria-label={`Target audience role ${idx + 1}`}
                              className="roacs-in-inline-input"
                              style={{ fontSize: "0.84rem", color: "#334155" }}
                            />
                            <button
                              type="button"
                              onClick={() => removeAudienceRole(idx)}
                              className="roacs-in-mini-btn is-danger"
                              title="Remove role"
                            >
                              <X size={11} />
                            </button>
                          </div>
                        ))}
                        <div>
                          <button
                            type="button"
                            onClick={addAudienceRole}
                            className="roacs-in-add-btn"
                            style={{ fontSize: 11.5 }}
                          >
                            <Plus size={12} />
                            <span>Add Role</span>
                          </button>
                        </div>
                      </div>
                    ) : (
                      <ul className="wpr-audience-list">
                        {currentDraft.audience
                          .filter((x) => x.trim())
                          .map((role, idx) => (
                            <li key={idx}>— {role}</li>
                          ))}
                      </ul>
                    )}
                  </aside>

                  <div className="wpr-content">
                    {/* Executive Abstract */}
                    <div className="wpr-abstract">
                      <p className="wpr-abstract-label">
                        {t.reader.executiveAbstract}
                      </p>
                      {!isPreviewMode ? (
                        <StudioAutoTextarea
                          value={currentDraft.abstract}
                          onChange={(val) =>
                            updateCurrentDraft(
                              (d) => ({ ...d, abstract: val }),
                              "abstract"
                            )
                          }
                          placeholder="Write executive abstract / SEO summary (70–175 chars recommended)..."
                          ariaLabel="Executive abstract"
                          minRows={2}
                        />
                      ) : (
                        <p>{currentDraft.abstract}</p>
                      )}
                    </div>

                    {/* SEO Tags Bar (shown cleanly in Edit mode so editors hit 100/100 SEO) */}
                    {!isPreviewMode ? (
                      <div
                        style={{
                          marginBottom: "2rem",
                          padding: "10px 14px",
                          background: "#ffffff",
                          border: "1px solid rgba(11, 21, 40, 0.12)",
                          display: "flex",
                          flexWrap: "wrap",
                          alignItems: "center",
                          gap: 8,
                          fontFamily: "Inter, system-ui, sans-serif",
                        }}
                      >
                        <span
                          style={{
                            fontSize: 11,
                            fontWeight: 700,
                            textTransform: "uppercase",
                            color: "#64748b",
                          }}
                        >
                          SEO Topic Tags:
                        </span>
                        {currentDraft.tags.map((tg, idx) => (
                          <span key={`${tg}-${idx}`} className="roacs-in-tag-chip">
                            <span>{tg}</span>
                            <button
                              type="button"
                              onClick={() =>
                                updateCurrentDraft(
                                  (d) => ({
                                    ...d,
                                    tags: d.tags.filter((_, i) => i !== idx),
                                  }),
                                  "del-tag",
                                  true
                                )
                              }
                              className="roacs-in-tag-remove"
                              aria-label={`Remove ${tg}`}
                            >
                              <X size={12} />
                            </button>
                          </span>
                        ))}
                        <input
                          type="text"
                          value={newTagInput}
                          onChange={(e) => {
                            if (e.target.value.includes(",")) {
                              addTagFromInput(e.target.value);
                            } else {
                              setNewTagInput(e.target.value);
                            }
                          }}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              e.preventDefault();
                              addTagFromInput(newTagInput);
                            }
                          }}
                          placeholder="+ Add tag (Enter)"
                          style={{
                            border: "1px dashed #94a3b8",
                            padding: "4px 8px",
                            fontSize: 12,
                            minWidth: 130,
                          }}
                        />
                      </div>
                    ) : null}

                    {/* Chapters */}
                    {currentDraft.chapters.map((ch, cIdx) => (
                      <section
                        key={ch.id || cIdx}
                        id={`wp-ed-ch-${ch.id}`}
                        className={
                          isPreviewMode
                            ? "wpr-chapter"
                            : "wpr-chapter roacs-wpr-chapter-card"
                        }
                      >
                        {!isPreviewMode ? (
                          <div className="roacs-in-section-headbar">
                            <span className="roacs-in-section-badge">
                              {t.reader.chapterPrefix} {ch.num || String(cIdx + 1).padStart(2, "0")}
                            </span>
                            <div style={{ display: "inline-flex", gap: 4 }}>
                              <button
                                type="button"
                                disabled={cIdx === 0}
                                onClick={() => moveChapter(cIdx, -1)}
                                className="roacs-in-mini-btn"
                                title="Move chapter up"
                              >
                                <ArrowUp size={12} />
                              </button>
                              <button
                                type="button"
                                disabled={cIdx === currentDraft.chapters.length - 1}
                                onClick={() => moveChapter(cIdx, 1)}
                                className="roacs-in-mini-btn"
                                title="Move chapter down"
                              >
                                <ArrowDown size={12} />
                              </button>
                              <button
                                type="button"
                                onClick={() => removeChapter(cIdx)}
                                className="roacs-in-mini-btn is-danger"
                                title="Remove chapter"
                              >
                                <Trash2 size={12} />
                                <span>Remove</span>
                              </button>
                            </div>
                          </div>
                        ) : (
                          <p className="wpr-ch-num">
                            {t.reader.chapterPrefix} {ch.num}
                          </p>
                        )}

                        {!isPreviewMode ? (
                          <StudioAutoTextarea
                            value={ch.title}
                            onChange={(val) =>
                              updateChapterField(cIdx, { title: val })
                            }
                            placeholder={`Enter Chapter ${cIdx + 1} Title...`}
                            ariaLabel={`Chapter ${cIdx + 1} title`}
                            className="wpr-ch-title"
                          />
                        ) : (
                          <h2 className="wpr-ch-title">{ch.title}</h2>
                        )}

                        {!isPreviewMode ? (
                          <StudioAutoTextarea
                            value={ch.summary}
                            onChange={(val) =>
                              updateChapterField(cIdx, { summary: val })
                            }
                            placeholder="One-sentence chapter summary..."
                            ariaLabel={`Chapter ${cIdx + 1} summary`}
                            className="wpr-ch-summary"
                          />
                        ) : (
                          <p className="wpr-ch-summary">{ch.summary}</p>
                        )}

                        {/* Paragraphs */}
                        {ch.paragraphs.map((p, pIdx) =>
                          isPreviewMode ? (
                            p.trim() ? (
                              <p key={pIdx} className="wpr-ch-p">
                                {p}
                              </p>
                            ) : null
                          ) : (
                            <div key={pIdx} className="roacs-in-para-wrap">
                              <div className="roacs-in-para-actions">
                                <span
                                  style={{
                                    fontSize: 10.5,
                                    fontWeight: 600,
                                    color: "#64748b",
                                    fontFamily: "Inter, system-ui, sans-serif",
                                    marginInlineEnd: 6,
                                  }}
                                >
                                  Paragraph {pIdx + 1}
                                </span>
                                {ch.paragraphs.length > 1 ? (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      removeChapterParagraph(cIdx, pIdx)
                                    }
                                    className="roacs-in-mini-btn is-danger"
                                    title="Remove paragraph"
                                  >
                                    <Trash2 size={11} />
                                  </button>
                                ) : null}
                              </div>
                              <StudioAutoTextarea
                                value={p}
                                onChange={(val) =>
                                  updateChapterParagraph(cIdx, pIdx, val)
                                }
                                placeholder="Write chapter paragraph..."
                                ariaLabel={`Chapter ${cIdx + 1} paragraph ${pIdx + 1}`}
                                className="wpr-ch-p"
                                minRows={2}
                              />
                            </div>
                          )
                        )}

                        {!isPreviewMode ? (
                          <div style={{ marginTop: 8 }}>
                            <button
                              type="button"
                              onClick={() => addChapterParagraph(cIdx)}
                              className="roacs-in-add-btn"
                            >
                              <Plus size={13} />
                              <span>Add Paragraph</span>
                            </button>
                          </div>
                        ) : null}

                        {/* Checklist */}
                        {(!isPreviewMode || ch.checklist.some((k) => k.trim())) && (
                          <ul className="wpr-checklist">
                            {ch.checklist.map((item, kIdx) =>
                              isPreviewMode ? (
                                item.trim() ? (
                                  <li key={kIdx}>
                                    <CheckSquare
                                      size={16}
                                      className="wpr-check-ico"
                                      aria-hidden="true"
                                    />
                                    <span>{item}</span>
                                  </li>
                                ) : null
                              ) : (
                                <li
                                  key={kIdx}
                                  style={{ alignItems: "center" }}
                                >
                                  <CheckSquare
                                    size={16}
                                    className="wpr-check-ico"
                                    aria-hidden="true"
                                  />
                                  <StudioAutoTextarea
                                    value={item}
                                    onChange={(val) =>
                                      updateChapterChecklist(cIdx, kIdx, val)
                                    }
                                    placeholder={`Checklist item #${kIdx + 1}...`}
                                    ariaLabel={`Chapter ${cIdx + 1} checklist ${kIdx + 1}`}
                                  />
                                  <button
                                    type="button"
                                    onClick={() =>
                                      removeChapterChecklist(cIdx, kIdx)
                                    }
                                    className="roacs-in-mini-btn is-danger"
                                    title="Remove checklist item"
                                  >
                                    <Trash2 size={11} />
                                  </button>
                                </li>
                              )
                            )}

                            {!isPreviewMode ? (
                              <li style={{ marginTop: 4 }}>
                                <button
                                  type="button"
                                  onClick={() => addChapterChecklist(cIdx)}
                                  className="roacs-in-add-btn"
                                >
                                  <Plus size={13} />
                                  <span>Add Checklist Item</span>
                                </button>
                              </li>
                            ) : null}
                          </ul>
                        )}

                        {!isPreviewMode ? (
                          <div className="roacs-in-section-footer">
                            <button
                              type="button"
                              onClick={() => addChapter(cIdx)}
                              className="roacs-in-add-btn"
                            >
                              <Plus size={13} />
                              <span>Add Chapter Below</span>
                            </button>
                          </div>
                        ) : null}
                      </section>
                    ))}

                    {!isPreviewMode ? (
                      <div className="roacs-in-add-section-box">
                        <div style={{ fontFamily: "Inter, system-ui, sans-serif" }}>
                          <div
                            style={{
                              fontSize: 13,
                              fontWeight: 700,
                              color: "#0b1528",
                            }}
                          >
                            Need another chapter?
                          </div>
                          <div
                            style={{
                              fontSize: 12,
                              color: "#64748b",
                              marginTop: 2,
                            }}
                          >
                            Add a chapter with paragraphs &amp; checklists — updates the left Contents rail automatically.
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => addChapter()}
                          className="roacs-in-add-section-primary"
                        >
                          <Plus size={14} />
                          <span>Add More Chapter</span>
                        </button>
                      </div>
                    ) : null}
                  </div>
                </div>

                {/* Static Next Whitepaper Preview */}
                {nextTeaserPaper ? (() => {
                  const locNext = nextTeaserPaper.translations?.[activeLocale];
                  const nextTitle = locNext?.title || nextTeaserPaper.title;
                  return (
                    <div className="wpr-next">
                      <div className="wpr-next-link" style={{ cursor: "default" }}>
                        <span className="wpr-next-label">
                          <span>
                            {t.reader.nextWhitepaper} ({nextTeaserPaper.code}) — Preview
                          </span>
                          {isRtl ? (
                            <ArrowLeft size={14} aria-hidden="true" />
                          ) : (
                            <ArrowRight size={14} aria-hidden="true" />
                          )}
                        </span>
                        <span className="wpr-next-title">{nextTitle}</span>
                      </div>
                    </div>
                  );
                })() : null}
              </div>
            </article>
          </div>
        </div>
      </div>

      {/* Whitepaper Settings Modal */}
      {showMetaModal ? (
        <div
          className="roacs-insight-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Whitepaper Settings"
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(16, 29, 53, 0.55)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 90,
            padding: 16,
          }}
        >
          <div
            style={{
              width: "100%",
              maxWidth: 560,
              background: "#fff",
              borderRadius: 10,
              padding: 20,
              boxShadow: "0 20px 50px rgba(0,0,0,0.25)",
              display: "flex",
              flexDirection: "column",
              gap: 12,
              maxHeight: "88vh",
              overflowY: "auto",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <strong style={{ fontSize: 14, color: "#101d35" }}>
                Whitepaper Settings ({activeLocale.toUpperCase()})
              </strong>
              <button
                type="button"
                onClick={() => setShowMetaModal(false)}
                style={{ border: "none", background: "transparent", cursor: "pointer", color: "#64748b" }}
                aria-label="Close"
              >
                <X size={16} />
              </button>
            </div>

            <div className="roacs-in-modal-grid-2">
              <label className="roacs-admin-field">
                <span className="roacs-admin-label">URL Slug (Shared)</span>
                <input
                  className="roacs-admin-input"
                  dir="ltr"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                />
              </label>

              <label className="roacs-admin-field">
                <span className="roacs-admin-label">Status</span>
                <select
                  className="roacs-admin-select"
                  value={itemStatus}
                  onChange={(e) => setItemStatus(e.target.value as ContentStatus)}
                >
                  <option value="DRAFT">Draft</option>
                  <option value="PUBLISHED">Published</option>
                  <option value="ARCHIVED">Archived</option>
                </select>
              </label>
            </div>

            <div className="roacs-in-modal-grid-3">
              <label className="roacs-admin-field">
                <span className="roacs-admin-label">Code</span>
                <input
                  className="roacs-admin-input"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                />
              </label>
              <label className="roacs-admin-field">
                <span className="roacs-admin-label">Cover Theme</span>
                <select
                  className="roacs-admin-select"
                  value={theme}
                  onChange={(e) => setTheme(e.target.value as WhitepaperTheme)}
                >
                  <option value="navy">Navy</option>
                  <option value="paper">Paper</option>
                  <option value="crimson">Crimson</option>
                  <option value="slate">Slate</option>
                </select>
              </label>
              <label className="roacs-admin-field">
                <span className="roacs-admin-label">Edition</span>
                <input
                  className="roacs-admin-input"
                  value={currentDraft.edition}
                  onChange={(e) =>
                    updateCurrentDraft(
                      (d) => ({ ...d, edition: e.target.value }),
                      "modal-ed"
                    )
                  }
                />
              </label>
            </div>

            <div className="roacs-in-modal-grid-2">
              <label className="roacs-admin-field">
                <span className="roacs-admin-label">Category</span>
                <input
                  className="roacs-admin-input"
                  value={currentDraft.category}
                  onChange={(e) =>
                    updateCurrentDraft(
                      (d) => ({ ...d, category: e.target.value }),
                      "modal-cat"
                    )
                  }
                />
              </label>
              <label className="roacs-admin-field">
                <span className="roacs-admin-label">Pages</span>
                <input
                  className="roacs-admin-input"
                  value={currentDraft.pages}
                  onChange={(e) =>
                    updateCurrentDraft(
                      (d) => ({ ...d, pages: e.target.value }),
                      "modal-pages"
                    )
                  }
                />
              </label>
            </div>

            <div className="roacs-admin-field">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="roacs-admin-label">Cover Thumbnail (For SEO &amp; Cards)</span>
                <label className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm" style={{ cursor: "pointer" }}>
                  {uploadingCover ? (
                    <Loader2 size={12} className="animate-spin" />
                  ) : (
                    <Upload size={12} />
                  )}
                  <span>{uploadingCover ? "Uploading..." : "Upload Image"}</span>
                  <input
                    type="file"
                    accept="image/*"
                    style={{ display: "none" }}
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) void uploadAsset(file, "cover");
                      e.target.value = "";
                    }}
                  />
                </label>
              </div>
              <input
                className="roacs-admin-input"
                dir="ltr"
                value={coverImageKey}
                onChange={(e) => setCoverImageKey(e.target.value)}
                placeholder="/images/... or whitepapers/cover.webp"
              />
            </div>

            <div className="roacs-admin-field">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="roacs-admin-label">PDF File (Optional)</span>
                <button
                  type="button"
                  disabled={uploadingPdf}
                  onClick={() => pdfInputRef.current?.click()}
                  className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm"
                >
                  {uploadingPdf ? (
                    <Loader2 size={12} className="animate-spin" />
                  ) : (
                    <Upload size={12} />
                  )}
                  <span>{uploadingPdf ? "Uploading..." : "Upload PDF"}</span>
                </button>
              </div>
              <input
                className="roacs-admin-input"
                dir="ltr"
                value={pdfFileKey}
                onChange={(e) => setPdfFileKey(e.target.value)}
                placeholder="whitepapers/wp-01.pdf"
              />
            </div>

            <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
              <button
                type="button"
                onClick={() => setShowMetaModal(false)}
                className="roacs-admin-btn roacs-admin-btn-primary roacs-admin-btn-sm"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {showSeoModal ? (
        <QuickSeoFixModal
          draft={seoDraft}
          readyLocales={readyLocales}
          summaryFieldLabel="2. Executive Abstract (70–175 chars)"
          uploadingCover={uploadingCover}
          saving={saving}
          canUndo={seoUndoStack.length > 0}
          canRedo={seoRedoStack.length > 0}
          onUndo={() => {
            if (seoUndoStack.length === 0) return;
            const prev = seoUndoStack[seoUndoStack.length - 1];
            setSeoRedoStack((r) => [...r, seoDraft]);
            setSeoUndoStack((u) => u.slice(0, -1));
            setSeoDraft(prev);
          }}
          onRedo={() => {
            if (seoRedoStack.length === 0) return;
            const next = seoRedoStack[seoRedoStack.length - 1];
            setSeoUndoStack((u) => [...u, seoDraft]);
            setSeoRedoStack((r) => r.slice(0, -1));
            setSeoDraft(next);
          }}
          onChangeDraft={updateSeoDraft}
          onUploadCover={(file) => void uploadAsset(file, "cover")}
          onClose={() => setShowSeoModal(false)}
          onApply={applySeoModalToEditor}
          onApplyAndPublish={() => {
            const updatedMap = applySeoModalToEditor();
            void handleSave("PUBLISHED", updatedMap, seoDraft.coverImageKey);
          }}
        />
      ) : null}

      <StudioToastBanner
        banner={statusBanner}
        onDismiss={() => setStatusBanner(null)}
      />
    </div>
  );
}
