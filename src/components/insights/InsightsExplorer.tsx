"use client";

import { useDeferredValue, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, LayoutGrid, List, Search, X } from "lucide-react";

export type InsightItem = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  category: string;
  date: string;
  tags: string[];
};

type View = "grid" | "list";

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export function InsightsExplorer({ items, topics }: { items: InsightItem[]; topics: string[] }) {
  const [topic, setTopic] = useState<string>("All");
  const [query, setQuery] = useState("");
  const [view, setView] = useState<View>("grid");
  const deferredQuery = useDeferredValue(query);
  const sectionRef = useRef<HTMLElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  /* Topic links in the masthead use #topic-<slug>; pick them up here */
  useEffect(() => {
    const fromHash = () => {
      const h = window.location.hash;
      if (!h.startsWith("#topic-")) return;
      const match = topics.find((t) => `#topic-${slugify(t)}` === h);
      if (match) {
        setTopic(match);
        sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [topics]);

  /* Press "/" anywhere to jump to search */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.key !== "/" || t.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(t.tagName)) return;
      e.preventDefault();
      searchRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const counts = useMemo(() => {
    const c: Record<string, number> = { All: items.length };
    items.forEach((i) => (c[i.category] = (c[i.category] ?? 0) + 1));
    return c;
  }, [items]);

  const results = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    return items.filter((i) => {
      if (topic !== "All" && i.category !== topic) return false;
      if (!q) return true;
      return [i.title, i.excerpt, i.category, ...i.tags].some((f) => f.toLowerCase().includes(q));
    });
  }, [items, topic, deferredQuery]);

  const reset = () => {
    setTopic("All");
    setQuery("");
    if (window.location.hash.startsWith("#topic-")) history.replaceState(null, "", window.location.pathname);
  };

  const pickTopic = (t: string) => {
    setTopic(t);
    history.replaceState(null, "", t === "All" ? window.location.pathname : `#topic-${slugify(t)}`);
  };

  return (
    <section ref={sectionRef} className="in-explore" id="all-insights" aria-labelledby="in-all-title">
      <div className="in-wrap">
        <div className="in-sec-head">
          <h2 id="in-all-title" className="in-sec-title">
            All insights
          </h2>
          <p className="in-count" aria-live="polite">
            {results.length} {results.length === 1 ? "article" : "articles"}
            {topic !== "All" && <> in {topic}</>}
            {deferredQuery.trim() && <> matching &ldquo;{deferredQuery.trim()}&rdquo;</>}
          </p>
        </div>

        {/* Toolbar */}
        <div className="in-toolbar">
          <div className="in-tabs" role="toolbar" aria-label="Filter by topic">
            {["All", ...topics].map((t) => (
              <button
                key={t}
                type="button"
                aria-pressed={topic === t}
                className="in-tab"
                onClick={() => pickTopic(t)}
              >
                {t}
                <span className="in-tab-n">{counts[t] ?? 0}</span>
              </button>
            ))}
          </div>

          <div className="in-tools">
            <label className="in-search">
              <Search size={17} aria-hidden />
              <input
                ref={searchRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search insights"
                aria-label="Search insights"
              />
              {query ? (
                <button type="button" className="in-search-clear" onClick={() => setQuery("")} aria-label="Clear search">
                  <X size={15} />
                </button>
              ) : (
                <kbd aria-hidden>/</kbd>
              )}
            </label>

            <div className="in-view" role="group" aria-label="Layout">
              <button type="button" aria-pressed={view === "grid"} onClick={() => setView("grid")} aria-label="Grid view">
                <LayoutGrid size={17} />
              </button>
              <button type="button" aria-pressed={view === "list"} onClick={() => setView("list")} aria-label="List view">
                <List size={17} />
              </button>
            </div>
          </div>
        </div>

        {/* Results */}
        {results.length === 0 ? (
          <div className="in-empty">
            <p className="in-empty-title">No articles match that search.</p>
            <p>Try a broader term, or browse every topic.</p>
            <button type="button" className="in-btn in-btn-outline" onClick={reset}>
              Show all insights
            </button>
          </div>
        ) : (
          <ul key={`${view}-${topic}`} className={`in-results is-${view}`}>
            {results.map((item, idx) => {
              const wide = view === "grid" && idx === 0 && results.length >= 4;
              return (
                <li
                  key={item.id}
                  className={wide ? "is-wide" : undefined}
                  style={{ "--i": Math.min(idx, 8) } as CSSProperties}
                >
                  <article className="in-card">
                    <div className="in-media in-media-card">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes={
                          view === "list"
                            ? "280px"
                            : wide
                              ? "(max-width: 700px) 100vw, 66vw"
                              : "(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
                        }
                        className="in-img"
                      />
                      <span className="in-card-index" aria-hidden>
                        {String(idx + 1).padStart(2, "0")}
                      </span>

                      {/* Hover reveal (decorative copy; the real excerpt is below for screen readers) */}
                      <div className="in-card-reveal" aria-hidden>
                        <p>{item.excerpt}</p>
                        <span className="in-card-reveal-cta">
                          Read article <ArrowRight size={16} />
                        </span>
                      </div>
                    </div>

                    <div className="in-card-body">
                      <div className="in-card-top">
                        <p className="in-eyebrow">{item.category}</p>
                        <span className="in-card-rule" aria-hidden />
                        <p className="in-date">{item.date}</p>
                      </div>
                      <h3 className="in-card-title">
                        <Link href={`/insights/${item.slug}`} className="in-stretch">
                          {item.title}
                        </Link>
                      </h3>
                      <p className="in-card-excerpt">{item.excerpt}</p>
                      <div className="in-card-foot">
                        <ul className="in-tags" aria-label="Tags">
                          {item.tags.slice(0, 3).map((t) => (
                            <li key={t}>#{t}</li>
                          ))}
                        </ul>
                        <span className="in-card-read" aria-hidden>
                          Read
                          <span className="in-card-read-icon">
                            <ArrowUpRight size={16} />
                          </span>
                        </span>
                      </div>
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}

export default InsightsExplorer;