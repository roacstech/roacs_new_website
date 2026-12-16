"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ShieldCheck, Zap, Layers } from "lucide-react";
import type { IndustryItem } from "@/data/industries";
import { Reveal, Counter, Parallax, SubNav } from "@/components/industries/IndustryEffects";
import DeliveryJourney from "@/components/industries/DeliveryJourney";
import { useLanguage } from "@/lib/i18n";
import { INDUSTRY_DETAIL_TRANSLATIONS } from "@/lib/translations/industryDetailPage";

const PILLAR_ICONS = [ShieldCheck, Zap, Layers];

interface IndustryDetailClientProps {
  industry: IndustryItem;
  allIndustries: IndustryItem[];
  sansClassName: string;
}

export function IndustryDetailClient({
  industry,
  allIndustries,
  sansClassName,
}: IndustryDetailClientProps) {
  const { locale, isRTL } = useLanguage();
  const t = INDUSTRY_DETAIL_TRANSLATIONS[locale];
  const locInd = t.industries[industry.id];

  const name = locInd?.name ?? industry.name;
  const shortDescription = locInd?.shortDescription ?? industry.shortDescription;
  const focusAreas = locInd?.focusAreas ?? industry.focusAreas;

  return (
    <div className={`x-page ${sansClassName}`}>
      {/* Hero */}
      <section className="x-hero">
        <div className="x-hero-l">
          <nav aria-label="Breadcrumb" className="x-crumbs x-up">
            <Link href="/industries">{t.breadcrumbRoot}</Link>
            <span aria-hidden="true">/</span>
            <span>{name}</span>
          </nav>
          <h1 className="x-h1 x-up" style={{ ["--d" as string]: 1 }}>
            {name}
          </h1>
          <p className="x-lede x-up" style={{ ["--d" as string]: 2 }}>
            {shortDescription}
          </p>
          <div className="x-actions x-up" style={{ ["--d" as string]: 3 }}>
            <Link href="/contact" className="x-btn">
              {t.discussCta}{" "}
              {isRTL ? <ArrowLeft size={16} /> : <ArrowRight size={16} />}
            </Link>
            <Link href="/industries" className="x-btn ghost">
              {t.allIndustriesCta}
            </Link>
          </div>
        </div>

        <div className="x-hero-r">
          <Parallax src={industry.coverImage} alt={name} />
          <div className="x-glance">
            <b>
              <Counter to={focusAreas.length} />
            </b>
            <span>
              {t.glanceFocusPrefix} {name}
            </span>
            <hr />
            <b>
              <Counter to={99.98} decimals={2} suffix="%" />
            </b>
            <span>{t.glanceUptimeLabel}</span>
          </div>
        </div>
      </section>

      <SubNav sections={t.sections} title={name} />

      {/* Facts */}
      <section>
        <div className="x-wrap">
          <Reveal>
            <div className="x-facts">
              <div className="x-fact">
                <b>
                  <Counter to={focusAreas.length} />
                </b>
                <span>
                  {t.fact1Prefix} {name}
                </span>
              </div>
              <div className="x-fact">
                <b>
                  <Counter to={allIndustries.length} />
                </b>
                <span>{t.fact2Label}</span>
              </div>
              <div className="x-fact">
                <b>
                  <Counter to={t.steps.length} />
                </b>
                <span>{t.fact3Label}</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Capabilities */}
      <section id="capabilities" className="x-sec" style={{ paddingTop: "clamp(2rem,4vw,3rem)" }}>
        <div className="x-wrap x-split">
          <div className="x-sticky">
            <Reveal>
              <div className="x-label">{t.capLabel}</div>
              <h2 className="x-h2">
                {t.capTitlePrefix} {name}
              </h2>
              <p className="x-p">
                {t.capDescPrefix} {name}.
              </p>
            </Reveal>
          </div>
          <Reveal delay={120}>
            <div className="x-grid">
              {focusAreas.map((area, idx) => {
                const currentIdx = allIndustries.findIndex((i) => i.id === industry.id);
                const imgSrc =
                  industry.capabilityImages?.[idx] ||
                  allIndustries[(currentIdx + idx) % allIndustries.length]?.coverImage ||
                  industry.coverImage;
                return (
                  <div
                    key={area}
                    className="x-cap"
                    style={{ "--cap-bg": `url(${imgSrc})` } as React.CSSProperties}
                  >
                    <i />
                    <h3>{area}</h3>
                    <em aria-hidden="true">{isRTL ? "↖" : "↗"}</em>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Platform */}
      <section id="platform" className="x-sec" style={{ paddingTop: 0 }}>
        <div className="x-wrap">
          <Reveal>
            <div className="x-label">{t.platformLabel}</div>
            <h2 className="x-h2" style={{ marginBottom: "clamp(1.8rem,3vw,2.6rem)" }}>
              {t.platformTitle}
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <div className="x-mnc-plat">
              <div className="x-mnc-lead">
                <div className="x-mnc-metric">
                  <div className="x-mnc-num">
                    <Counter to={99.98} decimals={2} suffix="%" />
                  </div>
                  <div className="x-mnc-cap">{t.platformUptimeLabel}</div>
                </div>
                <p className="x-mnc-desc">{t.platformDesc}</p>
                <div className="x-mnc-tags">
                  {t.platformTags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>

              <div className="x-mnc-list">
                {t.pillars.map((p, idx) => {
                  const Icon = PILLAR_ICONS[idx] ?? ShieldCheck;
                  return (
                    <div className="x-mnc-item" key={p.title}>
                      <div className="x-mnc-ico">
                        <Icon size={18} strokeWidth={1.75} />
                      </div>
                      <div className="x-mnc-body">
                        <h3>{p.title}</h3>
                        <p>{p.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Delivery */}
      <section id="delivery" className="dj-sec">
        <div className="x-wrap">
          <Reveal>
            <div className="x-label">{t.deliveryLabel}</div>
            <h2 className="x-h2">{t.deliveryTitle}</h2>
            <p className="x-p">{t.deliverySub}</p>
          </Reveal>
          <DeliveryJourney steps={t.steps} />
        </div>
      </section>

      {/* Industries */}
      <section id="industries" className="x-sec">
        <div className="x-wrap">
          <Reveal>
            <div className="x-label">{t.exploreLabel}</div>
            <h2 className="x-h2">{t.exploreTitle}</h2>
          </Reveal>
          <div className="x-ind-grid">
            {allIndustries.map((item, i) => {
              const itemName = t.industries[item.id]?.name ?? item.name;
              return (
                <Reveal key={item.id} delay={(i % 4) * 70}>
                  <Link
                    href={`/industries/${item.id}`}
                    className={`x-ind ${item.id === industry.id ? "cur" : ""}`}
                  >
                    <Parallax src={item.coverImage} />
                    <div className="x-ind-t">
                      <span>{itemName}</span>
                      <em aria-hidden="true">{isRTL ? "←" : "→"}</em>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ paddingBottom: "clamp(3.5rem,7vw,6rem)" }}>
        <div className="x-wrap">
          <Reveal>
            <div className="x-cta">
              <div>
                <h2>
                  {t.ctaTitlePrefix} {name}
                  {t.ctaTitleSuffix}
                </h2>
                <p>{t.ctaSub}</p>
              </div>
              <Link href="/contact" className="x-btn">
                {t.ctaBtn}{" "}
                {isRTL ? <ArrowLeft size={16} /> : <ArrowRight size={16} />}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
