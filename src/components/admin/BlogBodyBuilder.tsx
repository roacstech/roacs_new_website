"use client";

import React, { useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  BarChart3,
  CheckSquare,
  ChevronDown,
  Code2,
  Columns2,
  Copy,
  Eye,
  FileText,
  GripVertical,
  Image as ImageIcon,
  Images,
  Layout,
  Loader2,
  Megaphone,
  Minus,
  MousePointerClick,
  Pencil,
  Plus,
  Quote,
  Table2,
  Trash2,
  Upload,
  Video,
} from "lucide-react";
import { RichTextEditor } from "@/components/admin/RichTextEditor";
import { SidebarBlockBuilder } from "@/components/admin/SidebarBlockBuilder";
import type {
  BlogBlock,
  BlogLayoutTemplate,
  BlogSidebarBlock,
} from "@/data/blogs";

export interface BlogBodyDraft {
  layout: BlogLayoutTemplate;
  keyTakeaways: string[];
  blocks: BlogBlock[];
  sidebarBlocks: BlogSidebarBlock[];
}

const LAYOUT_OPTIONS: {
  id: BlogLayoutTemplate;
  label: string;
  desc: string;
}[] = [
  { id: "classic", label: "Right Sidebar", desc: "Content left, sidebar right" },
  { id: "left-sidebar", label: "Left Sidebar", desc: "Sidebar left, content right" },
  { id: "wide", label: "Wide Modern", desc: "Full-width editorial flow" },
  { id: "minimal", label: "Centered Reader", desc: "Focused narrow reading" },
  { id: "split-hero", label: "Split Hero", desc: "Side-by-side header & cover" },
];

const BLOCK_LABELS: Record<BlogBlock["type"], string> = {
  section: "Heading & Text",
  image: "Image",
  gallery: "Image Gallery",
  video: "Video / Embed",
  split: "2-Col Image + Text",
  columns: "2-Col Text Split",
  checklist: "Checklist / Steps",
  table: "Comparison Table",
  accordion: "FAQ / Accordion",
  callout: "Callout / Quote",
  code: "Code Snippet",
  stats: "Metrics Grid",
  cta: "CTA Banner",
  buttons: "Button Group",
  divider: "Divider",
};

function makeId(prefix = "blk"): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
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

function parseBlock(item: unknown, idx: number): BlogBlock {
  const b = item as Record<string, unknown>;
  const id = String(b.id ?? `blk-${idx}`);
  const type = String(b.type ?? "section");
  if (type === "image") {
    return {
      id,
      type: "image",
      image: String(b.image ?? ""),
      caption: String(b.caption ?? ""),
      linkHref: String(b.linkHref ?? ""),
      width: b.width === "wide" ? "wide" : "contained",
    };
  }
  if (type === "gallery") {
    const images = Array.isArray(b.images)
      ? b.images.map((it) => {
          const r = it as Record<string, unknown>;
          return { image: String(r.image ?? ""), caption: String(r.caption ?? "") };
        })
      : [{ image: "", caption: "" }, { image: "", caption: "" }];
    return {
      id,
      type: "gallery",
      heading: String(b.heading ?? ""),
      columns: b.columns === 3 ? 3 : 2,
      images: images.length > 0 ? images : [{ image: "", caption: "" }],
    };
  }
  if (type === "video") {
    return {
      id,
      type: "video",
      title: String(b.title ?? ""),
      url: String(b.url ?? ""),
      caption: String(b.caption ?? ""),
    };
  }
  if (type === "split") {
    return {
      id,
      type: "split",
      heading: String(b.heading ?? ""),
      image: String(b.image ?? ""),
      html: String(b.html ?? ""),
      imagePosition: b.imagePosition === "right" ? "right" : "left",
    };
  }
  if (type === "columns") {
    return {
      id,
      type: "columns",
      heading: String(b.heading ?? ""),
      leftHtml: String(b.leftHtml ?? ""),
      rightHtml: String(b.rightHtml ?? ""),
    };
  }
  if (type === "checklist") {
    const items = Array.isArray(b.items) ? b.items.map(String) : [""];
    return {
      id,
      type: "checklist",
      heading: String(b.heading ?? ""),
      style: b.style === "numbered" ? "numbered" : "check",
      items: items.length > 0 ? items : [""],
    };
  }
  if (type === "table") {
    const headers = Array.isArray(b.headers) ? b.headers.map(String) : ["Feature", "Value"];
    const rows = Array.isArray(b.rows)
      ? b.rows.map((r) => (Array.isArray(r) ? r.map(String) : ["", ""]))
      : [["", ""]];
    return {
      id,
      type: "table",
      heading: String(b.heading ?? ""),
      headers: headers.length > 0 ? headers : ["Feature", "Value"],
      rows: rows.length > 0 ? rows : [["", ""]],
    };
  }
  if (type === "accordion") {
    const items = Array.isArray(b.items)
      ? b.items.map((it) => {
          const r = it as Record<string, unknown>;
          return { question: String(r.question ?? ""), answer: String(r.answer ?? "") };
        })
      : [{ question: "", answer: "" }];
    return {
      id,
      type: "accordion",
      heading: String(b.heading ?? ""),
      items: items.length > 0 ? items : [{ question: "", answer: "" }],
    };
  }
  if (type === "callout") {
    return {
      id,
      type: "callout",
      title: String(b.title ?? ""),
      text: String(b.text ?? ""),
      variant: b.variant === "quote" || b.variant === "warning" ? b.variant : "note",
    };
  }
  if (type === "code") {
    return {
      id,
      type: "code",
      label: String(b.label ?? "Code"),
      code: String(b.code ?? ""),
    };
  }
  if (type === "stats") {
    const items = Array.isArray(b.items)
      ? b.items.map((it) => {
          const r = it as Record<string, unknown>;
          return { value: String(r.value ?? ""), label: String(r.label ?? "") };
        })
      : [{ value: "", label: "" }];
    return {
      id,
      type: "stats",
      heading: String(b.heading ?? ""),
      items: items.length > 0 ? items : [{ value: "", label: "" }],
    };
  }
  if (type === "cta") {
    return {
      id,
      type: "cta",
      title: String(b.title ?? ""),
      description: String(b.description ?? ""),
      buttonText: String(b.buttonText ?? "Book a Consultation"),
      buttonHref: String(b.buttonHref ?? "/contact"),
      theme: b.theme === "crimson" || b.theme === "cream" ? b.theme : "navy",
    };
  }
  if (type === "buttons") {
    const items = Array.isArray(b.items)
      ? b.items.map((it) => {
          const r = it as Record<string, unknown>;
          return {
            label: String(r.label ?? ""),
            href: String(r.href ?? "/contact"),
            variant: (r.variant === "secondary" ? "secondary" : "primary") as
              | "primary"
              | "secondary",
          };
        })
      : [{ label: "Contact Us", href: "/contact", variant: "primary" as const }];
    return {
      id,
      type: "buttons",
      align: b.align === "center" ? "center" : "left",
      items: items.length > 0 ? items : [{ label: "", href: "/contact", variant: "primary" }],
    };
  }
  if (type === "divider") return { id, type: "divider" };

  const cs = b.codeSnippet as { label?: unknown; code?: unknown } | undefined;
  return {
    id,
    type: "section",
    heading: String(b.heading ?? ""),
    headingLevel: b.headingLevel === "h3" ? "h3" : "h2",
    ...(b.image ? { image: String(b.image) } : {}),
    html: String(b.html ?? ""),
    ...(cs && String(cs.code ?? "").trim()
      ? { codeSnippet: { label: String(cs.label ?? "Code"), code: String(cs.code ?? "") } }
      : {}),
  };
}

