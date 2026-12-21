"use client";

import React, { useState } from "react";
import { Loader2, Plus, Trash2, Upload } from "lucide-react";
import { RichTextEditor } from "@/components/admin/RichTextEditor";

export interface BlogSectionDraft {
  heading: string;
  image: string;
  html: string;
  codeSnippet?: { label: string; code: string };
}

export interface BlogBodyDraft {
  keyTakeaways: string[];
  sections: BlogSectionDraft[];
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function paragraphsToHtml(s: Record<string, unknown>): string {
  const parts: string[] = [];
  if (Array.isArray(s.paragraphs)) {
    for (const p of s.paragraphs) {
      const txt = String(p ?? "").trim();
      if (txt) parts.push(`<p>${escapeHtml(txt)}</p>`);
    }
  }
  if (Array.isArray(s.bullets) && s.bullets.length > 0) {
    const items = s.bullets
      .map((b) => String(b ?? "").trim())
      .filter(Boolean)
      .map((b) => `<li>${escapeHtml(b)}</li>`)
      .join("");
    if (items) parts.push(`<ul>${items}</ul>`);
  }
  if (s.callout && String(s.callout).trim()) {
    parts.push(`<blockquote>${escapeHtml(String(s.callout).trim())}</blockquote>`);
  }
  return parts.join("");
}

function getPreviewUrl(key: string): string {
  if (!key) return "";
  if (key.startsWith("http://") || key.startsWith("https://") || key.startsWith("/")) {
    return key;
  }
  return `/api/media/${key}`;
}

export function parseBlogBodyJson(jsonText: string): BlogBodyDraft {
  try {
    const raw = jsonText.trim()
      ? (JSON.parse(jsonText) as Record<string, unknown>)
      : {};
    const takeaways = Array.isArray(raw.keyTakeaways)
      ? raw.keyTakeaways.map((item) => String(item))
      : [""];
    const sectionsRaw = Array.isArray(raw.sections) ? raw.sections : [];
    const sections: BlogSectionDraft[] =
      sectionsRaw.length > 0
        ? sectionsRaw.map((sec) => {
            const s = sec as Record<string, unknown>;
            const html = s.html
              ? String(s.html)
              : paragraphsToHtml(s);
            const cs = s.codeSnippet as
              | { label?: unknown; code?: unknown }
              | undefined;
            return {
              heading: String(s.heading ?? ""),
              image: String(s.image ?? ""),
              html,
              ...(cs && String(cs.code ?? "").trim()
                ? {
                    codeSnippet: {
                      label: String(cs.label ?? "Code"),
                      code: String(cs.code ?? ""),
                    },
                  }
                : {}),
            };
          })
        : [{ heading: "", image: "", html: "" }];

    return {
      keyTakeaways: takeaways.length > 0 ? takeaways : [""],
      sections,
    };
  } catch {
    return {
      keyTakeaways: [""],
      sections: [{ heading: "", image: "", html: "" }],
    };
  }
}

export function serializeBlogBodyDraft(draft: BlogBodyDraft): string {
  const keyTakeaways = draft.keyTakeaways;

  const sections = draft.sections.map((sec) => ({
    heading: sec.heading,
    ...(sec.image.trim() ? { image: sec.image.trim() } : {}),
    ...(sec.html.trim() ? { html: sec.html } : {}),
    ...(sec.codeSnippet ? { codeSnippet: sec.codeSnippet } : {}),
    paragraphs: [],
  }));

  return JSON.stringify({ keyTakeaways, sections }, null, 2);
}

export function BlogBodyBuilder({
  locale,
  jsonText,
  dir,
  onChangeJson,
}: {
  locale: string;
  jsonText: string;
  dir: "ltr" | "rtl";
  onChangeJson: (nextJson: string) => void;
}) {
  const draft = parseBlogBodyJson(jsonText);
  const [uploadingIdx, setUploadingIdx] = useState<number | null>(null);

  function update(next: BlogBodyDraft) {
    onChangeJson(serializeBlogBodyDraft(next));
  }

  function updateTakeaway(index: number, value: string) {
    const next = [...draft.keyTakeaways];
    next[index] = value;
    update({ ...draft, keyTakeaways: next });
  }

  function addTakeaway() {
    update({ ...draft, keyTakeaways: [...draft.keyTakeaways, ""] });
  }

  function removeTakeaway(index: number) {
    const next = draft.keyTakeaways.filter((_, i) => i !== index);
    update({ ...draft, keyTakeaways: next.length > 0 ? next : [""] });
  }

  function updateSection(
    index: number,
    field: keyof BlogSectionDraft,
    value: string
  ) {
    const next = draft.sections.map((sec, i) =>
      i === index ? { ...sec, [field]: value } : sec
    );
    update({ ...draft, sections: next });
  }

  function addSection() {
    update({
      ...draft,
      sections: [...draft.sections, { heading: "", image: "", html: "" }],
    });
  }

  function removeSection(index: number) {
    const next = draft.sections.filter((_, i) => i !== index);
    update({
      ...draft,
      sections: next.length > 0 ? next : [{ heading: "", image: "", html: "" }],
    });
  }

  async function handleSectionImageUpload(index: number, file: File | undefined) {
    if (!file) return;
    setUploadingIdx(index);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("folder", "blogs");
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const data = (await res.json()) as { key?: string };
      if (res.ok && data.key) {
        updateSection(index, "image", data.key);
      }
    } finally {
      setUploadingIdx(null);
    }
  }

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1.85fr) minmax(260px, 1fr)",
        gap: 24,
        alignItems: "start",
        marginTop: 8,
      }}
    >
      {/* LEFT: Heading -> Image -> Rich Text */}
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        {draft.sections.map((sec, idx) => (
          <div
            key={idx}
            style={{
              border: "1px solid #e2e8f0",
              background: "#ffffff",
              padding: 18,
              display: "flex",
              flexDirection: "column",
              gap: 14,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                borderBottom: "1px solid #e2e8f0",
                paddingBottom: 10,
              }}
            >
              <span className="roacs-admin-label">Section {idx + 1}</span>
              <button
                type="button"
                onClick={() => removeSection(idx)}
                className="roacs-admin-btn roacs-admin-btn-danger roacs-admin-btn-sm"
              >
                <Trash2 style={{ width: 13, height: 13 }} />
                Remove
              </button>
            </div>

            {/* 1. Heading */}
            <div className="roacs-admin-field">
              <label className="roacs-admin-label">Heading</label>
              <input
                type="text"
                dir={dir}
                value={sec.heading}
                onChange={(e) => updateSection(idx, "heading", e.target.value)}
                placeholder="e.g. Why Naive Vector Search Fails in Production"
                className="roacs-admin-input"
                style={{ fontSize: 15, fontWeight: 600 }}
              />
            </div>

            {/* 2. Optional Image */}
            <div className="roacs-admin-upload-box">
              <div className="roacs-admin-upload-top">
                <span className="roacs-admin-label">
                  Image (Optional)
                </span>
                <div style={{ display: "flex", gap: 8 }}>
                  {sec.image ? (
                    <button
                      type="button"
                      onClick={() => updateSection(idx, "image", "")}
                      className="roacs-admin-btn roacs-admin-btn-danger roacs-admin-btn-sm"
                    >
                      Remove Image
                    </button>
                  ) : null}
                  <label className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm">
                    {uploadingIdx === idx ? (
                      <Loader2
                        className="roacs-admin-spin"
                        style={{ width: 13, height: 13 }}
                      />
                    ) : (
                      <Upload style={{ width: 13, height: 13 }} />
                    )}
                    {uploadingIdx === idx ? "Uploading..." : "Upload Image"}
                    <input
                      type="file"
                      accept="image/*"
                      style={{ display: "none" }}
                      onChange={(e) =>
                        handleSectionImageUpload(idx, e.target.files?.[0])
                      }
                    />
                  </label>
                </div>
              </div>
              {sec.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={getPreviewUrl(sec.image)}
                  alt={`Section ${idx + 1}`}
                  className="roacs-admin-upload-preview"
                />
              ) : null}
            </div>

            {/* 3. Rich Text */}
            <div className="roacs-admin-field">
              <label className="roacs-admin-label">Text</label>
              <RichTextEditor
                key={`${locale}-${idx}`}
                value={sec.html}
                dir={dir}
                placeholder="Write section content..."
                onChange={(html) => updateSection(idx, "html", html)}
              />
            </div>
          </div>
        ))}

        <button
          type="button"
          onClick={addSection}
          className="roacs-admin-btn roacs-admin-btn-secondary"
          style={{ width: "100%", padding: "12px 18px" }}
        >
          <Plus style={{ width: 16, height: 16 }} />
          Add Heading
        </button>
      </div>

      {/* RIGHT: Key Takeaways Sidebar */}
      <div
        style={{
          border: "1px solid #e2e8f0",
          background: "#faf9f6",
          padding: 18,
          position: "sticky",
          top: 20,
        }}
      >
        <div
          style={{
            borderTop: "2px solid #101d35",
            paddingTop: 12,
            marginBottom: 14,
          }}
        >
          <div
            style={{
              fontSize: 12,
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              color: "#a81010",
            }}
          >
            Key Takeaways
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {draft.keyTakeaways.map((item, idx) => (
            <div
              key={idx}
              style={{ display: "flex", alignItems: "center", gap: 6 }}
            >
              <input
                type="text"
                dir={dir}
                value={item}
                onChange={(e) => updateTakeaway(idx, e.target.value)}
                placeholder={`Takeaway ${idx + 1}...`}
                className="roacs-admin-input"
              />
              <button
                type="button"
                onClick={() => removeTakeaway(idx)}
                className="roacs-admin-btn roacs-admin-btn-danger roacs-admin-btn-sm"
                title="Remove takeaway"
              >
                <Trash2 style={{ width: 13, height: 13 }} />
              </button>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={addTakeaway}
          className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm"
          style={{ width: "100%", marginTop: 12 }}
        >
          <Plus style={{ width: 13, height: 13 }} />
          Add Key Takeaway
        </button>
      </div>
    </div>
  );
}
