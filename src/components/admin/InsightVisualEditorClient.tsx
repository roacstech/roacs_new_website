"use client";

import React, { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpLeft,
  ArrowUpRight,
  CheckCircle2,
  Eye,
  Globe,
  ImagePlus,
  Languages,
  Link2,
  Loader2,
  Lock,
  Mail,
  Pencil,
  Plus,
  Redo2,
  Save,
  SlidersHorizontal,
  Sparkles,
  Trash2,
  Undo2,
  Upload,
  X,
} from "lucide-react";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { BlogShareMenu } from "@/components/blog/BlogShareMenu";
import type { DbInsightItem } from "@/lib/content/insights";
import {
  INSIGHTS_PAGE_TRANSLATIONS,
  translateInsightCategory,
} from "@/lib/translations/insightsPage";
import {
  browserTranslateInsight,
  createStarterInsightLocaleDraft,
  draftToInsightBody,
  estimateReadingTime,
  makeInsightId,
  type InitialInsightEditorRecord,
  type InsightLocale,
  type InsightLocaleDraft,
} from "@/lib/admin/insightTypes";
import {
  computeItemSeoScore,
  suggestTrimmedSummary,
  suggestTrimmedTitle,
} from "@/lib/admin/seoScore";
import type { ContentStatus } from "@/lib/content/types";
import "@/components/puck/puckStudio.css";
import "@/components/insights/ArticleDetailView.css";
import "@/components/insights/RecentPostsSidebar.css";
import "@/components/admin/InsightVisualEditor.css";

const LOCALES: { code: InsightLocale; label: string; rtl?: boolean }[] = [
  { code: "en", label: "EN" },
  { code: "fr", label: "FR" },
  { code: "es", label: "ES" },
  { code: "ar", label: "AR", rtl: true },
];

const emptySubscribe = () => () => {};
function useIsClient() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

const slugifyHeading = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 60) || "section";

function getNowMs(): number {
  return Date.now();
}

const initials = (name?: string) =>
  (name || "Roacs")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");

function getMediaPreviewUrl(key: string): string {
  const val = key.trim();
  if (!val) return "";
  if (
    val.startsWith("http://") ||
    val.startsWith("https://") ||
    val.startsWith("/") ||
    val.startsWith("data:")
  ) {
    return val;
  }
  return `/api/media/${val.replace(/^\/+/, "")}`;
}

function AutoTextarea({
  value,
  onChange,
  placeholder,
  className = "",
  dir,
  disabled = false,
  minRows = 1,
  id,
  ariaLabel,
}: {
  value: string;
  onChange: (next: string) => void;
  placeholder?: string;
  className?: string;
  dir?: "ltr" | "rtl";
  disabled?: boolean;
  minRows?: number;
  id?: string;
  ariaLabel?: string;
}) {
  const ref = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  }, [value, minRows]);

  return (
    <textarea
      ref={ref}
      id={id}
      rows={minRows}
      dir={dir}
      value={value}
      disabled={disabled}
      aria-label={ariaLabel}
      placeholder={placeholder}
      onChange={(e) => {
        onChange(e.target.value);
        e.currentTarget.style.height = "auto";
        e.currentTarget.style.height = `${e.currentTarget.scrollHeight}px`;
      }}
      className={`roacs-in-inline-area ${className}`}
    />
  );
}

interface EditorSnapshot {
  byLocale: Record<InsightLocale, InsightLocaleDraft>;
  coverImageKey: string;
  pdfFileKey: string;
  slug: string;
}

interface InsightSeoDraft {
  title: string;
  subtitle: string;
  excerpt: string;
  tagsCsv: string;
  coverImageKey: string;
}

