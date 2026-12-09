"use client";

import { useRef, useState, type PointerEvent } from "react";
import { Container } from "@/components/common/Container";
import "./logo-cloud.css";

type Logo = { name: string; src: string; height: number; maxWidth: number };

// Paths and sizes taken from your original file. All 15 logos are shown at once.
const LOGOS: Logo[] = [
  { name: "BEC Global", src: "/images/logo/BEC.jpg", height: 44, maxWidth: 72 },
  { name: "BetterAge", src: "/images/logo/betterage.svg", height: 28, maxWidth: 132 },
  { name: "Central Towing", src: "/images/logo/central_towing_true_transparent.png", height: 38, maxWidth: 130 },
  { name: "Jadeed", src: "/images/logo/jadeed.webp", height: 44, maxWidth: 72 },
  { name: "Splendid", src: "/images/logo/splendid.svg", height: 30, maxWidth: 132 },
  { name: "Tetas", src: "/images/logo/Tetas.svg", height: 34, maxWidth: 118 },
  { name: "YAZI Travels", src: "/images/logo/YAZI.webp", height: 28, maxWidth: 132 },
  { name: "Cazanoo", src: "/images/brands/cazanoo-transparent.png", height: 36, maxWidth: 134 },
  { name: "A&B Impex", src: "/images/brands/aandb-navy.png", height: 38, maxWidth: 96 },
  { name: "Ambit Triangle", src: "/images/brands/ambit-transparent.png", height: 36, maxWidth: 134 },
  { name: "Abir Ayurveda", src: "/images/brands/abir-transparent.png", height: 44, maxWidth: 72 },
  { name: "Accupose", src: "/images/logo/accupose-logo.png", height: 34, maxWidth: 138 },
  { name: "FinEdge", src: "/images/logo/finedge-logo.png", height: 34, maxWidth: 136 },
  { name: "OmniRetail", src: "/images/logo/omniretail-logo.png", height: 32, maxWidth: 144 },
  { name: "NexaFlow", src: "/images/logo/nexaflow-logo.png", height: 26, maxWidth: 148 },
];

const SCALE = 1.15; // makes logos a little larger than in the old layout

function Mark({ logo, decorative }: { logo: Logo; decorative?: boolean }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="lc-mark">
      {failed ? (
        <span className="lc-fallback">{logo.name}</span>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={logo.src}
          alt={decorative ? "" : logo.name}
          loading="lazy"
          onError={() => setFailed(true)}
          style={{
            height: `${Math.round(logo.height * SCALE)}px`,
            maxWidth: `min(${Math.round(logo.maxWidth * SCALE)}px, 100%)`,
            width: "auto",
            objectFit: "contain",
            mixBlendMode: "multiply",
            display: "block",
          }}
        />
      )}
    </div>
  );
}

export function LogoCloudSection() {
  const board = useRef<HTMLDivElement>(null);

  const move = (e: PointerEvent<HTMLDivElement>) => {
    const el = board.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <section className="lc-sec" aria-labelledby="lc-title">
      <Container wide>
        <div className="lc-pad">
          <div className="lc-head">
            <div>
              <p className="lc-kicker">Our clients</p>
              <h2 id="lc-title" className="lc-title">Trusted by teams in the US and around the world.</h2>
            </div>
            <p className="lc-meta">
              A selection of the organizations we build and run software for. Move your cursor across the board to
              bring each brand into focus.
            </p>
          </div>

          <div
            className="lc-board"
            ref={board}
            onPointerMove={move}
            onPointerEnter={() => board.current?.classList.add("is-hover")}
            onPointerLeave={() => board.current?.classList.remove("is-hover")}
          >
            {/* Base layer: muted logos, read by screen readers */}
            <ul className="lc-grid">
              {LOGOS.map((l) => (
                <li className="lc-cell" key={l.name}>
                  <Mark logo={l} />
                </li>
              ))}
            </ul>

            {/* Spotlight layer: full-colour copy revealed around the cursor */}
            <ul className="lc-grid lc-color" aria-hidden>
              {LOGOS.map((l) => (
                <li className="lc-cell" key={l.name}>
                  <Mark logo={l} decorative />
                </li>
              ))}
            </ul>
          </div>

          <p className="lc-foot">50+ enterprise clients across India, the United States, and international markets.</p>
        </div>
      </Container>
    </section>
  );
}