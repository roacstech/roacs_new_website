"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckSquare, Printer } from "lucide-react";
import type { DbWhitepaperItem } from "@/lib/content/whitepapers";
import { useLanguage } from "@/lib/i18n";
import { WHITEPAPERS_PAGE_TRANSLATIONS } from "@/lib/translations/whitepapersPage";
import "./WhitepaperReader.css";

interface WhitepaperReaderProps {
  paper: DbWhitepaperItem;
  nextPaper: DbWhitepaperItem;
}

export function WhitepaperReader({ paper, nextPaper }: WhitepaperReaderProps) {
  const { locale, isRTL } = useLanguage();
  const t = WHITEPAPERS_PAGE_TRANSLATIONS[locale];
  const localizePaper = (wp: DbWhitepaperItem) => {
    const dbLoc = wp.translations?.[locale];
    const staticLoc = t.items[wp.slug];
    return {
      ...wp,
      ...(staticLoc ?? {}),
      ...(locale === "en" && wp.translations
        ? {
            category: wp.category,
            title: wp.title,
            subtitle: wp.subtitle,
            pages: wp.pages,
            readTime: wp.readTime,
            edition: wp.edition,
            abstract: wp.abstract,
            audience: wp.audience,
            highlights: wp.highlights,
            chapters: wp.chapters,
          }
        : {}),
      ...(dbLoc ?? {}),
    };
  };
  const localizedPaper = localizePaper(paper);
  const localizedNext = localizePaper(nextPaper);

  return (
    <article className="wpr-page">
      <div className="wpr-wrap">
        <header className="wpr-header">
          <div className="wpr-top-actions">
            <Link href="/whitepapers" className="wpr-back">
              {isRTL ? <ArrowRight size={15} aria-hidden="true" /> : <ArrowLeft size={15} aria-hidden="true" />}
              <span>{t.reader.backToAll}</span>
            </Link>

            <button
              type="button"
              onClick={() => window.print()}
              className="wpr-print-btn"
            >
              <Printer size={14} aria-hidden="true" />
              <span>{t.reader.printSavePdf}</span>
            </button>
          </div>

          <div className="wpr-meta">
            <span className="wpr-code">{localizedPaper.code}</span>
            <span className="wpr-cat">{localizedPaper.category}</span>
            <span className="wpr-ed">
              {localizedPaper.edition} · {localizedPaper.pages} · {localizedPaper.readTime}
            </span>
          </div>

          <h1 className="wpr-title">{localizedPaper.title}</h1>
          <p className="wpr-subtitle">{localizedPaper.subtitle}</p>
        </header>

        <div className="wpr-highlights">
          {localizedPaper.highlights.map((hl) => (
            <div key={hl.label}>
              <p className="wpr-hl-label">{hl.label}</p>
              <p className="wpr-hl-val">{hl.value}</p>
            </div>
          ))}
        </div>

        <div className="wpr-body">
          <aside className="wpr-toc" aria-label="Contents">
            <p className="wpr-toc-title">{t.reader.chaptersTitle}</p>
            <nav className="wpr-toc-list">
              {localizedPaper.chapters.map((ch) => (
                <a key={ch.num} href={`#wp-ch-${ch.num}`} className="wpr-toc-link">
                  {ch.num}. {ch.title}
                </a>
              ))}
            </nav>

            <p className="wpr-toc-title">{t.reader.audienceTitle}</p>
            <ul className="wpr-audience-list">
              {localizedPaper.audience.map((role) => (
                <li key={role}>— {role}</li>
              ))}
            </ul>
          </aside>

          <div className="wpr-content">
            <div className="wpr-abstract">
              <p className="wpr-abstract-label">{t.reader.executiveAbstract}</p>
              <p>{localizedPaper.abstract}</p>
            </div>

            {localizedPaper.chapters.map((ch) => (
              <section key={ch.num} id={`wp-ch-${ch.num}`} className="wpr-chapter">
                <p className="wpr-ch-num">{t.reader.chapterPrefix} {ch.num}</p>
                <h2 className="wpr-ch-title">{ch.title}</h2>
                <p className="wpr-ch-summary">{ch.summary}</p>

                {ch.paragraphs.map((p, i) => (
                  <p key={i} className="wpr-ch-p">
                    {p}
                  </p>
                ))}

                <ul className="wpr-checklist">
                  {ch.checklist.map((item, idx) => (
                    <li key={idx}>
                      <CheckSquare size={16} className="wpr-check-ico" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>

        <div className="wpr-next">
          <Link href={`/whitepapers/${localizedNext.slug}`} className="wpr-next-link">
            <span className="wpr-next-label">
              <span>{t.reader.nextWhitepaper} ({localizedNext.code})</span>
              {isRTL ? <ArrowLeft size={14} aria-hidden="true" /> : <ArrowRight size={14} aria-hidden="true" />}
            </span>
            <span className="wpr-next-title">{localizedNext.title}</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
