"use client";

import React, { useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Pencil, Plus, Search, Trash2 } from "lucide-react";
import type { ContentStatus, ContentType } from "@/lib/content/types";

export interface AdminContentRow {
  id: string;
  type: ContentType;
  slug: string;
  status: ContentStatus;
  category: string;
  title: string;
  cover_image_key: string | null;
  published_at: string | null;
  updated_at: string;
  locales: string[];
}

const emptySubscribe = () => () => {};

function useIsClient() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

function PublishedDateCell({
  updatedIso,
  publishedIso,
}: {
  updatedIso: string | null;
  publishedIso: string | null;
}) {
  const isClient = useIsClient();
  const primaryIso = updatedIso || publishedIso;
  if (!primaryIso) {
    return <span className="roacs-admin-date-empty">—</span>;
  }

  const parsed = new Date(primaryIso);
  if (Number.isNaN(parsed.getTime())) {
    return <span className="roacs-admin-date-empty">—</span>;
  }

  if (!isClient) {
    return (
      <div className="roacs-admin-date-cell">
        <span className="roacs-admin-date-top">&nbsp;</span>
        <span className="roacs-admin-date-time">&nbsp;</span>
      </div>
    );
  }

  const formatDate = (d: Date) =>
    d.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  const formatTime = (d: Date) =>
    d.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });

  const dateStr = formatDate(parsed);
  const timeStr = formatTime(parsed);
  const pubDate = publishedIso ? new Date(publishedIso) : null;
  const tooltip =
    pubDate && !Number.isNaN(pubDate.getTime())
      ? `Updated: ${dateStr} ${timeStr} | Published: ${formatDate(pubDate)} ${formatTime(pubDate)}`
      : `Updated: ${dateStr} ${timeStr}`;

  return (
    <div className="roacs-admin-date-cell" title={tooltip}>
      <span className="roacs-admin-date-top">{dateStr}</span>
      <span className="roacs-admin-date-time">{timeStr}</span>
    </div>
  );
}

function getPreviewUrl(key: string | null): string {
  if (!key) return "";
  if (key.startsWith("http://") || key.startsWith("https://") || key.startsWith("/")) {
    return key;
  }
  return `/api/media/${key}`;
}

const BADGE_CLASS: Record<ContentStatus, string> = {
  PUBLISHED: "roacs-admin-badge roacs-admin-badge-published",
  DRAFT: "roacs-admin-badge roacs-admin-badge-draft",
  ARCHIVED: "roacs-admin-badge roacs-admin-badge-archived",
};

export function ContentListClient({
  heading,
  subtitle,
  typeFilter,
  initialItems,
}: {
  heading: string;
  subtitle: string;
  typeFilter?: ContentType;
  initialItems: AdminContentRow[];
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const justSaved = searchParams.get("saved") === "1";
  const [items, setItems] = useState(initialItems);
  const [search, setSearch] = useState("");
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.slug.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    );
  }, [items, search]);

  async function handleDelete(item: AdminContentRow) {
    const ok = window.confirm(`Delete "${item.title}"? This cannot be undone.`);
    if (!ok) return;

    setDeletingId(item.id);
    try {
      const res = await fetch(`/api/admin/content/${item.id}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        const data = (await res.json()) as { error?: string };
        alert(data.error ?? "Failed to delete item.");
        return;
      }
      setItems((prev) => prev.filter((x) => x.id !== item.id));
      router.refresh();
    } finally {
      setDeletingId(null);
    }
  }

  const createHref =
    typeFilter === "BLOG"
      ? "/admin/puck-test?new=1"
      : typeFilter
        ? `/admin/new?type=${typeFilter}`
        : "/admin/new";

  return (
    <div>
      <div className="roacs-admin-header-row">
        <div>
          <h1 className="roacs-admin-page-title">{heading}</h1>
          <p className="roacs-admin-page-subtitle">{subtitle}</p>
        </div>

        <Link
          href={createHref}
          className="roacs-admin-btn roacs-admin-btn-primary"
        >
          <Plus style={{ width: 16, height: 16 }} />
          Add New
        </Link>
      </div>

      {justSaved ? (
        <div
          className="roacs-admin-alert roacs-admin-alert-success"
          style={{ marginBottom: 16 }}
        >
          Saved successfully!
        </div>
      ) : null}

      <div className="roacs-admin-search-bar">
        <div className="roacs-admin-input-wrap">
          <Search className="roacs-admin-input-icon" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search title, slug, or category..."
            className="roacs-admin-input with-icon"
          />
        </div>
      </div>

      <div className="roacs-admin-card">
        <div className="roacs-admin-table-wrap">
          <table className="roacs-admin-table">
            <colgroup>
              <col className="roacs-col-item" />
              <col className="roacs-col-category" />
              <col className="roacs-col-published" />
              <col className="roacs-col-status" />
              <col className="roacs-col-languages" />
              <col className="roacs-col-actions" />
            </colgroup>
            <thead>
              <tr>
                <th>Item</th>
                <th>Category</th>
                <th>Last Updated</th>
                <th>Status</th>
                <th>Languages</th>
                <th style={{ textAlign: "right" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    style={{
                      textAlign: "center",
                      padding: "40px 16px",
                      color: "#64748b",
                    }}
                  >
                    No content items found.
                  </td>
                </tr>
              ) : (
                filtered.map((item) => {
                  const imgUrl = getPreviewUrl(item.cover_image_key);
                  return (
                    <tr key={item.id}>
                      <td className="roacs-td-item" data-label="Item">
                        <div className="roacs-admin-item-cell">
                          {imgUrl ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={imgUrl}
                              alt={item.title}
                              className="roacs-admin-thumb"
                            />
                          ) : (
                            <div className="roacs-admin-thumb-empty">NO IMG</div>
                          )}
                          <div className="roacs-admin-item-text">
                            <div
                              className="roacs-admin-item-title"
                              title={item.title}
                            >
                              {item.title}
                            </div>
                            <div
                              className="roacs-admin-item-slug"
                              title={`/${item.slug}`}
                            >
                              /{item.slug}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="roacs-admin-category-cell" data-label="Category">
                        <span>{item.category || "—"}</span>
                      </td>
                      <td data-label="Last Updated">
                        <PublishedDateCell
                          updatedIso={item.updated_at}
                          publishedIso={item.published_at}
                        />
                      </td>
                      <td data-label="Status">
                        <span className={BADGE_CLASS[item.status]}>
                          {item.status}
                        </span>
                      </td>
                      <td data-label="Languages">
                        <div className="roacs-admin-lang-pills">
                          {(["en", "fr", "es", "ar"] as const).map((loc) => (
                            <span
                              key={loc}
                              className={`roacs-admin-lang-pill ${
                                item.locales?.includes(loc) ? "has" : ""
                              }`}
                            >
                              {loc}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="roacs-td-actions" data-label="Actions" style={{ textAlign: "right" }}>
                        <div className="roacs-admin-actions">
                          <Link
                            href={`/admin/edit/${item.id}`}
                            className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm"
                          >
                            <Pencil style={{ width: 13, height: 13 }} />
                            Edit
                          </Link>
                          <button
                            type="button"
                            disabled={deletingId === item.id}
                            onClick={() => handleDelete(item)}
                            className="roacs-admin-btn roacs-admin-btn-danger roacs-admin-btn-sm"
                          >
                            <Trash2 style={{ width: 13, height: 13 }} />
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
