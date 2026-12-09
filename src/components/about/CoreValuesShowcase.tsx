"use client";

import { useState } from "react";
import { Container } from "@/components/common/Container";
import { Sparkles, ShieldCheck, Users, BadgeCheck, Check, Plus } from "lucide-react";
import "./core-values.css";

const values = [
  {
    icon: Sparkles,
    title: "Innovation",
    subtitle: "Pioneering modern stacks and cloud-native systems",
    text: "We treat innovation as the core of our growth. Our team keeps exploring emerging technologies and modern development practices so we can build scalable, future-ready solutions that keep our clients ahead of their competition.",
    points: ["Modern tech stacks", "Cloud-native architecture", "Automated CI/CD"],
    badge: "Cloud-native first",
  },
  {
    icon: ShieldCheck,
    title: "Integrity",
    subtitle: "Transparent delivery and ethical governance",
    text: "We say what we will build, show what we have built, and tell you early when plans change. Honest timelines, open code delivery, and careful handling of your data are how we earn long-term trust.",
    points: ["Transparent progress reporting", "Responsible data handling", "Honest timelines and estimates"],
    badge: "Transparent by default",
  },
  {
    icon: Users,
    title: "Customer focus",
    subtitle: "A partnership that continues after launch",
    text: "Your goals set our priorities. We work as an extension of your team, communicate clearly at every stage, and measure success by the outcomes your business sees, not by the number of features shipped.",
    points: ["Dedicated delivery teams", "Clear, regular communication", "Outcome-driven planning"],
    badge: "Your goals first",
  },
  {
    icon: BadgeCheck,
    title: "Quality",
    subtitle: "Engineered to last, tested to be trusted",
    text: "Quality is built into every step, not added at the end. Peer reviews, automated tests, and continuous monitoring keep our systems fast, secure, and dependable long after release.",
    points: ["Peer code reviews", "Automated testing", "Performance monitoring"],
    badge: "Reviewed and tested",
  },
];

export function CoreValuesShowcase() {
  const [active, setActive] = useState(0);

  return (
    <section className="ab-sec ab-paper" aria-labelledby="core-values-title">
      <Container wide>
        <div className="ab-pad">
          <p className="ab-kicker">Our core values</p>
          <h2 id="core-values-title" className="ab-h2" style={{ maxWidth: "20ch" }}>
            Four values behind every line of code.
          </h2>
          <p className="ab-body" style={{ marginTop: "1.25rem" }}>
            Select a value to see how it shapes the way we work.
          </p>

          <div className="cv-row">
            {values.map((v, i) => {
              const open = i === active;
              const Icon = v.icon;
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