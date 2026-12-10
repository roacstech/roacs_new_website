"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import "./AboutCta.css";

const ROUTES = [
  {
    title: "Start a new project",
    text: "Share your requirements and meet a senior architect.",
    href: "/contact",
  },
  {
    title: "Modernize an existing system",
    text: "Migrate, re-architect, or scale what you already run.",
    href: "/contact",
  },
  {
    title: "Explore our services",
    text: "Software engineering, cloud, and IT consulting.",
    href: "/services",
  },
];

const REGIONS = [
  { name: "India", zone: "Asia/Kolkata", label: "IST" },
  { name: "United States", zone: "America/New_York", label: "ET" },
];

function LocalTime({ zone }: { zone: string }) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-US", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: zone });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 15000);
    return () => window.clearInterval(id);
  }, [zone]);

  // Rendered only on the client, so server and browser markup always match
  return <span className="ac-time">{time ?? "--:--"}</span>;
}

export function AboutCta() {
  return (
    <section className="ac" aria-labelledby="ac-title">
      <div className="ac-inner">
        <div className="ac-grid">
          {/* Left: message + primary actions */}
          <div className="ac-main">
            <p className="ac-kicker">
              <span className="ac-kicker-line" aria-hidden />
              Get in touch
            </p>
            <h2 id="ac-title" className="ac-title">
              Have a system in mind? Let&apos;s build it.
            </h2>
            <p className="ac-lead">
              Talk to our senior architects about requirements, scale, or your IT roadmap. We work with enterprises
              and high-growth companies in India, the United States, and worldwide.
            </p>

            <div className="ac-actions">
              <Link href="/contact" className="ac-btn ac-btn-primary">
                Start a conversation
                <ArrowRight size={18} aria-hidden />
              </Link>
              <Link href="/services" className="ac-btn ac-btn-ghost">
                Explore services
              </Link>
            </div>
          </div>

          {/* Right: routing list */}
          <nav className="ac-routes" aria-label="How can we help">
            <p className="ac-routes-label">How can we help?</p>
            <ul>
              {ROUTES.map((r) => (
                <li key={r.title}>
                  <Link href={r.href} className="ac-route">
                    <span className="ac-route-copy">
                      <span className="ac-route-title">{r.title}</span>
                      <span className="ac-route-text">{r.text}</span>
                    </span>
                    <span className="ac-route-arrow" aria-hidden>
                      <ArrowUpRight size={20} />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Global presence strip */}
        <div className="ac-presence">
          <p className="ac-presence-label">Delivering across time zones</p>
          <ul className="ac-regions">
            {REGIONS.map((r) => (
              <li key={r.name}>
                <span className="ac-region-name">{r.name}</span>
                <span className="ac-region-clock">
                  <LocalTime zone={r.zone} />
                  <span className="ac-zone">{r.label}</span>
                </span>
              </li>
            ))}
            <li>
              <span className="ac-region-name">Global clients</span>
              <span className="ac-region-clock">
                <span className="ac-time">24/7</span>
                <span className="ac-zone">Support</span>
              </span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default AboutCta;