export function InsightVisualEditorClient({
  initialRecord,
  recentPosts,
  categories,
  initialFix = null,
  userName,
  userEmail,
}: {
  initialRecord: InitialInsightEditorRecord;
  recentPosts: DbInsightItem[];
  categories: { name: string; count: number }[];
  initialFix?: string | null;
  userName: string;
  userEmail: string;
}) {
  const router = useRouter();
  const isClient = useIsClient();

  const [contentId, setContentId] = useState<string | null>(initialRecord.id);
  const [itemStatus, setItemStatus] = useState<ContentStatus>(initialRecord.status);
  const [slug, setSlug] = useState<string>(initialRecord.slug);
  const [coverImageKey, setCoverImageKey] = useState<string>(
    initialRecord.coverImageKey
  );
  const [pdfFileKey, setPdfFileKey] = useState<string>(initialRecord.pdfFileKey);
  const [byLocale, setByLocale] = useState<Record<InsightLocale, InsightLocaleDraft>>(
    initialRecord.byLocale
  );
  const [editedLocales, setEditedLocales] = useState<
    Record<InsightLocale, boolean>
  >(initialRecord.translatedFlag);

  const [activeLocale, setActiveLocale] = useState<InsightLocale>("en");
  const [isPreviewMode, setIsPreviewMode] = useState(false);

  // Undo / Redo history for editor state
  const [undoStack, setUndoStack] = useState<EditorSnapshot[]>([]);
  const [redoStack, setRedoStack] = useState<EditorSnapshot[]>([]);
  const lastEditGroupRef = useRef<{ group: string; ts: number }>({
    group: "",
    ts: 0,
  });

  // Upload & network state
  const [uploadingCover, setUploadingCover] = useState(false);
  const [uploadingSupporting, setUploadingSupporting] = useState(false);
  const [uploadingPdf, setUploadingPdf] = useState(false);
  const [coverImgBroken, setCoverImgBroken] = useState(false);
  const [detailImgBroken, setDetailImgBroken] = useState(false);
  const [showCoverUrlBox, setShowCoverUrlBox] = useState(false);
  const [showDetailUrlBox, setShowDetailUrlBox] = useState(false);

  // Modals & UI helpers
  const [showMetaModal, setShowMetaModal] = useState(false);
  const [showSeoModal, setShowSeoModal] = useState(Boolean(initialFix));
  const [seoDraft, setSeoDraft] = useState<InsightSeoDraft>(() => ({
    title: initialRecord.byLocale.en.title,
    subtitle: initialRecord.byLocale.en.subtitle,
    excerpt: initialRecord.byLocale.en.excerpt,
    tagsCsv: initialRecord.byLocale.en.tags.join(", "),
    coverImageKey: initialRecord.coverImageKey,
  }));
  const [seoUndoStack, setSeoUndoStack] = useState<InsightSeoDraft[]>([]);
  const [seoRedoStack, setSeoRedoStack] = useState<InsightSeoDraft[]>([]);
  const lastSeoEditRef = useRef<{ field: string; ts: number }>({
    field: "",
    ts: 0,
  });

  const [editingSlugInline, setEditingSlugInline] = useState(false);
  const [newTagInput, setNewTagInput] = useState("");
  const [saving, setSaving] = useState(false);
  const [translating, setTranslating] = useState(false);
  const [overwritePrompt, setOverwritePrompt] = useState(false);
  const [statusBanner, setStatusBanner] = useState<{
    kind: "success" | "error";
    text: string;
  } | null>(null);

  const coverFileInputRef = useRef<HTMLInputElement>(null);
  const supportingFileInputRef = useRef<HTMLInputElement>(null);
  const seoCoverFileInputRef = useRef<HTMLInputElement>(null);

  const currentDraft = byLocale[activeLocale];
  const isRtl = activeLocale === "ar";
  const t = INSIGHTS_PAGE_TRANSLATIONS[activeLocale];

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
        { byLocale, coverImageKey, pdfFileKey, slug },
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
      { byLocale, coverImageKey, pdfFileKey, slug },
    ]);
    setUndoStack((prev) => prev.slice(0, -1));
    setByLocale(previous.byLocale);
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
      { byLocale, coverImageKey, pdfFileKey, slug },
    ]);
    setRedoStack((prev) => prev.slice(0, -1));
    setByLocale(next.byLocale);
    setCoverImageKey(next.coverImageKey);
    setPdfFileKey(next.pdfFileKey);
    setSlug(next.slug);
    lastEditGroupRef.current = { group: "", ts: 0 };
  }

  // Keyboard Ctrl+Z / Ctrl+Y support when modals are closed
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (showSeoModal || showMetaModal) return;
      const target = e.target as HTMLElement | null;
      const isTextInput =
        target?.tagName === "INPUT" || target?.tagName === "TEXTAREA";
      if (isTextInput) return;
      const isMod = e.ctrlKey || e.metaKey;
      if (!isMod) return;
      if (e.key.toLowerCase() === "z" && !e.shiftKey) {
        e.preventDefault();
        handleUndo();
      } else if (
        e.key.toLowerCase() === "y" ||
        (e.key.toLowerCase() === "z" && e.shiftKey)
      ) {
        e.preventDefault();
        handleRedo();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  function updateCurrentDraft(
    updater: (prev: InsightLocaleDraft) => InsightLocaleDraft,
    editGroup: string,
    forceSnapshot = false
  ) {
    pushSnapshot(editGroup, forceSnapshot);
    setByLocale((prev) => ({
      ...prev,
      [activeLocale]: updater(prev[activeLocale]),
    }));
    setEditedLocales((prev) => ({ ...prev, [activeLocale]: true }));
  }

  // Executive summary bullet handlers
  function updateBullet(idx: number, val: string) {
    updateCurrentDraft(
      (d) => ({
        ...d,
        bullets: d.bullets.map((b, i) => (i === idx ? val : b)),
      }),
      `bullet-${idx}`
    );
  }

  function addBullet() {
    updateCurrentDraft(
      (d) => ({ ...d, bullets: [...d.bullets, ""] }),
      "add-bullet",
      true
    );
  }

  function removeBullet(idx: number) {
    updateCurrentDraft(
      (d) => ({ ...d, bullets: d.bullets.filter((_, i) => i !== idx) }),
      "remove-bullet",
      true
    );
  }

  function moveBullet(idx: number, dir: -1 | 1) {
    const nextIdx = idx + dir;
    if (nextIdx < 0 || nextIdx >= currentDraft.bullets.length) return;
    updateCurrentDraft(
      (d) => {
        const list = [...d.bullets];
        const [item] = list.splice(idx, 1);
        list.splice(nextIdx, 0, item);
        return { ...d, bullets: list };
      },
      "move-bullet",
      true
    );
  }

  // Section (Heading + Paragraphs) handlers
  function updateSectionTitle(secIdx: number, title: string) {
    updateCurrentDraft(
      (d) => ({
        ...d,
        sections: d.sections.map((s, i) => (i === secIdx ? { ...s, title } : s)),
      }),
      `sec-title-${secIdx}`
    );
  }

  function addSection(afterIdx?: number) {
    updateCurrentDraft(
      (d) => {
        const newSec = {
          id: makeInsightId("sec"),
          title: "",
          paragraphs: [""],
        };
        if (typeof afterIdx === "number") {
          const copy = [...d.sections];
          copy.splice(afterIdx + 1, 0, newSec);
          return { ...d, sections: copy };
        }
        return { ...d, sections: [...d.sections, newSec] };
      },
      "add-section",
      true
    );
  }

  function removeSection(secIdx: number) {
    if (currentDraft.sections.length <= 1) {
      updateCurrentDraft(
        (d) => ({
          ...d,
          sections: [{ id: makeInsightId("sec"), title: "", paragraphs: [""] }],
        }),
        "clear-section",
        true
      );
      return;
    }
    updateCurrentDraft(
      (d) => ({
        ...d,
        sections: d.sections.filter((_, i) => i !== secIdx),
      }),
      "remove-section",
      true
    );
  }

  function moveSection(secIdx: number, dir: -1 | 1) {
    const targetIdx = secIdx + dir;
    if (targetIdx < 0 || targetIdx >= currentDraft.sections.length) return;
    updateCurrentDraft(
      (d) => {
        const list = [...d.sections];
        const [item] = list.splice(secIdx, 1);
        list.splice(targetIdx, 0, item);
        return { ...d, sections: list };
      },
      "move-section",
      true
    );
  }

  function updateParagraph(secIdx: number, pIdx: number, text: string) {
    updateCurrentDraft(
      (d) => ({
        ...d,
        sections: d.sections.map((s, i) =>
          i === secIdx
            ? {
                ...s,
                paragraphs: s.paragraphs.map((p, pi) => (pi === pIdx ? text : p)),
              }
            : s
        ),
      }),
      `sec-${secIdx}-p-${pIdx}`
    );
  }

  function addParagraph(secIdx: number) {
    updateCurrentDraft(
      (d) => ({
        ...d,
        sections: d.sections.map((s, i) =>
          i === secIdx ? { ...s, paragraphs: [...s.paragraphs, ""] } : s
        ),
      }),
      `add-para-${secIdx}`,
      true
    );
  }

  function removeParagraph(secIdx: number, pIdx: number) {
    updateCurrentDraft(
      (d) => ({
        ...d,
        sections: d.sections.map((s, i) => {
          if (i !== secIdx) return s;
          if (s.paragraphs.length <= 1) return { ...s, paragraphs: [""] };
          return {
            ...s,
            paragraphs: s.paragraphs.filter((_, pi) => pi !== pIdx),
          };
        }),
      }),
      `remove-para-${secIdx}`,
      true
    );
  }

  function moveParagraph(secIdx: number, pIdx: number, dir: -1 | 1) {
    updateCurrentDraft(
      (d) => ({
        ...d,
        sections: d.sections.map((s, i) => {
          if (i !== secIdx) return s;
          const nextIdx = pIdx + dir;
          if (nextIdx < 0 || nextIdx >= s.paragraphs.length) return s;
          const list = [...s.paragraphs];
          const [item] = list.splice(pIdx, 1);
          list.splice(nextIdx, 0, item);
          return { ...s, paragraphs: list };
        }),
      }),
      `move-para-${secIdx}`,
      true
    );
  }

  // Tags helpers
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

  function removeTag(idx: number) {
    updateCurrentDraft(
      (d) => ({ ...d, tags: d.tags.filter((_, i) => i !== idx) }),
      "remove-tag",
      true
    );
  }

  // File upload handler
  async function uploadAsset(
    file: File,
    kind: "cover" | "supporting" | "pdf" | "seoCover"
  ) {
    if (kind === "cover" || kind === "seoCover") setUploadingCover(true);
    if (kind === "supporting") setUploadingSupporting(true);
    if (kind === "pdf") setUploadingPdf(true);

    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("folder", "insights");

      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: fd,
      });
      const json = (await res.json()) as {
        ok?: boolean;
        key?: string;
        url?: string;
        error?: string;
      };
      if (!res.ok || !json.key) {
        notify("error", json.error || "Upload failed");
        return;
      }

      if (kind === "cover") {
        pushSnapshot("upload-cover", true);
        setCoverImgBroken(false);
        setCoverImageKey(json.key);
        setSeoDraft((prev) => ({ ...prev, coverImageKey: json.key! }));
        notify("success", "Cover image uploaded.");
      } else if (kind === "seoCover") {
        setCoverImgBroken(false);
        updateSeoDraft({ coverImageKey: json.key }, "cover", true);
      } else if (kind === "supporting") {
        setDetailImgBroken(false);
        updateCurrentDraft(
          (d) => ({ ...d, detailImage: json.url || json.key || "" }),
          "upload-supporting",
          true
        );
        notify("success", "Supporting image uploaded.");
      } else {
        pushSnapshot("upload-pdf", true);
        setPdfFileKey(json.key);
        notify("success", "PDF uploaded.");
      }
    } catch {
      notify("error", "Network error while uploading file.");
    } finally {
      if (kind === "cover" || kind === "seoCover") setUploadingCover(false);
      if (kind === "supporting") setUploadingSupporting(false);
      if (kind === "pdf") setUploadingPdf(false);
    }
  }

  // Template application
  function applyTemplate(templateKey: "blank" | "briefing") {
    pushSnapshot("apply-template", true);
    if (templateKey === "blank") {
      setByLocale((prev) => ({
        ...prev,
        [activeLocale]: {
          ...createStarterInsightLocaleDraft(activeLocale, false),
          author: prev[activeLocale].author || "Roacs Team",
        },
      }));
      notify("success", "Blank Insight structure loaded.");
      return;
    }

    setByLocale((prev) => ({
      ...prev,
      [activeLocale]: {
        locale: activeLocale,
        category: "Applied AI",
        title: "Architecting Reliable Enterprise Workflows with Private AI",
        subtitle: "Executive Engineering Briefing",
        excerpt:
          "How engineering leaders deploy controlled AI workflows integrated directly with internal databases, governance policies, and audit trails.",
        author: "Roacs Team",
        authorRole: "AI Systems & Architecture Practice",
        displayDate: prev.en.displayDate,
        readTime: "6 min read",
        tags: ["enterprise-ai", "architecture", "governance"],
        bullets: [
          "Keep sensitive enterprise records inside private VPCs with explicit access controls.",
          "Anchor LLM outputs directly to structured business schemas and retrieval indexes.",
          "Enforce automated evaluation benchmarks and deterministic fallback paths before launch.",
        ],
        sections: [
          {
            id: makeInsightId("sec"),
            title: "Why Generic Consumer AI Tools Stall in Production",
            paragraphs: [
              "Consumer chat interfaces are designed for isolated prompts rather than audited enterprise workflows. Integrating AI into production operations requires strict API contracts, role-based access validation, and predictable latency SLAs.",
              "By treating model inference as a bounded microservice within existing backend pipelines, engineering teams maintain full observability and deterministic rollback control.",
            ],
          },
          {
            id: makeInsightId("sec"),
            title: "Designing Modular Retrieval and Evaluation Layers",
            paragraphs: [
              "High-accuracy enterprise systems separate document indexing, permission filtering, and generation logic. Every prompt response can then be traced back to verified source records with zero silent data leakage.",
            ],
          },
        ],
        detailImage: coverImageKey || "",
        imageCaption:
          "Enterprise AI architecture separating private data governance, retrieval orchestration, and application APIs.",
        takeawayTitle: "Executive Takeaway",
        takeawayText:
          "Durable enterprise AI value comes from embedding controlled intelligence into existing core workflows—never from bolting isolated chatbots onto fragmented silos.",
      },
    }));
    setEditedLocales((prev) => ({ ...prev, [activeLocale]: true }));
    notify("success", "Executive Briefing template applied.");
  }

  // SEO Score computation (mirrors Admin list & Blogs studio)
  const enDraft = byLocale.en;
  const readyLocales = LOCALES.filter(({ code }) => {
    if (code === "en") return Boolean(enDraft.title.trim());
    return Boolean(editedLocales[code] && byLocale[code].title.trim());
  }).map(({ code }) => code);

  const seoStatus = computeItemSeoScore({
    title: enDraft.title,
    excerpt: enDraft.excerpt,
    coverImageKey: coverImageKey || null,
    tagsCount: enDraft.tags.length,
    locales: readyLocales,
  });

  // Quick SEO Fix Modal logic
  function openSeoModal() {
    setSeoDraft({
      title: byLocale.en.title,
      subtitle: byLocale.en.subtitle,
      excerpt: byLocale.en.excerpt,
      tagsCsv: byLocale.en.tags.join(", "),
      coverImageKey,
    });
    setSeoUndoStack([]);
    setSeoRedoStack([]);
    lastSeoEditRef.current = { field: "", ts: 0 };
    setShowSeoModal(true);
  }

  function updateSeoDraft(
    patch: Partial<InsightSeoDraft>,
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

  function undoSeoDraft() {
    if (seoUndoStack.length === 0) return;
    const prev = seoUndoStack[seoUndoStack.length - 1];
    setSeoRedoStack((r) => [...r, seoDraft]);
    setSeoUndoStack((u) => u.slice(0, -1));
    setSeoDraft(prev);
  }

  function redoSeoDraft() {
    if (seoRedoStack.length === 0) return;
    const next = seoRedoStack[seoRedoStack.length - 1];
    setSeoUndoStack((u) => [...u, seoDraft]);
    setSeoRedoStack((r) => r.slice(0, -1));
    setSeoDraft(next);
  }

  function applySeoModalToEditor() {
    pushSnapshot("seo-modal-apply", true);
    const parsedTags = seoDraft.tagsCsv
      .split(",")
      .map((tg) => tg.trim())
      .filter(Boolean);
    const nextByLocale: Record<InsightLocale, InsightLocaleDraft> = {
      ...byLocale,
      en: {
        ...byLocale.en,
        title: seoDraft.title,
        subtitle: seoDraft.subtitle,
        excerpt: seoDraft.excerpt,
        tags: parsedTags,
      },
    };
    setByLocale(nextByLocale);
    setCoverImageKey(seoDraft.coverImageKey);
    setEditedLocales((prev) => ({ ...prev, en: true }));
    setShowSeoModal(false);
    return nextByLocale;
  }

  const modalTagList = seoDraft.tagsCsv
    .split(",")
    .map((x) => x.trim())
    .filter(Boolean);
  const modalReadyLocales = LOCALES.filter(({ code }) => {
    if (code === "en") return Boolean(seoDraft.title.trim());
    return Boolean(editedLocales[code] && byLocale[code].title.trim());
  }).map(({ code }) => code);
  const modalSeoStatus = computeItemSeoScore({
    title: seoDraft.title,
    excerpt: seoDraft.excerpt,
    coverImageKey: seoDraft.coverImageKey || null,
    tagsCount: modalTagList.length,
    locales: modalReadyLocales,
  });
  const enSectionCount = byLocale.en.sections.filter((s) =>
    s.title.trim()
  ).length;
  const suggestedTitleFix = !modalSeoStatus.checks.hasGoodTitle
    ? suggestTrimmedTitle(seoDraft.title)
    : null;
  const suggestedSummaryFix = !modalSeoStatus.checks.hasSummary
    ? suggestTrimmedSummary(seoDraft.excerpt)
    : null;

  const modalAllIssues = useMemo(() => {
    const list: { key: string; text: string }[] = [];
    if (!modalSeoStatus.checks.hasGoodTitle) {
      list.push({
        key: "title",
        text:
          modalSeoStatus.titleLen === 0
            ? "Headline (H1 Title) is missing — write 20–68 characters."
            : modalSeoStatus.titleLen < 20
              ? `Headline is too short (${modalSeoStatus.titleLen} chars) — expand to 20–68 characters.`
              : `Headline is too long (${modalSeoStatus.titleLen} chars) — shorten under 68 characters for Google.`,
      });
    }
    if (!modalSeoStatus.checks.hasSummary) {
      list.push({
        key: "summary",
        text:
          modalSeoStatus.excerptLen === 0
            ? "2-Line Summary is missing — write 70–175 characters."
            : modalSeoStatus.excerptLen < 70
              ? `Summary is too short (${modalSeoStatus.excerptLen} chars) — aim for 70–175 characters.`
              : `Summary is too long (${modalSeoStatus.excerptLen} chars) — trim under 175 characters.`,
      });
    }
    if (enSectionCount < 2) {
      list.push({
        key: "headings",
        text: `Currently ${enSectionCount} H2 section heading${enSectionCount === 1 ? "" : "s"} — adding 2+ clear headings improves SEO & On-this-page outline.`,
      });
    }
    if (!modalSeoStatus.checks.hasTags) {
      list.push({
        key: "tags",
        text: `Topic Tags: ${modalTagList.length} added — add at least 2–3 keywords.`,
      });
    }
    if (!modalSeoStatus.checks.hasCoverImage) {
      list.push({
        key: "cover",
        text: "Hero Cover Image is missing — upload a clear 16:9 or 21:9 photo.",
      });
    }
    if (!modalSeoStatus.checks.allLanguagesReady) {
      list.push({
        key: "langs",
        text: `Languages: ${modalSeoStatus.missingLocales.map((l) => l.toUpperCase()).join(", ")} missing — clicking Publish auto-translates all 4 languages cleanly.`,
      });
    }
    return list;
  }, [enSectionCount, modalSeoStatus, modalTagList.length]);

  // Translate active non-EN locale from EN
  async function translateLocaleFromEn(
    sourceEn: InsightLocaleDraft,
    target: "fr" | "es" | "ar"
  ): Promise<InsightLocaleDraft | null> {
    try {
      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), 24000);
      try {
        const res = await fetch("/api/admin/insights/translate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify({ targetLocale: target, source: sourceEn }),
        });
        if (res.ok) {
          const json = (await res.json()) as {
            translation?: InsightLocaleDraft;
          };
          if (json.translation) return json.translation;
        }
      } finally {
        window.clearTimeout(timeout);
      }
    } catch {
      // Fallback to browser translation cleanly
    }

    try {
      return await browserTranslateInsight(sourceEn, target);
    } catch {
      return null;
    }
  }

  async function runTranslate(forceOverwrite = false) {
    if (activeLocale === "en") return;
    if (!byLocale.en.title.trim()) {
      notify("error", "Write the English (EN) headline first before translating.");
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
      const translated = await translateLocaleFromEn(
        byLocale.en,
        activeLocale
      );
      if (!translated) {
        notify("error", "Translation failed. You can retry or edit manually.");
        return;
      }
      pushSnapshot(`translate-${activeLocale}`, true);
      setByLocale((prev) => ({
        ...prev,
        [activeLocale]: translated,
      }));
      setEditedLocales((prev) => ({ ...prev, [activeLocale]: true }));
      notify("success", `Translated Insight to ${activeLocale.toUpperCase()}.`);
    } finally {
      setTranslating(false);
    }
  }

  // Save Draft or Publish
  async function handleSave(
    targetStatus: "DRAFT" | "PUBLISHED",
    overrideByLocale?: Record<InsightLocale, InsightLocaleDraft>,
    overrideCoverKey?: string
  ) {
    const workingMap = { ...(overrideByLocale ?? byLocale) };
    const workingCover = overrideCoverKey ?? coverImageKey;
    const en = workingMap.en;

    if (!en.title.trim()) {
      notify("error", "English (EN) headline is required before saving.");
      setActiveLocale("en");
      return;
    }

    setSaving(true);
    setStatusBanner(null);

    try {
      const nextEdited = { ...editedLocales, en: true };

      // Auto-translate unedited FR / ES / AR when Publishing (identical behavior to Blogs!)
      if (targetStatus === "PUBLISHED") {
        const missing = (["fr", "es", "ar"] as const).filter(
          (loc) => !nextEdited[loc] || !workingMap[loc].title.trim()
        );
        if (missing.length > 0) {
          const results = await Promise.all(
            missing.map(async (loc) => ({
              loc,
              tr: await translateLocaleFromEn(en, loc),
            }))
          );
          for (const item of results) {
            if (item.tr && item.tr.title.trim()) {
              workingMap[item.loc] = item.tr;
              nextEdited[item.loc] = true;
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
        `insight-${Date.now().toString(36)}`;

      const translationsPayload = LOCALES.filter(
        ({ code }) =>
          code === "en" || (nextEdited[code] && workingMap[code].title.trim())
      ).map(({ code }) => {
        const d = workingMap[code];
        return {
          locale: code,
          title: d.title.trim(),
          subtitle: d.subtitle.trim(),
          excerpt: d.excerpt.trim(),
          body: draftToInsightBody(d),
        };
      });

      const normalizedCover = workingCover
        .trim()
        .replace(/^\/api\/media\//, "");

      const payload = {
        type: "INSIGHT",
        slug: cleanSlug,
        status: targetStatus,
        category: en.category.trim() || "Engineering",
        tags: en.tags.map((x) => x.trim()).filter(Boolean),
        author: en.author.trim() || "Roacs Team",
        author_role: en.authorRole.trim(),
        read_time: en.readTime.trim() || estimateReadingTime(en),
        cover_image_key: normalizedCover || null,
        banner_image_key: normalizedCover || null,
        pdf_file_key: pdfFileKey.trim() || null,
        metadata: {
          displayDate: en.displayDate.trim(),
          insightVisualEditor: true,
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
      const json = (await res.json()) as {
        ok?: boolean;
        id?: string;
        error?: string;
      };

      if (!res.ok) {
        notify(
          "error",
          json.error ||
            (targetStatus === "PUBLISHED"
              ? "Failed to publish insight."
              : "Failed to save draft.")
        );
        return;
      }

      setSlug(cleanSlug);
      setItemStatus(targetStatus);
      const savedId = json.id || contentId;
      if (savedId && !contentId) {
        setContentId(savedId);
        window.history.replaceState(
          null,
          "",
          `/admin/insights/editor?id=${savedId}`
        );
      }

      if (targetStatus === "PUBLISHED") {
        notify("success", "Insight published! Redirecting...");
        router.push("/admin/insights?saved=1");
        router.refresh();
        return;
      }

      router.refresh();
      notify("success", "Insight draft saved cleanly.");
    } catch {
      notify("error", "Network error while saving insight.");
    } finally {
      setSaving(false);
    }
  }

  // Computed preview metrics for the static right sidebar
  const totalWords = useMemo(() => {
    const parts = [
      currentDraft.title,
      currentDraft.excerpt,
      ...currentDraft.bullets,
      ...currentDraft.sections.flatMap((s) => [s.title, ...s.paragraphs]),
      currentDraft.takeawayTitle,
      currentDraft.takeawayText,
    ];
    return parts.join(" ").trim().split(/\s+/).filter(Boolean).length;
  }, [currentDraft]);

  const liveEstMinutes = Math.max(1, Math.round(totalWords / 220));
  const tocHeadings = useMemo(
    () =>
      currentDraft.sections
        .map((s, idx) => ({
          id: s.id || slugifyHeading(s.title || `section-${idx + 1}`),
          text: s.title.trim(),
        }))
        .filter((h) => h.text.length > 0),
    [currentDraft.sections]
  );

  const previewCoverSrc = getMediaPreviewUrl(coverImageKey);
  const previewDetailSrc = getMediaPreviewUrl(currentDraft.detailImage);
  const takeawayAfter = Math.min(1, Math.max(0, currentDraft.sections.length - 1));
  const sidebarPosts = useMemo(
    () => recentPosts.filter((p) => p.slug !== slug).slice(0, 4),
    [recentPosts, slug]
  );
  const upNextPost = sidebarPosts[0] ?? recentPosts[0];

  const resolvedShareSlug =
    slug.trim() ||
    enDraft.title
      .toLowerCase()
      .replace(/[^a-z0-9\s-]+/g, "")
      .trim()
      .replace(/\s+/g, "-");
  const shareUrl = isClient
    ? `${window.location.origin}${resolvedShareSlug ? `/insights/${resolvedShareSlug}` : "/insights"}`
    : `https://roacs.com${resolvedShareSlug ? `/insights/${resolvedShareSlug}` : "/insights"}`;

  function scrollToSection(sectionId: string) {
    const target = document.getElementById(`in-sec-${sectionId}`);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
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
        {/* Top Studio Bar (Matches Blogs Editor UX) */}
        <div className="roacs-puck-topbar">
          <div className="roacs-puck-topbar-left">
            <Link
              href="/admin/insights"
              className="roacs-puck-tool-btn"
              title="Back to Insights"
            >
              <ArrowLeft size={13} />
              <span>Insights</span>
            </Link>

            <strong className="roacs-puck-topbar-title">Insight Editor</strong>

            <span
              className={`roacs-puck-status-dot ${contentId ? "is-saved" : ""}`}
            >
              {!contentId
                ? "New Draft"
                : itemStatus === "PUBLISHED"
                  ? "Published"
                  : "Saved Draft"}
            </span>

            <span className="roacs-puck-topbar-sep" aria-hidden="true" />

            <select
              aria-label="Choose a starter layout"
              value=""
              className="roacs-puck-select"
              onChange={(e) => {
                const v = e.target.value;
                if (v === "blank" || v === "briefing") {
                  applyTemplate(v);
                }
              }}
            >
              <option value="">Templates...</option>
              <option value="briefing">Executive Briefing Starter</option>
              <option value="blank">Clear / Blank Insight</option>
            </select>

            <button
              type="button"
              disabled={undoStack.length === 0}
              onClick={handleUndo}
              className="roacs-puck-vc-btn"
              title="Undo"
              aria-label="Undo"
            >
              <Undo2 size={14} />
            </button>
            <button
              type="button"
              disabled={redoStack.length === 0}
              onClick={handleRedo}
              className="roacs-puck-vc-btn"
              title="Redo"
              aria-label="Redo"
            >
              <Redo2 size={14} />
            </button>
          </div>

          <div className="roacs-puck-topbar-right">
            <div className="roacs-puck-lang-tabs" role="tablist" aria-label="Content Language">
              {LOCALES.map((loc) => {
                const active = loc.code === activeLocale;
                const hasText = Boolean(byLocale[loc.code].title.trim());
                return (
                  <button
                    key={loc.code}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setActiveLocale(loc.code);
                      setOverwritePrompt(false);
                    }}
                    className={`roacs-puck-lang-btn ${active ? "active" : ""}`}
                    title={
                      hasText
                        ? `${loc.label} ready`
                        : `${loc.label} not translated yet`
                    }
                  >
                    {loc.label}
                    {hasText ? (
                      <span className="roacs-in-lang-dot" aria-hidden="true" />
                    ) : null}
                  </button>
                );
              })}
            </div>

            {activeLocale !== "en" ? (
              <button
                type="button"
                disabled={translating}
                onClick={() => void runTranslate(false)}
                className="roacs-puck-tool-btn is-accent"
              >
                {translating ? (
                  <Loader2 size={12} className="animate-spin" />
                ) : (
                  <Languages size={12} />
                )}
                <span>{translating ? "Translating..." : "Translate"}</span>
              </button>
            ) : null}

            <span className="roacs-puck-topbar-sep" aria-hidden="true" />

            <button
              type="button"
              onClick={openSeoModal}
              className="roacs-puck-tool-btn"
              style={{
                borderColor: seoStatus.seoScore < 100 ? "#f59e0b" : "#16a34a",
                color: seoStatus.seoScore < 100 ? "#92400e" : "#166534",
                background: seoStatus.seoScore < 100 ? "#fffbeb" : "#f0fdf4",
                fontWeight: 700,
              }}
              title="Open SEO field guide & quick fix"
            >
              <span>SEO {seoStatus.seoScore}/100</span>
            </button>

            <button
              type="button"
              onClick={() => setShowMetaModal(true)}
              className="roacs-puck-tool-btn"
              title="Edit URL slug, tags, author & PDF"
            >
              <SlidersHorizontal size={12} />
              <span>Article Info</span>
            </button>

            <button
              type="button"
              onClick={() => setIsPreviewMode((v) => !v)}
              className="roacs-puck-tool-btn"
              style={
                isPreviewMode
                  ? {
                      background: "#101d35",
                      color: "#ffffff",
                      borderColor: "#101d35",
                    }
                  : undefined
              }
              title="Toggle clean public preview mode"
            >
              <Eye size={12} />
              <span>{isPreviewMode ? "Back to Edit" : "Preview"}</span>
            </button>

            <BlogShareMenu
              variant="editor"
              buttonLabel="Share"
              title={currentDraft.title || "Untitled Insight"}
              summary={currentDraft.excerpt || ""}
              isDraft={itemStatus !== "PUBLISHED"}
              liveHref={resolvedShareSlug ? `/insights/${resolvedShareSlug}` : undefined}
              url={shareUrl}
            />

            <button
              type="button"
              disabled={saving}
              onClick={() => void handleSave("DRAFT")}
              className="roacs-puck-tool-btn"
            >
              {saving ? (
                <Loader2 size={12} className="animate-spin" />
              ) : (
                <Save size={12} />
              )}
              <span>{saving ? "Saving..." : "Save Draft"}</span>
            </button>

            <button
              type="button"
              disabled={saving}
              onClick={() => void handleSave("PUBLISHED")}
              className="roacs-puck-tool-btn is-primary"
            >
              {saving ? (
                <Loader2 size={12} className="animate-spin" />
              ) : (
                <Globe size={12} />
              )}
              <span>{saving ? "Publishing..." : "Publish"}</span>
            </button>
          </div>
        </div>

        {/* Overwrite manual translation bar */}
        {overwritePrompt ? (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "6px 14px",
              background: "#fffbeb",
              borderBottom: "1px solid #fde68a",
              fontSize: 12,
              color: "#92400e",
              fontFamily: "Inter, system-ui, sans-serif",
            }}
          >
            <span>
              {activeLocale.toUpperCase()} already has content. Overwrite with a fresh translation from EN?
            </span>
            <div style={{ display: "flex", gap: 6 }}>
              <button
                type="button"
                onClick={() => void runTranslate(true)}
                style={{
                  padding: "4px 10px",
                  fontSize: 11.5,
                  fontWeight: 600,
                  background: "#a81010",
                  color: "#fff",
                  border: "none",
                  borderRadius: 4,
                  cursor: "pointer",
                }}
              >
                Yes, Translate &amp; Overwrite
              </button>
              <button
                type="button"
                onClick={() => setOverwritePrompt(false)}
                style={{
                  padding: "4px 10px",
                  fontSize: 11.5,
                  background: "#fff",
                  border: "1px solid #cbd5e1",
                  borderRadius: 4,
                  cursor: "pointer",
                }}
              >
                Keep Manual Edits
              </button>
            </div>
          </div>
        ) : null}

        {/* Hidden file inputs */}
        <input
          ref={coverFileInputRef}
          type="file"
          accept=".webp,.png,.jpg,.jpeg,.avif,.gif"
          style={{ display: "none" }}
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) void uploadAsset(file, "cover");
            e.target.value = "";
          }}
        />
        <input
          ref={supportingFileInputRef}
          type="file"
          accept=".webp,.png,.jpg,.jpeg,.avif,.gif"
          style={{ display: "none" }}
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) void uploadAsset(file, "supporting");
            e.target.value = "";
          }}
        />

        {/* Scrollable Insight Page Canvas — Identical UI to Public ArticleDetailView */}
        <div className="roacs-insight-canvas-scroll">
          <div
            className={`roacs-insight-canvas ${isPreviewMode ? "is-preview" : ""}`}
          >
            <div
              className="ad"
              dir={isRtl ? "rtl" : "ltr"}
              lang={activeLocale}
            >
              {/* ---------- HEADER ---------- */}
              <header className="ad-head">
                <div className="ad-wrap">
                  <div
                    className="ad-crumb"
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      flexWrap: "wrap",
                      gap: "0.75rem",
                    }}
                  >
                    <div style={{ display: "inline-flex", alignItems: "center", gap: "0.6rem" }}>
                      <span className="ad-back" style={{ color: "var(--ink-2)", fontWeight: 600 }}>
                        {isRTLIcon(isRtl)}
                        {t.detail.backToInsights}
                      </span>
                      <span aria-hidden>/</span>
                      <span>{currentDraft.category || "Category"}</span>
                    </div>

                    {!isPreviewMode ? (
                      <div className="roacs-in-slug-pill">
                        <span>URL: /insights/</span>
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
                              color: "#0b1020",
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
                            title="Click to edit URL slug"
                          >
                            <span>{resolvedShareSlug || "auto-from-title"}</span>
                            <Pencil size={11} />
                          </button>
                        )}
                      </div>
                    ) : null}
                  </div>

                  <div className="ad-head-grid">
                    <div>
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
                          placeholder="Category (e.g. Applied AI)"
                          aria-label="Category"
                          className="roacs-in-inline-input roacs-in-kicker-input"
                          style={{ marginBottom: "0.9rem" }}
                        />
                      ) : (
                        <p className="ad-kicker">
                          {currentDraft.category || "Insights"}
                        </p>
                      )}

                      {!isPreviewMode ? (
                        <AutoTextarea
                          value={currentDraft.title}
                          onChange={(val) =>
                            updateCurrentDraft(
                              (d) => ({ ...d, title: val }),
                              "title"
                            )
                          }
                          placeholder="Write your Insight headline here (20–68 chars recommended)..."
                          ariaLabel="Insight Headline"
                          className="roacs-in-title-area"
                          minRows={2}
                        />
                      ) : (
                        <h1 className="ad-title">
                          {currentDraft.title || "Untitled Insight"}
                        </h1>
                      )}

                      {!isPreviewMode ? (
                        <AutoTextarea
                          value={currentDraft.excerpt}
                          onChange={(val) =>
                            updateCurrentDraft(
                              (d) => ({ ...d, excerpt: val }),
                              "excerpt"
                            )
                          }
                          placeholder="Write a clear 1–2 line summary (70–175 chars for Google & social sharing)..."
                          ariaLabel="Insight Summary"
                          className="roacs-in-dek-area"
                          minRows={2}
                        />
                      ) : (
                        <p className="ad-dek">{currentDraft.excerpt}</p>
                      )}
                    </div>

                    {/* Top-right Author & Meta Card — Same Exact Layout */}
                    <div className="ad-meta">
                      <div className="ad-meta-author">
                        <span className="ad-avatar" aria-hidden>
                          {initials(currentDraft.author)}
                        </span>
                        <div style={{ minWidth: 0, flex: 1 }}>
                          {!isPreviewMode ? (
                            <>
                              <input
                                type="text"
                                value={currentDraft.author}
                                onChange={(e) =>
                                  updateCurrentDraft(
                                    (d) => ({ ...d, author: e.target.value }),
                                    "author"
                                  )
                                }
                                placeholder="Author name"
                                aria-label="Author name"
                                className="roacs-in-inline-input ad-meta-name"
                              />
                              <input
                                type="text"
                                value={currentDraft.authorRole}
                                onChange={(e) =>
                                  updateCurrentDraft(
                                    (d) => ({
                                      ...d,
                                      authorRole: e.target.value,
                                    }),
                                    "author-role"
                                  )
                                }
                                placeholder="Role / Practice (e.g. Custom Software)"
                                aria-label="Author role"
                                className="roacs-in-inline-input ad-meta-role"
                              />
                            </>
                          ) : (
                            <>
                              <p className="ad-meta-name">
                                {currentDraft.author || "Roacs Team"}
                              </p>
                              {currentDraft.authorRole ? (
                                <p className="ad-meta-role">
                                  {currentDraft.authorRole}
                                </p>
                              ) : null}
                            </>
                          )}
                        </div>
                      </div>

                      <dl className="ad-meta-facts">
                        <div>
                          <dt>{t.detail.publishedLabel}</dt>
                          <dd>
                            {!isPreviewMode ? (
                              <input
                                type="text"
                                value={currentDraft.displayDate}
                                onChange={(e) =>
                                  updateCurrentDraft(
                                    (d) => ({
                                      ...d,
                                      displayDate: e.target.value,
                                    }),
                                    "display-date"
                                  )
                                }
                                placeholder="28 Dec, 2026"
                                aria-label="Published date"
                                className="roacs-in-inline-input"
                                style={{ fontWeight: 600, fontSize: "0.95rem" }}
                              />
                            ) : (
                              currentDraft.displayDate
                            )}
                          </dd>
                        </div>
                        <div>
                          <dt style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 4 }}>
                            <span>{t.detail.readingTimeLabel}</span>
                            {!isPreviewMode ? (
                              <button
                                type="button"
                                onClick={() =>
                                  updateCurrentDraft(
                                    (d) => ({
                                      ...d,
                                      readTime: estimateReadingTime(d),
                                    }),
                                    "calc-readtime",
                                    true
                                  )
                                }
                                title="Auto-calculate from word count"
                                style={{
                                  border: "none",
                                  background: "rgba(30, 58, 138, 0.1)",
                                  color: "#1e3a8a",
                                  borderRadius: 4,
                                  padding: "1px 5px",
                                  fontSize: 10,
                                  fontWeight: 700,
                                  cursor: "pointer",
                                  fontFamily: "Inter, system-ui, sans-serif",
                                }}
                              >
                                Auto
                              </button>
                            ) : null}
                          </dt>
                          <dd>
                            {!isPreviewMode ? (
                              <input
                                type="text"
                                value={currentDraft.readTime}
                                onChange={(e) =>
                                  updateCurrentDraft(
                                    (d) => ({ ...d, readTime: e.target.value }),
                                    "read-time"
                                  )
                                }
                                placeholder="5 min read"
                                aria-label="Reading time"
                                className="roacs-in-inline-input"
                                style={{ fontWeight: 600, fontSize: "0.95rem" }}
                              />
                            ) : (
                              currentDraft.readTime
                            )}
                          </dd>
                        </div>
                      </dl>
                    </div>
                  </div>
                </div>
              </header>

              {/* ---------- HERO IMAGE ---------- */}
              <figure className="ad-hero">
                <div className="ad-wrap">
                  <div
                    className="ad-hero-media"
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      if (isPreviewMode) return;
                      e.preventDefault();
                      const file = e.dataTransfer.files?.[0];
                      if (file) void uploadAsset(file, "cover");
                    }}
                  >
                    {previewCoverSrc && !coverImgBroken ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={previewCoverSrc}
                        alt={currentDraft.title || "Hero cover"}
                        onError={() => setCoverImgBroken(true)}
                        className="ad-img"
                        style={{
                          position: "absolute",
                          inset: 0,
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                        }}
                      />
                    ) : !isPreviewMode ? (
                      <div className="roacs-in-media-empty">
                        <ImagePlus size={28} style={{ color: "#1e3a8a" }} />
                        <div style={{ fontWeight: 700, fontSize: 14 }}>
                          {previewCoverSrc && coverImgBroken
                            ? "Cover Photo Not Found — Upload a Replacement"
                            : "Upload Hero Cover Image (21:9 or 16:9)"}
                        </div>
                        <div style={{ fontSize: 12, color: "#64748b", maxWidth: 420 }}>
                          Click Upload or drag &amp; drop a crisp cover image here for Google Search &amp; Insights cards.
                        </div>
                        <button
                          type="button"
                          disabled={uploadingCover}
                          onClick={() => coverFileInputRef.current?.click()}
                          className="roacs-in-add-section-primary"
                        >
                          {uploadingCover ? (
                            <Loader2 size={14} className="animate-spin" />
                          ) : (
                            <Upload size={14} />
                          )}
                          <span>
                            {uploadingCover ? "Uploading..." : "Choose Cover Photo"}
                          </span>
                        </button>
                      </div>
                    ) : (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src="/images/services/web-app-development.jpg"
                        alt={currentDraft.title || "Insight cover"}
                        className="ad-img"
                        style={{
                          position: "absolute",
                          inset: 0,
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                        }}
                      />
                    )}

                    {!isPreviewMode ? (
                      <div className="roacs-in-media-toolbar">
                        <button
                          type="button"
                          disabled={uploadingCover}
                          onClick={() => coverFileInputRef.current?.click()}
                          className="roacs-in-media-pill"
                        >
                          {uploadingCover ? (
                            <Loader2 size={12} className="animate-spin" />
                          ) : (
                            <Upload size={12} />
                          )}
                          <span>
                            {previewCoverSrc ? "Replace Photo" : "Upload Photo"}
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setShowCoverUrlBox((v) => !v)}
                          className="roacs-in-media-pill"
                          title="Paste image URL or path"
                        >
                          <Link2 size={12} />
                          <span>URL</span>
                        </button>

                        {coverImageKey ? (
                          <button
                            type="button"
                            onClick={() => {
                              pushSnapshot("remove-cover", true);
                              setCoverImageKey("");
                              setCoverImgBroken(false);
                            }}
                            className="roacs-in-media-pill is-danger"
                            title="Remove cover image"
                          >
                            <Trash2 size={12} />
                          </button>
                        ) : null}
                      </div>
                    ) : null}
                  </div>

                  {!isPreviewMode && showCoverUrlBox ? (
                    <div
                      style={{
                        marginTop: 8,
                        display: "flex",
                        gap: 8,
                        alignItems: "center",
                        fontFamily: "Inter, system-ui, sans-serif",
                      }}
                    >
                      <input
                        type="text"
                        dir="ltr"
                        value={coverImageKey}
                        onChange={(e) => {
                          pushSnapshot("cover-url");
                          setCoverImgBroken(false);
                          setCoverImageKey(e.target.value);
                        }}
                        placeholder="/images/services/web-app-development.jpg or insights/photo.webp"
                        style={{
                          flex: 1,
                          padding: "7px 10px",
                          fontSize: 12.5,
                          border: "1px solid #cbd5e1",
                          borderRadius: 6,
                          background: "#ffffff",
                          color: "#0b1020",
                        }}
                      />
                      <button
                        type="button"
                        onClick={() => setShowCoverUrlBox(false)}
                        className="roacs-in-mini-btn"
                      >
                        Done
                      </button>
                    </div>
                  ) : null}
                </div>
              </figure>

              {/* ---------- BODY (Left Editable Flow + Static Right Sidebar) ---------- */}
              <section className="ad-body">
                <div className="ad-wrap ad-grid">
                  <main className="ad-main">
                    <div data-article-body className="ad-article">
                      {/* Executive Summary */}
                      {(!isPreviewMode || currentDraft.bullets.some((b) => b.trim())) && (
                        <aside className="ad-summary" aria-labelledby="ad-summary-title">
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "space-between",
                              gap: 8,
                              marginBottom: "1rem",
                            }}
                          >
                            <p
                              id="ad-summary-title"
                              className="ad-summary-title"
                              style={{ marginBottom: 0 }}
                            >
                              {t.detail.executiveSummary}
                            </p>
                            {!isPreviewMode ? (
                              <span
                                style={{
                                  fontSize: 11,
                                  color: "#64748b",
                                  fontFamily: "Inter, system-ui, sans-serif",
                                }}
                              >
                                Click any row to edit
                              </span>
                            ) : null}
                          </div>

                          <ol>
                            {currentDraft.bullets.map((b, i) =>
                              isPreviewMode ? (
                                b.trim() ? (
                                  <li key={i}>
                                    <span className="ad-summary-n" aria-hidden>
                                      {String(i + 1).padStart(2, "0")}
                                    </span>
                                    <span>{b}</span>
                                  </li>
                                ) : null
                              ) : (
                                <li key={i} className="roacs-in-bullet-row">
                                  <span className="ad-summary-n" aria-hidden>
                                    {String(i + 1).padStart(2, "0")}
                                  </span>
                                  <AutoTextarea
                                    value={b}
                                    onChange={(val) => updateBullet(i, val)}
                                    placeholder={`Key takeaway #${i + 1} (concise 1-sentence insight)...`}
                                    ariaLabel={`Executive summary bullet ${i + 1}`}
                                    className="roacs-in-bullet-area"
                                  />
                                  <div style={{ display: "inline-flex", gap: 3 }}>
                                    <button
                                      type="button"
                                      disabled={i === 0}
                                      onClick={() => moveBullet(i, -1)}
                                      className="roacs-in-mini-btn"
                                      title="Move up"
                                      aria-label="Move bullet up"
                                    >
                                      <ArrowUp size={12} />
                                    </button>
                                    <button
                                      type="button"
                                      disabled={i === currentDraft.bullets.length - 1}
                                      onClick={() => moveBullet(i, 1)}
                                      className="roacs-in-mini-btn"
                                      title="Move down"
                                      aria-label="Move bullet down"
                                    >
                                      <ArrowDown size={12} />
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => removeBullet(i)}
                                      className="roacs-in-mini-btn is-danger"
                                      title="Remove bullet"
                                      aria-label="Remove bullet"
                                    >
                                      <Trash2 size={12} />
                                    </button>
                                  </div>
                                </li>
                              )
                            )}
                          </ol>

                          {!isPreviewMode ? (
                            <div style={{ paddingTop: "0.75rem", paddingBottom: "0.5rem" }}>
                              <button
                                type="button"
                                onClick={addBullet}
                                className="roacs-in-add-btn"
                              >
                                <Plus size={13} />
                                <span>Add Executive Summary Point</span>
                              </button>
                            </div>
                          ) : null}
                        </aside>
                      )}

                      {/* Sections (Headings + Paragraphs) */}
                      {currentDraft.sections.map((section, sIdx) => {
                        const secIdAttr = `in-sec-${section.id || slugifyHeading(section.title || `section-${sIdx + 1}`)}`;

                        return (
                          <React.Fragment key={section.id || sIdx}>
                            {isPreviewMode ? (
                              <>
                                {section.title ? (
                                  <h2 id={secIdAttr}>{section.title}</h2>
                                ) : null}
                                {section.paragraphs.map((p, pIdx) =>
                                  p.trim() ? (
                                    <p
                                      key={pIdx}
                                      className={
                                        sIdx === 0 && pIdx === 0
                                          ? "ad-dropcap"
                                          : undefined
                                      }
                                    >
                                      {p}
                                    </p>
                                  ) : null
                                )}
                              </>
                            ) : (
                              <div id={secIdAttr} className="roacs-in-section-card">
                                <div className="roacs-in-section-headbar">
                                  <span className="roacs-in-section-badge">
                                    Section {String(sIdx + 1).padStart(2, "0")} · Heading &amp; Paragraphs
                                  </span>

                                  <div style={{ display: "inline-flex", gap: 4 }}>
                                    <button
                                      type="button"
                                      disabled={sIdx === 0}
                                      onClick={() => moveSection(sIdx, -1)}
                                      className="roacs-in-mini-btn"
                                      title="Move section up"
                                    >
                                      <ArrowUp size={12} />
                                    </button>
                                    <button
                                      type="button"
                                      disabled={sIdx === currentDraft.sections.length - 1}
                                      onClick={() => moveSection(sIdx, 1)}
                                      className="roacs-in-mini-btn"
                                      title="Move section down"
                                    >
                                      <ArrowDown size={12} />
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => removeSection(sIdx)}
                                      className="roacs-in-mini-btn is-danger"
                                      title="Remove this section"
                                    >
                                      <Trash2 size={12} />
                                      <span>Remove Section</span>
                                    </button>
                                  </div>
                                </div>

                                <AutoTextarea
                                  value={section.title}
                                  onChange={(val) => updateSectionTitle(sIdx, val)}
                                  placeholder={`Enter Heading #${sIdx + 1} (appears in "On this page")...`}
                                  ariaLabel={`Section ${sIdx + 1} heading`}
                                  className="roacs-in-h2-area"
                                  minRows={1}
                                />

                                {section.paragraphs.map((p, pIdx) => (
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
                                      {section.paragraphs.length > 1 ? (
                                        <>
                                          <button
                                            type="button"
                                            disabled={pIdx === 0}
                                            onClick={() => moveParagraph(sIdx, pIdx, -1)}
                                            className="roacs-in-mini-btn"
                                            title="Move paragraph up"
                                          >
                                            <ArrowUp size={11} />
                                          </button>
                                          <button
                                            type="button"
                                            disabled={pIdx === section.paragraphs.length - 1}
                                            onClick={() => moveParagraph(sIdx, pIdx, 1)}
                                            className="roacs-in-mini-btn"
                                            title="Move paragraph down"
                                          >
                                            <ArrowDown size={11} />
                                          </button>
                                          <button
                                            type="button"
                                            onClick={() => removeParagraph(sIdx, pIdx)}
                                            className="roacs-in-mini-btn is-danger"
                                            title="Remove paragraph"
                                          >
                                            <Trash2 size={11} />
                                          </button>
                                        </>
                                      ) : null}
                                    </div>
                                    <AutoTextarea
                                      value={p}
                                      onChange={(val) =>
                                        updateParagraph(sIdx, pIdx, val)
                                      }
                                      placeholder="Write paragraph text here..."
                                      ariaLabel={`Section ${sIdx + 1} paragraph ${pIdx + 1}`}
                                      className="roacs-in-para-area"
                                      minRows={3}
                                    />
                                  </div>
                                ))}

                                <div className="roacs-in-section-footer">
                                  <button
                                    type="button"
                                    onClick={() => addParagraph(sIdx)}
                                    className="roacs-in-add-btn"
                                  >
                                    <Plus size={13} />
                                    <span>Add Paragraph</span>
                                  </button>

                                  <button
                                    type="button"
                                    onClick={() => addSection(sIdx)}
                                    className="roacs-in-add-btn"
                                  >
                                    <Plus size={13} />
                                    <span>Add Heading Below</span>
                                  </button>
                                </div>
                              </div>
                            )}

                            {/* Supporting Image Figure after Section 1 */}
                            {sIdx === 0 && (!isPreviewMode || previewDetailSrc) ? (
                              <figure className="ad-figure">
                                <div className="ad-figure-media">
                                  {previewDetailSrc && !detailImgBroken ? (
                                    // eslint-disable-next-line @next/next/no-img-element
                                    <img
                                      src={previewDetailSrc}
                                      alt={currentDraft.imageCaption || currentDraft.title}
                                      onError={() => setDetailImgBroken(true)}
                                      className="ad-img"
                                      style={{
                                        position: "absolute",
                                        inset: 0,
                                        width: "100%",
                                        height: "100%",
                                        objectFit: "cover",
                                      }}
                                    />
                                  ) : !isPreviewMode ? (
                                    <div className="roacs-in-media-empty">
                                      <ImagePlus size={24} style={{ color: "#1e3a8a" }} />
                                      <div style={{ fontWeight: 700, fontSize: 13 }}>
                                        Optional Supporting Image (shown inside article body)
                                      </div>
                                      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "center" }}>
                                        <button
                                          type="button"
                                          disabled={uploadingSupporting}
                                          onClick={() => supportingFileInputRef.current?.click()}
                                          className="roacs-in-mini-btn"
                                          style={{ background: "#101d35", color: "#fff", borderColor: "#101d35" }}
                                        >
                                          {uploadingSupporting ? (
                                            <Loader2 size={12} className="animate-spin" />
                                          ) : (
                                            <Upload size={12} />
                                          )}
                                          <span>Upload Image</span>
                                        </button>
                                        {coverImageKey ? (
                                          <button
                                            type="button"
                                            onClick={() => {
                                              setDetailImgBroken(false);
                                              updateCurrentDraft(
                                                (d) => ({
                                                  ...d,
                                                  detailImage: getMediaPreviewUrl(coverImageKey),
                                                }),
                                                "use-cover-supporting",
                                                true
                                              );
                                            }}
                                            className="roacs-in-mini-btn"
                                          >
                                            <span>Use Cover Photo</span>
                                          </button>
                                        ) : null}
                                      </div>
                                    </div>
                                  ) : null}

                                  {!isPreviewMode && previewDetailSrc ? (
                                    <div className="roacs-in-media-toolbar">
                                      <button
                                        type="button"
                                        disabled={uploadingSupporting}
                                        onClick={() => supportingFileInputRef.current?.click()}
                                        className="roacs-in-media-pill"
                                      >
                                        {uploadingSupporting ? (
                                          <Loader2 size={12} className="animate-spin" />
                                        ) : (
                                          <Upload size={12} />
                                        )}
                                        <span>Replace</span>
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => setShowDetailUrlBox((v) => !v)}
                                        className="roacs-in-media-pill"
                                      >
                                        <Link2 size={12} />
                                        <span>URL</span>
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => {
                                          setDetailImgBroken(false);
                                          updateCurrentDraft(
                                            (d) => ({ ...d, detailImage: "", imageCaption: "" }),
                                            "clear-supporting",
                                            true
                                          );
                                        }}
                                        className="roacs-in-media-pill is-danger"
                                        title="Hide supporting image"
                                      >
                                        <Trash2 size={12} />
                                      </button>
                                    </div>
                                  ) : null}
                                </div>

                                {!isPreviewMode && showDetailUrlBox ? (
                                  <div style={{ marginTop: 8, display: "flex", gap: 6 }}>
                                    <input
                                      type="text"
                                      dir="ltr"
                                      value={currentDraft.detailImage}
                                      onChange={(e) => {
                                        setDetailImgBroken(false);
                                        updateCurrentDraft(
                                          (d) => ({ ...d, detailImage: e.target.value }),
                                          "supporting-url"
                                        );
                                      }}
                                      placeholder="/images/... or /api/media/..."
                                      style={{
                                        flex: 1,
                                        padding: "6px 10px",
                                        fontSize: 12,
                                        border: "1px solid #cbd5e1",
                                        borderRadius: 5,
                                        fontFamily: "Inter, system-ui, sans-serif",
                                      }}
                                    />
                                    <button
                                      type="button"
                                      onClick={() => setShowDetailUrlBox(false)}
                                      className="roacs-in-mini-btn"
                                    >
                                      Done
                                    </button>
                                  </div>
                                ) : null}

                                {!isPreviewMode ? (
                                  <figcaption>
                                    <input
                                      type="text"
                                      value={currentDraft.imageCaption}
                                      onChange={(e) =>
                                        updateCurrentDraft(
                                          (d) => ({ ...d, imageCaption: e.target.value }),
                                          "image-caption"
                                        )
                                      }
                                      placeholder="Optional figure caption shown below the image..."
                                      aria-label="Image caption"
                                      className="roacs-in-inline-input"
                                      style={{ fontSize: "0.88rem", color: "#6b7489" }}
                                    />
                                  </figcaption>
                                ) : currentDraft.imageCaption ? (
                                  <figcaption>{currentDraft.imageCaption}</figcaption>
                                ) : null}
                              </figure>
                            ) : null}

                            {/* Key Takeaway Pull Quote after Section 2 (or last if fewer) */}
                            {sIdx === takeawayAfter &&
                            (!isPreviewMode ||
                              currentDraft.takeawayTitle.trim() ||
                              currentDraft.takeawayText.trim()) ? (
                              <blockquote className="ad-quote">
                                {!isPreviewMode ? (
                                  <>
                                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
                                      <input
                                        type="text"
                                        value={currentDraft.takeawayTitle}
                                        onChange={(e) =>
                                          updateCurrentDraft(
                                            (d) => ({
                                              ...d,
                                              takeawayTitle: e.target.value,
                                            }),
                                            "takeaway-title"
                                          )
                                        }
                                        placeholder="Key Takeaway Label (e.g. Key Takeaway for Technology Leaders)"
                                        aria-label="Key Takeaway Title"
                                        className="roacs-in-inline-input roacs-in-quote-label-input"
                                      />
                                      {(currentDraft.takeawayTitle || currentDraft.takeawayText) ? (
                                        <button
                                          type="button"
                                          onClick={() =>
                                            updateCurrentDraft(
                                              (d) => ({
                                                ...d,
                                                takeawayTitle: "",
                                                takeawayText: "",
                                              }),
                                              "clear-takeaway",
                                              true
                                            )
                                          }
                                          className="roacs-in-mini-btn"
                                          title="Clear pull quote"
                                        >
                                          Clear Quote
                                        </button>
                                      ) : null}
                                    </div>
                                    <AutoTextarea
                                      value={currentDraft.takeawayText}
                                      onChange={(val) =>
                                        updateCurrentDraft(
                                          (d) => ({ ...d, takeawayText: val }),
                                          "takeaway-text"
                                        )
                                      }
                                      placeholder="Write your highlighted Key Takeaway quote here (leave empty to hide this quote box)..."
                                      ariaLabel="Key Takeaway Quote"
                                      className="roacs-in-quote-area"
                                      minRows={2}
                                    />
                                  </>
                                ) : (
                                  <>
                                    {currentDraft.takeawayTitle ? (
                                      <p className="ad-quote-label">
                                        {currentDraft.takeawayTitle}
                                      </p>
                                    ) : null}
                                    {currentDraft.takeawayText ? (
                                      <p className="ad-quote-text">
                                        {currentDraft.takeawayText}
                                      </p>
                                    ) : null}
                                    <span className="ad-quote-copy">
                                      {t.detail.copyQuote}
                                    </span>
                                  </>
                                )}
                              </blockquote>
                            ) : null}
                          </React.Fragment>
                        );
                      })}

                      {/* Big Bottom Add Heading/Paragraph Box */}
                      {!isPreviewMode ? (
                        <div className="roacs-in-add-section-box">
                          <div style={{ fontFamily: "Inter, system-ui, sans-serif" }}>
                            <div style={{ fontSize: 13, fontWeight: 700, color: "#0b1020" }}>
                              Need more sections?
                            </div>
                            <div style={{ fontSize: 12, color: "#64748b", marginTop: 2 }}>
                              Add another heading &amp; paragraph block — it automatically updates &ldquo;On this page&rdquo;.
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => addSection()}
                            className="roacs-in-add-section-primary"
                          >
                            <Plus size={14} />
                            <span>Add More Heading &amp; Section</span>
                          </button>
                        </div>
                      ) : null}
                    </div>

                    {/* Topics / Tags */}
                    {(!isPreviewMode || currentDraft.tags.length > 0) && (
                      <div className="ad-tags">
                        <span className="ad-tags-label">{t.detail.topicsLabel}</span>
                        {!isPreviewMode ? (
                          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0.45rem", flex: 1 }}>
                            {currentDraft.tags.map((tag, i) => (
                              <span key={`${tag}-${i}`} className="roacs-in-tag-chip">
                                <span>{tag}</span>
                                <button
                                  type="button"
                                  onClick={() => removeTag(i)}
                                  className="roacs-in-tag-remove"
                                  aria-label={`Remove ${tag}`}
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
                              aria-label="Add topic tag"
                              style={{
                                border: "1px dashed #94a3b8",
                                padding: "0.28rem 0.65rem",
                                fontSize: "0.82rem",
                                minWidth: 130,
                                background: "#ffffff",
                                color: "#0b1020",
                                fontFamily: "Inter, system-ui, sans-serif",
                              }}
                            />
                          </div>
                        ) : (
                          <ul>
                            {currentDraft.tags.map((tag) => (
                              <li key={tag}>{tag}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    )}

                    {/* Author Card (mirrors top meta cleanly) */}
                    <div className="ad-author">
                      <span className="ad-avatar is-lg" aria-hidden>
                        {initials(currentDraft.author)}
                      </span>
                      <div>
                        <p className="ad-author-kicker">{t.detail.writtenBy}</p>
                        <p className="ad-author-name">
                          {currentDraft.author || "Roacs Team"}
                        </p>
                        {currentDraft.authorRole ? (
                          <p className="ad-author-role">{currentDraft.authorRole}</p>
                        ) : null}
                        <p className="ad-author-bio">{t.detail.authorBio}</p>
                      </div>
                    </div>

                    {/* Up Next Static Preview */}
                    {upNextPost ? (() => {
                      const nextDb = upNextPost.translations?.[activeLocale];
                      const nextStatic = t.items[upNextPost.slug];
                              const nextTitle = nextDb?.title || nextStatic?.title || upNextPost.title;
                              const nextCat =
                                nextDb?.category ||
                                nextStatic?.category ||
                                translateInsightCategory(
                                  upNextPost.category,
                                  activeLocale
                                );
                      return (
                        <article className="ad-next" aria-label="Up next preview">
                          <div className="ad-next-media">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={upNextPost.image || "/images/blog/blog-1.jpg"}
                              alt={nextTitle}
                              className="ad-img"
                              style={{
                                position: "absolute",
                                inset: 0,
                                width: "100%",
                                height: "100%",
                                objectFit: "cover",
                              }}
                            />
                          </div>
                          <div className="ad-next-body">
                            <p className="ad-next-label">{t.detail.upNext}</p>
                            <p className="ad-next-cat">{nextCat}</p>
                            <h2 className="ad-next-title">{nextTitle}</h2>
                            <span className="ad-next-link">
                              {t.detail.readNext}{" "}
                              {isRtl ? (
                                <ArrowLeft size={16} aria-hidden />
                              ) : (
                                <ArrowRight size={16} aria-hidden />
                              )}
                            </span>
                          </div>
                        </article>
                      );
                    })() : null}

                    {/* Architectural Review CTA Static Preview */}
                    <section className="ad-cta" aria-label="Architectural review CTA preview">
                      <div className="ad-cta-bg" aria-hidden />
                      <div className="ad-cta-inner">
                        <p className="ad-kicker is-dark">
                          <span aria-hidden />
                          {t.detail.ctaKicker}
                        </p>
                        <h2 className="ad-cta-title">{t.detail.ctaTitle}</h2>
                        <p className="ad-cta-text">{t.detail.ctaText}</p>
                        <div className="ad-cta-actions">
                          <span className="ad-btn ad-btn-primary">
                            {t.detail.ctaPrimary}{" "}
                            {isRtl ? (
                              <ArrowLeft size={18} aria-hidden />
                            ) : (
                              <ArrowRight size={18} aria-hidden />
                            )}
                          </span>
                          <span className="ad-btn ad-btn-ghost">
                            {t.detail.ctaSecondary}{" "}
                            {isRtl ? (
                              <ArrowUpLeft size={18} aria-hidden />
                            ) : (
                              <ArrowUpRight size={18} aria-hidden />
                            )}
                          </span>
                        </div>
                      </div>
                    </section>
                  </main>

                  {/* ---------- RIGHT SIDEBAR: STATIC LAYOUT (Synced Live TOC + Recent Insights + Topics) ---------- */}
                  <div className="ad-side">
                    {!isPreviewMode ? (
                      <div className="roacs-in-static-badge">
                        <Lock size={11} />
                        <span>Static Sidebar Layout (Auto-updates on site)</span>
                      </div>
                    ) : null}

                    <aside className="rs" aria-label="Static article sidebar preview">
                      {/* 1. PROGRESS + LIVE ON THIS PAGE OUTLINE */}
                      <section className="rs-block rs-progress-block">
                        <div className="rs-progress">
                          <svg viewBox="0 0 52 52" className="rs-ring" aria-hidden>
                            <circle cx="26" cy="26" r="22" className="rs-ring-track" />
                            <circle
                              cx="26"
                              cy="26"
                              r="22"
                              className="rs-ring-fill"
                              style={{ strokeDashoffset: 110 }}
                            />
                          </svg>
                          <span className="rs-ring-pct">20%</span>
                          <div>
                            <p className="rs-progress-status">
                              {liveEstMinutes} {t.sidebar.minLeftSuffix}
                            </p>
                            <p className="rs-progress-sub">
                              {liveEstMinutes} {t.sidebar.minReadSuffix}
                            </p>
                          </div>
                        </div>

                        {tocHeadings.length > 0 && (
                          <nav className="rs-toc" aria-label={t.sidebar.onThisPage}>
                            <p className="rs-label">{t.sidebar.onThisPage}</p>
                            <ol>
                              {tocHeadings.map((h, idx) => (
                                <li key={`${h.id}-${idx}`}>
                                  <a
                                    href={`#in-sec-${h.id}`}
                                    aria-current={idx === 0 ? "location" : undefined}
                                    onClick={(e) => {
                                      e.preventDefault();
                                      scrollToSection(h.id);
                                    }}
                                  >
                                    {h.text}
                                  </a>
                                </li>
                              ))}
                            </ol>
                          </nav>
                        )}
                      </section>

                      {/* 2. SHARE (Static preview) */}
                      <section className="rs-block">
                        <p className="rs-label">{t.sidebar.shareArticle}</p>
                        <div className="rs-share" style={{ pointerEvents: "none" }}>
                          <button type="button" tabIndex={-1}>
                            <Link2 size={16} aria-hidden />
                            <span>{t.sidebar.copyLink}</span>
                          </button>
                          <a href="#share-linkedin" tabIndex={-1} aria-label="LinkedIn">
                            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden>
                              <path
                                fill="currentColor"
                                d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm7 0h3.8v1.5h.06c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.77 2.5 4.77 5.75v5.7h-4v-5.05c0-1.2-.02-2.75-1.7-2.75-1.7 0-1.96 1.3-1.96 2.66v5.14H10v-11Z"
                              />
                            </svg>
                          </a>
                          <a href="#share-x" tabIndex={-1} aria-label="X">
                            <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden>
                              <path
                                fill="currentColor"
                                d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.77L17.75 3Zm-1.08 16.2h1.7L7.4 4.73H5.58l11.09 14.47Z"
                              />
                            </svg>
                          </a>
                          <a href="#share-mail" tabIndex={-1} aria-label="Email">
                            <Mail size={16} aria-hidden />
                          </a>
                        </div>
                      </section>

                      {/* 3. RECENT INSIGHTS (Static real site items) */}
                      {sidebarPosts.length > 0 && (
                        <section className="rs-block">
                          <div className="rs-head">
                            <p className="rs-label">{t.sidebar.recentInsights}</p>
                            <span className="rs-all">
                              {t.sidebar.viewAll}{" "}
                              {isRtl ? (
                                <ArrowLeft size={14} aria-hidden />
                              ) : (
                                <ArrowRight size={14} aria-hidden />
                              )}
                            </span>
                          </div>
                          <ol className="rs-posts">
                            {sidebarPosts.map((post, i) => {
                              const dbLoc = post.translations?.[activeLocale];
                              const staticLoc = t.items[post.slug];
                              const locTitle =
                                dbLoc?.title || staticLoc?.title || post.title;
                              const locCat =
                                dbLoc?.category ||
                                staticLoc?.category ||
                                translateInsightCategory(
                                  post.category,
                                  activeLocale
                                );
                              const locDate =
                                dbLoc?.publishedDate ||
                                staticLoc?.publishedDate ||
                                post.publishedDate;

                              return (
                                <li key={post.id || post.slug}>
                                  <div className="rs-post">
                                    <span className="rs-post-n" aria-hidden>
                                      {String(i + 1).padStart(2, "0")}
                                    </span>
                                    <span className="rs-post-body">
                                      <span className="rs-post-cat">{locCat}</span>
                                      <span className="rs-post-title">{locTitle}</span>
                                      <span className="rs-post-date">{locDate}</span>
                                    </span>
                                    <span className="rs-thumb">
                                      {/* eslint-disable-next-line @next/next/no-img-element */}
                                      <img
                                        src={post.image || "/images/blog/blog-1.jpg"}
                                        alt={locTitle}
                                        style={{
                                          width: "100%",
                                          height: "100%",
                                          objectFit: "cover",
                                        }}
                                      />
                                    </span>
                                  </div>
                                </li>
                              );
                            })}
                          </ol>
                        </section>
                      )}

                      {/* 4. EXPLORE TOPICS (Static real insight counts) */}
                      {categories.length > 0 && (
                        <section className="rs-block">
                          <p className="rs-label">{t.sidebar.exploreTopics}</p>
                          <ul className="rs-topics">
                            {categories.slice(0, 12).map((cat) => {
                              const matched = recentPosts.find(
                                (p) => p.category === cat.name
                              );
                              const localizedCat =
                                matched?.translations?.[activeLocale]?.category ||
                                (matched?.slug && t.items[matched.slug]?.category) ||
                                translateInsightCategory(cat.name, activeLocale);
                              return (
                                <li key={cat.name}>
                                  <span
                                    style={{
                                      display: "flex",
                                      alignItems: "center",
                                      gap: "0.6rem",
                                      padding: "0.7rem 0",
                                      borderBottom: "1px solid var(--line)",
                                      fontSize: "0.93rem",
                                      fontWeight: 600,
                                    }}
                                  >
                                    <span style={{ flex: 1 }}>{localizedCat}</span>
                                    <span className="rs-topic-n">{cat.count}</span>
                                    {isRtl ? (
                                      <ArrowUpLeft
                                        size={15}
                                        className="rs-topic-arrow"
                                        aria-hidden
                                      />
                                    ) : (
                                      <ArrowUpRight
                                        size={15}
                                        className="rs-topic-arrow"
                                        aria-hidden
                                      />
                                    )}
                                  </span>
                                </li>
                              );
                            })}
                          </ul>
                        </section>
                      )}
                    </aside>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>

      {/* Article Info & Settings Modal (Matches Blogs Article Info Modal) */}
      {showMetaModal ? (
        <div
          className="roacs-insight-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Article Info"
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
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <strong style={{ fontSize: 14, color: "#101d35" }}>
                Insight Settings ({activeLocale.toUpperCase()})
              </strong>
              <button
                type="button"
                onClick={() => setShowMetaModal(false)}
                style={{
                  border: "none",
                  background: "transparent",
                  cursor: "pointer",
                  color: "#64748b",
                }}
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
                  onChange={(e) => {
                    pushSnapshot("modal-slug");
                    setSlug(e.target.value);
                  }}
                  placeholder="auto-generated-from-title"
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

            <label className="roacs-admin-field">
              <span className="roacs-admin-label">SEO Subtitle (Optional)</span>
              <input
                className="roacs-admin-input"
                value={currentDraft.subtitle}
                onChange={(e) =>
                  updateCurrentDraft(
                    (d) => ({ ...d, subtitle: e.target.value }),
                    "modal-subtitle"
                  )
                }
                placeholder="Supporting SEO subtitle"
              />
            </label>

            <div className="roacs-in-modal-grid-3">
              <label className="roacs-admin-field">
                <span className="roacs-admin-label">Category</span>
                <input
                  className="roacs-admin-input"
                  value={currentDraft.category}
                  onChange={(e) =>
                    updateCurrentDraft(
                      (d) => ({ ...d, category: e.target.value }),
                      "modal-category"
                    )
                  }
                />
              </label>

              <label className="roacs-admin-field">
                <span className="roacs-admin-label">Published Date</span>
                <input
                  className="roacs-admin-input"
                  value={currentDraft.displayDate}
                  onChange={(e) =>
                    updateCurrentDraft(
                      (d) => ({ ...d, displayDate: e.target.value }),
                      "modal-date"
                    )
                  }
                />
              </label>

              <label className="roacs-admin-field">
                <span className="roacs-admin-label">Reading Time</span>
                <input
                  className="roacs-admin-input"
                  value={currentDraft.readTime}
                  onChange={(e) =>
                    updateCurrentDraft(
                      (d) => ({ ...d, readTime: e.target.value }),
                      "modal-readtime"
                    )
                  }
                />
              </label>
            </div>

            <div className="roacs-in-modal-grid-2">
              <label className="roacs-admin-field">
                <span className="roacs-admin-label">Author</span>
                <input
                  className="roacs-admin-input"
                  value={currentDraft.author}
                  onChange={(e) =>
                    updateCurrentDraft(
                      (d) => ({ ...d, author: e.target.value }),
                      "modal-author"
                    )
                  }
                />
              </label>

              <label className="roacs-admin-field">
                <span className="roacs-admin-label">Author Role</span>
                <input
                  className="roacs-admin-input"
                  value={currentDraft.authorRole}
                  onChange={(e) =>
                    updateCurrentDraft(
                      (d) => ({ ...d, authorRole: e.target.value }),
                      "modal-author-role"
                    )
                  }
                />
              </label>
            </div>

            <label className="roacs-admin-field">
              <span className="roacs-admin-label">Topic Tags (comma separated)</span>
              <input
                className="roacs-admin-input"
                value={currentDraft.tags.join(", ")}
                onChange={(e) =>
                  updateCurrentDraft(
                    (d) => ({
                      ...d,
                      tags: e.target.value
                        .split(",")
                        .map((x) => x.trim())
                        .filter(Boolean),
                    }),
                    "modal-tags"
                  )
                }
                placeholder="ai, cloud, custom-software"
              />
            </label>

            <div className="roacs-admin-field">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="roacs-admin-label">PDF Attachment (Optional)</span>
                <label className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm" style={{ cursor: "pointer" }}>
                  {uploadingPdf ? (
                    <Loader2 size={12} className="animate-spin" />
                  ) : (
                    <Upload size={12} />
                  )}
                  <span>{uploadingPdf ? "Uploading..." : "Upload PDF"}</span>
                  <input
                    type="file"
                    accept="application/pdf"
                    style={{ display: "none" }}
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) void uploadAsset(file, "pdf");
                      e.target.value = "";
                    }}
                  />
                </label>
              </div>
              <input
                className="roacs-admin-input"
                dir="ltr"
                value={pdfFileKey}
                onChange={(e) => setPdfFileKey(e.target.value)}
                placeholder="insights/briefing.pdf (optional)"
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

      {/* Quick SEO Fix Guide Modal */}
      {showSeoModal ? (
        <div
          className="roacs-insight-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Quick SEO Fix"
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(16, 29, 53, 0.52)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 92,
            padding: 16,
          }}
        >
          <div
            style={{
              width: "100%",
              maxWidth: 640,
              background: "#ffffff",
              borderRadius: 14,
              padding: 22,
              boxShadow: "0 24px 60px rgba(0,0,0,0.28)",
              display: "flex",
              flexDirection: "column",
              gap: 14,
              maxHeight: "90vh",
              overflowY: "auto",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                  <strong style={{ fontSize: 15.5, color: "#101d35" }}>
                    Quick SEO Fix — Score: {modalSeoStatus.seoScore}/100
                  </strong>
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 700,
                      padding: "2px 8px",
                      borderRadius: 999,
                      background: modalSeoStatus.seoScore === 100 ? "#f0fdf4" : "#fffbeb",
                      color: modalSeoStatus.seoScore === 100 ? "#15803d" : "#b45309",
                      border: `1px solid ${modalSeoStatus.seoScore === 100 ? "#bbf7d0" : "#fde68a"}`,
                    }}
                  >
                    {modalAllIssues.length === 0
                      ? "All Checks Pass"
                      : `${modalAllIssues.length} issue${modalAllIssues.length === 1 ? "" : "s"} to review`}
                  </span>
                </div>
                <div style={{ fontSize: 12, color: "#64748b", marginTop: 3 }}>
                  Optimize Google Headline, 2-Line Summary, Cover Photo, Tags &amp; Languages cleanly.
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                <button
                  type="button"
                  disabled={seoUndoStack.length === 0}
                  onClick={undoSeoDraft}
                  className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm"
                  style={{ padding: "5px 8px", opacity: seoUndoStack.length === 0 ? 0.45 : 1 }}
                  aria-label="Undo"
                >
                  <Undo2 size={14} />
                </button>
                <button
                  type="button"
                  disabled={seoRedoStack.length === 0}
                  onClick={redoSeoDraft}
                  className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm"
                  style={{ padding: "5px 8px", opacity: seoRedoStack.length === 0 ? 0.45 : 1 }}
                  aria-label="Redo"
                >
                  <Redo2 size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => setShowSeoModal(false)}
                  style={{
                    border: "none",
                    background: "transparent",
                    cursor: "pointer",
                    color: "#64748b",
                    padding: 6,
                  }}
                  aria-label="Close"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {modalAllIssues.length > 0 ? (
              <div
                style={{
                  padding: "10px 12px",
                  borderRadius: 10,
                  background: "#fffbeb",
                  border: "1px solid #fde68a",
                  display: "flex",
                  flexDirection: "column",
                  gap: 5,
                }}
              >
                <div style={{ fontSize: 11.5, fontWeight: 700, color: "#92400e", display: "flex", alignItems: "center", gap: 6 }}>
                  <AlertCircle size={14} />
                  <span>Detected SEO Checks ({modalAllIssues.length})</span>
                </div>
                <ul style={{ margin: 0, paddingLeft: 18, fontSize: 12, color: "#78350f", display: "flex", flexDirection: "column", gap: 3 }}>
                  {modalAllIssues.map((iss) => (
                    <li key={iss.key}>{iss.text}</li>
                  ))}
                </ul>
              </div>
            ) : (
              <div
                style={{
                  padding: "10px 12px",
                  borderRadius: 10,
                  background: "#f0fdf4",
                  border: "1px solid #bbf7d0",
                  fontSize: 12,
                  fontWeight: 600,
                  color: "#15803d",
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                <CheckCircle2 size={15} />
                <span>All SEO Headline, Summary, Heading, Cover Photo &amp; Language checks pass cleanly.</span>
              </div>
            )}

            <label className="roacs-admin-field">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="roacs-admin-label">1. Headline (Google H1 Title)</span>
                <span
                  style={{
                    fontSize: 11.5,
                    fontWeight: 700,
                    color: modalSeoStatus.checks.hasGoodTitle ? "#15803d" : "#b45309",
                  }}
                >
                  {modalSeoStatus.titleLen} / 20–68 chars {modalSeoStatus.checks.hasGoodTitle ? "✓" : "— adjust length"}
                </span>
              </div>
              <input
                className="roacs-admin-input"
                value={seoDraft.title}
                onChange={(e) => updateSeoDraft({ title: e.target.value }, "title")}
                placeholder="Write a clear Insight headline..."
              />
              {suggestedTitleFix ? (
                <button
                  type="button"
                  onClick={() => updateSeoDraft({ title: suggestedTitleFix }, "title", true)}
                  style={{
                    marginTop: 4,
                    alignSelf: "flex-start",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 5,
                    padding: "4px 9px",
                    fontSize: 11.5,
                    fontWeight: 600,
                    borderRadius: 6,
                    border: "1px solid #fde68a",
                    background: "#fffbeb",
                    color: "#92400e",
                    cursor: "pointer",
                  }}
                >
                  <Sparkles size={12} />
                  <span>Auto-trim to {suggestedTitleFix.length} chars</span>
                </button>
              ) : null}
            </label>

            <label className="roacs-admin-field">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="roacs-admin-label">2. 2-Line Summary (Excerpt)</span>
                <span
                  style={{
                    fontSize: 11.5,
                    fontWeight: 700,
                    color: modalSeoStatus.checks.hasSummary ? "#15803d" : "#b45309",
                  }}
                >
                  {modalSeoStatus.excerptLen} / 70–175 chars {modalSeoStatus.checks.hasSummary ? "✓" : "— adjust length"}
                </span>
              </div>
              <textarea
                rows={3}
                className="roacs-admin-textarea"
                value={seoDraft.excerpt}
                onChange={(e) => updateSeoDraft({ excerpt: e.target.value }, "excerpt")}
                placeholder="Clear 2-line Google description..."
              />
              {suggestedSummaryFix ? (
                <button
                  type="button"
                  onClick={() => updateSeoDraft({ excerpt: suggestedSummaryFix }, "excerpt", true)}
                  style={{
                    marginTop: 4,
                    alignSelf: "flex-start",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 5,
                    padding: "4px 9px",
                    fontSize: 11.5,
                    fontWeight: 600,
                    borderRadius: 6,
                    border: "1px solid #fde68a",
                    background: "#fffbeb",
                    color: "#92400e",
                    cursor: "pointer",
                  }}
                >
                  <Sparkles size={12} />
                  <span>Auto-trim to {suggestedSummaryFix.length} chars</span>
                </button>
              ) : null}
            </label>

            <div className="roacs-admin-field">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="roacs-admin-label">3. Cover Image</span>
                <button
                  type="button"
                  disabled={uploadingCover}
                  onClick={() => seoCoverFileInputRef.current?.click()}
                  className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm"
                >
                  {uploadingCover ? (
                    <Loader2 size={12} className="animate-spin" />
                  ) : (
                    <Upload size={12} />
                  )}
                  <span>{uploadingCover ? "Uploading..." : "Upload Photo"}</span>
                </button>
              </div>
              <input
                ref={seoCoverFileInputRef}
                type="file"
                accept=".webp,.png,.jpg,.jpeg,.avif,.gif"
                style={{ display: "none" }}
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) void uploadAsset(file, "seoCover");
                  e.target.value = "";
                }}
              />
              <input
                className="roacs-admin-input"
                dir="ltr"
                value={seoDraft.coverImageKey}
                onChange={(e) => updateSeoDraft({ coverImageKey: e.target.value }, "cover")}
                placeholder="insights/cover.webp or /images/..."
              />
            </div>

            <label className="roacs-admin-field">
              <span className="roacs-admin-label">4. Topic Tags (comma separated)</span>
              <input
                className="roacs-admin-input"
                value={seoDraft.tagsCsv}
                onChange={(e) => updateSeoDraft({ tagsCsv: e.target.value }, "tags")}
                placeholder="ai, cloud, software-architecture"
              />
            </label>

            <div style={{ display: "flex", justifyContent: "flex-end", gap: 8, marginTop: 4 }}>
              <button
                type="button"
                onClick={applySeoModalToEditor}
                className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm"
              >
                Apply to Editor
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={() => {
                  const updatedMap = applySeoModalToEditor();
                  void handleSave("PUBLISHED", updatedMap, seoDraft.coverImageKey);
                }}
                className="roacs-admin-btn roacs-admin-btn-primary roacs-admin-btn-sm"
              >
                {saving ? (
                  <Loader2 size={13} className="animate-spin" />
                ) : (
                  <Globe size={13} />
                )}
                <span>Save &amp; Publish All 4 Languages</span>
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {/* Bottom-right Auto-Closing Status Toast */}
      {statusBanner ? (
        <div
          role="status"
          aria-live="polite"
          className={`roacs-puck-toast ${
            statusBanner.kind === "success" ? "is-success" : "is-error"
          }`}
        >
          {statusBanner.kind === "success" ? (
            <CheckCircle2 size={15} className="roacs-puck-toast-icon" />
          ) : (
            <AlertCircle size={15} className="roacs-puck-toast-icon" />
          )}
          <span className="roacs-puck-toast-text">{statusBanner.text}</span>
          <button
            type="button"
            onClick={() => setStatusBanner(null)}
            aria-label="Dismiss notification"
            className="roacs-puck-toast-close"
          >
            <X size={13} />
          </button>
        </div>
      ) : null}
    </div>
  );
}

function isRTLIcon(isRtl: boolean) {
  return isRtl ? (
    <ArrowRight size={15} aria-hidden />
  ) : (
    <ArrowLeft size={15} aria-hidden />
  );
}