export function parseBlogBodyJson(jsonText: string): BlogBodyDraft {
  try {
    const raw = jsonText.trim()
      ? (JSON.parse(jsonText) as Record<string, unknown>)
      : {};
    const layout: BlogLayoutTemplate =
      raw.layout === "left-sidebar" ||
      raw.layout === "wide" ||
      raw.layout === "minimal" ||
      raw.layout === "split-hero"
        ? raw.layout
        : "classic";
    const takeaways = Array.isArray(raw.keyTakeaways)
      ? raw.keyTakeaways.map((item) => String(item))
      : [""];
    const sidebarBlocks = Array.isArray(raw.sidebarBlocks)
      ? (raw.sidebarBlocks as BlogSidebarBlock[])
      : [];

    let blocks: BlogBlock[] = [];
    if (Array.isArray(raw.blocks) && raw.blocks.length > 0) {
      blocks = raw.blocks.map(parseBlock);
    } else if (Array.isArray(raw.sections) && raw.sections.length > 0) {
      blocks = raw.sections.map((sec, idx) => {
        const s = sec as Record<string, unknown>;
        const html = s.html ? String(s.html) : paragraphsToHtml(s);
        const cs = s.codeSnippet as { label?: unknown; code?: unknown } | undefined;
        return {
          id: `sec-${idx}`,
          type: "section",
          heading: String(s.heading ?? ""),
          headingLevel: "h2",
          ...(s.image ? { image: String(s.image) } : {}),
          html,
          ...(cs && String(cs.code ?? "").trim()
            ? { codeSnippet: { label: String(cs.label ?? "Code"), code: String(cs.code ?? "") } }
            : {}),
        };
      });
    } else {
      blocks = [
        { id: "sec-0", type: "section", heading: "", headingLevel: "h2", image: "", html: "" },
      ];
    }

    return {
      layout,
      keyTakeaways: takeaways.length > 0 ? takeaways : [""],
      blocks,
      sidebarBlocks,
    };
  } catch {
    return {
      layout: "classic",
      keyTakeaways: [""],
      blocks: [
        { id: "sec-0", type: "section", heading: "", headingLevel: "h2", image: "", html: "" },
      ],
      sidebarBlocks: [],
    };
  }
}

export function serializeBlogBodyDraft(draft: BlogBodyDraft): string {
  const sections = draft.blocks
    .filter((b): b is Extract<BlogBlock, { type: "section" }> => b.type === "section")
    .map((sec) => ({
      heading: sec.heading,
      ...(sec.image?.trim() ? { image: sec.image.trim() } : {}),
      ...(sec.html.trim() ? { html: sec.html } : {}),
      ...(sec.codeSnippet ? { codeSnippet: sec.codeSnippet } : {}),
      paragraphs: [],
    }));

  return JSON.stringify(
    {
      layout: draft.layout,
      keyTakeaways: draft.keyTakeaways,
      blocks: draft.blocks,
      ...(draft.sidebarBlocks.length > 0 ? { sidebarBlocks: draft.sidebarBlocks } : {}),
      sections,
    },
    null,
    2
  );
}

