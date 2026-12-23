"use client";

import React, { useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  BarChart3,
  FileText,
  GripVertical,
  Image as ImageIcon,
  Link2,
  ListTree,
  Loader2,
  Megaphone,
  Plus,
  Trash2,
  Upload,
} from "lucide-react";
import { RichTextEditor } from "@/components/admin/RichTextEditor";
import type { BlogSidebarBlock } from "@/data/blogs";

const SIDEBAR_LABELS: Record<BlogSidebarBlock["type"], string> = {
  toc: "Table of Contents",
  note: "Sidebar Note / Text",
  image: "Image / Banner",
  links: "Links / Resources",
  cta: "CTA Card",
  stats: "Metrics / Highlights",
};

function makeSidebarId(type: string): string {
  return `sb-${type}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 5)}`;
}

function getPreviewUrl(key: string): string {
  if (!key) return "";
  if (key.startsWith("http://") || key.startsWith("https://") || key.startsWith("/")) {
    return key;
  }
  return `/api/media/${key}`;
}

function createEmptySidebarBlock(type: BlogSidebarBlock["type"]): BlogSidebarBlock {
  const id = makeSidebarId(type);
  switch (type) {
    case "toc":
      return { id, type: "toc", title: "In This Article" };
    case "note":
      return { id, type: "note", title: "Quick Note", html: "" };
    case "image":
      return { id, type: "image", image: "", caption: "", linkHref: "" };
    case "links":
      return {
        id,
        type: "links",
        title: "Related Resources",
        items: [{ label: "Contact Engineering", href: "/contact" }],
      };
    case "cta":
      return {
        id,
        type: "cta",
        title: "Need Expert Guidance?",
        description: "Speak directly with our solutions architects.",
        buttonText: "Book a Consultation",
        buttonHref: "/contact",
      };
    case "stats":
      return {
        id,
        type: "stats",
        title: "Key Metrics",
        items: [{ value: "99.9%", label: "Production SLA" }],
      };
  }
}

