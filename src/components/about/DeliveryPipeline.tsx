"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { Check } from "lucide-react";
import "./DeliveryPipeline.css";

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

type Stage = {
  name: string;
  window: string;
  status: string;
  summary: string;
  points: string[];
  lead: string;
  deliverable: string;
  gate: string;
};

const STAGES: Stage[] = [
  {
    name: "Discover",
    window: "Week 1â€“2",
    status: "Mapping requirements",
    summary: "We map your goals, users, and constraints before anyone writes a line of code.",
    points: [
      "Stakeholder workshops and user research",
      "Audit of existing systems and data",
      "Scoped roadmap with clear success metrics",
    ],
    lead: "Solution architect",
    deliverable: "Scoped roadmap",
    gate: "Roadmap signed off",
  },
  {
    name: "Architect",
    window: "Week 2â€“4",
    status: "Drafting the blueprint",
    summary: "Senior architects turn those findings into a modular system that fits today and scales tomorrow.",
    points: [
      "Cloud and system architecture design",
      "Data model and API contracts",
      "Security and compliance by design",
    ],
    lead: "Principal architect",
    deliverable: "Architecture blueprint",
    gate: "Blueprint approved",
  },
  {
    name: "Build",
    window: "Two-week sprints",
    status: "Shipping sprint by sprint",
    summary: "Senior engineers ship in short cycles, and every change is reviewed by a peer.",
    points: [
      "Agile delivery in short iterations",
      "Peer code review on every change",
      "Automated testing and CI pipelines",
    ],
    lead: "Engineering lead",
    deliverable: "Working demo every sprint",
    gate: "Sprint demo accepted",
  },
  {
    name: "Harden",
    window: "Before launch",
    status: "Security scan running",
    summary: "We test the system under pressure so launch day is uneventful.",
    points: [
      "Security review and penetration testing",
      "Load and performance testing",
      "Monitoring, alerts, and runbooks",
    ],
    lead: "Security and SRE",
    deliverable: "Launch readiness report",
    gate: "No critical findings open",
  },
  {
    name: "Scale",
    window: "Ongoing",
    status: "Scaling with demand",
    summary: "We launch without downtime, measure real usage, and keep improving as you grow.",
    points: [
      "Zero-downtime production release",
      "Auto-scaling cloud infrastructure",
      "Ongoing support and optimization",
    ],
    lead: "Delivery manager",
    deliverable: "Monthly health review",
    gate: "Live and monitored",
  },
];

/* ------------------------------------------------------------------ */
/* Visual model: the same system as the hero diagram, assembled stage */
/* by stage as the visitor scrolls                                     */
/* ------------------------------------------------------------------ */

type Node = { id: string; x: number; y: number; w: number; t: string; tier: "client" | "gateway" | "service" | "data" };

const NODES: Node[] = [
  { id: "web", x: 40, y: 60, w: 120, t: "Web app", tier: "client" },
  { id: "mobile", x: 200, y: 60, w: 120, t: "Mobile app", tier: "client" },
  { id: "partner", x: 360, y: 60, w: 120, t: "Partner API", tier: "client" },
  { id: "gateway", x: 40, y: 170, w: 440, t: "API gateway", tier: "gateway" },
  { id: "auth", x: 40, y: 280, w: 120, t: "Auth", tier: "service" },
  { id: "orders", x: 200, y: 280, w: 120, t: "Orders", tier: "service" },
  { id: "analytics", x: 360, y: 280, w: 120, t: "Analytics", tier: "service" },
  { id: "db", x: 40, y: 390, w: 200, t: "Database", tier: "data" },
  { id: "queue", x: 260, y: 390, w: 220, t: "Event queue", tier: "data" },
];

const H = 44;
const SCALES = new Set(["auth", "orders", "analytics", "db"]);

const FLOWS = [
  "M100 104V170", "M260 104V170", "M420 104V170",
  "M100 214V280", "M260 214V280", "M420 214V280",
  "M100 324V390", "M290 324V390", "M420 324V390",
];

/* Requirements gathered in Discover; each one flies into the node it shapes */
const SIGNALS = [
  { label: "User journeys", x: 70, y: 52, side: "r" },
  { label: "Mobile usage", x: 236, y: 30, side: "r" },
  { label: "Partner integrations", x: 470, y: 118, side: "l" },
  { label: "Traffic patterns", x: 150, y: 168, side: "r" },
  { label: "Access rules", x: 62, y: 262, side: "r" },
  { label: "Order volume", x: 318, y: 226, side: "r" },
  { label: "Reporting needs", x: 470, y: 318, side: "l" },
  { label: "Legacy data", x: 104, y: 384, side: "r" },
  { label: "Peak events", x: 430, y: 452, side: "l" },
] as const;

