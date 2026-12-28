"use client";

import React, { useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  Search,
} from "lucide-react";
import type { ContentType } from "@/lib/content/types";
import type { AdminContentRow } from "@/lib/admin/queries";
import { AdminCategoryIcon } from "@/components/admin/AdminIcons3D";

export type { AdminContentRow };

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
      <span className="roacs-admin-date-inline" aria-hidden="true">
        &nbsp;
      </span>
    );
  }

  const dateStr = parsed.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
  const timeStr = parsed.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
  const pubDate = publishedIso ? new Date(publishedIso) : null;
  const tooltip =
    pubDate && !Number.isNaN(pubDate.getTime())
      ? `Updated: ${dateStr}, ${timeStr} | Published: ${pubDate.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })}`
      : `Updated: ${dateStr}, ${timeStr}`;

  return (
    <span className="roacs-admin-date-inline" title={tooltip}>
      {dateStr}, {timeStr}
    </span>
  );
}

function getPreviewUrl(key: string | null): string {
  if (!key) return "";
  if (
    key.startsWith("http://") ||
    key.startsWith("https://") ||
    key.startsWith("/")
  ) {
    return key;
  }
  return `/api/media/${key}`;
}

function AdminContentThumb({
  src,
  alt,
  type,
}: {
  src: string;
  alt: string;
  type: ContentType;
}) {
  const [failed, setFailed] = useState(false);

  if (src && !failed) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={alt}
        className="roacs-admin-thumb"
        onError={() => setFailed(true)}
      />
    );
  }

  return (
    <div className="roacs-admin-thumb-fallback" aria-hidden="true">
      <AdminCategoryIcon type={type} size={22} />
    </div>
  );
}

function getPublicPath(type: ContentType, slug: string): string {
  switch (type) {
    case "BLOG":
      return `/blog/${slug}`;
    case "INSIGHT":
      return `/insights/${slug}`;
    case "CASE_STUDY":
      return `/case-studies/${slug}`;
    case "WHITEPAPER":
      return `/whitepapers/${slug}`;
  }
}

const TYPE_TABS: { key: "ALL" | ContentType; label: string }[] = [
  { key: "ALL", label: "All" },
  { key: "BLOG", label: "Blogs" },
  { key: "INSIGHT", label: "Insights" },
  { key: "CASE_STUDY", label: "Case Studies" },
  { key: "WHITEPAPER", label: "Whitepapers" },
];

