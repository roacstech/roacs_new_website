"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Languages,
  Loader2,
  Redo2,
  Save,
  Undo2,
  Upload,
  X,
} from "lucide-react";
import { browserTranslateBlog } from "@/lib/admin/clientTranslate";
import type {
  ContentLocale,
  ContentStatus,
  ContentType,
} from "@/lib/content/types";
import {
  computeItemSeoScore,
  suggestTrimmedSummary,
  suggestTrimmedTitle,
} from "@/lib/admin/seoScore";

const LOCALES: { code: ContentLocale; label: string; dir: "ltr" | "rtl" }[] = [
  { code: "en", label: "EN", dir: "ltr" },
  { code: "fr", label: "FR", dir: "ltr" },
  { code: "es", label: "ES", dir: "ltr" },
  { code: "ar", label: "AR", dir: "rtl" },
];

const FOLDER_BY_TYPE: Record<ContentType, string> = {
  BLOG: "blogs",
  INSIGHT: "insights",
  CASE_STUDY: "case-studies",
  WHITEPAPER: "whitepapers",
};

const LABEL_BY_TYPE: Record<ContentType, string> = {
  BLOG: "Blog",
  INSIGHT: "Insight",
  CASE_STUDY: "Case Study",
  WHITEPAPER: "Whitepaper",
};

const BACK_HREF_BY_TYPE: Record<ContentType, string> = {
  BLOG: "/admin/blogs",
  INSIGHT: "/admin/insights",
  CASE_STUDY: "/admin/case-studies",
  WHITEPAPER: "/admin/whitepapers",
};

interface TranslationDraft {
  locale: ContentLocale;
  title: string;
  subtitle: string;
  excerpt: string;
  category?: string;
  displayDate?: string;
  readTime?: string;
  author?: string;
  authorRole?: string;
  tagsInput?: string;
  bodyText: string;
}

function parseTagsCsv(raw: string): string[] {
  return raw
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);
}

export interface EditorInitialData {
  id?: string;
  type: ContentType;
  slug: string;
  status: ContentStatus;
  category: string;
  tags: string[];
  author: string;
  author_role: string;
  read_time: string;
  cover_image_key: string;
  banner_image_key: string;
  pdf_file_key: string;
  metadataText: string;
  translations: Record<ContentLocale, TranslationDraft>;
}

function getPreviewUrl(key: string): string {
  if (!key) return "";
  if (key.startsWith("http://") || key.startsWith("https://") || key.startsWith("/")) {
    return key;
  }
  return `/api/media/${key}`;
}