const pad = (n: number) => String(n).padStart(2, "0");
const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(" ");

function SystemVisual({ stage, motion }: { stage: number; motion: boolean }) {
  const s = STAGES[stage];

  return (
    <svg
      className="dp-svg"
      viewBox="0 0 520 500"
      role="img"
      aria-label={`${s.name} stage: ${s.status}`}
    >
      <defs>
        <linearGradient id="dp-scan" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6EE7A8" stopOpacity="0" />
          <stop offset="1" stopColor="#6EE7A8" stopOpacity=".22" />
        </linearGradient>
        <radialGradient id="dp-sweep" cx="0" cy="1" r="1">
          <stop offset="0" stopColor="#ED1918" stopOpacity=".28" />
          <stop offset="1" stopColor="#ED1918" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Discover: radar sweeping for requirements */}
      <g className={cx("dp-radar", stage === 0 && "is-on")}>
        <circle cx="260" cy="250" r="80" />
        <circle cx="260" cy="250" r="160" />
        <circle cx="260" cy="250" r="235" />
        <path className="dp-sweep" d="M260 250 L260 15 A235 235 0 0 1 426 81 Z" fill="url(#dp-sweep)" />
      </g>

      {/* Harden: secured perimeter around everything behind the gateway */}
      <g className={cx("dp-shield", stage >= 3 && "is-on")}>
        <rect className="dp-shield-box" x="20" y="150" width="480" height="304" rx="16" />
        {motion && <rect className="dp-scan" x="21" y="151" width="478" height="48" fill="url(#dp-scan)" />}
        <g transform="translate(34 140)">
          <rect className="dp-shield-chip" width="146" height="22" rx="11" />
          <g transform="translate(16 11)" className="dp-lock">
            <path d="M-3.5 -1V-3.5a3.5 3.5 0 0 1 7 0V-1" />
            <rect x="-5" y="-1" width="10" height="7.5" rx="1.8" />
          </g>
          <text x="30" y="15">Secured perimeter</text>
        </g>
      </g>

      {/* Connectors */}
      {FLOWS.map((d) => (
        <path key={d} d={d} className={cx("dp-flow", stage >= 1 && "is-drawn", stage >= 2 && "is-live")} />
      ))}

      {/* Nodes */}
      {NODES.map((n, i) => (
        <g
          key={n.id}
          className={cx("dp-node", n.tier === "gateway" && "is-gw", stage >= 1 && "is-drawn", stage >= 2 && "is-built")}
          style={{ "--d": i } as CSSProperties}
        >
          {SCALES.has(n.id) &&
            [2, 1].map((o) => (
              <rect
                key={o}
                className={cx("dp-replica", stage >= 4 && "is-on")}
                style={{ "--o": o } as CSSProperties}
                x={n.x}
                y={n.y}
                width={n.w}
                height={H}
                rx="8"
              />
            ))}
          <rect className="dp-box" x={n.x} y={n.y} width={n.w} height={H} rx="8" />
          <text x={n.x + n.w / 2} y={n.y + 27} textAnchor="middle">
            {n.t}
          </text>
          {(n.tier === "service" || n.tier === "data") && (
            <g transform={`translate(${n.x + n.w - 4} ${n.y + 4})`}>
              <g className={cx("dp-badge", stage >= 3 && "is-on")}>
                <circle r="9" />
                <path d="M-4 0.5l2.6 2.6L4.2-3" />
              </g>
            </g>
          )}
        </g>
      ))}

      {/* Live traffic */}
      {motion &&
        stage >= 2 &&
        FLOWS.map((d, i) => (
          <circle key={`p-${d}`} className="dp-packet" r="4">
            <animateMotion path={d} dur="1.9s" begin={`${-(i % 3) * 0.63}s`} repeatCount="indefinite" />
          </circle>
        ))}
      {motion &&
        stage >= 4 &&
        FLOWS.map((d, i) => (
          <circle key={`q-${d}`} className="dp-packet is-alt" r="3">
            <animateMotion path={d} dur="1.3s" begin={`${-((i + 1) % 3) * 0.43}s`} repeatCount="indefinite" />
          </circle>
        ))}

      {/* Discover: requirement signals that fly into their nodes */}
      {SIGNALS.map((sig, i) => {
        const n = NODES[i];
        const tx = stage === 0 ? sig.x : n.x + n.w / 2;
        const ty = stage === 0 ? sig.y : n.y + H / 2;
        return (
          <g
            key={sig.label}
            className={cx("dp-signal", stage > 0 && "is-gone")}
            style={{ transform: `translate(${tx}px, ${ty}px)` }}
          >
            <circle className="dp-halo" r="6" />
            <circle className="dp-core" r="4" />
            <text x={sig.side === "r" ? 11 : -11} y="4" textAnchor={sig.side === "r" ? "start" : "end"}>
              {sig.label}
            </text>
          </g>
        );
      })}

      {/* Scale */}
      <g className={cx("dp-chip", stage >= 4 && "is-on")} transform="translate(300 466)">
        <rect width="180" height="26" rx="13" />
        <path d="M18 17V9m0 0l-4 4m4-4l4 4" />
        <text x="32" y="17.5">Auto-scaling in 3 zones</text>
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

export function DeliveryPipeline() {
  const [stage, setStage] = useState(0);
  const [motion, setMotion] = useState(true);
  const rootRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setMotion(!mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  /* Scroll drives the stage. Progress inside a stage is written to a CSS variable (no re-render). */
  useEffect(() => {
    let raf = 0;

    const measure = () => {
      raf = 0;
      const line = window.innerHeight * (window.innerWidth < 960 ? 0.72 : 0.5);
      const els = stepRefs.current;
      let idx = 0;
      els.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top <= line) idx = i;
      });
      const r = els[idx]?.getBoundingClientRect();
      const lp = r ? Math.min(1, Math.max(0, (line - r.top) / r.height)) : 0;
      rootRef.current?.style.setProperty("--lp", lp.toFixed(3));
      setStage((s) => (s === idx ? s : idx));
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const jump = useCallback(
    (i: number) => {
      stepRefs.current[i]?.scrollIntoView({ behavior: motion ? "smooth" : "auto", block: "start" });
    },
    [motion],
  );

  const s = STAGES[stage];

  return (
    <div ref={rootRef} className="dp">
      {/* Pinned system view */}
      <div className="dp-sticky">
        <figure className="dp-stage">
          <figcaption className="dp-hud">
            <span className="dp-hud-name">
              <b>{pad(stage + 1)}</b>
              <span key={s.name} className="dp-hud-swap">{s.name}</span>
            </span>
            <span className="dp-hud-status" aria-live="polite">
              <i aria-hidden />
              <span key={s.status} className="dp-hud-swap">{s.status}</span>
            </span>
          </figcaption>

          <div className="dp-canvas">
            <SystemVisual stage={stage} motion={motion} />
          </div>

          <nav className="dp-index" aria-label="Jump to a delivery stage">
            {STAGES.map((st, i) => (
              <button
                key={st.name}
                type="button"
                onClick={() => jump(i)}
                aria-current={i === stage ? "step" : undefined}
                className={cx(i < stage && "is-done")}
              >
                <span className="dp-index-bar" aria-hidden>
                  <span />
                </span>
                <span className="dp-index-label">{st.name}</span>
              </button>
            ))}
          </nav>
        </figure>
      </div>

      {/* Scrolling narrative */}
      <div className="dp-steps">
        {STAGES.map((st, i) => (
          <article
            key={st.name}
            ref={(el) => {
              stepRefs.current[i] = el;
            }}
            className={cx("dp-step", i === stage && "is-active")}
            aria-labelledby={`dp-step-${i}`}
          >
            <div className="dp-step-top">
              <span className="dp-step-num">Stage {i + 1}</span>
              <span className="dp-step-when">{st.window}</span>
            </div>
            <h3 id={`dp-step-${i}`}>{st.name}</h3>
            <p className="dp-step-summary">{st.summary}</p>

            <ul className="dp-step-list">
              {st.points.map((p) => (
                <li key={p}>
                  <Check size={16} strokeWidth={2.75} aria-hidden />
                  {p}
                </li>
              ))}
            </ul>

            <dl className="dp-step-meta">
              <div>
                <dt>Led by</dt>
                <dd>{st.lead}</dd>
              </div>
              <div>
                <dt>You get</dt>
                <dd>{st.deliverable}</dd>
              </div>
              <div>
                <dt>Exit gate</dt>
                <dd>{st.gate}</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>
    </div>
  );
}

export default DeliveryPipeline;