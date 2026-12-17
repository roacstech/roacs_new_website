"use client";

import { useState } from "react";
import { Container } from "@/components/common/Container";
import { Sparkles, ShieldCheck, Users, BadgeCheck, Check, Plus } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { ABOUT_PAGE_TRANSLATIONS } from "@/lib/translations/aboutPage";
import "./core-values.css";

const VALUE_ICONS = [Sparkles, ShieldCheck, Users, BadgeCheck];

export function CoreValuesShowcase() {
  const { locale } = useLanguage();
  const cv = ABOUT_PAGE_TRANSLATIONS[locale].coreValues;
  const [active, setActive] = useState(0);

  return (
    <section className="ab-sec ab-paper" aria-labelledby="core-values-title">
      <Container wide>
        <div className="ab-pad">
          <p className="ab-kicker">{cv.kicker}</p>
          <h2 id="core-values-title" className="ab-h2" style={{ maxWidth: "20ch" }}>
            {cv.heading}
          </h2>
          <p className="ab-body" style={{ marginTop: "1.25rem" }}>
            {cv.subtitle}
          </p>

          <div className="cv-row">
            {cv.items.map((v, i) => {
              const open = i === active;
              const Icon = VALUE_ICONS[i] ?? Sparkles;
              return (
                <article className={`cv-panel${open ? " is-open" : ""}`} key={v.title}>
                  <button
                    className="cv-trig"
                    id={`cv-trig-${i}`}
                    aria-expanded={open}
                    aria-controls={`cv-body-${i}`}
                    onClick={() => setActive(i)}
                  >
                    <span className="cv-n">0{i + 1}</span>
                    <span className="cv-vt">{v.title}</span>
                    <span className="cv-plus" aria-hidden>
                      <Plus size={18} />
                    </span>
                  </button>

                  {open && (
                    <div className="cv-body" id={`cv-body-${i}`} role="region" aria-labelledby={`cv-trig-${i}`}>
                      <div>
                        <span className="cv-big" aria-hidden>0{i + 1}</span>
                        <h3 className="cv-title">{v.title}</h3>
                        <p className="cv-sub">{v.subtitle}</p>
                        <p className="cv-text">{v.text}</p>
                      </div>

                      <div className="cv-side">
                        <div className="cv-icon" aria-hidden>
                          <Icon size={30} strokeWidth={1.6} />
                        </div>
                        <ul className="cv-list">
                          {v.points.map((p) => (
                            <li key={p}>
                              <Check size={17} aria-hidden /> {p}
                            </li>
                          ))}
                        </ul>
                        <span className="cv-badge">
                          <i /> {v.badge}
                        </span>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