export function ContentListClient({
  heading,
  subtitle,
  typeFilter,
  initialItems,
  viewsByPath,
  viewsDays,
  externalSearch,
  hideSearch = false,
  hidePageHeader = false,
  pageSize = 10,
}: {
  heading: string;
  subtitle: string;
  typeFilter?: ContentType;
  initialItems: AdminContentRow[];
  viewsByPath?: Record<string, number>;
  viewsDays?: number;
  externalSearch?: string;
  hideSearch?: boolean;
  hidePageHeader?: boolean;
  pageSize?: number;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const justSaved = searchParams.get("saved") === "1";

  const [items, setItems] = useState(initialItems);
  const [localSearch, setLocalSearch] = useState("");
  const [activeTab, setActiveTab] = useState<"ALL" | ContentType>(
    typeFilter ?? "ALL"
  );
  const [page, setPage] = useState(1);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const effectiveSearch =
    externalSearch !== undefined ? externalSearch : localSearch;

  const filtered = useMemo(() => {
    const q = effectiveSearch.trim().toLowerCase();
    return items.filter((item) => {
      if (activeTab !== "ALL" && item.type !== activeTab) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.slug.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [items, effectiveSearch, activeTab]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const startIdx = (safePage - 1) * pageSize;
  const pagedItems = filtered.slice(startIdx, startIdx + pageSize);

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
      : typeFilter === "INSIGHT"
        ? "/admin/insights/editor?new=1"
        : typeFilter === "CASE_STUDY"
          ? "/admin/case-studies/editor?new=1"
          : typeFilter === "WHITEPAPER"
            ? "/admin/whitepapers/editor?new=1"
            : "/admin/puck-test?new=1";

  return (
    <div>
      {!hidePageHeader ? (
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
      ) : null}

      {justSaved ? (
        <div
          className="roacs-admin-alert roacs-admin-alert-success"
          style={{ marginBottom: 16 }}
        >
          Saved successfully!
        </div>
      ) : null}

      <div className="roacs-admin-card">
        <div className="roacs-content-toolbar">
          <div>
            <div
              className="roacs-admin-heading-3d"
              style={{ fontSize: 15, fontWeight: 700, color: "#101d35" }}
            >
              {heading}
            </div>
            <div style={{ fontSize: 12, color: "#64748b", marginTop: 2 }}>
              {hidePageHeader
                ? `Showing ${filtered.length === 0 ? 0 : `${startIdx + 1}–${Math.min(startIdx + pagedItems.length, filtered.length)}`} of ${filtered.length} items · Page ${safePage} of ${totalPages}`
                : subtitle}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: 10,
            }}
          >
            {!typeFilter ? (
              <div className="roacs-filter-pills" role="tablist">
                {TYPE_TABS.map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab.key}
                    onClick={() => {
                      setActiveTab(tab.key);
                      setPage(1);
                    }}
                    className={`roacs-filter-pill ${
                      activeTab === tab.key ? "active" : ""
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            ) : null}

            {!hideSearch && externalSearch === undefined ? (
              <div className="roacs-admin-search-bar" style={{ maxWidth: 260 }}>
                <div className="roacs-admin-input-wrap">
                  <Search className="roacs-admin-input-icon" />
                  <input
                    type="text"
                    value={localSearch}
                    onChange={(e) => {
                      setLocalSearch(e.target.value);
                      setPage(1);
                    }}
                    placeholder="Search title, slug..."
                    className="roacs-admin-input with-icon"
                  />
                </div>
              </div>
            ) : null}
          </div>
        </div>

        <div className="roacs-admin-table-wrap">
          <table className="roacs-admin-table">
            <colgroup>
              <col className="roacs-col-item" />
              <col className="roacs-col-category" />
              <col className="roacs-col-published" />
              <col className="roacs-col-views" />
              <col className="roacs-col-seo" />
              <col className="roacs-col-status" />
              <col className="roacs-col-languages" />
              <col className="roacs-col-actions" />
            </colgroup>
            <thead>
              <tr>
                <th>Item / Slug</th>
                <th>Category</th>
                <th>Last Updated</th>
                <th>{viewsDays ? `Views (${viewsDays}d)` : "Views"}</th>
                <th>SEO Score</th>
                <th>Status</th>
                <th>Languages</th>
                <th style={{ textAlign: "right" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {pagedItems.length === 0 ? (
                <tr>
                  <td
                    colSpan={8}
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
                pagedItems.map((item) => {
                  const imgUrl = getPreviewUrl(item.cover_image_key);
                  const publicPath = getPublicPath(item.type, item.slug);
                  const views = viewsByPath?.[publicPath];
                  const scoreTitle =
                    item.seoIssues.length > 0
                      ? item.seoIssues.join(" · ")
                      : "All SEO checks passed";
                  const missingLangs = (["en", "fr", "es", "ar"] as const).filter(
                    (loc) => !item.locales?.includes(loc)
                  );
                  const langTitle =
                    missingLangs.length === 0
                      ? "All 4 languages translated (EN, FR, ES, AR)"
                      : `Missing translation: ${missingLangs.map((l) => l.toUpperCase()).join(", ")}`;

                  return (
                    <tr key={item.id}>
                      <td className="roacs-td-item" data-label="Item">
                        <div className="roacs-admin-item-cell">
                          <AdminContentThumb
                            key={imgUrl || item.id}
                            src={imgUrl}
                            alt={item.title}
                            type={item.type}
                          />
                          <div className="roacs-admin-item-text">
                            <div
                              className="roacs-admin-item-title"
                              title={item.title}
                            >
                              {item.title}
                            </div>
                            <div
                              className="roacs-admin-item-slug"
                              title={publicPath}
                            >
                              /{item.slug}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td data-label="Category">
                        {item.category ? (
                          <span
                            className="roacs-table-text-plain"
                            title={item.category}
                          >
                            {item.category}
                          </span>
                        ) : (
                          <span style={{ color: "#94a3b8" }}>—</span>
                        )}
                      </td>
                      <td data-label="Last Updated">
                        <PublishedDateCell
                          updatedIso={item.updated_at}
                          publishedIso={item.published_at}
                        />
                      </td>
                      <td data-label={viewsDays ? `Views (${viewsDays}d)` : "Views"}>
                        <span className="roacs-table-text-plain">
                          {typeof views === "number"
                            ? views.toLocaleString("en-US")
                            : "—"}
                        </span>
                      </td>
                      <td data-label="SEO Score">
                        <span
                          className="roacs-table-text-score"
                          title={scoreTitle}
                        >
                          {item.seoScore}/100
                        </span>
                      </td>
                      <td data-label="Status">
                        <span className="roacs-table-text-status">
                          {item.status === "PUBLISHED"
                            ? "Published"
                            : item.status === "DRAFT"
                              ? "Draft"
                              : "Archived"}
                        </span>
                      </td>
                      <td data-label="Languages">
                        <div className="roacs-admin-lang-pills" title={langTitle}>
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
                      <td
                        className="roacs-td-actions"
                        data-label="Actions"
                        style={{ textAlign: "right" }}
                      >
                        <div className="roacs-admin-actions">
                          <Link
                            href={`/admin/edit/${item.id}`}
                            className="roacs-admin-keycap roacs-admin-keycap-edit"
                            title={`Edit ${item.title}`}
                          >
                            Edit
                          </Link>
                          <button
                            type="button"
                            disabled={deletingId === item.id}
                            onClick={() => handleDelete(item)}
                            className="roacs-admin-keycap roacs-admin-keycap-delete"
                            title={`Delete ${item.title}`}
                          >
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

        <div className="roacs-table-footer">
          <span>
            Showing{" "}
            {filtered.length === 0
              ? 0
              : `${startIdx + 1}–${Math.min(startIdx + pagedItems.length, filtered.length)}`}{" "}
            of {filtered.length} items · Page {safePage} of {totalPages}
          </span>

          {totalPages > 1 ? (
            <div className="roacs-pagination">
              <button
                type="button"
                className="roacs-page-btn"
                disabled={safePage <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              >
                <span style={{ display: "inline-flex", alignItems: "center", gap: 3 }}>
                  <ChevronLeft style={{ width: 13, height: 13 }} />
                  Previous
                </span>
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1)
                .slice(Math.max(0, safePage - 3), Math.min(totalPages, safePage + 2))
                .map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPage(p)}
                    className={`roacs-page-btn ${safePage === p ? "active" : ""}`}
                  >
                    {p}
                  </button>
                ))}

              <button
                type="button"
                className="roacs-page-btn"
                disabled={safePage >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              >
                <span style={{ display: "inline-flex", alignItems: "center", gap: 3 }}>
                  Next
                  <ChevronRight style={{ width: 13, height: 13 }} />
                </span>
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
