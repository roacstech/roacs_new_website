"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Check, Pause, Play } from "lucide-react";

const STAGE_MS = 5500; // how long each stage stays active

const stages = [
  {
    name: "Discover",
    summary: "We map your goals, users, and constraints before a single line of code is written.",
    points: ["Stakeholder and user interviews", "Technical audit of existing systems", "Scope, risks, and success metrics"],
  },
  {
    name: "Architect",
    summary: "We choose the stack and shape the system around how you plan to grow.",
    points: ["Technology stack decisions", "Architecture and data design", "Security and compliance requirements"],
  },
  {
    name: "Build",
    summary: "Senior engineers ship in short cycles, and every change is reviewed by a peer.",
    points: ["Agile delivery in short iterations", "Peer code review on every change", "Automated testing and CI pipelines"],
  },
  {
    name: "Harden",
    summary: "We test, secure, and tune the system before it meets real traffic.",
    points: ["Security reviews", "Performance and load testing", "Monitoring and alerting in place"],
  },
  {
    name: "Scale",
    summary: "After launch we keep the system healthy and help it grow with your business.",
    points: ["Cloud cost and capacity tuning", "Ongoing support and improvements", "Roadmap planning for the next release"],
  },
];

export function DeliveryPipeline() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [inView, setInView] = useState(false);

  const root = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const firstRender = useRef(true);

  const stage = stages[active];
  const next = () => setActive((a) => (a + 1) % stages.length);

  // Only run the timer while the section is on screen.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // On narrow screens the rail scrolls sideways, so keep the active stage visible.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const tab = tabs.current[active];
    const rail = tab?.parentElement;
    if (tab && rail && rail.scrollWidth > rail.clientWidth) {
      tab.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
    }
  }, [active]);

  return (
    <div
      ref={root}
      className={`ab-pipe${playing ? "" : " is-paused"}${inView ? " is-inview" : ""}`}
      style={{ "--dur": `${STAGE_MS}ms` } as CSSProperties}
    >
      <div className="ab-pipe-ctl">
        <span>
          Stage {active + 1} of {stages.length}
        </span>
        <button type="button" onClick={() => setPlaying((p) => !p)} aria-pressed={!playing}>
          {playing ? <Pause size={15} aria-hidden /> : <Play size={15} aria-hidden />}
          {playing ? "Pause auto-play" : "Resume auto-play"}
        </button>
      </div>

      <div className="ab-pipe-rail" role="tablist" aria-label="Delivery stages">
        {stages.map((s, i) => (
          <button
            key={s.name}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            role="tab"
            id={`stage-tab-${i}`}
            aria-selected={i === active}
            aria-controls="stage-panel"
            className={`ab-pipe-tab${i < active ? " is-done" : ""}${i === active ? " is-active" : ""}`}
            onClick={() => setActive(i)}
          >
            <span className="ab-pipe-bar">
              {/* key restarts the fill whenever the active stage changes */}
              <span className="ab-pipe-fill" key={i === active ? `a-${active}` : `i-${i}`} onAnimationEnd={i === active ? next : undefined} />
            </span>
            <span className="ab-pipe-step">Stage {i + 1}</span>
            <span className="ab-pipe-name">{s.name}</span>
          </button>
        ))}
      </div>

      <div className="ab-pipe-panel" id="stage-panel" role="tabpanel" aria-labelledby={`stage-tab-${active}`} key={active}>
        <p className="ab-pipe-summary">{stage.summary}</p>
        <ul className="ab-pipe-list">
          {stage.points.map((p) => (
            <li key={p}>
              <Check size={18} aria-hidden /> {p}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}