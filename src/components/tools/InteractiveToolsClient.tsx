"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Printer } from "lucide-react";

const ROLES = [
  { id: "fullstack", label: "Full Stack (React / Node)", baseMonthly: 3400 },
  { id: "java", label: "Java / Spring Boot", baseMonthly: 3600 },
  { id: "dotnet", label: ".NET / Azure", baseMonthly: 3500 },
  { id: "flutter", label: "Flutter Mobile", baseMonthly: 3300 },
  { id: "aws", label: "AWS / DevOps Engineer", baseMonthly: 3900 },
];

const SENIORITY = [
  { id: "mid", label: "Mid-Level (3–5 yrs)", mult: 1.0 },
  { id: "senior", label: "Senior (5–8 yrs)", mult: 1.25 },
  { id: "lead", label: "Lead / Architect (8+ yrs)", mult: 1.5 },
];

const BENCHMARK_MARKETS = [
  { id: "us", label: "USA In-House", monthlyCost: 13800 },
  { id: "ca", label: "Canada In-House", monthlyCost: 10800 },
  { id: "uae", label: "UAE / Singapore", monthlyCost: 9200 },
  { id: "eu", label: "Western Europe", monthlyCost: 10400 },
];

export function StaffAugmentationCalculator() {
  const [roleId, setRoleId] = useState("fullstack");
  const [levelId, setLevelId] = useState("senior");
  const [marketId, setMarketId] = useState("us");
  const [teamSize, setTeamSize] = useState(2);
  const [months, setMonths] = useState(6);

  const calc = useMemo(() => {
    const role = ROLES.find((r) => r.id === roleId) ?? ROLES[0];
    const level = SENIORITY.find((l) => l.id === levelId) ?? SENIORITY[1];
    const market =
      BENCHMARK_MARKETS.find((m) => m.id === marketId) ?? BENCHMARK_MARKETS[0];

    const perDevMonthly = Math.round((role.baseMonthly * level.mult) / 50) * 50;
    const roacsTotal = perDevMonthly * teamSize * months;
    const localTotal = market.monthlyCost * teamSize * months;
    const estimatedSavings = Math.max(0, localTotal - roacsTotal);
    const savingsPct = Math.round((estimatedSavings / localTotal) * 100);

    return { perDevMonthly, roacsTotal, localTotal, estimatedSavings, savingsPct, market };
  }, [roleId, levelId, marketId, teamSize, months]);

  return (
    <div className="rtl-grid">
      <div className="rtl-panel">
        <div className="rtl-field">
          <div className="rtl-label"><span>Engineering Role</span></div>
          <div className="rtl-chips">
            {ROLES.map((r) => (
              <button
                key={r.id}
                type="button"
                className="rtl-chip"
                data-active={roleId === r.id}
                onClick={() => setRoleId(r.id)}
              >
                {r.label}
              </button>
            ))}
          </div>
        </div>

        <div className="rtl-field">
          <div className="rtl-label"><span>Seniority Level</span></div>
          <div className="rtl-chips">
            {SENIORITY.map((s) => (
              <button
                key={s.id}
                type="button"
                className="rtl-chip"
                data-active={levelId === s.id}
                onClick={() => setLevelId(s.id)}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        <div className="rtl-field">
          <div className="rtl-label"><span>Compare Against Local Hiring In</span></div>
          <div className="rtl-chips">
            {BENCHMARK_MARKETS.map((m) => (
              <button
                key={m.id}
                type="button"
                className="rtl-chip"
                data-active={marketId === m.id}
                onClick={() => setMarketId(m.id)}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        <div className="rtl-field">
          <div className="rtl-label">
            <span>Dedicated Engineers</span>
            <strong>{teamSize} {teamSize === 1 ? "Engineer" : "Engineers"}</strong>
          </div>
          <input
            className="rtl-range"
            type="range"
            min={1}
            max={12}
            value={teamSize}
            onChange={(e) => setTeamSize(Number(e.target.value))}
          />
        </div>

        <div className="rtl-field" style={{ marginBottom: 0 }}>
          <div className="rtl-label">
            <span>Engagement Horizon</span>
            <strong>{months} Months</strong>
          </div>
          <input
            className="rtl-range"
            type="range"
            min={3}
            max={24}
            step={3}
            value={months}
            onChange={(e) => setMonths(Number(e.target.value))}
          />
        </div>
      </div>

      <div className="rtl-panel-dark">
        <span className="rtl-eyebrow" style={{ color: "#f39c9c" }}>
          Estimated Planning Range (USD)
        </span>
        <div className="rtl-stat-big">
          ${calc.perDevMonthly.toLocaleString()} / dev / mo
        </div>
        <p className="rtl-stat-sub">
          Indicative {months}-month total: ${calc.roacsTotal.toLocaleString()} vs. ~${calc.localTotal.toLocaleString()} for {calc.market.label} fully loaded hiring.
        </p>

        <div className="rtl-breakdown">
          <div className="rtl-row">
            <span>Estimated Budget Savings</span>
            <strong>~${calc.estimatedSavings.toLocaleString()} ({calc.savingsPct}%)</strong>
          </div>
          <div className="rtl-row">
            <span>Typical Onboarding Window</span>
            <strong>1–2 Weeks</strong>
          </div>
          <div className="rtl-row">
            <span>Code &amp; IP Ownership</span>
            <strong>100% Client Owned</strong>
          </div>
        </div>

        <Link href="/contact" className="rtl-cta">
          <span>Request Shortlisted Profiles</span>
          <ArrowRight size={15} aria-hidden="true" />
        </Link>
        <p className="rtl-disclaimer">
          Figures are indicative planning estimates, not a binding quote. Final rates depend on exact tech stack, overlap hours, and seniority.
        </p>
      </div>
    </div>
  );
}

const FLUTTER_TIERS = [
  { id: "mvp", label: "Focused MVP", baseCost: 14000, baseWeeks: 6 },
  { id: "prod", label: "Production App", baseCost: 28000, baseWeeks: 11 },
  { id: "ent", label: "Enterprise Multi-Module", baseCost: 48000, baseWeeks: 18 },
];

const FLUTTER_FEATURES = [
  { id: "auth", label: "SSO / Biometric Auth", cost: 2200, weeks: 1 },
  { id: "offline", label: "Offline-First Local Sync", cost: 4200, weeks: 2 },
  { id: "payments", label: "Payments / Subscriptions", cost: 2800, weeks: 1 },
  { id: "maps", label: "Live GPS / Maps Tracking", cost: 3600, weeks: 2 },
  { id: "admin", label: "Next.js Web Admin Portal", cost: 5500, weeks: 3 },
  { id: "ai", label: "AI Assistant / Vision OCR", cost: 4800, weeks: 2 },
];

export function FlutterCostCalculator() {
  const [tierId, setTierId] = useState("prod");
  const [selected, setSelected] = useState<string[]>(["auth", "payments"]);

  const toggle = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const result = useMemo(() => {
    const tier = FLUTTER_TIERS.find((t) => t.id === tierId) ?? FLUTTER_TIERS[1];
    const extras = FLUTTER_FEATURES.filter((f) => selected.includes(f.id));
    const total =
      tier.baseCost + extras.reduce((sum, item) => sum + item.cost, 0);
    const weeks =
      tier.baseWeeks + extras.reduce((sum, item) => sum + item.weeks, 0);
    const low = Math.round((total * 0.85) / 500) * 500;
    const high = Math.round((total * 1.15) / 500) * 500;
    return { low, high, weeks, featureCount: extras.length };
  }, [tierId, selected]);

  return (
    <div className="rtl-grid">
      <div className="rtl-panel">
        <div className="rtl-field">
          <div className="rtl-label"><span>Application Scope</span></div>
          <div className="rtl-chips">
            {FLUTTER_TIERS.map((t) => (
              <button
                key={t.id}
                type="button"
                className="rtl-chip"
                data-active={tierId === t.id}
                onClick={() => setTierId(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="rtl-field" style={{ marginBottom: 0 }}>
          <div className="rtl-label"><span>Additional Modules (iOS + Android Single Codebase)</span></div>
          <div className="rtl-chips">
            {FLUTTER_FEATURES.map((f) => (
              <button
                key={f.id}
                type="button"
                className="rtl-chip"
                data-active={selected.includes(f.id)}
                onClick={() => toggle(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="rtl-panel-dark">
        <span className="rtl-eyebrow" style={{ color: "#f39c9c" }}>
          Estimated Flutter Build Range
        </span>
        <div className="rtl-stat-big">
          ${result.low.toLocaleString()} – ${result.high.toLocaleString()}
        </div>
        <p className="rtl-stat-sub">
          Estimated delivery: ~{result.weeks} weeks ({Math.ceil(result.weeks / 2)} two-week sprints) including iOS App Store &amp; Google Play release setup.
        </p>

        <div className="rtl-breakdown">
          <div className="rtl-row">
            <span>Selected Add-On Modules</span>
            <strong>{result.featureCount}</strong>
          </div>
          <div className="rtl-row">
            <span>Target Platforms</span>
            <strong>iOS + Android (1 Dart Codebase)</strong>
          </div>
          <div className="rtl-row">
            <span>Source Ownership</span>
            <strong>100% Client Repo</strong>
          </div>
        </div>

        <Link href="/contact" className="rtl-cta">
          <span>Get a Scoped Architecture Quote</span>
          <ArrowRight size={15} aria-hidden="true" />
        </Link>
        <p className="rtl-disclaimer">
          Planning range only. API readiness, custom animations, and third-party hardware integrations affect final effort.
        </p>
      </div>
    </div>
  );
}

const GDS_SECTIONS = [
  {
    title: "1. Credentials & Commercial Setup",
    items: [
      "Amadeus / Travelport Galileo PCC or Office ID provisioned",
      "Test (certification) and production API credentials issued",
      "Ticketing authority & IATA / consolidator settlement flow confirmed",
      "Target currencies, markups, and agent commission rules documented",
    ],
  },
  {
    title: "2. Search, Pricing & Caching",
    items: [
      "Multi-source fare deduplication strategy (GDS + LCC + NDC)",
      "Fare-family, baggage, and branded-fare display mapped in UI",
      "Price re-validation (AirPrice / FareCheck) wired before checkout",
      "Caching policy aligned with GDS look-to-book ratio limits",
    ],
  },
  {
    title: "3. Booking, PNR & Ticketing",
    items: [
      "Passenger details, passport/APIS, and SSR (meals/seats) validation",
      "PNR creation separated safely from payment capture",
      "Automated e-ticket issuance with queue fallback for manual review",
      "Duplicate booking and timeout idempotency guards implemented",
    ],
  },
  {
    title: "4. Servicing, Refunds & Cutover",
    items: [
      "Schedule-change queues and involuntary change alerts configured",
      "Void, cancel, and refund penalty calculation tested in sandbox",
      "Audit logs capturing raw GDS XML/JSON request & response IDs",
      "GDS certification sign-off completed before production launch",
    ],
  },
];

export function GdsReadinessChecklist() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const total = GDS_SECTIONS.reduce((sum, s) => sum + s.items.length, 0);
  const doneCount = Object.values(checked).filter(Boolean).length;
  const pct = Math.round((doneCount / total) * 100);

  const toggle = (key: string) => {
    setChecked((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="rtl-grid">
      <div>
        {GDS_SECTIONS.map((sec) => (
          <div key={sec.title} className="rtl-check-group">
            <h2>{sec.title}</h2>
            {sec.items.map((item) => {
              const id = `${sec.title}::${item}`;
              return (
                <label key={id} className="rtl-check-item">
                  <input
                    type="checkbox"
                    checked={!!checked[id]}
                    onChange={() => toggle(id)}
                  />
                  <span>{item}</span>
                </label>
              );
            })}
          </div>
        ))}
      </div>

      <div className="rtl-panel-dark">
        <span className="rtl-eyebrow" style={{ color: "#f39c9c" }}>
          Integration Readiness Score
        </span>
        <div className="rtl-stat-big">{pct}% Ready</div>
        <p className="rtl-stat-sub">
          {doneCount} of {total} technical &amp; commercial prerequisites checked off.
        </p>

        <div className="rtl-breakdown">
          <div className="rtl-row">
            <span>Remaining Items</span>
            <strong>{total - doneCount}</strong>
          </div>
          <div className="rtl-row">
            <span>Supported Stacks</span>
            <strong>Amadeus, Galileo, LCC &amp; NDC</strong>
          </div>
        </div>

        <button
          type="button"
          className="rtl-cta"
          onClick={() => window.print()}
          style={{ background: "#383838", marginBottom: "0.5rem" }}
        >
          <Printer size={15} aria-hidden="true" />
          <span>Print / Save Checklist PDF</span>
        </button>

        <Link href="/contact" className="rtl-cta" style={{ marginTop: "0.5rem" }}>
          <span>Review Architecture With Roacs</span>
          <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

export function EhsMaterialRoiCalculator() {
  const [sites, setSites] = useState(5);
  const [monthlySpend, setMonthlySpend] = useState(120000);
  const [leakagePct, setLeakagePct] = useState(4);
  const [inspectionsPerWeek, setInspectionsPerWeek] = useState(12);

  const metrics = useMemo(() => {
    const monthlyVariance = Math.round(monthlySpend * (leakagePct / 100));
    const conservativeRecovery = Math.round(monthlyVariance * 0.45);
    const annualRecovery = conservativeRecovery * 12;
    const hoursSavedMonthly = Math.round(sites * inspectionsPerWeek * 4.3 * 0.25);
    return { monthlyVariance, conservativeRecovery, annualRecovery, hoursSavedMonthly };
  }, [sites, monthlySpend, leakagePct, inspectionsPerWeek]);

  return (
    <div className="rtl-grid">
      <div className="rtl-panel">
        <div className="rtl-field">
          <div className="rtl-label">
            <span>Active Plants, Warehouses, or Jobsites</span>
            <strong>{sites} Sites</strong>
          </div>
          <input
            className="rtl-range"
            type="range"
            min={1}
            max={40}
            value={sites}
            onChange={(e) => setSites(Number(e.target.value))}
          />
        </div>

        <div className="rtl-field">
          <div className="rtl-label">
            <span>Monthly Material &amp; Consumables Spend (USD)</span>
            <strong>${monthlySpend.toLocaleString()}</strong>
          </div>
          <input
            className="rtl-range"
            type="range"
            min={20000}
            max={1000000}
            step={10000}
            value={monthlySpend}
            onChange={(e) => setMonthlySpend(Number(e.target.value))}
          />
        </div>

        <div className="rtl-field">
          <div className="rtl-label">
            <span>Estimated Material Variance / Over-Ordering</span>
            <strong>{leakagePct}%</strong>
          </div>
          <input
            className="rtl-range"
            type="range"
            min={1}
            max={10}
            value={leakagePct}
            onChange={(e) => setLeakagePct(Number(e.target.value))}
          />
        </div>

        <div className="rtl-field" style={{ marginBottom: 0 }}>
          <div className="rtl-label">
            <span>Safety Walks &amp; Audits per Site / Week</span>
            <strong>{inspectionsPerWeek} / wk</strong>
          </div>
          <input
            className="rtl-range"
            type="range"
            min={2}
            max={40}
            value={inspectionsPerWeek}
            onChange={(e) => setInspectionsPerWeek(Number(e.target.value))}
          />
        </div>
      </div>

      <div className="rtl-panel-dark">
        <span className="rtl-eyebrow" style={{ color: "#f39c9c" }}>
          Conservative Annual Impact Estimate
        </span>
        <div className="rtl-stat-big">
          ${metrics.annualRecovery.toLocaleString()} / yr
        </div>
        <p className="rtl-stat-sub">
          Based on recovering 45% of your ${metrics.monthlyVariance.toLocaleString()}/mo material variance via barcode GRN, yard transfers, and BOQ/BOM tracking.
        </p>

        <div className="rtl-breakdown">
          <div className="rtl-row">
            <span>Monthly Material Recovery</span>
            <strong>~${metrics.conservativeRecovery.toLocaleString()} / mo</strong>
          </div>
          <div className="rtl-row">
            <span>EHS Admin Time Reclaimed</span>
            <strong>~{metrics.hoursSavedMonthly} hrs / mo</strong>
          </div>
        </div>

        <Link href="/contact" className="rtl-cta">
          <span>Book a Material &amp; EHS Demo</span>
          <ArrowRight size={15} aria-hidden="true" />
        </Link>
        <p className="rtl-disclaimer">
          Illustrative operational benchmark assuming 15 minutes saved per mobile safety inspection vs. paper/spreadsheet logs.
        </p>
      </div>
    </div>
  );
}
