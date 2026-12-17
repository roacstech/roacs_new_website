"use client";

import React from "react";
import { Container } from "@/components/common/Container";
import { LensWord } from "@/components/about/LensWord";
import { CoreValuesShowcase } from "@/components/about/CoreValuesShowcase";
import { useLanguage } from "@/lib/i18n";
import { ABOUT_PAGE_TRANSLATIONS } from "@/lib/translations/aboutPage";

export function AboutLowerSections() {
  const { locale } = useLanguage();
  const pt = ABOUT_PAGE_TRANSLATIONS[locale];
  const mv = pt.missionVision;
  const cm = pt.commitment;

  return (
    <>
      {/* MISSION & VISION */}
      <section className="ab-mv" aria-label={mv.ariaLabel}>
        <div className="ab-mv-col light">
          <LensWord text={mv.missionWord} fillColor="#0B1020" ringColor="rgba(11, 16, 32, 0.45)" />
          <h2 style={{ fontSize: "1.6rem" }}>{mv.missionTitle}</h2>
          <p className="lead">{mv.missionLead}</p>
          <ul>
            {mv.missionPoints.map((ptItem) => (
              <li key={ptItem}>{ptItem}</li>
            ))}
          </ul>
        </div>
        <div className="ab-mv-col dark">
          <LensWord text={mv.visionWord} fillColor="#FFFFFF" ringColor="rgba(255, 255, 255, 0.55)" />
          <h2 style={{ fontSize: "1.6rem" }}>{mv.visionTitle}</h2>
          <p className="lead">{mv.visionLead}</p>
          <ul>
            {mv.visionPoints.map((ptItem) => (
              <li key={ptItem}>{ptItem}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* CORE VALUES */}
      <CoreValuesShowcase />

      {/* STORY / COMMITMENT */}
      <section className="ab-sec">
        <Container wide>
          <div className="ab-story ab-pad">
            <div className="ab-story-stick">
              <p className="ab-kicker">{cm.kicker}</p>
              <h2 className="ab-h2">{cm.heading}</h2>
              <p className="ab-body" style={{ marginTop: "1.5rem" }}>
                {cm.body}
              </p>
            </div>
            <div>
              {cm.story.map((s) => (
                <div className="ab-story-row" key={s.title}>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
