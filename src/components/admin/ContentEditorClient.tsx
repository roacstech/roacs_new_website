"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ChevronDown, Languages, Loader2, Save, Upload, X } from "lucide-react";
import { BlogBodyBuilder } from "@/components/admin/BlogBodyBuilder";
import { browserTranslateBlog } from "@/lib/admin/clientTranslate";
import type {
  ContentLocale,
  ContentStatus,
  ContentType,
} from "@/lib/content/types";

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
}: {
  mode: "create" | "edit";
  initial: EditorInitialData;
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
  const [displayDate] = useState<string>(() => {
    try {
      const m = JSON.parse(initial.metadataText || "{}") as Record<string, unknown>;
      if (m.displayDate) return String(m.displayDate);
    } catch {
      // ignore
    }
    return new Date().toLocaleDateString("en-US", {
      month: "short",
      year: "numeric",
    });
  });
  const [coverImageKey, setCoverImageKey] = useState(initial.cover_image_key);
  const [pdfFileKey, setPdfFileKey] = useState(initial.pdf_file_key);
  const [metadataText, setMetadataText] = useState(initial.metadataText);

  const [activeLocale, setActiveLocale] = useState<ContentLocale>("en");
  const [blogStep, setBlogStep] = useState<1 | 2>(1);
  const [statusMenuOpen, setStatusMenuOpen] = useState(false);
  const [translations, setTranslations] = useState(initial.translations);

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

      const enCategory = translations.en.category ?? category;
      const enDisplayDate = translations.en.displayDate ?? displayDate;
      const enReadTime = translations.en.readTime ?? readTime;
      const enAuthor = translations.en.author ?? author;
      const enAuthorRole = translations.en.authorRole ?? authorRole;
      const enTags = parseTagsCsv(translations.en.tagsInput ?? tagsInput);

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

      if (target === "image") setCoverImageKey(data.key);
      else setPdfFileKey(data.key);
    } catch {
      setError("Network error while uploading file.");
    } finally {
      if (target === "image") setUploadingImage(false);
      else setUploadingPdf(false);
    }
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSavedMessage("");

    let parsedMetadata: Record<string, unknown> = {};
    try {
      parsedMetadata = metadataText.trim()
        ? (JSON.parse(metadataText) as Record<string, unknown>)
        : {};
    } catch {
      setError("Metadata JSON is invalid. Please fix the JSON syntax.");
      return;
    }

    const enDisplayDate = (translations.en.displayDate ?? displayDate).trim();
    if (type === "BLOG" && enDisplayDate) {
      parsedMetadata.displayDate = enDisplayDate;
    }

    const formattedTranslations: {
      locale: ContentLocale;
      title: string;
      subtitle: string;
      excerpt: string;
      body: Record<string, unknown>;
    }[] = [];

    for (const loc of LOCALES) {
      const tr = translations[loc.code];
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
      if (type === "BLOG") {
        const locCategory = (tr.category ?? "").trim();
        const locDate = (tr.displayDate ?? "").trim();
        const locReadTime = (tr.readTime ?? "").trim();
        const locAuthor = (tr.author ?? "").trim();
        const locAuthorRole = (tr.authorRole ?? "").trim();
        const locTags = parseTagsCsv(tr.tagsInput ?? "");

        parsedBody = {
          ...parsedBody,
          ...(locCategory ? { category: locCategory } : {}),
          ...(locDate ? { displayDate: locDate } : {}),
          ...(locReadTime ? { readTime: locReadTime } : {}),
          ...(locAuthor ? { author: locAuthor } : {}),
          ...(locAuthorRole ? { authorRole: locAuthorRole } : {}),
          ...(locTags.length > 0 ? { tags: locTags } : {}),
        };
      }
      formattedTranslations.push({
        locale: loc.code,
        title: tr.title.trim(),
        subtitle: tr.subtitle.trim(),
        excerpt: tr.excerpt.trim(),
        body: parsedBody,
      });
    }

    if (!translations.en.title.trim()) {
      setError("English (EN) title is required.");
      setActiveLocale("en");
      return;
    }

    if (type === "BLOG") {
      if (!coverImageKey.trim()) {
        setError("Please upload a Cover Image in Step 1 before saving.");
        setBlogStep(1);
        return;
      }
      if (
        !(translations.en.category ?? category).trim() ||
        !(translations.en.displayDate ?? displayDate).trim() ||
        !(translations.en.readTime ?? readTime).trim() ||
        !translations.en.excerpt.trim() ||
        !translations.en.subtitle.trim() ||
        !slug.trim()
      ) {
        setError("Please complete all required (*) fields in Step 1 before saving.");
        setBlogStep(1);
        return;
      }
    }

    const enCategory = (translations.en.category ?? category).trim();
    const enTags = parseTagsCsv(translations.en.tagsInput ?? tagsInput);
    const enAuthor = (translations.en.author ?? author).trim() || "Roacs Team";
    const enAuthorRole = (translations.en.authorRole ?? authorRole).trim();
    const enReadTime = (translations.en.readTime ?? readTime).trim();

    setSaving(true);
    try {
      const payload = {
        type,
        slug: slug.trim().toLowerCase().replace(/\s+/g, "-"),
        status,
        category: type === "BLOG" ? enCategory : category.trim(),
        tags: type === "BLOG" ? enTags : parseTagsCsv(tagsInput),
        author: type === "BLOG" ? enAuthor : author.trim() || "Roacs Team",
        author_role: type === "BLOG" ? enAuthorRole : authorRole.trim(),
        read_time: type === "BLOG" ? enReadTime : readTime.trim(),
        cover_image_key: coverImageKey.trim() || null,
        banner_image_key: coverImageKey.trim() || null,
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
    } catch {
      setError("Network error while saving.");
      setSaving(false);
    }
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

        {type !== "BLOG" ? (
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
        ) : null}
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

      {type === "BLOG" ? (
        <div
          style={{
            display: "flex",
            gap: 10,
            marginBottom: 20,
            flexWrap: "wrap",
          }}
        >
          <button
            type="button"
            onClick={() => setBlogStep(1)}
            className={`roacs-admin-btn ${
              blogStep === 1 ? "roacs-admin-btn-primary" : "roacs-admin-btn-secondary"
            }`}
          >
            1. Cover Image &amp; Headings
          </button>
          <button
            type="button"
            onClick={() => setBlogStep(2)}
            className={`roacs-admin-btn ${
              blogStep === 2 ? "roacs-admin-btn-primary" : "roacs-admin-btn-secondary"
            }`}
          >
            2. Inside Article Content
          </button>
        </div>
      ) : null}

      {type === "BLOG" && blogStep === 1 ? (
        (() => {
          const isStep1Complete = Boolean(
            coverImageKey.trim() &&
              (translations.en.category ?? category).trim() &&
              (translations.en.displayDate ?? displayDate).trim() &&
              (translations.en.readTime ?? readTime).trim() &&
              translations.en.title.trim() &&
              translations.en.excerpt.trim() &&
              translations.en.subtitle.trim() &&
              slug.trim()
          );

          return (
            <section className="roacs-admin-panel">
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 12,
                  marginBottom: 20,
                }}
              >
                <h2 className="roacs-admin-panel-title" style={{ margin: 0 }}>
                  Card &amp; Hero Setup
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

              {/* Left: Cover Image | Right: Category / Date / Read Time + Heading + Summary */}
              <div className="roacs-admin-editor-split">
                <div className="roacs-admin-upload-box" style={{ background: "#ffffff" }}>
                  <div className="roacs-admin-upload-top">
                    <span className="roacs-admin-label">Cover Image *</span>
                    <label className="roacs-admin-btn roacs-admin-btn-primary roacs-admin-btn-sm">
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
                        onChange={(e) => handleUpload(e.target.files?.[0], "image")}
                      />
                    </label>
                  </div>
                  {coverImageKey ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={getPreviewUrl(coverImageKey)}
                      alt="Blog cover preview"
                      style={{
                        width: "100%",
                        height: 240,
                        objectFit: "cover",
                        border: "1px solid #e2e8f0",
                        background: "#f3f5f7",
                      }}
                    />
                  ) : (
                    <div
                      style={{
                        width: "100%",
                        height: 240,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        border: "1px dashed #cbd5e1",
                        background: "#f8fafc",
                        color: "#64748b",
                        fontSize: 13,
                      }}
                    >
                      Click Upload Image to add cover photo
                    </div>
                  )}
                </div>

                <div dir={currentDir} className="roacs-admin-form-stack">
                  <div className="roacs-admin-grid-3">
                    <div className="roacs-admin-field">
                      <label className="roacs-admin-label">Category *</label>
                      <input
                        type="text"
                        required={activeLocale === "en"}
                        value={currentTr.category ?? ""}
                        onChange={(e) => updateTrField("category", e.target.value)}
                        placeholder={translations.en.category || "Applied AI"}
                        className="roacs-admin-input"
                      />
                    </div>
                    <div className="roacs-admin-field">
                      <label className="roacs-admin-label">Date *</label>
                      <input
                        type="text"
                        required={activeLocale === "en"}
                        value={currentTr.displayDate ?? ""}
                        onChange={(e) => updateTrField("displayDate", e.target.value)}
                        placeholder={translations.en.displayDate || "Dec 2026"}
                        className="roacs-admin-input"
                      />
                    </div>
                    <div className="roacs-admin-field">
                      <label className="roacs-admin-label">Read Time *</label>
                      <input
                        type="text"
                        required={activeLocale === "en"}
                        value={currentTr.readTime ?? ""}
                        onChange={(e) => updateTrField("readTime", e.target.value)}
                        placeholder={translations.en.readTime || "7 min read"}
                        className="roacs-admin-input"
                      />
                    </div>
                  </div>

                  <div className="roacs-admin-field">
                    <label className="roacs-admin-label">Main Heading *</label>
                    <input
                      type="text"
                      required={activeLocale === "en"}
                      value={currentTr.title}
                      onChange={(e) => {
                        const val = e.target.value;
                        updateTrField("title", val);
                        if (mode === "create" && activeLocale === "en" && !slug) {
                          setSlug(
                            val
                              .toLowerCase()
                              .replace(/[^a-z0-9\s-]/g, "")
                              .trim()
                              .replace(/\s+/g, "-")
                          );
                        }
                      }}
                      placeholder="Building a Private Enterprise RAG Copilot..."
                      className="roacs-admin-input"
                      style={{ fontSize: 16, fontWeight: 600, color: "#101d35" }}
                    />
                  </div>

                  <div className="roacs-admin-field">
                    <label className="roacs-admin-label">Summary *</label>
                    <textarea
                      rows={4}
                      required={activeLocale === "en"}
                      value={currentTr.excerpt}
                      onChange={(e) => updateTrField("excerpt", e.target.value)}
                      placeholder="Short summary (shows 3 lines with ... on the blog page)"
                      className="roacs-admin-textarea"
                    />
                  </div>
                </div>
              </div>

              {/* Hero Subtitle & URL Slug on the same line */}
              <div className="roacs-admin-grid-2" style={{ marginTop: 20 }}>
                <div className="roacs-admin-field" dir={currentDir}>
                  <label className="roacs-admin-label">Hero Subtitle *</label>
                  <input
                    type="text"
                    required={activeLocale === "en"}
                    value={currentTr.subtitle}
                    onChange={(e) => updateTrField("subtitle", e.target.value)}
                    placeholder="Shown under the title in the top Hero slider"
                    className="roacs-admin-input"
                  />
                </div>
                <div className="roacs-admin-field">
                  <label className="roacs-admin-label">URL Slug *</label>
                  <input
                    type="text"
                    required
                    value={slug}
                    onChange={(e) => setSlug(e.target.value)}
                    placeholder="my-blog-url-slug"
                    className="roacs-admin-input"
                  />
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 12,
                  flexWrap: "wrap",
                  marginTop: 24,
                  paddingTop: 18,
                  borderTop: "1px solid #e2e8f0",
                }}
              >
                <span style={{ fontSize: 12, color: isStep1Complete ? "#166534" : "#64748b" }}>
                  {isStep1Complete
                    ? "All required fields completed."
                    : "Fill all required fields (*) to continue."}
                </span>
                <button
                  type="button"
                  disabled={!isStep1Complete}
                  onClick={() => {
                    if (!isStep1Complete) return;
                    setError("");
                    setBlogStep(2);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="roacs-admin-btn roacs-admin-btn-primary"
                >
                  Continue to Article Content →
                </button>
              </div>
            </section>
          );
        })()
      ) : null}

      {type !== "BLOG" ? (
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
              <option value="BLOG">Blog</option>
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
      ) : null}

      {type !== "BLOG" || blogStep === 2 ? (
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
            {type === "BLOG" ? "Article Content" : "Content Translations"}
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
          {type !== "BLOG" ? (
            <>
              <div className="roacs-admin-field">
                <label className="roacs-admin-label">Title *</label>
                <input
                  type="text"
                  value={currentTr.title}
                  onChange={(e) => updateTrField("title", e.target.value)}
                  className="roacs-admin-input"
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
                <label className="roacs-admin-label">Excerpt / Summary</label>
                <textarea
                  rows={3}
                  value={currentTr.excerpt}
                  onChange={(e) => updateTrField("excerpt", e.target.value)}
                  className="roacs-admin-textarea"
                />
              </div>
            </>
          ) : null}

          {type === "BLOG" ? (
            <>
              <div
                style={{
                  border: "1px solid #e2e8f0",
                  background: "#faf9f6",
                  padding: "14px 16px 16px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: 12,
                  }}
                >
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 700,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      color: "#64748b",
                    }}
                  >
                    Attribution &amp; Tags
                  </span>
                </div>
                <div className="roacs-admin-grid-3">
                  <div className="roacs-admin-field">
                    <label className="roacs-admin-label">Author *</label>
                    <input
                      type="text"
                      value={currentTr.author ?? ""}
                      onChange={(e) => updateTrField("author", e.target.value)}
                      placeholder={translations.en.author || "Roacs Team"}
                      className="roacs-admin-input"
                    />
                  </div>
                  <div className="roacs-admin-field">
                    <label className="roacs-admin-label">Author Role *</label>
                    <input
                      type="text"
                      value={currentTr.authorRole ?? ""}
                      onChange={(e) => updateTrField("authorRole", e.target.value)}
                      placeholder={
                        translations.en.authorRole || "Applied AI & Systems Engineering"
                      }
                      className="roacs-admin-input"
                    />
                  </div>
                  <div className="roacs-admin-field">
                    <label className="roacs-admin-label">
                      Tags (comma separated)
                    </label>
                    <input
                      type="text"
                      value={currentTr.tagsInput ?? ""}
                      onChange={(e) => updateTrField("tagsInput", e.target.value)}
                      placeholder={translations.en.tagsInput || "RAG, Private LLM, RBAC"}
                      className="roacs-admin-input"
                    />
                  </div>
                </div>
              </div>

              <BlogBodyBuilder
                locale={activeLocale}
                jsonText={currentTr.bodyText}
                dir={currentDir}
                onChangeJson={(nextJson) => updateTrField("bodyText", nextJson)}
              />
            </>
          ) : (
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
          )}
        </div>

        {type === "BLOG" ? (
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginTop: 24,
              paddingTop: 18,
              borderTop: "1px solid #e2e8f0",
              gap: 12,
              flexWrap: "wrap",
            }}
          >
            <button
              type="button"
              onClick={() => {
                setBlogStep(1);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="roacs-admin-btn roacs-admin-btn-secondary"
            >
              ← Back to Cover Image &amp; Headings
            </button>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              {(() => {
                let hasSection = false;
                let hasTakeaway = false;
                try {
                  const parsed = JSON.parse(translations.en.bodyText || "{}") as {
                    blocks?: { type?: string; heading?: string; html?: string; text?: string; image?: string; code?: string; title?: string; items?: unknown[] }[];
                    sections?: { heading?: string; html?: string; paragraphs?: string[] }[];
                    keyTakeaways?: string[];
                  };
                  const hasBlock =
                    Array.isArray(parsed.blocks) &&
                    parsed.blocks.some((b) => {
                      if (b.type === "divider") return true;
                      if (b.type === "image") return Boolean(String(b.image ?? "").trim());
                      if (b.type === "code") return Boolean(String(b.code ?? "").trim());
                      if (b.type === "callout") return Boolean(String(b.text ?? "").trim());
                      if (b.type === "cta") return Boolean(String(b.title ?? "").trim());
                      if (b.type === "stats") return Array.isArray(b.items) && b.items.length > 0;
                      return Boolean(
                        String(b.heading ?? "").trim() ||
                          String(b.html ?? "").replace(/<[^>]*>/g, "").trim()
                      );
                    });
                  hasSection =
                    hasBlock ||
                    (Array.isArray(parsed.sections) &&
                      parsed.sections.some(
                        (s) =>
                          String(s.heading ?? "").trim() &&
                          (String(s.html ?? "").replace(/<[^>]*>/g, "").trim() ||
                            (Array.isArray(s.paragraphs) && s.paragraphs.length > 0))
                      ));
                  hasTakeaway =
                    Array.isArray(parsed.keyTakeaways) &&
                    parsed.keyTakeaways.some((k) => String(k).trim().length > 0);
                } catch {
                  // ignore
                }
                const isStep2Complete = Boolean(
                  (translations.en.author ?? author).trim() &&
                    (translations.en.authorRole ?? authorRole).trim() &&
                    (translations.en.tagsInput ?? tagsInput).trim() &&
                    hasSection &&
                    hasTakeaway
                );

                return (
                  <>
                    <div style={{ position: "relative" }}>
                      <button
                        type="button"
                        onClick={() => setStatusMenuOpen((o) => !o)}
                        className="roacs-admin-btn roacs-admin-btn-secondary"
                        style={{
                          minWidth: 140,
                          justifyContent: "space-between",
                          padding: "10px 14px",
                        }}
                      >
                        <span>{status === "PUBLISHED" ? "Published" : "Draft"}</span>
                        <ChevronDown style={{ width: 14, height: 14 }} />
                      </button>
                      {statusMenuOpen ? (
                        <div
                          style={{
                            position: "absolute",
                            bottom: "calc(100% + 6px)",
                            left: 0,
                            right: 0,
                            background: "#ffffff",
                            border: "1px solid #e2e8f0",
                            boxShadow: "0 10px 24px rgba(16, 29, 53, 0.12)",
                            zIndex: 30,
                          }}
                        >
                          {(["DRAFT", "PUBLISHED"] as const).map((opt) => (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => {
                                setStatus(opt);
                                setStatusMenuOpen(false);
                              }}
                              style={{
                                display: "block",
                                width: "100%",
                                textAlign: "left",
                                padding: "9px 14px",
                                fontSize: 13,
                                fontWeight: status === opt ? 700 : 500,
                                border: "none",
                                cursor: "pointer",
                                background:
                                  status === opt ? "#101d35" : "#ffffff",
                                color: status === opt ? "#ffffff" : "#101d35",
                              }}
                            >
                              {opt === "PUBLISHED" ? "Published" : "Draft"}
                            </button>
                          ))}
                        </div>
                      ) : null}
                    </div>
                    <button
                      type="submit"
                      disabled={saving || !isStep2Complete}
                      title={
                        isStep2Complete
                          ? "Save Blog"
                          : "Fill Author, Author Role, Tags, 1+ Key Takeaway, and 1+ Section to save"
                      }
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
                      {saving ? "Saving..." : "Save Blog"}
                    </button>
                  </>
                );
              })()}
            </div>
          </div>
        ) : null}
      </section>
      ) : null}

      {type !== "BLOG" ? (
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
      ) : null}
    </form>
  );
}