export function SidebarBlockBuilder({
  locale,
  dir,
  blocks,
  onChange,
}: {
  locale: string;
  dir: "ltr" | "rtl";
  blocks: BlogSidebarBlock[];
  onChange: (next: BlogSidebarBlock[]) => void;
}) {
  const [uploadingId, setUploadingId] = useState<string | null>(null);
  const [dragIdx, setDragIdx] = useState<number | null>(null);
  const [dragOverIdx, setDragOverIdx] = useState<number | null>(null);
  const [armedId, setArmedId] = useState<string | null>(null);

  function updateBlock(index: number, updated: BlogSidebarBlock) {
    onChange(blocks.map((b, i) => (i === index ? updated : b)));
  }

  function moveBlock(from: number, to: number) {
    if (to < 0 || to >= blocks.length || from === to) return;
    const next = [...blocks];
    const [moved] = next.splice(from, 1);
    next.splice(to, 0, moved);
    onChange(next);
  }

  function removeBlock(index: number) {
    onChange(blocks.filter((_, i) => i !== index));
  }

  async function uploadSidebarImage(
    index: number,
    block: Extract<BlogSidebarBlock, { type: "image" }>,
    file: File | undefined
  ) {
    if (!file) return;
    setUploadingId(block.id);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("folder", "blogs");
      const res = await fetch("/api/admin/upload", { method: "POST", body: formData });
      const data = (await res.json()) as { key?: string };
      if (res.ok && data.key) {
        updateBlock(index, { ...block, image: data.key });
      }
    } finally {
      setUploadingId(null);
    }
  }

  return (
    <div style={{ marginTop: 18, paddingTop: 16, borderTop: "1px solid #e2e8f0" }}>
      <div
        style={{
          fontSize: 11,
          fontWeight: 700,
          textTransform: "uppercase",
          letterSpacing: "0.08em",
          color: "#101d35",
          marginBottom: 10,
        }}
      >
        Right Sidebar Blocks
      </div>

      {blocks.length > 0 ? (
        <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 12 }}>
          {blocks.map((block, idx) => {
            const isDrop = dragOverIdx === idx && dragIdx !== idx;
            return (
              <div
                key={block.id}
                draggable={armedId === block.id}
                onDragStart={() => setDragIdx(idx)}
                onDragOver={(e) => {
                  e.preventDefault();
                  if (dragOverIdx !== idx) setDragOverIdx(idx);
                }}
                onDrop={(e) => {
                  e.preventDefault();
                  if (dragIdx !== null && dragIdx !== idx) moveBlock(dragIdx, idx);
                  setDragIdx(null);
                  setDragOverIdx(null);
                  setArmedId(null);
                }}
                onDragEnd={() => {
                  setDragIdx(null);
                  setDragOverIdx(null);
                  setArmedId(null);
                }}
                style={{
                  background: "#ffffff",
                  border: isDrop ? "2px dashed #a81010" : "1px solid #e2e8f0",
                  padding: 12,
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 6,
                    borderBottom: "1px solid #f1f5f9",
                    paddingBottom: 8,
                  }}
                >
                  <div
                    onMouseEnter={() => setArmedId(block.id)}
                    onMouseLeave={() => {
                      if (dragIdx === null) setArmedId(null);
                    }}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 5,
                      cursor: "grab",
                      fontSize: 11,
                      fontWeight: 700,
                      color: "#101d35",
                    }}
                  >
                    <GripVertical style={{ width: 14, height: 14, color: "#94a3b8" }} />
                    {SIDEBAR_LABELS[block.type]}
                  </div>
                  <div style={{ display: "flex", gap: 4 }}>
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => moveBlock(idx, idx - 1)}
                      className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm"
                      style={{ padding: "3px 6px" }}
                      title="Move Up"
                    >
                      <ArrowUp style={{ width: 12, height: 12 }} />
                    </button>
                    <button
                      type="button"
                      disabled={idx === blocks.length - 1}
                      onClick={() => moveBlock(idx, idx + 1)}
                      className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm"
                      style={{ padding: "3px 6px" }}
                      title="Move Down"
                    >
                      <ArrowDown style={{ width: 12, height: 12 }} />
                    </button>
                    <button
                      type="button"
                      onClick={() => removeBlock(idx)}
                      className="roacs-admin-btn roacs-admin-btn-danger roacs-admin-btn-sm"
                      style={{ padding: "3px 6px" }}
                      title="Remove Sidebar Block"
                    >
                      <Trash2 style={{ width: 12, height: 12 }} />
                    </button>
                  </div>
                </div>

                {block.type === "toc" ? (
                  <div className="roacs-admin-field">
                    <label className="roacs-admin-label">Heading</label>
                    <input
                      type="text"
                      dir={dir}
                      value={block.title}
                      onChange={(e) =>
                        updateBlock(idx, { ...block, title: e.target.value })
                      }
                      placeholder="In This Article"
                      className="roacs-admin-input"
                    />
                    <span style={{ fontSize: 11, color: "#64748b" }}>
                      Auto-lists all article headings as jump links.
                    </span>
                  </div>
                ) : null}

                {block.type === "note" ? (
                  <>
                    <input
                      type="text"
                      dir={dir}
                      value={block.title ?? ""}
                      onChange={(e) =>
                        updateBlock(idx, { ...block, title: e.target.value })
                      }
                      placeholder="Sidebar heading..."
                      className="roacs-admin-input"
                    />
                    <RichTextEditor
                      key={`sb-${locale}-${block.id}`}
                      value={block.html}
                      dir={dir}
                      placeholder="Write sidebar content..."
                      onChange={(html) => updateBlock(idx, { ...block, html })}
                    />
                  </>
                ) : null}

                {block.type === "image" ? (
                  <>
                    <label className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm">
                      {uploadingId === block.id ? (
                        <Loader2
                          className="roacs-admin-spin"
                          style={{ width: 12, height: 12 }}
                        />
                      ) : (
                        <Upload style={{ width: 12, height: 12 }} />
                      )}
                      {uploadingId === block.id ? "Uploading..." : "Upload Banner"}
                      <input
                        type="file"
                        accept="image/*"
                        style={{ display: "none" }}
                        onChange={(e) =>
                          uploadSidebarImage(idx, block, e.target.files?.[0])
                        }
                      />
                    </label>
                    {block.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={getPreviewUrl(block.image)}
                        alt={block.caption || "Sidebar banner"}
                        style={{ width: "100%", height: 110, objectFit: "cover" }}
                      />
                    ) : null}
                    <input
                      type="text"
                      dir={dir}
                      value={block.caption ?? ""}
                      onChange={(e) =>
                        updateBlock(idx, { ...block, caption: e.target.value })
                      }
                      placeholder="Caption (optional)"
                      className="roacs-admin-input"
                    />
                    <input
                      type="text"
                      dir="ltr"
                      value={block.linkHref ?? ""}
                      onChange={(e) =>
                        updateBlock(idx, { ...block, linkHref: e.target.value })
                      }
                      placeholder="Click URL (optional, e.g. /contact)"
                      className="roacs-admin-input"
                    />
                  </>
                ) : null}

                {block.type === "links" ? (
                  <>
                    <input
                      type="text"
                      dir={dir}
                      value={block.title}
                      onChange={(e) =>
                        updateBlock(idx, { ...block, title: e.target.value })
                      }
                      placeholder="Links title..."
                      className="roacs-admin-input"
                    />
                    {block.items.map((item, lIdx) => (
                      <div key={lIdx} style={{ display: "flex", gap: 4 }}>
                        <input
                          type="text"
                          dir={dir}
                          value={item.label}
                          onChange={(e) => {
                            const nextItems = block.items.map((x, j) =>
                              j === lIdx ? { ...x, label: e.target.value } : x
                            );
                            updateBlock(idx, { ...block, items: nextItems });
                          }}
                          placeholder="Label"
                          className="roacs-admin-input"
                        />
                        <input
                          type="text"
                          dir="ltr"
                          value={item.href}
                          onChange={(e) => {
                            const nextItems = block.items.map((x, j) =>
                              j === lIdx ? { ...x, href: e.target.value } : x
                            );
                            updateBlock(idx, { ...block, items: nextItems });
                          }}
                          placeholder="/url"
                          className="roacs-admin-input"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const nextItems = block.items.filter((_, j) => j !== lIdx);
                            updateBlock(idx, {
                              ...block,
                              items:
                                nextItems.length > 0
                                  ? nextItems
                                  : [{ label: "", href: "" }],
                            });
                          }}
                          className="roacs-admin-btn roacs-admin-btn-danger roacs-admin-btn-sm"
                          style={{ padding: "4px 6px" }}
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
                          items: [...block.items, { label: "", href: "" }],
                        })
                      }
                      className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm"
                    >
                      <Plus style={{ width: 12, height: 12 }} />
                      Add Link
                    </button>
                  </>
                ) : null}

                {block.type === "cta" ? (
                  <>
                    <input
                      type="text"
                      dir={dir}
                      value={block.title}
                      onChange={(e) =>
                        updateBlock(idx, { ...block, title: e.target.value })
                      }
                      placeholder="CTA heading"
                      className="roacs-admin-input"
                    />
                    <textarea
                      rows={2}
                      dir={dir}
                      value={block.description ?? ""}
                      onChange={(e) =>
                        updateBlock(idx, { ...block, description: e.target.value })
                      }
                      placeholder="Short description..."
                      className="roacs-admin-textarea"
                    />
                    <input
                      type="text"
                      dir={dir}
                      value={block.buttonText}
                      onChange={(e) =>
                        updateBlock(idx, { ...block, buttonText: e.target.value })
                      }
                      placeholder="Button label"
                      className="roacs-admin-input"
                    />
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
                  </>
                ) : null}

                {block.type === "stats" ? (
                  <>
                    <input
                      type="text"
                      dir={dir}
                      value={block.title ?? ""}
                      onChange={(e) =>
                        updateBlock(idx, { ...block, title: e.target.value })
                      }
                      placeholder="Metrics heading..."
                      className="roacs-admin-input"
                    />
                    {block.items.map((st, sIdx) => (
                      <div key={sIdx} style={{ display: "flex", gap: 4 }}>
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
                          placeholder="99.9%"
                          className="roacs-admin-input"
                          style={{ width: 78 }}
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
                          placeholder="Label"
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
                          style={{ padding: "4px 6px" }}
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
                          items: [...block.items, { value: "", label: "" }],
                        })
                      }
                      className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm"
                    >
                      <Plus style={{ width: 12, height: 12 }} />
                      Add Stat
                    </button>
                  </>
                ) : null}
              </div>
            );
          })}
        </div>
      ) : null}

      <div
        style={{
          fontSize: 10,
          fontWeight: 700,
          textTransform: "uppercase",
          letterSpacing: "0.08em",
          color: "#64748b",
          marginBottom: 8,
        }}
      >
        + Add Sidebar Block
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
        <button
          type="button"
          onClick={() => onChange([...blocks, createEmptySidebarBlock("toc")])}
          className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm"
        >
          <ListTree style={{ width: 12, height: 12 }} />
          TOC
        </button>
        <button
          type="button"
          onClick={() => onChange([...blocks, createEmptySidebarBlock("note")])}
          className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm"
        >
          <FileText style={{ width: 12, height: 12 }} />
          Note
        </button>
        <button
          type="button"
          onClick={() => onChange([...blocks, createEmptySidebarBlock("image")])}
          className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm"
        >
          <ImageIcon style={{ width: 12, height: 12 }} />
          Image
        </button>
        <button
          type="button"
          onClick={() => onChange([...blocks, createEmptySidebarBlock("links")])}
          className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm"
        >
          <Link2 style={{ width: 12, height: 12 }} />
          Links
        </button>
        <button
          type="button"
          onClick={() => onChange([...blocks, createEmptySidebarBlock("cta")])}
          className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm"
        >
          <Megaphone style={{ width: 12, height: 12 }} />
          CTA Card
        </button>
        <button
          type="button"
          onClick={() => onChange([...blocks, createEmptySidebarBlock("stats")])}
          className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm"
        >
          <BarChart3 style={{ width: 12, height: 12 }} />
          Metrics
        </button>
      </div>
    </div>
  );
}
