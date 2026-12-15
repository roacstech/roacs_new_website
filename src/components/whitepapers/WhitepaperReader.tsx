"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckSquare, Printer } from "lucide-react";
import type { WhitepaperItem } from "@/data/whitepapers";
import "./WhitepaperReader.css";

interface WhitepaperReaderProps {
  paper: WhitepaperItem;
  nextPaper: WhitepaperItem;
}

export function WhitepaperReader({ paper, nextPaper }: WhitepaperReaderProps) {
  return (
    <article className="wpr-page">
      <div className="wpr-wrap">
        <header className="wpr-header">
          <div className="wpr-top-actions">
            <Link href="/whitepapers" className="wpr-back">
              <ArrowLeft size={15} aria-hidden="true" />
              <span>All Whitepapers</span>
            </Link>

            <button
              type="button"
              onClick={() => window.print()}
              className="wpr-print-btn"
            >
              <Printer size={14} aria-hidden="true" />
              <span>Print / Save PDF</span>
            </button>
          </div>

          <div className="wpr-meta">
            <span className="wpr-code">{paper.code}</span>
            <span className="wpr-cat">{paper.category}</span>
            <span className="wpr-ed">
              {paper.edition} · {paper.pages} · {paper.readTime}
            </span>
          </div>

          <h1 className="wpr-title">{paper.title}</h1>
          <p className="wpr-subtitle">{paper.subtitle}</p>
        </header>

        <div className="wpr-highlights">
          {paper.highlights.map((hl) => (
            <div key={hl.label}>
              <p className="wpr-hl-label">{hl.label}</p>
              <p className="wpr-hl-val">{hl.value}</p>
            </div>
          ))}
        </div>

        <div className="wpr-body">
          <aside className="wpr-toc" aria-label="Contents">
            <p className="wpr-toc-title">Chapters</p>
            <nav className="wpr-toc-list">
              {paper.chapters.map((ch) => (
                <a key={ch.num} href={`#wp-ch-${ch.num}`} className="wpr-toc-link">
                  {ch.num}. {ch.title}
                </a>
              ))}
            </nav>

            <p className="wpr-toc-title">Intended Audience</p>
            <ul className="wpr-audience-list">
              {paper.audience.map((role) => (
                <li key={role}>— {role}</li>
              ))}
            </ul>
          </aside>

          <div className="wpr-content">
            <div className="wpr-abstract">
              <p className="wpr-abstract-label">Executive Abstract</p>
              <p>{paper.abstract}</p>
            </div>

            {paper.chapters.map((ch) => (
              <section key={ch.num} id={`wp-ch-${ch.num}`} className="wpr-chapter">
                <p className="wpr-ch-num">Chapter {ch.num}</p>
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
          <Link href={`/whitepapers/${nextPaper.slug}`} className="wpr-next-link">
            <span className="wpr-next-label">
              <span>Next Whitepaper ({nextPaper.code})</span>
              <ArrowRight size={14} aria-hidden="true" />
            </span>
            <span className="wpr-next-title">{nextPaper.title}</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