export function ContentEditorClient({
  mode,
  initial,
  initialFix = null,
}: {
  mode: "create" | "edit";
  initial: EditorInitialData;
  initialFix?: string | null;
}) {
  const router = useRouter();
  const [type, setType] = useState<ContentType>(initial.type);
  const [slug, setSlug] = useState(initial.slug);
  const [status, setStatus] = useState<ContentStatus>(initial.status);
  const [category, setCategory] = useState(initial.category);
  const [tagsInput, setTagsInput] = useState(initial.tags.join(", "));
  const [author, setAuthor] = useState(initial.author);
  const [authorRole, setAuthorRole] = useState(initial.author_role);
  const [readTime, setReadTime] = useState(initial.read_time);
  const [coverImageKey, setCoverImageKey] = useState(initial.cover_image_key);
  const [pdfFileKey, setPdfFileKey] = useState(initial.pdf_file_key);
  const [metadataText, setMetadataText] = useState(initial.metadataText);

  const [activeLocale, setActiveLocale] = useState<ContentLocale>("en");
  const [showSeoModal, setShowSeoModal] = useState(Boolean(initialFix));
  const [translations, setTranslations] = useState(initial.translations);

  interface ContentSeoDraft {
    title: string;
    subtitle: string;
    excerpt: string;
    tagsInput: string;
    coverImageKey: string;
  }

  const [seoDraft, setSeoDraft] = useState<ContentSeoDraft>(() => ({
    title: initial.translations.en.title,
    subtitle: initial.translations.en.subtitle,
    excerpt: initial.translations.en.excerpt,
    tagsInput: initial.tags.join(", "),
    coverImageKey: initial.cover_image_key,
  }));
  const [seoUndoStack, setSeoUndoStack] = useState<ContentSeoDraft[]>([]);
  const [seoRedoStack, setSeoRedoStack] = useState<ContentSeoDraft[]>([]);
  const lastSeoEditRef = React.useRef<{ field: string; ts: number }>({
    field: "",
    ts: 0,
  });

  const [uploadingImage, setUploadingImage] = useState(false);
  const [uploadingPdf, setUploadingPdf] = useState(false);
  const [translating, setTranslating] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [savedMessage, setSavedMessage] = useState("");

  useEffect(() => {
    if (!savedMessage && !error) return;
    const timer = setTimeout(() => {
      setSavedMessage("");
      setError("");
    }, 5000);
    return () => clearTimeout(timer);
  }, [savedMessage, error]);

  const currentTr = translations[activeLocale];
  const currentDir =
    LOCALES.find((l) => l.code === activeLocale)?.dir ?? "ltr";

  const enTagsList = parseTagsCsv(tagsInput);
  const readyLocales = LOCALES.filter((l) =>
    Boolean(translations[l.code]?.title.trim())
  ).map((l) => l.code);
  const seoStatus = computeItemSeoScore({
    title: translations.en.title,
    excerpt: translations.en.excerpt,
    coverImageKey: coverImageKey || null,
    tagsCount: enTagsList.length,
    locales: readyLocales,
  });

  const modalTagsList = parseTagsCsv(seoDraft.tagsInput);
  const modalReadyLocales = LOCALES.filter((l) =>
    l.code === "en"
      ? Boolean(seoDraft.title.trim())
      : Boolean(translations[l.code]?.title.trim())
  ).map((l) => l.code);
  const modalSeoStatus = computeItemSeoScore({
    title: seoDraft.title,
    excerpt: seoDraft.excerpt,
    coverImageKey: seoDraft.coverImageKey || null,
    tagsCount: modalTagsList.length,
    locales: modalReadyLocales,
  });
  const suggestedTitleFix = !modalSeoStatus.checks.hasGoodTitle
    ? suggestTrimmedTitle(seoDraft.title)
    : null;
  const suggestedSummaryFix = !modalSeoStatus.checks.hasSummary
    ? suggestTrimmedSummary(seoDraft.excerpt)
    : null;
  const modalAllIssues = (() => {
    const list: { key: string; text: string }[] = [];
    if (!modalSeoStatus.checks.hasGoodTitle) {
      list.push({
        key: "title",
        text:
          modalSeoStatus.titleLen === 0
            ? "Google Title is missing — write 20–68 characters."
            : modalSeoStatus.titleLen < 20
              ? `Google Title is too short (${modalSeoStatus.titleLen} chars) — expand to 20–68 characters.`
              : `Google Title is too long (${modalSeoStatus.titleLen} chars) — shorten under 68 characters.`,
      });
    }
    if (!modalSeoStatus.checks.hasSummary) {
      list.push({
        key: "summary",
        text:
          modalSeoStatus.excerptLen === 0
            ? "2-Line Google Summary is missing — write 70–175 characters."
            : modalSeoStatus.excerptLen < 70
              ? `2-Line Summary is too short (${modalSeoStatus.excerptLen} chars) — aim for 70–175 characters.`
              : `2-Line Summary is too long (${modalSeoStatus.excerptLen} chars) — shorten under 175 characters.`,
      });
    }
    if (
      seoDraft.subtitle.trim().length > 0 &&
      seoDraft.subtitle.trim().length < 15
    ) {
      list.push({
        key: "subtitle",
        text: `Hero Subtitle is very short (${seoDraft.subtitle.trim().length} chars) — write a full supporting line or leave blank.`,
      });
    }
    if (!modalSeoStatus.checks.hasTags) {
      list.push({
        key: "tags",
        text: `Topic Tags: ${modalTagsList.length} added — add at least 2–3 relevant keywords.`,
      });
    }
    if (!modalSeoStatus.checks.hasCoverImage) {
      list.push({
        key: "cover",
        text: "Cover Image is missing — upload a clear 16:9 photo for Google & social sharing.",
      });
    }
    if (!modalSeoStatus.checks.allLanguagesReady) {
      list.push({
        key: "langs",
        text: `Languages: ${modalSeoStatus.missingLocales.map((l) => l.toUpperCase()).join(", ")} missing — use FR / ES / AR tabs + Auto-Translate below.`,
      });
    }
    return list;
  })();

  function openSeoModal() {
    setSeoDraft({
      title: translations.en.title,
      subtitle: translations.en.subtitle,
      excerpt: translations.en.excerpt,
      tagsInput,
      coverImageKey,
    });
    setSeoUndoStack([]);
    setSeoRedoStack([]);
    lastSeoEditRef.current = { field: "", ts: 0 };
    setShowSeoModal(true);
  }

  function updateSeoDraft(
    patch: Partial<ContentSeoDraft>,
    fieldKey: string,
    forceSnapshot = false
  ) {
    const now = Date.now();
    const shouldPushSnapshot =
      forceSnapshot ||
      lastSeoEditRef.current.field !== fieldKey ||
      now - lastSeoEditRef.current.ts > 400;

    if (shouldPushSnapshot) {
      setSeoUndoStack((u) => [...u.slice(-39), seoDraft]);
      setSeoRedoStack([]);
    }
    lastSeoEditRef.current = { field: fieldKey, ts: now };
    setSeoDraft((prev) => ({ ...prev, ...patch }));
  }

  function undoSeoDraft() {
    if (seoUndoStack.length === 0) return;
    const previous = seoUndoStack[seoUndoStack.length - 1];
    setSeoRedoStack((r) => [...r, seoDraft]);
    setSeoUndoStack((u) => u.slice(0, -1));
    setSeoDraft(previous);
    lastSeoEditRef.current = { field: "", ts: 0 };
  }

  function redoSeoDraft() {
    if (seoRedoStack.length === 0) return;
    const next = seoRedoStack[seoRedoStack.length - 1];
    setSeoUndoStack((u) => [...u, seoDraft]);
    setSeoRedoStack((r) => r.slice(0, -1));
    setSeoDraft(next);
    lastSeoEditRef.current = { field: "", ts: 0 };
  }

  function applySeoDraftToForm() {
    setTranslations((prev) => ({
      ...prev,
      en: {
        ...prev.en,
        title: seoDraft.title,
        subtitle: seoDraft.subtitle,
        excerpt: seoDraft.excerpt,
      },
    }));
    setTagsInput(seoDraft.tagsInput);
    setCoverImageKey(seoDraft.coverImageKey);
  }

  useEffect(() => {
    if (!showSeoModal) return;
    const onModalKeyDown = (e: KeyboardEvent) => {
      if (!(e.ctrlKey || e.metaKey) || e.altKey) return;
      const key = e.key.toLowerCase();
      if (key === "z" && !e.shiftKey) {
        if (seoUndoStack.length > 0) {
          e.preventDefault();
          undoSeoDraft();
        }
      } else if (key === "y" || (key === "z" && e.shiftKey)) {
        if (seoRedoStack.length > 0) {
          e.preventDefault();
          redoSeoDraft();
        }
      }
    };
    window.addEventListener("keydown", onModalKeyDown);
    return () => window.removeEventListener("keydown", onModalKeyDown);
  });

  function updateTrField(
    field:
      | "title"
      | "subtitle"
      | "excerpt"
      | "category"
      | "displayDate"
      | "readTime"
      | "author"
      | "authorRole"
      | "tagsInput"
      | "bodyText",
    value: string
  ) {
    setTranslations((prev) => ({
      ...prev,
      [activeLocale]: {
        ...prev[activeLocale],
        [field]: value,
      },
    }));
  }

  async function handleAutoTranslate(targetLocale: "fr" | "es" | "ar") {
    if (!translations.en.title.trim()) {
      setError("Please enter the English (EN) title before auto-translating.");
      setActiveLocale("en");
      return;
    }

    setError("");
    setSavedMessage("");
    setTranslating(true);

    try {
      let enBody: Record<string, unknown> = {};
      try {
        enBody = translations.en.bodyText.trim()
          ? (JSON.parse(translations.en.bodyText) as Record<string, unknown>)
          : {};
      } catch {
        enBody = {};
      }

      const enCategory = category;
      const enDisplayDate = new Date().toLocaleDateString("en-US", {
        month: "short",
        year: "numeric",
      });
      const enReadTime = readTime;
      const enAuthor = author;
      const enAuthorRole = authorRole;
      const enTags = parseTagsCsv(tagsInput);

      let translated: {
        title?: string;
        subtitle?: string;
        excerpt?: string;
        category?: string;
        displayDate?: string;
        readTime?: string;
        author?: string;
        authorRole?: string;
        tags?: string[];
        body?: Record<string, unknown>;
      } | undefined;
      let serverError: string | undefined;

      const controller = new AbortController();
      const timeoutId = window.setTimeout(() => controller.abort(), 25000);
      try {
        const res = await fetch("/api/admin/translate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify({
            targetLocale,
            title: translations.en.title,
            subtitle: translations.en.subtitle,
            excerpt: translations.en.excerpt,
            category: enCategory,
            displayDate: enDisplayDate,
            readTime: enReadTime,
            author: enAuthor,
            authorRole: enAuthorRole,
            tags: enTags,
            body: enBody,
          }),
        });

        const data = (await res.json()) as {
          error?: string;
          translation?: typeof translated;
        };
        serverError = data.error;
        if (res.ok && data.translation) {
          translated = data.translation;
        }
      } catch {
        // Server timed out or unreachable — fall back cleanly to browser translation
      } finally {
        window.clearTimeout(timeoutId);
      }

      // If server providers were busy or timed out, seamlessly use browser-side translation backup
      if (!translated) {
        try {
          translated = await browserTranslateBlog({
            targetLocale,
            title: translations.en.title,
            subtitle: translations.en.subtitle,
            excerpt: translations.en.excerpt,
            category: enCategory,
            displayDate: enDisplayDate,
            readTime: enReadTime,
            author: enAuthor,
            authorRole: enAuthorRole,
            tags: enTags,
            body: enBody,
          });
        } catch {
          setError(
            serverError ??
              "Auto-translate failed. You can still enter translations manually."
          );
          return;
        }
      }

      const tr = translated;
      const translatedTags = Array.isArray(tr.tags)
        ? tr.tags.map((t) => String(t).trim()).filter(Boolean)
        : enTags;

      setTranslations((prev) => ({
        ...prev,
        [targetLocale]: {
          locale: targetLocale,
          title: tr.title ?? prev[targetLocale].title,
          subtitle: tr.subtitle ?? prev[targetLocale].subtitle,
          excerpt: tr.excerpt ?? prev[targetLocale].excerpt,
          category: tr.category || enCategory,
          displayDate: tr.displayDate || enDisplayDate,
          readTime: tr.readTime || enReadTime,
          author: tr.author || enAuthor,
          authorRole: tr.authorRole || enAuthorRole,
          tagsInput: translatedTags.join(", "),
          bodyText: JSON.stringify(tr.body ?? {}, null, 2),
        },
      }));

      const trBody = (tr.body ?? {}) as {
        sections?: unknown[];
        keyTakeaways?: unknown[];
      };
      const secCount = Array.isArray(trBody.sections) ? trBody.sections.length : 0;
      const tkCount = Array.isArray(trBody.keyTakeaways)
        ? trBody.keyTakeaways.length
        : 0;

      setSavedMessage(
        `Translated to ${targetLocale.toUpperCase()} (${secCount} sections, ${tkCount} takeaways)! Review and click Save Blog when ready.`
      );
    } catch {
      setError("Network error while translating. You can still translate manually.");
    } finally {
      setTranslating(false);
    }
  }

  async function handleUpload(
    file: File | undefined,
    target: "image" | "pdf"
  ) {
    if (!file) return;
    setError("");
    if (target === "image") setUploadingImage(true);
    else setUploadingPdf(true);

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("folder", FOLDER_BY_TYPE[type]);

      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const data = (await res.json()) as { key?: string; error?: string };
      if (!res.ok || !data.key) {
        setError(data.error ?? "Upload failed.");
        return;
      }

      if (target === "image") {
        setCoverImageKey(data.key);
        setSeoDraft((prev) => ({ ...prev, coverImageKey: data.key! }));
      } else {
        setPdfFileKey(data.key);
      }
    } catch {
      setError("Network error while uploading file.");
    } finally {
      if (target === "image") setUploadingImage(false);
      else setUploadingPdf(false);
    }
  }

  async function submitContent(seoOverride?: ContentSeoDraft) {
    setError("");
    setSavedMessage("");

    const effectiveTranslations = seoOverride
      ? {
          ...translations,
          en: {
            ...translations.en,
            title: seoOverride.title,
            subtitle: seoOverride.subtitle,
            excerpt: seoOverride.excerpt,
          },
        }
      : translations;
    const effectiveTagsInput = seoOverride ? seoOverride.tagsInput : tagsInput;
    const effectiveCoverKey = seoOverride
      ? seoOverride.coverImageKey
      : coverImageKey;

    let parsedMetadata: Record<string, unknown> = {};
    try {
      parsedMetadata = metadataText.trim()
        ? (JSON.parse(metadataText) as Record<string, unknown>)
        : {};
    } catch {
      setError("Metadata JSON is invalid. Please fix the JSON syntax.");
      return;
    }

    const formattedTranslations: {
      locale: ContentLocale;
      title: string;
      subtitle: string;
      excerpt: string;
      body: Record<string, unknown>;
    }[] = [];

    for (const loc of LOCALES) {
      const tr = effectiveTranslations[loc.code];
      if (!tr.title.trim()) continue;
      let parsedBody: Record<string, unknown> = {};
      try {
        parsedBody = tr.bodyText.trim()
          ? (JSON.parse(tr.bodyText) as Record<string, unknown>)
          : {};
      } catch {
        setError(
          `Body JSON in "${loc.label}" is invalid. Please fix the JSON syntax.`
        );
        return;
      }
      formattedTranslations.push({
        locale: loc.code,
        title: tr.title.trim(),
        subtitle: tr.subtitle.trim(),
        excerpt: tr.excerpt.trim(),
        body: parsedBody,
      });
    }

    if (!effectiveTranslations.en.title.trim()) {
      setError("English (EN) title is required.");
      setActiveLocale("en");
      return;
    }

    setSaving(true);
    try {
      const payload = {
        type,
        slug: slug.trim().toLowerCase().replace(/\s+/g, "-"),
        status,
        category: category.trim(),
        tags: parseTagsCsv(effectiveTagsInput),
        author: author.trim() || "Roacs Team",
        author_role: authorRole.trim(),
        read_time: readTime.trim(),
        cover_image_key: effectiveCoverKey.trim() || null,
        banner_image_key: effectiveCoverKey.trim() || null,
        pdf_file_key: pdfFileKey.trim() || null,
        metadata: parsedMetadata,
        translations: formattedTranslations,
      };

      const url =
        mode === "create"
          ? "/api/admin/content"
          : `/api/admin/content/${initial.id}`;
      const method = mode === "create" ? "POST" : "PUT";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as { id?: string; error?: string };

      if (!res.ok) {
        setError(data.error ?? "Failed to save content.");
        setSaving(false);
        return;
      }

      setSavedMessage("Saved successfully!");
      router.push(`${BACK_HREF_BY_TYPE[type]}?saved=1`);
      router.refresh();
    } catch {
      setError("Network error while saving.");
      setSaving(false);
    }
  }

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    void submitContent();
  }

  return (
    <form onSubmit={handleSave}>
      <div className="roacs-admin-header-row">
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <Link
            href={BACK_HREF_BY_TYPE[type]}
            className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm"
          >
            <ArrowLeft style={{ width: 16, height: 16 }} />
          </Link>
          <div>
            <h1 className="roacs-admin-page-title">
              {mode === "create"
                ? `Create ${LABEL_BY_TYPE[type]}`
                : `Edit ${LABEL_BY_TYPE[type]}`}
            </h1>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          {mode === "edit" ? (
            <button
              type="button"
              onClick={openSeoModal}
              className="roacs-admin-btn roacs-admin-btn-secondary"
              style={{
                borderColor: seoStatus.seoScore < 100 ? "#f59e0b" : "#16a34a",
                color: seoStatus.seoScore < 100 ? "#92400e" : "#166534",
                background: seoStatus.seoScore < 100 ? "#fffbeb" : "#f0fdf4",
              }}
            >
              SEO {seoStatus.seoScore}/100
            </button>
          ) : null}

          <button
            type="submit"
            disabled={saving}
            className="roacs-admin-btn roacs-admin-btn-primary"
          >
            {saving ? (
              <Loader2
                className="roacs-admin-spin"
                style={{ width: 16, height: 16 }}
              />
            ) : (
              <Save style={{ width: 16, height: 16 }} />
            )}
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </div>

      {error ? (
        <div
          className="roacs-admin-alert roacs-admin-alert-error"
          style={{
            position: "fixed",
            bottom: 24,
            right: 24,
            zIndex: 60,
            maxWidth: 420,
            display: "flex",
            alignItems: "flex-start",
            gap: 10,
            boxShadow: "0 12px 32px rgba(16, 29, 53, 0.16)",
          }}
        >
          <span style={{ flex: 1 }}>{error}</span>
          <button
            type="button"
            onClick={() => setError("")}
            aria-label="Close alert"
            style={{ background: "none", border: "none", cursor: "pointer", color: "inherit", padding: 2 }}
          >
            <X style={{ width: 14, height: 14 }} />
          </button>
        </div>
      ) : null}

      {savedMessage ? (
        <div
          className="roacs-admin-alert roacs-admin-alert-success"
          style={{
            position: "fixed",
            bottom: 24,
            right: 24,
            zIndex: 60,
            maxWidth: 420,
            display: "flex",
            alignItems: "flex-start",
            gap: 10,
            boxShadow: "0 12px 32px rgba(16, 29, 53, 0.16)",
          }}
        >
          <span style={{ flex: 1 }}>{savedMessage}</span>
          <button
            type="button"
            onClick={() => setSavedMessage("")}
            aria-label="Close alert"
            style={{ background: "none", border: "none", cursor: "pointer", color: "inherit", padding: 2 }}
          >
            <X style={{ width: 14, height: 14 }} />
          </button>
        </div>
      ) : null}

      {(mode === "edit" || initialFix) ? (
        <section
          className="roacs-editor-seo-guide"
          style={{
            background: seoStatus.seoScore === 100 ? "#f0fdf4" : "#fffbeb",
            borderColor: seoStatus.seoScore === 100 ? "#bbf7d0" : "#fde68a",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 10,
          }}
        >
          <div>
            <strong style={{ fontSize: 13.5, color: "#101d35" }}>
              SEO Checkup: {seoStatus.seoScore}/100
              {seoStatus.seoScore === 100 ? " — All Google checks pass ✓" : " — Click Quick SEO Fix for exact field suggestions"}
            </strong>
          </div>
          <button
            type="button"
            onClick={openSeoModal}
            className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm"
          >
            Quick SEO Fix
          </button>
        </section>
      ) : null}

      <section className="roacs-admin-panel">
        <h2 className="roacs-admin-panel-title">
          Shared Settings (All Languages)
        </h2>

        <div className="roacs-admin-grid-3" style={{ marginBottom: 16 }}>
          <div className="roacs-admin-field">
            <label className="roacs-admin-label">Content Type</label>
            <select
              value={type}
              disabled={mode === "edit"}
              onChange={(e) => setType(e.target.value as ContentType)}
              className="roacs-admin-select"
            >
              <option value="INSIGHT">Insight</option>
              <option value="CASE_STUDY">Case Study</option>
              <option value="WHITEPAPER">Whitepaper</option>
            </select>
          </div>

          <div className="roacs-admin-field">
            <label className="roacs-admin-label">Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as ContentStatus)}
              className="roacs-admin-select"
            >
              <option value="DRAFT">Draft</option>
              <option value="PUBLISHED">Published</option>
              <option value="ARCHIVED">Archived</option>
            </select>
          </div>

          <div className="roacs-admin-field">
            <label className="roacs-admin-label">Category</label>
            <input
              type="text"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="Applied AI"
              className="roacs-admin-input"
            />
          </div>
        </div>

        <div className="roacs-admin-grid-2" style={{ marginBottom: 16 }}>
          <div className="roacs-admin-field">
            <label className="roacs-admin-label">URL Slug *</label>
            <input
              type="text"
              required
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              placeholder="my-new-article-slug"
              className="roacs-admin-input"
            />
          </div>

          <div className="roacs-admin-field">
            <label className="roacs-admin-label">Tags (comma separated)</label>
            <input
              type="text"
              value={tagsInput}
              onChange={(e) => setTagsInput(e.target.value)}
              placeholder="ai, cloud, nextjs"
              className="roacs-admin-input"
            />
          </div>
        </div>

        <div className="roacs-admin-grid-3" style={{ marginBottom: 20 }}>
          <div className="roacs-admin-field">
            <label className="roacs-admin-label">Author</label>
            <input
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              className="roacs-admin-input"
            />
          </div>

          <div className="roacs-admin-field">
            <label className="roacs-admin-label">Author Role</label>
            <input
              type="text"
              value={authorRole}
              onChange={(e) => setAuthorRole(e.target.value)}
              className="roacs-admin-input"
            />
          </div>

          <div className="roacs-admin-field">
            <label className="roacs-admin-label">Read Time</label>
            <input
              type="text"
              value={readTime}
              onChange={(e) => setReadTime(e.target.value)}
              placeholder="6 min read"
              className="roacs-admin-input"
            />
          </div>
        </div>

        <div className="roacs-admin-grid-2">
          <div className="roacs-admin-upload-box">
            <div className="roacs-admin-upload-top">
              <span className="roacs-admin-label">Cover Image</span>
              <label className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm">
                {uploadingImage ? (
                  <Loader2
                    className="roacs-admin-spin"
                    style={{ width: 13, height: 13 }}
                  />
                ) : (
                  <Upload style={{ width: 13, height: 13 }} />
                )}
                {uploadingImage ? "Uploading..." : "Upload Image"}
                <input
                  type="file"
                  accept="image/*"
                  style={{ display: "none" }}
                  onChange={(e) =>
                    handleUpload(e.target.files?.[0], "image")
                  }
                />
              </label>
            </div>
            <input
              type="text"
              value={coverImageKey}
              onChange={(e) => setCoverImageKey(e.target.value)}
              placeholder="cover.webp"
              className="roacs-admin-input"
            />
            {coverImageKey ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={getPreviewUrl(coverImageKey)}
                alt="Cover preview"
                className="roacs-admin-upload-preview"
              />
            ) : null}
          </div>

          <div className="roacs-admin-upload-box">
            <div className="roacs-admin-upload-top">
              <span className="roacs-admin-label">PDF File (Optional)</span>
              <label className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm">
                {uploadingPdf ? (
                  <Loader2
                    className="roacs-admin-spin"
                    style={{ width: 13, height: 13 }}
                  />
                ) : (
                  <Upload style={{ width: 13, height: 13 }} />
                )}
                {uploadingPdf ? "Uploading..." : "Upload PDF"}
                <input
                  type="file"
                  accept="application/pdf"
                  style={{ display: "none" }}
                  onChange={(e) => handleUpload(e.target.files?.[0], "pdf")}
                />
              </label>
            </div>
            <input
              type="text"
              value={pdfFileKey}
              onChange={(e) => setPdfFileKey(e.target.value)}
              placeholder="whitepapers/wp-01.pdf"
              className="roacs-admin-input"
            />
            {pdfFileKey ? (
              <a
                href={getPreviewUrl(pdfFileKey)}
                target="_blank"
                rel="noreferrer"
                style={{ fontSize: 13, color: "#a81010", fontWeight: 600 }}
              >
                Open uploaded PDF →
              </a>
            ) : null}
          </div>
        </div>
      </section>

      <section className="roacs-admin-panel">
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
            marginBottom: 18,
          }}
        >
          <h2 className="roacs-admin-panel-title" style={{ margin: 0 }}>
            Content Translations
          </h2>
          <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
            <button
              type="button"
              disabled={activeLocale === "en" || translating || !translations.en.title.trim()}
              aria-hidden={activeLocale === "en"}
              tabIndex={activeLocale === "en" ? -1 : 0}
              onClick={() => {
                if (activeLocale !== "en") handleAutoTranslate(activeLocale);
              }}
              className={`roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm ${
                activeLocale === "en" ? "roacs-admin-translate-hidden" : ""
              }`}
              style={{
                minWidth: 184,
                visibility: activeLocale !== "en" ? "visible" : "hidden",
                pointerEvents: activeLocale !== "en" ? "auto" : "none",
              }}
            >
              {translating ? (
                <Loader2
                  className="roacs-admin-spin"
                  style={{ width: 14, height: 14 }}
                />
              ) : (
                <Languages style={{ width: 14, height: 14 }} />
              )}
              {translating
                ? `Translating...`
                : `Auto-Translate to ${(activeLocale === "en" ? "ES" : activeLocale).toUpperCase()}`}
            </button>
            <div className="roacs-admin-tabs">
              {LOCALES.map((loc) => (
                <button
                  key={loc.code}
                  type="button"
                  onClick={() => setActiveLocale(loc.code)}
                  className={`roacs-admin-tab ${
                    activeLocale === loc.code ? "active" : ""
                  }`}
                >
                  {loc.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div dir={currentDir} className="roacs-admin-form-stack">
          <div className="roacs-admin-field">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
              <label className="roacs-admin-label">Title *</label>
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: currentTr.title.trim().length >= 20 && currentTr.title.trim().length <= 68 ? "#15803d" : "#b45309",
                }}
              >
                {currentTr.title.trim().length} / 20–68 chars
              </span>
            </div>
            <input
              type="text"
              value={currentTr.title}
              onChange={(e) => updateTrField("title", e.target.value)}
              className="roacs-admin-input"
              style={
                initialFix === "title" && activeLocale === "en"
                  ? { borderColor: "#d97706", boxShadow: "0 0 0 3px rgba(217,119,6,0.14)" }
                  : undefined
              }
            />
          </div>

          <div className="roacs-admin-field">
            <label className="roacs-admin-label">Subtitle</label>
            <input
              type="text"
              value={currentTr.subtitle}
              onChange={(e) => updateTrField("subtitle", e.target.value)}
              className="roacs-admin-input"
            />
          </div>

          <div className="roacs-admin-field">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
              <label className="roacs-admin-label">Excerpt / Summary</label>
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: currentTr.excerpt.trim().length >= 70 && currentTr.excerpt.trim().length <= 175 ? "#15803d" : "#b45309",
                }}
              >
                {currentTr.excerpt.trim().length} / 70–175 chars
              </span>
            </div>
            <textarea
              rows={3}
              value={currentTr.excerpt}
              onChange={(e) => updateTrField("excerpt", e.target.value)}
              className="roacs-admin-textarea"
              style={
                initialFix === "summary" && activeLocale === "en"
                  ? { borderColor: "#d97706", boxShadow: "0 0 0 3px rgba(217,119,6,0.14)" }
                  : undefined
              }
            />
          </div>

          <div className="roacs-admin-field">
            <label className="roacs-admin-label">Body Content (JSON)</label>
            <textarea
              rows={12}
              dir="ltr"
              value={currentTr.bodyText}
              onChange={(e) => updateTrField("bodyText", e.target.value)}
              className="roacs-admin-textarea mono"
            />
          </div>
        </div>
      </section>

      <section className="roacs-admin-panel">
        <label
          className="roacs-admin-panel-title"
          style={{ display: "block" }}
        >
          Extra Metadata (JSON)
        </label>
        <textarea
          rows={4}
          dir="ltr"
          value={metadataText}
          onChange={(e) => setMetadataText(e.target.value)}
          className="roacs-admin-textarea mono"
        />
      </section>

      {showSeoModal ? (
        <div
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
              maxWidth: 620,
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
                  Fix all headings, summary, tags &amp; photo cleanly. Supports <strong>Ctrl+Z</strong> undo.
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                <button
                  type="button"
                  disabled={seoUndoStack.length === 0}
                  onClick={undoSeoDraft}
                  title="Undo (Ctrl+Z)"
                  aria-label="Undo (Ctrl+Z)"
                  className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm"
                  style={{ padding: "5px 8px", opacity: seoUndoStack.length === 0 ? 0.45 : 1 }}
                >
                  <Undo2 style={{ width: 14, height: 14 }} />
                </button>
                <button
                  type="button"
                  disabled={seoRedoStack.length === 0}
                  onClick={redoSeoDraft}
                  title="Redo (Ctrl+Y)"
                  aria-label="Redo (Ctrl+Y)"
                  className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm"
                  style={{ padding: "5px 8px", opacity: seoRedoStack.length === 0 ? 0.45 : 1 }}
                >
                  <Redo2 style={{ width: 14, height: 14 }} />
                </button>
                <button
                  type="button"
                  onClick={() => setShowSeoModal(false)}
                  style={{ border: "none", background: "transparent", cursor: "pointer", color: "#64748b", padding: 6 }}
                  aria-label="Close SEO popup"
                >
                  <X style={{ width: 16, height: 16 }} />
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
                  <AlertCircle style={{ width: 14, height: 14 }} />
                  <span>All Detected SEO Issues ({modalAllIssues.length})</span>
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
                <CheckCircle2 style={{ width: 15, height: 15 }} />
                <span>All Google Title, Summary, Tags, Cover Image &amp; Language checks pass cleanly.</span>
              </div>
            )}

            <label className="roacs-admin-field">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="roacs-admin-label">1. Title (Google Heading)</span>
                <span style={{ fontSize: 11.5, fontWeight: 700, color: modalSeoStatus.checks.hasGoodTitle ? "#15803d" : "#b45309" }}>
                  {modalSeoStatus.titleLen} / 20–68 chars {modalSeoStatus.checks.hasGoodTitle ? "✓" : "— adjust length"}
                </span>
              </div>
              <input
                type="text"
                className="roacs-admin-input"
                style={!modalSeoStatus.checks.hasGoodTitle ? { borderColor: "#d97706", background: "#fffdf5" } : undefined}
                value={seoDraft.title}
                onChange={(e) => updateSeoDraft({ title: e.target.value }, "title")}
              />
              {!modalSeoStatus.checks.hasGoodTitle ? (
                <div
                  style={{
                    marginTop: 6,
                    padding: "7px 10px",
                    borderRadius: 8,
                    background: "#f8fafc",
                    border: "1px solid #e2e8f0",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 8,
                    fontSize: 11.5,
                  }}
                >
                  {suggestedTitleFix ? (
                    <>
                      <span style={{ color: "#334155" }}>
                        <strong>Suggested fix:</strong> &ldquo;{suggestedTitleFix}&rdquo; ({suggestedTitleFix.length} chars)
                      </span>
                      <button
                        type="button"
                        className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm"
                        style={{ flexShrink: 0, padding: "4px 9px", fontSize: 11 }}
                        onClick={() => updateSeoDraft({ title: suggestedTitleFix }, "title-suggest", true)}
                      >
                        Apply Suggestion
                      </button>
                    </>
                  ) : (
                    <span style={{ color: "#475569" }}>
                      <strong>Tip:</strong> Write a descriptive headline in 20–68 characters{category ? ` covering ${category}` : ""}.
                    </span>
                  )}
                </div>
              ) : null}
            </label>

            <label className="roacs-admin-field">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="roacs-admin-label">2. Hero Subtitle (Supporting Heading)</span>
                <span style={{ fontSize: 11.5, color: "#64748b" }}>
                  {seoDraft.subtitle.trim().length} chars
                </span>
              </div>
              <input
                type="text"
                className="roacs-admin-input"
                value={seoDraft.subtitle}
                onChange={(e) => updateSeoDraft({ subtitle: e.target.value }, "subtitle")}
                placeholder="Optional supporting heading line"
              />
            </label>

            <label className="roacs-admin-field">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="roacs-admin-label">3. Excerpt / Summary (2-Line Google Summary)</span>
                <span style={{ fontSize: 11.5, fontWeight: 700, color: modalSeoStatus.checks.hasSummary ? "#15803d" : "#b45309" }}>
                  {modalSeoStatus.excerptLen} / 70–175 chars {modalSeoStatus.checks.hasSummary ? "✓" : modalSeoStatus.excerptLen > 175 ? "— shorten" : "— add detail"}
                </span>
              </div>
              <textarea
                rows={3}
                className="roacs-admin-textarea"
                style={!modalSeoStatus.checks.hasSummary ? { borderColor: "#d97706", background: "#fffdf5" } : undefined}
                value={seoDraft.excerpt}
                onChange={(e) => updateSeoDraft({ excerpt: e.target.value }, "excerpt")}
              />
              {!modalSeoStatus.checks.hasSummary ? (
                <div
                  style={{
                    marginTop: 6,
                    padding: "7px 10px",
                    borderRadius: 8,
                    background: "#f8fafc",
                    border: "1px solid #e2e8f0",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 8,
                    fontSize: 11.5,
                  }}
                >
                  {suggestedSummaryFix ? (
                    <>
                      <span style={{ color: "#334155" }}>
                        <strong>Suggested fix:</strong> &ldquo;{suggestedSummaryFix}&rdquo; ({suggestedSummaryFix.length} chars)
                      </span>
                      <button
                        type="button"
                        className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm"
                        style={{ flexShrink: 0, padding: "4px 9px", fontSize: 11 }}
                        onClick={() => updateSeoDraft({ excerpt: suggestedSummaryFix }, "excerpt-suggest", true)}
                      >
                        Apply Suggestion
                      </button>
                    </>
                  ) : (
                    <span style={{ color: "#475569" }}>
                      <strong>Tip:</strong> Summarize the key problem solved and outcome in 70–175 characters.
                    </span>
                  )}
                </div>
              ) : null}
            </label>

            <label className="roacs-admin-field">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="roacs-admin-label">4. Topic Tags (comma separated)</span>
                <span style={{ fontSize: 11.5, fontWeight: 700, color: modalSeoStatus.checks.hasTags ? "#15803d" : "#b45309" }}>
                  {modalTagsList.length} tags (min 2) {modalSeoStatus.checks.hasTags ? "✓" : ""}
                </span>
              </div>
              <input
                type="text"
                className="roacs-admin-input"
                style={!modalSeoStatus.checks.hasTags ? { borderColor: "#d97706" } : undefined}
                value={seoDraft.tagsInput}
                onChange={(e) => updateSeoDraft({ tagsInput: e.target.value }, "tagsInput")}
              />
              {!modalSeoStatus.checks.hasTags && category.trim() ? (
                <div style={{ marginTop: 4, display: "flex", alignItems: "center", gap: 8, fontSize: 11.5, color: "#475569" }}>
                  <span>Quick suggestion:</span>
                  <button
                    type="button"
                    className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm"
                    style={{ padding: "3px 8px", fontSize: 11 }}
                    onClick={() => {
                      const nextTags = Array.from(
                        new Set([...modalTagsList, category.trim(), "Software Engineering"])
                      ).join(", ");
                      updateSeoDraft({ tagsInput: nextTags }, "tags-suggest", true);
                    }}
                  >
                    + {category.trim()}, Software Engineering
                  </button>
                </div>
              ) : null}
            </label>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 10,
                fontSize: 12,
                padding: 12,
                borderRadius: 10,
                background: "#faf9f5",
                border: "1px solid rgba(16, 29, 53, 0.08)",
              }}
            >
              <div>
                <strong style={{ color: modalSeoStatus.checks.hasCoverImage ? "#15803d" : "#b45309" }}>
                  5. Cover Image: {modalSeoStatus.checks.hasCoverImage ? "Set ✓" : "Missing"}
                </strong>
                <div style={{ color: "#64748b", marginTop: 2 }}>
                  Used for Google Discover &amp; social sharing cards.
                </div>
                <label className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm" style={{ marginTop: 6, display: "inline-flex" }}>
                  {uploadingImage ? "Uploading..." : modalSeoStatus.checks.hasCoverImage ? "Change Image" : "Upload Image"}
                  <input
                    type="file"
                    accept="image/*"
                    style={{ display: "none" }}
                    onChange={(e) => handleUpload(e.target.files?.[0], "image")}
                  />
                </label>
              </div>
              <div>
                <strong style={{ color: modalSeoStatus.checks.allLanguagesReady ? "#15803d" : "#b45309" }}>
                  6. Languages: {modalReadyLocales.length}/4 Ready
                </strong>
                <div style={{ color: "#64748b", marginTop: 2 }}>
                  {modalSeoStatus.checks.allLanguagesReady
                    ? "EN, FR, ES & AR all translated."
                    : `Use FR / ES / AR tabs + Auto-Translate below (${modalSeoStatus.missingLocales.map((l) => l.toUpperCase()).join(", ")}).`}
                </div>
              </div>
            </div>

            <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
              <button
                type="button"
                onClick={() => setShowSeoModal(false)}
                className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  applySeoDraftToForm();
                  setShowSeoModal(false);
                }}
                className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm"
              >
                Apply to Form
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={() => {
                  applySeoDraftToForm();
                  setShowSeoModal(false);
                  void submitContent(seoDraft);
                }}
                className="roacs-admin-btn roacs-admin-btn-primary roacs-admin-btn-sm"
              >
                {saving ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </form>
  );
}