function createEmptyBlock(type: BlogBlock["type"]): BlogBlock {
  const id = makeId(type);
  switch (type) {
    case "section":
      return { id, type: "section", heading: "", headingLevel: "h2", image: "", html: "" };
    case "image":
      return { id, type: "image", image: "", caption: "", linkHref: "", width: "contained" };
    case "gallery":
      return {
        id,
        type: "gallery",
        heading: "",
        columns: 2,
        images: [{ image: "", caption: "" }, { image: "", caption: "" }],
      };
    case "video":
      return { id, type: "video", title: "", url: "", caption: "" };
    case "split":
      return { id, type: "split", heading: "", image: "", html: "", imagePosition: "left" };
    case "columns":
      return { id, type: "columns", heading: "", leftHtml: "", rightHtml: "" };
    case "checklist":
      return { id, type: "checklist", heading: "", style: "check", items: ["", ""] };
    case "table":
      return {
        id,
        type: "table",
        heading: "",
        headers: ["Capability", "Standard", "Enterprise"],
        rows: [
          ["Latency", "<120ms", "<45ms"],
          ["Deployment", "Shared", "Private VPC"],
        ],
      };
    case "accordion":
      return {
        id,
        type: "accordion",
        heading: "Frequently Asked Questions",
        items: [{ question: "", answer: "" }],
      };
    case "callout":
      return { id, type: "callout", title: "", text: "", variant: "note" };
    case "code":
      return { id, type: "code", label: "TypeScript", code: "" };
    case "stats":
      return {
        id,
        type: "stats",
        heading: "",
        items: [
          { value: "", label: "" },
          { value: "", label: "" },
        ],
      };
    case "cta":
      return {
        id,
        type: "cta",
        title: "Need help architecting this in production?",
        description: "Talk with our engineering practice to review your architecture.",
        buttonText: "Schedule a Call",
        buttonHref: "/contact",
        theme: "navy",
      };
    case "buttons":
      return {
        id,
        type: "buttons",
        align: "left",
        items: [{ label: "Get Started", href: "/contact", variant: "primary" }],
      };
    case "divider":
      return { id, type: "divider" };
  }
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
  const [uploadingKey, setUploadingKey] = useState<string | null>(null);
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);
  const [armedDragId, setArmedDragId] = useState<string | null>(null);
  const [previewMode, setPreviewMode] = useState(false);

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

  function updateBlock(index: number, updated: BlogBlock) {
    update({
      ...draft,
      blocks: draft.blocks.map((b, i) => (i === index ? updated : b)),
    });
  }

  function addBlock(type: BlogBlock["type"]) {
    update({ ...draft, blocks: [...draft.blocks, createEmptyBlock(type)] });
  }

  function duplicateBlock(index: number) {
    const src = draft.blocks[index];
    if (!src) return;
    const copy = { ...JSON.parse(JSON.stringify(src)), id: makeId(src.type) } as BlogBlock;
    const next = [...draft.blocks];
    next.splice(index + 1, 0, copy);
    update({ ...draft, blocks: next });
  }

  function moveBlock(from: number, to: number) {
    if (to < 0 || to >= draft.blocks.length || from === to) return;
    const next = [...draft.blocks];
    const [moved] = next.splice(from, 1);
    next.splice(to, 0, moved);
    update({ ...draft, blocks: next });
  }

  function removeBlock(index: number) {
    const next = draft.blocks.filter((_, i) => i !== index);
    update({
      ...draft,
      blocks: next.length > 0 ? next : [createEmptyBlock("section")],
    });
  }

  async function uploadImageFile(file: File | undefined, keyTag: string, onKey: (key: string) => void) {
    if (!file) return;
    setUploadingKey(keyTag);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("folder", "blogs");
      const res = await fetch("/api/admin/upload", { method: "POST", body: formData });
      const data = (await res.json()) as { key?: string };
      if (res.ok && data.key) onKey(data.key);
    } finally {
      setUploadingKey(null);
    }
  }

  const hasSidebar = draft.layout === "classic" || draft.layout === "left-sidebar";

  return (
    <div style={{ marginTop: 8 }}>
      {/* Layout Template Selector + Edit/Preview Toggle */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
          padding: "12px 14px",
          background: "#faf9f6",
          border: "1px solid #e2e8f0",
          marginBottom: 16,
        }}
      >
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8 }}>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "#475569",
              marginRight: 4,
            }}
          >
            <Layout style={{ width: 14, height: 14 }} />
            Page Layout
          </span>
          {LAYOUT_OPTIONS.map((opt) => {
            const active = draft.layout === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                title={opt.desc}
                onClick={() => update({ ...draft, layout: opt.id })}
                className={`roacs-admin-btn roacs-admin-btn-sm ${
                  active ? "roacs-admin-btn-primary" : "roacs-admin-btn-secondary"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setPreviewMode((p) => !p)}
          className={`roacs-admin-btn roacs-admin-btn-sm ${
            previewMode ? "roacs-admin-btn-primary" : "roacs-admin-btn-secondary"
          }`}
        >
          {previewMode ? (
            <>
              <Pencil style={{ width: 13, height: 13 }} />
              Back to Editor
            </>
          ) : (
            <>
              <Eye style={{ width: 13, height: 13 }} />
              Preview Layout
            </>
          )}
        </button>
      </div>

      {previewMode ? (
        <div
          dir={dir}
          style={{
            border: "1px solid #e2e8f0",
            background: "#f6f5f1",
            padding: 24,
          }}
        >
          <div
            style={{
              fontSize: 11,
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              color: "#a81010",
              marginBottom: 14,
            }}
          >
            Layout Preview: {LAYOUT_OPTIONS.find((l) => l.id === draft.layout)?.label}
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                draft.layout === "classic"
                  ? "minmax(0, 1fr) 270px"
                  : draft.layout === "left-sidebar"
                    ? "270px minmax(0, 1fr)"
                    : "1fr",
              gap: 24,
              maxWidth: draft.layout === "minimal" ? 680 : 1080,
              margin: "0 auto",
            }}
          >
            {draft.layout === "left-sidebar" ? (
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {draft.keyTakeaways.some((k) => k.trim()) ? (
                  <div style={{ borderTop: "2px solid #0b1528", background: "#ffffff", padding: 14 }}>
                    <div style={{ fontSize: 11, fontWeight: 700, color: "#a81010", textTransform: "uppercase", marginBottom: 8 }}>
                      Key Takeaways
                    </div>
                    <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13 }}>
                      {draft.keyTakeaways.filter((k) => k.trim()).map((k, i) => (
                        <li key={i} style={{ marginBottom: 5 }}>{k}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}
                {draft.sidebarBlocks.map((sb) => (
                  <div key={sb.id} style={{ background: "#ffffff", border: "1px solid #e2e8f0", padding: 14 }}>
                    <div style={{ fontSize: 11, fontWeight: 700, color: "#101d35", textTransform: "uppercase" }}>
                      {sb.type.toUpperCase()}
                    </div>
                    {"title" in sb && sb.title ? <div style={{ fontWeight: 600, marginTop: 4 }}>{sb.title}</div> : null}
                  </div>
                ))}
              </div>
            ) : null}

            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {draft.blocks.map((block) => (
                <div
                  key={block.id}
                  style={{ background: "#ffffff", border: "1px solid #e2e8f0", padding: 16 }}
                >
                  <div style={{ fontSize: 10, fontWeight: 700, color: "#94a3b8", textTransform: "uppercase", marginBottom: 6 }}>
                    {BLOCK_LABELS[block.type]}
                  </div>
                  {"heading" in block && block.heading ? (
                    <h3 style={{ margin: "0 0 8px", color: "#0b1528" }}>{block.heading}</h3>
                  ) : null}
                  {"html" in block && block.html ? (
                    <div dangerouslySetInnerHTML={{ __html: block.html }} />
                  ) : null}
                  {block.type === "columns" ? (
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                      <div dangerouslySetInnerHTML={{ __html: block.leftHtml }} />
                      <div dangerouslySetInnerHTML={{ __html: block.rightHtml }} />
                    </div>
                  ) : null}
                  {block.type === "callout" ? <p style={{ margin: 0 }}>{block.text}</p> : null}
                  {block.type === "cta" ? <strong>{block.title}</strong> : null}
                  {block.type === "stats" ? (
                    <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                      {block.items.map((s, idx) => (
                        <div key={idx} style={{ border: "1px solid #e2e8f0", padding: "8px 12px" }}>
                          <strong style={{ color: "#a81010" }}>{s.value}</strong> {s.label}
                        </div>
                      ))}
                    </div>
                  ) : null}
                </div>
              ))}
            </div>

            {draft.layout !== "left-sidebar" && (hasSidebar || draft.sidebarBlocks.length > 0) ? (
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {draft.keyTakeaways.some((k) => k.trim()) ? (
                  <div style={{ borderTop: "2px solid #0b1528", background: "#ffffff", padding: 14 }}>
                    <div style={{ fontSize: 11, fontWeight: 700, color: "#a81010", textTransform: "uppercase", marginBottom: 8 }}>
                      Key Takeaways
                    </div>
                    <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13 }}>
                      {draft.keyTakeaways.filter((k) => k.trim()).map((k, i) => (
                        <li key={i} style={{ marginBottom: 5 }}>{k}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}
                {draft.sidebarBlocks.map((sb) => (
                  <div key={sb.id} style={{ background: "#ffffff", border: "1px solid #e2e8f0", padding: 14 }}>
                    <div style={{ fontSize: 11, fontWeight: 700, color: "#101d35", textTransform: "uppercase" }}>
                      {sb.type.toUpperCase()}
                    </div>
                    {"title" in sb && sb.title ? <div style={{ fontWeight: 600, marginTop: 4 }}>{sb.title}</div> : null}
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      ) : (
        <div className="roacs-admin-body-split">
          {/* LEFT: Drag-and-Drop Main Content Blocks */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {draft.blocks.map((block, idx) => {
              const isDropTarget = dragOverIndex === idx && dragIndex !== idx;
              return (
                <div
                  key={block.id}
                  draggable={armedDragId === block.id}
                  onDragStart={() => setDragIndex(idx)}
                  onDragOver={(e) => {
                    e.preventDefault();
                    if (dragOverIndex !== idx) setDragOverIndex(idx);
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    if (dragIndex !== null && dragIndex !== idx) {
                      moveBlock(dragIndex, idx);
                    }
                    setDragIndex(null);
                    setDragOverIndex(null);
                    setArmedDragId(null);
                  }}
                  onDragEnd={() => {
                    setDragIndex(null);
                    setDragOverIndex(null);
                    setArmedDragId(null);
                  }}
                  style={{
                    border: isDropTarget ? "2px dashed #a81010" : "1px solid #e2e8f0",
                    background: "#ffffff",
                    padding: 16,
                    display: "flex",
                    flexDirection: "column",
                    gap: 14,
                    opacity: dragIndex === idx ? 0.55 : 1,
                    transition: "border-color 120ms ease",
                  }}
                >
                  {/* Block Toolbar Header */}
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 8,
                      borderBottom: "1px solid #e2e8f0",
                      paddingBottom: 10,
                    }}
                  >
                    <div
                      onMouseEnter={() => setArmedDragId(block.id)}
                      onMouseLeave={() => {
                        if (dragIndex === null) setArmedDragId(null);
                      }}
                      title="Drag to reorder block"
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 8,
                        cursor: "grab",
                        userSelect: "none",
                      }}
                    >
                      <GripVertical style={{ width: 16, height: 16, color: "#94a3b8" }} />
                      <span className="roacs-admin-label" style={{ color: "#101d35" }}>
                        {idx + 1}. {BLOCK_LABELS[block.type]}
                      </span>
                    </div>

                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => moveBlock(idx, idx - 1)}
                        title="Move Up"
                        className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm"
                        style={{ padding: "5px 8px" }}
                      >
                        <ArrowUp style={{ width: 13, height: 13 }} />
                      </button>
                      <button
                        type="button"
                        disabled={idx === draft.blocks.length - 1}
                        onClick={() => moveBlock(idx, idx + 1)}
                        title="Move Down"
                        className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm"
                        style={{ padding: "5px 8px" }}
                      >
                        <ArrowDown style={{ width: 13, height: 13 }} />
                      </button>
                      <button
                        type="button"
                        onClick={() => duplicateBlock(idx)}
                        title="Duplicate Block"
                        className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm"
                        style={{ padding: "5px 8px" }}
                      >
                        <Copy style={{ width: 13, height: 13 }} />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeBlock(idx)}
                        title="Remove Block"
                        className="roacs-admin-btn roacs-admin-btn-danger roacs-admin-btn-sm"
                      >
                        <Trash2 style={{ width: 13, height: 13 }} />
                        Remove
                      </button>
                    </div>
                  </div>

                  {/* Block Body Editors */}
                  {block.type === "section" ? (
                    <>
                      <div className="roacs-admin-grid-2">
                        <div className="roacs-admin-field">
                          <label className="roacs-admin-label">Heading</label>
                          <input
                            type="text"
                            dir={dir}
                            value={block.heading}
                            onChange={(e) =>
                              updateBlock(idx, { ...block, heading: e.target.value })
                            }
                            placeholder="e.g. Why Naive Vector Search Fails in Production"
                            className="roacs-admin-input"
                            style={{ fontSize: 15, fontWeight: 600 }}
                          />
                        </div>
                        <div className="roacs-admin-field">
                          <label className="roacs-admin-label">Heading Size</label>
                          <select
                            value={block.headingLevel ?? "h2"}
                            onChange={(e) =>
                              updateBlock(idx, {
                                ...block,
                                headingLevel: e.target.value === "h3" ? "h3" : "h2",
                              })
                            }
                            className="roacs-admin-select"
                          >
                            <option value="h2">H2 — Section Heading</option>
                            <option value="h3">H3 — Subheading</option>
                          </select>
                        </div>
                      </div>

                      <div className="roacs-admin-upload-box">
                        <div className="roacs-admin-upload-top">
                          <span className="roacs-admin-label">Image (Optional)</span>
                          <div style={{ display: "flex", gap: 8 }}>
                            {block.image ? (
                              <button
                                type="button"
                                onClick={() => updateBlock(idx, { ...block, image: "" })}
                                className="roacs-admin-btn roacs-admin-btn-danger roacs-admin-btn-sm"
                              >
                                Remove Image
                              </button>
                            ) : null}
                            <label className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm">
                              {uploadingKey === block.id ? (
                                <Loader2 className="roacs-admin-spin" style={{ width: 13, height: 13 }} />
                              ) : (
                                <Upload style={{ width: 13, height: 13 }} />
                              )}
                              {uploadingKey === block.id ? "Uploading..." : "Upload Image"}
                              <input
                                type="file"
                                accept="image/*"
                                style={{ display: "none" }}
                                onChange={(e) =>
                                  uploadImageFile(e.target.files?.[0], block.id, (key) =>
                                    updateBlock(idx, { ...block, image: key })
                                  )
                                }
                              />
                            </label>
                          </div>
                        </div>
                        {block.image ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={getPreviewUrl(block.image)}
                            alt={`Block ${idx + 1}`}
                            className="roacs-admin-upload-preview"
                          />
                        ) : null}
                      </div>

                      <div className="roacs-admin-field">
                        <label className="roacs-admin-label">Text</label>
                        <RichTextEditor
                          key={`${locale}-${block.id}`}
                          value={block.html}
                          dir={dir}
                          placeholder="Write section content..."
                          onChange={(html) => updateBlock(idx, { ...block, html })}
                        />
                      </div>
                    </>
                  ) : null}

                  {block.type === "image" ? (
                    <>
                      <div className="roacs-admin-upload-box">
                        <div className="roacs-admin-upload-top">
                          <span className="roacs-admin-label">Image</span>
                          <label className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm">
                            {uploadingKey === block.id ? (
                              <Loader2 className="roacs-admin-spin" style={{ width: 13, height: 13 }} />
                            ) : (
                              <Upload style={{ width: 13, height: 13 }} />
                            )}
                            {uploadingKey === block.id ? "Uploading..." : "Upload Image"}
                            <input
                              type="file"
                              accept="image/*"
                              style={{ display: "none" }}
                              onChange={(e) =>
                                uploadImageFile(e.target.files?.[0], block.id, (key) =>
                                  updateBlock(idx, { ...block, image: key })
                                )
                              }
                            />
                          </label>
                        </div>
                        {block.image ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={getPreviewUrl(block.image)}
                            alt={block.caption || "Uploaded image"}
                            className="roacs-admin-upload-preview"
                          />
                        ) : null}
                      </div>
                      <div className="roacs-admin-grid-3">
                        <div className="roacs-admin-field">
                          <label className="roacs-admin-label">Caption</label>
                          <input
                            type="text"
                            dir={dir}
                            value={block.caption ?? ""}
                            onChange={(e) =>
                              updateBlock(idx, { ...block, caption: e.target.value })
                            }
                            placeholder="Optional caption..."
                            className="roacs-admin-input"
                          />
                        </div>
                        <div className="roacs-admin-field">
                          <label className="roacs-admin-label">Link URL (Optional)</label>
                          <input
                            type="text"
                            dir="ltr"
                            value={block.linkHref ?? ""}
                            onChange={(e) =>
                              updateBlock(idx, { ...block, linkHref: e.target.value })
                            }
                            placeholder="https://..."
                            className="roacs-admin-input"
                          />
                        </div>
                        <div className="roacs-admin-field">
                          <label className="roacs-admin-label">Width</label>
                          <select
                            value={block.width ?? "contained"}
                            onChange={(e) =>
                              updateBlock(idx, {
                                ...block,
                                width: e.target.value === "wide" ? "wide" : "contained",
                              })
                            }
                            className="roacs-admin-select"
                          >
                            <option value="contained">Contained</option>
                            <option value="wide">Full Width</option>
                          </select>
                        </div>
                      </div>
                    </>
                  ) : null}

                  {block.type === "gallery" ? (
                    <>
                      <div className="roacs-admin-grid-2">
                        <div className="roacs-admin-field">
                          <label className="roacs-admin-label">Gallery Heading</label>
                          <input
                            type="text"
                            dir={dir}
                            value={block.heading ?? ""}
                            onChange={(e) =>
                              updateBlock(idx, { ...block, heading: e.target.value })
                            }
                            placeholder="Optional heading..."
                            className="roacs-admin-input"
                          />
                        </div>
                        <div className="roacs-admin-field">
                          <label className="roacs-admin-label">Columns</label>
                          <select
                            value={block.columns ?? 2}
                            onChange={(e) =>
                              updateBlock(idx, {
                                ...block,
                                columns: Number(e.target.value) === 3 ? 3 : 2,
                              })
                            }
                            className="roacs-admin-select"
                          >
                            <option value={2}>2 Columns</option>
                            <option value={3}>3 Columns</option>
                          </select>
                        </div>
                      </div>
                      <div className="roacs-admin-grid-2">
                        {block.images.map((item, gIdx) => (
                          <div key={gIdx} className="roacs-admin-upload-box">
                            <div className="roacs-admin-upload-top">
                              <span className="roacs-admin-label">Photo {gIdx + 1}</span>
                              <div style={{ display: "flex", gap: 6 }}>
                                <label className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm">
                                  <Upload style={{ width: 12, height: 12 }} />
                                  {uploadingKey === `${block.id}-${gIdx}` ? "..." : "Upload"}
                                  <input
                                    type="file"
                                    accept="image/*"
                                    style={{ display: "none" }}
                                    onChange={(e) =>
                                      uploadImageFile(
                                        e.target.files?.[0],
                                        `${block.id}-${gIdx}`,
                                        (key) => {
                                          const nextImgs = block.images.map((im, j) =>
                                            j === gIdx ? { ...im, image: key } : im
                                          );
                                          updateBlock(idx, { ...block, images: nextImgs });
                                        }
                                      )
                                    }
                                  />
                                </label>
                                {block.images.length > 1 ? (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      updateBlock(idx, {
                                        ...block,
                                        images: block.images.filter((_, j) => j !== gIdx),
                                      })
                                    }
                                    className="roacs-admin-btn roacs-admin-btn-danger roacs-admin-btn-sm"
                                  >
                                    <Trash2 style={{ width: 12, height: 12 }} />
                                  </button>
                                ) : null}
                              </div>
                            </div>
                            {item.image ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img
                                src={getPreviewUrl(item.image)}
                                alt={item.caption || `Gallery ${gIdx + 1}`}
                                style={{ width: "100%", height: 100, objectFit: "cover" }}
                              />
                            ) : null}
                            <input
                              type="text"
                              dir={dir}
                              value={item.caption ?? ""}
                              onChange={(e) => {
                                const nextImgs = block.images.map((im, j) =>
                                  j === gIdx ? { ...im, caption: e.target.value } : im
                                );
                                updateBlock(idx, { ...block, images: nextImgs });
                              }}
                              placeholder="Caption (optional)"
                              className="roacs-admin-input"
                            />
                          </div>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          updateBlock(idx, {
                            ...block,
                            images: [...block.images, { image: "", caption: "" }],
                          })
                        }
                        className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm"
                        style={{ alignSelf: "flex-start" }}
                      >
                        <Plus style={{ width: 13, height: 13 }} />
                        Add Photo
                      </button>
                    </>
                  ) : null}

                  {block.type === "video" ? (
                    <>
                      <div className="roacs-admin-grid-2">
                        <div className="roacs-admin-field">
                          <label className="roacs-admin-label">Title (Optional)</label>
                          <input
                            type="text"
                            dir={dir}
                            value={block.title ?? ""}
                            onChange={(e) =>
                              updateBlock(idx, { ...block, title: e.target.value })
                            }
                            placeholder="Architecture Walkthrough"
                            className="roacs-admin-input"
                          />
                        </div>
                        <div className="roacs-admin-field">
                          <label className="roacs-admin-label">
                            YouTube / Vimeo / Video URL
                          </label>
                          <input
                            type="text"
                            dir="ltr"
                            value={block.url}
                            onChange={(e) =>
                              updateBlock(idx, { ...block, url: e.target.value })
                            }
                            placeholder="https://www.youtube.com/watch?v=..."
                            className="roacs-admin-input"
                          />
                        </div>
                      </div>
                      <input
                        type="text"
                        dir={dir}
                        value={block.caption ?? ""}
                        onChange={(e) =>
                          updateBlock(idx, { ...block, caption: e.target.value })
                        }
                        placeholder="Caption under video (optional)"
                        className="roacs-admin-input"
                      />
                    </>
                  ) : null}

                  {block.type === "split" ? (
                    <>
                      <div className="roacs-admin-grid-2">
                        <div className="roacs-admin-field">
                          <label className="roacs-admin-label">Heading</label>
                          <input
                            type="text"
                            dir={dir}
                            value={block.heading ?? ""}
                            onChange={(e) =>
                              updateBlock(idx, { ...block, heading: e.target.value })
                            }
                            placeholder="Split section heading..."
                            className="roacs-admin-input"
                          />
                        </div>
                        <div className="roacs-admin-field">
                          <label className="roacs-admin-label">Image Placement</label>
                          <select
                            value={block.imagePosition ?? "left"}
                            onChange={(e) =>
                              updateBlock(idx, {
                                ...block,
                                imagePosition: e.target.value === "right" ? "right" : "left",
                              })
                            }
                            className="roacs-admin-select"
                          >
                            <option value="left">Image Left / Text Right</option>
                            <option value="right">Text Left / Image Right</option>
                          </select>
                        </div>
                      </div>
                      <div className="roacs-admin-upload-box">
                        <div className="roacs-admin-upload-top">
                          <span className="roacs-admin-label">Split Image</span>
                          <label className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm">
                            {uploadingKey === block.id ? (
                              <Loader2 className="roacs-admin-spin" style={{ width: 13, height: 13 }} />
                            ) : (
                              <Upload style={{ width: 13, height: 13 }} />
                            )}
                            {uploadingKey === block.id ? "Uploading..." : "Upload Image"}
                            <input
                              type="file"
                              accept="image/*"
                              style={{ display: "none" }}
                              onChange={(e) =>
                                uploadImageFile(e.target.files?.[0], block.id, (key) =>
                                  updateBlock(idx, { ...block, image: key })
                                )
                              }
                            />
                          </label>
                        </div>
                        {block.image ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={getPreviewUrl(block.image)}
                            alt={block.heading || "Split image"}
                            className="roacs-admin-upload-preview"
                          />
                        ) : null}
                      </div>
                      <div className="roacs-admin-field">
                        <label className="roacs-admin-label">Text</label>
                        <RichTextEditor
                          key={`${locale}-${block.id}`}
                          value={block.html}
                          dir={dir}
                          placeholder="Write side-by-side content..."
                          onChange={(html) => updateBlock(idx, { ...block, html })}
                        />
                      </div>
                    </>
                  ) : null}

                  {block.type === "columns" ? (
                    <>
                      <div className="roacs-admin-field">
                        <label className="roacs-admin-label">Section Heading (Optional)</label>
                        <input
                          type="text"
                          dir={dir}
                          value={block.heading ?? ""}
                          onChange={(e) =>
                            updateBlock(idx, { ...block, heading: e.target.value })
                          }
                          placeholder="e.g. Pros & Cons / Before vs After"
                          className="roacs-admin-input"
                        />
                      </div>
                      <div className="roacs-admin-grid-2">
                        <div className="roacs-admin-field">
                          <label className="roacs-admin-label">Left Column</label>
                          <RichTextEditor
                            key={`${locale}-${block.id}-L`}
                            value={block.leftHtml}
                            dir={dir}
                            placeholder="Left column text..."
                            onChange={(leftHtml) =>
                              updateBlock(idx, { ...block, leftHtml })
                            }
                          />
                        </div>
                        <div className="roacs-admin-field">
                          <label className="roacs-admin-label">Right Column</label>
                          <RichTextEditor
                            key={`${locale}-${block.id}-R`}
                            value={block.rightHtml}
                            dir={dir}
                            placeholder="Right column text..."
                            onChange={(rightHtml) =>
                              updateBlock(idx, { ...block, rightHtml })
                            }
                          />
                        </div>
                      </div>
                    </>
                  ) : null}

                  {block.type === "checklist" ? (
                    <>
                      <div className="roacs-admin-grid-2">
                        <div className="roacs-admin-field">
                          <label className="roacs-admin-label">Heading</label>
                          <input
                            type="text"
                            dir={dir}
                            value={block.heading ?? ""}
                            onChange={(e) =>
                              updateBlock(idx, { ...block, heading: e.target.value })
                            }
                            placeholder="Deployment Checklist"
                            className="roacs-admin-input"
                          />
                        </div>
                        <div className="roacs-admin-field">
                          <label className="roacs-admin-label">Style</label>
                          <select
                            value={block.style ?? "check"}
                            onChange={(e) =>
                              updateBlock(idx, {
                                ...block,
                                style: e.target.value === "numbered" ? "numbered" : "check",
                              })
                            }
                            className="roacs-admin-select"
                          >
                            <option value="check">Checkmark List</option>
                            <option value="numbered">Numbered Steps</option>
                          </select>
                        </div>
                      </div>
                      {block.items.map((item, cIdx) => (
                        <div key={cIdx} style={{ display: "flex", gap: 6 }}>
                          <input
                            type="text"
                            dir={dir}
                            value={item}
                            onChange={(e) => {
                              const next = block.items.map((x, j) =>
                                j === cIdx ? e.target.value : x
                              );
                              updateBlock(idx, { ...block, items: next });
                            }}
                            placeholder={`Item ${cIdx + 1}...`}
                            className="roacs-admin-input"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const next = block.items.filter((_, j) => j !== cIdx);
                              updateBlock(idx, {
                                ...block,
                                items: next.length > 0 ? next : [""],
                              });
                            }}
                            className="roacs-admin-btn roacs-admin-btn-danger roacs-admin-btn-sm"
                          >
                            <Trash2 style={{ width: 13, height: 13 }} />
                          </button>
                        </div>
                      ))}
                      <button
                        type="button"
                        onClick={() =>
                          updateBlock(idx, { ...block, items: [...block.items, ""] })
                        }
                        className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm"
                        style={{ alignSelf: "flex-start" }}
                      >
                        <Plus style={{ width: 13, height: 13 }} />
                        Add Item
                      </button>
                    </>
                  ) : null}

                  {block.type === "table" ? (
                    <>
                      <div className="roacs-admin-field">
                        <label className="roacs-admin-label">Table Heading (Optional)</label>
                        <input
                          type="text"
                          dir={dir}
                          value={block.heading ?? ""}
                          onChange={(e) =>
                            updateBlock(idx, { ...block, heading: e.target.value })
                          }
                          placeholder="Architecture Comparison"
                          className="roacs-admin-input"
                        />
                      </div>
                      <div style={{ overflowX: "auto" }}>
                        <table style={{ width: "100%", borderCollapse: "collapse", gap: 4 }}>
                          <thead>
                            <tr>
                              {block.headers.map((h, hIdx) => (
                                <th key={hIdx} style={{ padding: 4 }}>
                                  <input
                                    type="text"
                                    dir={dir}
                                    value={h}
                                    onChange={(e) => {
                                      const headers = block.headers.map((x, j) =>
                                        j === hIdx ? e.target.value : x
                                      );
                                      updateBlock(idx, { ...block, headers });
                                    }}
                                    placeholder={`Col ${hIdx + 1}`}
                                    className="roacs-admin-input"
                                    style={{ fontWeight: 700 }}
                                  />
                                </th>
                              ))}
                              <th />
                            </tr>
                          </thead>
                          <tbody>
                            {block.rows.map((row, rIdx) => (
                              <tr key={rIdx}>
                                {block.headers.map((_, cIdx) => (
                                  <td key={cIdx} style={{ padding: 4 }}>
                                    <input
                                      type="text"
                                      dir={dir}
                                      value={row[cIdx] ?? ""}
                                      onChange={(e) => {
                                        const rows = block.rows.map((r, j) => {
                                          if (j !== rIdx) return r;
                                          const copy = [...r];
                                          copy[cIdx] = e.target.value;
                                          return copy;
                                        });
                                        updateBlock(idx, { ...block, rows });
                                      }}
                                      placeholder="Value"
                                      className="roacs-admin-input"
                                    />
                                  </td>
                                ))}
                                <td style={{ padding: 4 }}>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      const rows = block.rows.filter((_, j) => j !== rIdx);
                                      updateBlock(idx, {
                                        ...block,
                                        rows:
                                          rows.length > 0
                                            ? rows
                                            : [block.headers.map(() => "")],
                                      });
                                    }}
                                    className="roacs-admin-btn roacs-admin-btn-danger roacs-admin-btn-sm"
                                  >
                                    <Trash2 style={{ width: 12, height: 12 }} />
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                        <button
                          type="button"
                          onClick={() =>
                            updateBlock(idx, {
                              ...block,
                              rows: [...block.rows, block.headers.map(() => "")],
                            })
                          }
                          className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm"
                        >
                          <Plus style={{ width: 12, height: 12 }} />
                          Add Row
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            updateBlock(idx, {
                              ...block,
                              headers: [...block.headers, `Col ${block.headers.length + 1}`],
                              rows: block.rows.map((r) => [...r, ""]),
                            })
                          }
                          className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm"
                        >
                          <Plus style={{ width: 12, height: 12 }} />
                          Add Column
                        </button>
                      </div>
                    </>
                  ) : null}

                  {block.type === "accordion" ? (
                    <>
                      <div className="roacs-admin-field">
                        <label className="roacs-admin-label">FAQ Heading</label>
                        <input
                          type="text"
                          dir={dir}
                          value={block.heading ?? ""}
                          onChange={(e) =>
                            updateBlock(idx, { ...block, heading: e.target.value })
                          }
                          className="roacs-admin-input"
                        />
                      </div>
                      {block.items.map((qa, qIdx) => (
                        <div
                          key={qIdx}
                          style={{
                            border: "1px solid #e2e8f0",
                            padding: 10,
                            background: "#f8fafc",
                            display: "flex",
                            flexDirection: "column",
                            gap: 8,
                          }}
                        >
                          <div style={{ display: "flex", gap: 6 }}>
                            <input
                              type="text"
                              dir={dir}
                              value={qa.question}
                              onChange={(e) => {
                                const items = block.items.map((x, j) =>
                                  j === qIdx ? { ...x, question: e.target.value } : x
                                );
                                updateBlock(idx, { ...block, items });
                              }}
                              placeholder="Question..."
                              className="roacs-admin-input"
                            />
                            <button
                              type="button"
                              onClick={() => {
                                const items = block.items.filter((_, j) => j !== qIdx);
                                updateBlock(idx, {
                                  ...block,
                                  items:
                                    items.length > 0
                                      ? items
                                      : [{ question: "", answer: "" }],
                                });
                              }}
                              className="roacs-admin-btn roacs-admin-btn-danger roacs-admin-btn-sm"
                            >
                              <Trash2 style={{ width: 12, height: 12 }} />
                            </button>
                          </div>
                          <textarea
                            rows={2}
                            dir={dir}
                            value={qa.answer}
                            onChange={(e) => {
                              const items = block.items.map((x, j) =>
                                j === qIdx ? { ...x, answer: e.target.value } : x
                              );
                              updateBlock(idx, { ...block, items });
                            }}
                            placeholder="Answer..."
                            className="roacs-admin-textarea"
                          />
                        </div>
                      ))}
                      <button
                        type="button"
                        onClick={() =>
                          updateBlock(idx, {
                            ...block,
                            items: [...block.items, { question: "", answer: "" }],
                          })
                        }
                        className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm"
                        style={{ alignSelf: "flex-start" }}
                      >
                        <Plus style={{ width: 13, height: 13 }} />
                        Add Q&amp;A
                      </button>
                    </>
                  ) : null}

                  {block.type === "callout" ? (
                    <>
                      <div className="roacs-admin-grid-2">
                        <div className="roacs-admin-field">
                          <label className="roacs-admin-label">Style</label>
                          <select
                            value={block.variant ?? "note"}
                            onChange={(e) =>
                              updateBlock(idx, {
                                ...block,
                                variant:
                                  e.target.value === "quote" || e.target.value === "warning"
                                    ? e.target.value
                                    : "note",
                              })
                            }
                            className="roacs-admin-select"
                          >
                            <option value="note">Tip / Note</option>
                            <option value="quote">Editorial Quote</option>
                            <option value="warning">Warning / Important</option>
                          </select>
                        </div>
                        <div className="roacs-admin-field">
                          <label className="roacs-admin-label">Title / Attribution</label>
                          <input
                            type="text"
                            dir={dir}
                            value={block.title ?? ""}
                            onChange={(e) =>
                              updateBlock(idx, { ...block, title: e.target.value })
                            }
                            placeholder="e.g. Architecture Tip"
                            className="roacs-admin-input"
                          />
                        </div>
                      </div>
                      <div className="roacs-admin-field">
                        <label className="roacs-admin-label">Message</label>
                        <textarea
                          rows={3}
                          dir={dir}
                          value={block.text}
                          onChange={(e) =>
                            updateBlock(idx, { ...block, text: e.target.value })
                          }
                          placeholder="Write callout or quote text..."
                          className="roacs-admin-textarea"
                        />
                      </div>
                    </>
                  ) : null}

                  {block.type === "code" ? (
                    <>
                      <div className="roacs-admin-field">
                        <label className="roacs-admin-label">Label</label>
                        <input
                          type="text"
                          dir={dir}
                          value={block.label}
                          onChange={(e) =>
                            updateBlock(idx, { ...block, label: e.target.value })
                          }
                          placeholder="e.g. SQL — Permission-filtered retrieval"
                          className="roacs-admin-input"
                        />
                      </div>
                      <div className="roacs-admin-field">
                        <label className="roacs-admin-label">Code</label>
                        <textarea
                          rows={6}
                          dir="ltr"
                          value={block.code}
                          onChange={(e) =>
                            updateBlock(idx, { ...block, code: e.target.value })
                          }
                          placeholder="Paste code snippet..."
                          className="roacs-admin-textarea mono"
                        />
                      </div>
                    </>
                  ) : null}

                  {block.type === "stats" ? (
                    <>
                      <div className="roacs-admin-field">
                        <label className="roacs-admin-label">Grid Heading (Optional)</label>
                        <input
                          type="text"
                          dir={dir}
                          value={block.heading ?? ""}
                          onChange={(e) =>
                            updateBlock(idx, { ...block, heading: e.target.value })
                          }
                          placeholder="e.g. Production Benchmarks"
                          className="roacs-admin-input"
                        />
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                        {block.items.map((st, sIdx) => (
                          <div
                            key={sIdx}
                            style={{
                              display: "grid",
                              gridTemplateColumns: "140px 1fr auto",
                              gap: 8,
                              alignItems: "center",
                            }}
                          >
                            <input
                              type="text"
                              dir="ltr"
                              value={st.value}
                              onChange={(e) => {
                                const nextItems = block.items.map((x, j) =>
                                  j === sIdx ? { ...x, value: e.target.value } : x
                                );
                                updateBlock(idx, { ...block, items: nextItems });
                              }}
                              placeholder="<45ms"
                              className="roacs-admin-input"
                            />
                            <input
                              type="text"
                              dir={dir}
                              value={st.label}
                              onChange={(e) => {
                                const nextItems = block.items.map((x, j) =>
                                  j === sIdx ? { ...x, label: e.target.value } : x
                                );
                                updateBlock(idx, { ...block, items: nextItems });
                              }}
                              placeholder="Edge detection latency"
                              className="roacs-admin-input"
                            />
                            <button
                              type="button"
                              onClick={() => {
                                const nextItems = block.items.filter((_, j) => j !== sIdx);
                                updateBlock(idx, {
                                  ...block,
                                  items:
                                    nextItems.length > 0
                                      ? nextItems
                                      : [{ value: "", label: "" }],
                                });
                              }}
                              className="roacs-admin-btn roacs-admin-btn-danger roacs-admin-btn-sm"
                            >
                              <Trash2 style={{ width: 13, height: 13 }} />
                            </button>
                          </div>
                        ))}
                        <button
                          type="button"
                          onClick={() =>
                            updateBlock(idx, {
                              ...block,
                              items: [...block.items, { value: "", label: "" }],
                            })
                          }
                          className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm"
                          style={{ alignSelf: "flex-start" }}
                        >
                          <Plus style={{ width: 13, height: 13 }} />
                          Add Metric
                        </button>
                      </div>
                    </>
                  ) : null}

                  {block.type === "cta" ? (
                    <>
                      <div className="roacs-admin-grid-2">
                        <div className="roacs-admin-field">
                          <label className="roacs-admin-label">CTA Title</label>
                          <input
                            type="text"
                            dir={dir}
                            value={block.title}
                            onChange={(e) =>
                              updateBlock(idx, { ...block, title: e.target.value })
                            }
                            className="roacs-admin-input"
                          />
                        </div>
                        <div className="roacs-admin-field">
                          <label className="roacs-admin-label">Theme</label>
                          <select
                            value={block.theme ?? "navy"}
                            onChange={(e) =>
                              updateBlock(idx, {
                                ...block,
                                theme:
                                  e.target.value === "crimson" || e.target.value === "cream"
                                    ? e.target.value
                                    : "navy",
                              })
                            }
                            className="roacs-admin-select"
                          >
                            <option value="navy">Dark Navy</option>
                            <option value="crimson">Crimson Accent</option>
                            <option value="cream">Soft Cream</option>
                          </select>
                        </div>
                      </div>
                      <div className="roacs-admin-field">
                        <label className="roacs-admin-label">Description</label>
                        <input
                          type="text"
                          dir={dir}
                          value={block.description ?? ""}
                          onChange={(e) =>
                            updateBlock(idx, { ...block, description: e.target.value })
                          }
                          className="roacs-admin-input"
                        />
                      </div>
                      <div className="roacs-admin-grid-2">
                        <div className="roacs-admin-field">
                          <label className="roacs-admin-label">Button Text</label>
                          <input
                            type="text"
                            dir={dir}
                            value={block.buttonText}
                            onChange={(e) =>
                              updateBlock(idx, { ...block, buttonText: e.target.value })
                            }
                            className="roacs-admin-input"
                          />
                        </div>
                        <div className="roacs-admin-field">
                          <label className="roacs-admin-label">Button Link</label>
                          <input
                            type="text"
                            dir="ltr"
                            value={block.buttonHref}
                            onChange={(e) =>
                              updateBlock(idx, { ...block, buttonHref: e.target.value })
                            }
                            placeholder="/contact"
                            className="roacs-admin-input"
                          />
                        </div>
                      </div>
                    </>
                  ) : null}

                  {block.type === "buttons" ? (
                    <>
                      <div className="roacs-admin-field">
                        <label className="roacs-admin-label">Alignment</label>
                        <select
                          value={block.align ?? "left"}
                          onChange={(e) =>
                            updateBlock(idx, {
                              ...block,
                              align: e.target.value === "center" ? "center" : "left",
                            })
                          }
                          className="roacs-admin-select"
                          style={{ maxWidth: 200 }}
                        >
                          <option value="left">Align Start</option>
                          <option value="center">Align Center</option>
                        </select>
                      </div>
                      {block.items.map((btn, bIdx) => (
                        <div
                          key={bIdx}
                          style={{
                            display: "grid",
                            gridTemplateColumns: "1fr 1fr 120px auto",
                            gap: 8,
                            alignItems: "center",
                          }}
                        >
                          <input
                            type="text"
                            dir={dir}
                            value={btn.label}
                            onChange={(e) => {
                              const items = block.items.map((x, j) =>
                                j === bIdx ? { ...x, label: e.target.value } : x
                              );
                              updateBlock(idx, { ...block, items });
                            }}
                            placeholder="Button text"
                            className="roacs-admin-input"
                          />
                          <input
                            type="text"
                            dir="ltr"
                            value={btn.href}
                            onChange={(e) => {
                              const items = block.items.map((x, j) =>
                                j === bIdx ? { ...x, href: e.target.value } : x
                              );
                              updateBlock(idx, { ...block, items });
                            }}
                            placeholder="/contact"
                            className="roacs-admin-input"
                          />
                          <select
                            value={btn.variant ?? "primary"}
                            onChange={(e) => {
                              const items = block.items.map((x, j) =>
                                j === bIdx
                                  ? {
                                      ...x,
                                      variant: (e.target.value === "secondary"
                                        ? "secondary"
                                        : "primary") as "primary" | "secondary",
                                    }
                                  : x
                              );
                              updateBlock(idx, { ...block, items });
                            }}
                            className="roacs-admin-select"
                          >
                            <option value="primary">Primary</option>
                            <option value="secondary">Outline</option>
                          </select>
                          <button
                            type="button"
                            onClick={() => {
                              const items = block.items.filter((_, j) => j !== bIdx);
                              updateBlock(idx, {
                                ...block,
                                items:
                                  items.length > 0
                                    ? items
                                    : [{ label: "", href: "/contact", variant: "primary" }],
                              });
                            }}
                            className="roacs-admin-btn roacs-admin-btn-danger roacs-admin-btn-sm"
                          >
                            <Trash2 style={{ width: 12, height: 12 }} />
                          </button>
                        </div>
                      ))}
                      <button
                        type="button"
                        onClick={() =>
                          updateBlock(idx, {
                            ...block,
                            items: [
                              ...block.items,
                              { label: "", href: "/contact", variant: "secondary" },
                            ],
                          })
                        }
                        className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm"
                        style={{ alignSelf: "flex-start" }}
                      >
                        <Plus style={{ width: 13, height: 13 }} />
                        Add Button
                      </button>
                    </>
                  ) : null}

                  {block.type === "divider" ? (
                    <div style={{ padding: "8px 0" }}>
                      <hr
                        style={{
                          border: "none",
                          borderTop: "1px solid rgba(16, 29, 53, 0.2)",
                        }}
                      />
                    </div>
                  ) : null}
                </div>
              );
            })}

            {/* WordPress-style Add Block Palette (15 Blocks) */}
            <div
              style={{
                border: "1px dashed #cbd5e1",
                background: "#faf9f6",
                padding: 14,
              }}
            >
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: "#64748b",
                  marginBottom: 10,
                }}
              >
                + Add Content Block
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                <button type="button" onClick={() => addBlock("section")} className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm">
                  <FileText style={{ width: 13, height: 13 }} /> Heading &amp; Text
                </button>
                <button type="button" onClick={() => addBlock("image")} className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm">
                  <ImageIcon style={{ width: 13, height: 13 }} /> Image
                </button>
                <button type="button" onClick={() => addBlock("gallery")} className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm">
                  <Images style={{ width: 13, height: 13 }} /> Gallery
                </button>
                <button type="button" onClick={() => addBlock("video")} className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm">
                  <Video style={{ width: 13, height: 13 }} /> Video
                </button>
                <button type="button" onClick={() => addBlock("split")} className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm">
                  <Columns2 style={{ width: 13, height: 13 }} /> 2-Col Image + Text
                </button>
                <button type="button" onClick={() => addBlock("columns")} className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm">
                  <Columns2 style={{ width: 13, height: 13 }} /> 2-Col Text
                </button>
                <button type="button" onClick={() => addBlock("checklist")} className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm">
                  <CheckSquare style={{ width: 13, height: 13 }} /> Checklist
                </button>
                <button type="button" onClick={() => addBlock("table")} className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm">
                  <Table2 style={{ width: 13, height: 13 }} /> Table
                </button>
                <button type="button" onClick={() => addBlock("accordion")} className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm">
                  <ChevronDown style={{ width: 13, height: 13 }} /> FAQ / Accordion
                </button>
                <button type="button" onClick={() => addBlock("callout")} className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm">
                  <Quote style={{ width: 13, height: 13 }} /> Callout / Quote
                </button>
                <button type="button" onClick={() => addBlock("code")} className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm">
                  <Code2 style={{ width: 13, height: 13 }} /> Code Snippet
                </button>
                <button type="button" onClick={() => addBlock("stats")} className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm">
                  <BarChart3 style={{ width: 13, height: 13 }} /> Metrics Grid
                </button>
                <button type="button" onClick={() => addBlock("cta")} className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm">
                  <Megaphone style={{ width: 13, height: 13 }} /> CTA Banner
                </button>
                <button type="button" onClick={() => addBlock("buttons")} className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm">
                  <MousePointerClick style={{ width: 13, height: 13 }} /> Buttons
                </button>
                <button type="button" onClick={() => addBlock("divider")} className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm">
                  <Minus style={{ width: 13, height: 13 }} /> Divider
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT: Key Takeaways + Custom Sidebar Blocks Builder */}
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
                <div key={idx} style={{ display: "flex", alignItems: "center", gap: 6 }}>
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

            <SidebarBlockBuilder
              locale={locale}
              dir={dir}
              blocks={draft.sidebarBlocks}
              onChange={(sidebarBlocks) => update({ ...draft, sidebarBlocks })}
            />
          </div>
        </div>
      )}
    </div>
  );
}
