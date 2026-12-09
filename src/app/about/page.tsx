import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import { Container } from "@/components/common/Container";
import { Button } from "@/components/common/Button";
import { Counter } from "@/components/common/Counter";
import { constructMetadata } from "@/lib/metadata";
import { CoreValuesShowcase } from "@/components/about/CoreValuesShowcase";
import { LogoCloudSection } from "@/components/home/LogoCloudSection";
import { DeliveryPipeline } from "@/components/about/DeliveryPipeline";
import { LensWord } from "@/components/about/LensWord";
import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import "./about.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = Instrument_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = constructMetadata({
  title: "About Us | Roacs Corporation",
  description:
    "Roacs Corporation is a team of senior engineers delivering software engineering, cloud services, and IT consulting for enterprises in India, the United States, and worldwide.",
  path: "/about",
});

const stats = [
  { value: "50+", label: "Enterprise clients" },
  { value: "100+", label: "Production deployments" },
  { value: "40+", label: "Senior engineers" },
  { value: "99.9%", label: "System reliability" },
];

const principles = [
  {
    title: "Commercial focus",
    text: "Every engagement ties back to a business result: faster operations, lower cost, and a measurable return on your technology spend.",
    href: "/services",
    cta: "See industry solutions",
  },
  {
    title: "Built to scale",
    text: "We design modular systems that solve today's problem and keep working as your users, data, and teams grow.",
    href: "/services",
    cta: "See how we build",
  },
  {
    title: "Secure by default",
    text: "Security reviews, tested releases, and monitored infrastructure protect your uptime and your critical data.",
    href: "/services",
    cta: "See our standards",
  },
];

const story = [
  {
    title: "Our story",
    text: "We started with a simple goal: make complex technology accessible and scalable. Today Roacs is an international engineering partner for organizations that want to lead their markets.",
  },
  {
    title: "Governance",
    text: "Our approach rests on three commitments: people first, engineering confidence, and ethical digital governance.",
  },
  {
    title: "Engineering culture",
    text: "Peer code reviews, continuous learning, and honest problem-solving shape how our specialists build enterprise software.",
  },
];

/* Reference architecture: nodes and animated request paths */
const nodes = [
  { x: 40, y: 30, w: 120, t: "Web app" },
  { x: 200, y: 30, w: 120, t: "Mobile app" },
  { x: 360, y: 30, w: 120, t: "Partner API" },
  { x: 40, y: 140, w: 440, t: "API gateway", solid: true },
  { x: 40, y: 250, w: 120, t: "Auth" },
  { x: 200, y: 250, w: 120, t: "Orders" },
  { x: 360, y: 250, w: 120, t: "Analytics" },
  { x: 40, y: 360, w: 200, t: "Database" },
  { x: 260, y: 360, w: 220, t: "Event queue" },
];

const flows = [
  "M100 74V140", "M260 74V140", "M420 74V140",
  "M100 184V250", "M260 184V250", "M420 184V250",
  "M100 294V360", "M290 294V360", "M420 294V360",
];

function Architecture() {
  return (
    <svg viewBox="0 0 520 440" role="img" aria-label="Reference architecture: clients, API gateway, services, and data layer inside cloud infrastructure">
      <rect x="20" y="100" width="480" height="324" rx="10" fill="none" stroke="#1E3A8A" strokeWidth="1.2" strokeDasharray="5 5" />
      <text x="36" y="120" fontSize="11" fontWeight="600" style={{ fill: "#1E3A8A" }}>Cloud infrastructure</text>

      {flows.map((d) => (
        <path key={d} d={d} stroke="#1E3A8A" strokeWidth="1.4" strokeDasharray="4 3" className="ab-flow" fill="none" />
      ))}

      {nodes.map((n) => (
        <g key={n.t}>
          <rect x={n.x} y={n.y} width={n.w} height="44" rx="6" fill={n.solid ? "#0B1020" : "#fff"} stroke="#0B1020" strokeWidth="1.2" />
          <text x={n.x + n.w / 2} y={n.y + 27} textAnchor="middle" fontSize="14" fontWeight="600" style={n.solid ? { fill: "#fff" } : undefined}>
            {n.t}
          </text>
        </g>
      ))}

      {flows.map((d, i) => (
        <circle key={`p-${d}`} className="ab-packet" r="4.5" fill="#ED1918">
          <animateMotion path={d} dur="2.1s" begin={`${-(i % 3) * 0.7}s`} repeatCount="indefinite" />
        </circle>
      ))}
    </svg>
  );
}

export default function AboutPage() {
  return (
    <div className={`ab ${display.variable} ${body.variable}`}>
      {/* HERO */}
      <section className="ab-hero">
        <Container wide>
          <div className="ab-hero-grid ab-pad">
            <div>
              <nav className="ab-crumb" aria-label="Breadcrumb">
                <Link href="/">Home</Link>
                <span aria-hidden>/</span>
                <span aria-current="page">About</span>
              </nav>
              <h1 className="ab-h1">We build the systems your business runs on.</h1>
              <p className="ab-lead">
                Roacs Corporation is a software engineering and IT consulting company. We design and run platforms,
                cloud infrastructure, and automation for organizations in India, the United States, and beyond.
              </p>
              <div className="ab-actions">
                <Button href="/contact" variant="primary" icon={<ArrowRight size={16} />}>
                  Talk to our team
                </Button>
                <Button href="/services" variant="secondary">
                  Explore services
                </Button>
              </div>
            </div>

            <figure className="ab-diagram" style={{ margin: 0 }}>
              <figcaption className="ab-diagram-bar">
                <span>Reference architecture</span>
                <span className="ab-live"><i /> Requests flowing</span>
              </figcaption>
              <Architecture />
            </figure>
          </div>
        </Container>
      </section>

      <LogoCloudSection />

      {/* WHO WE ARE */}
      <section className="ab-sec">
        <Container wide>
          <div className="ab-pad">
            <div className="ab-who">
              <div>
                <p className="ab-kicker">Who we are</p>
                <p className="ab-statement">
                  We are a software company that turns complex business problems into simple, dependable systems.{" "}
                  <span>
                    Our team combines creativity, technology, and strategy to build products that are efficient,
                    scalable, and easy to use, and we stay with them as they grow.
                  </span>
                </p>
              </div>

              <div className="ab-ledger" aria-label="Roacs in numbers">
                {stats.map((s, i) => (
                  <div className="ab-ledger-row" key={s.label}>
                    <span className="ab-ledger-n"><Counter value={s.value} duration={1.6} delay={i * 0.1} /></span>
                    <span className="ab-ledger-l">{s.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="ab-pano">
              <Image
                src="/images/about/ai-cloud-solutions.jpg"
                alt="Roacs AI and cloud solution architecture"
                fill
                sizes="100vw"
                style={{ objectFit: "cover" }}
              />
              <span className="ab-pano-cap">Intelligent software and cloud architecture</span>
            </div>
          </div>
        </Container>
      </section>

      {/* DELIVERY PIPELINE (interactive) */}
      <section className="ab-sec ab-dark">
        <Container wide>
          <div className="ab-pad">
            <p className="ab-kicker">How we deliver</p>
            <h2 className="ab-h2" style={{ maxWidth: "18ch" }}>From first conversation to a system that scales.</h2>
            <p className="ab-body" style={{ marginTop: "1.5rem" }}>
              Every project follows the same five stages, led by senior engineers. Select a stage to see what happens in it.
            </p>
            <DeliveryPipeline />
          </div>
        </Container>
      </section>

      {/* PRINCIPLES */}
      <section className="ab-sec ab-paper">
        <Container wide>
          <div className="ab-pad">
            <p className="ab-kicker">What makes us different</p>
            <h2 className="ab-h2" style={{ maxWidth: "20ch" }}>Software that gives you an edge and keeps it.</h2>

            <div className="ab-acc">
              {principles.map((p, i) => (
                <details key={p.title} open={i === 0} {...({ name: "ab-principle" } as object)}>
                  <summary>
                    <h3>{p.title}</h3>
                    <span className="ab-plus" aria-hidden><Plus size={22} /></span>
                  </summary>
                  <div className="ab-acc-body">
                    <p>{p.text}</p>
                    <Link href={p.href} className="ab-textlink">
                      {p.cta} <ArrowUpRight size={17} />
                    </Link>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* MISSION & VISION */}
      <section className="ab-mv" aria-label="Mission and vision">
        <div className="ab-mv-col light">
          <LensWord text="Mission" fillColor="#0B1020" ringColor="rgba(11, 16, 32, 0.45)" />
          <h2 style={{ fontSize: "1.6rem" }}>Our mission</h2>
          <p className="lead">
            Empower businesses with technology that is scalable, reliable, and easy to use, so they work more
            efficiently, serve users better, and grow for the long term.
          </p>
          <ul>
            <li>Streamline business processes with custom automation</li>
            <li>Engineer modular systems built for continuous scale</li>
            <li>Deliver measurable return on technology investment</li>
          </ul>
        </div>
        <div className="ab-mv-col dark">
          <LensWord text="Vision" fillColor="#FFFFFF" ringColor="rgba(255, 255, 255, 0.55)" />
          <h2 style={{ fontSize: "1.6rem" }}>Our vision</h2>
          <p className="lead">
            Become a trusted global technology partner that helps businesses adapt, grow, and succeed in a
            fast-changing digital world.
          </p>
          <ul>
            <li>Be the preferred partner for complex digital architectures</li>
            <li>Set a global standard for transparent code delivery</li>
            <li>Drive digital transformation in emerging and established markets</li>
          </ul>
        </div>
      </section>

      {/* CORE VALUES (existing component) */}
      <CoreValuesShowcase />

      {/* STORY */}
      <section className="ab-sec">
        <Container wide>
          <div className="ab-story ab-pad">
            <div className="ab-story-stick">
              <p className="ab-kicker">Our commitment</p>
              <h2 className="ab-h2">Enterprise value through modern engineering.</h2>
              <p className="ab-body" style={{ marginTop: "1.5rem" }}>
                We build SaaS platforms, web applications, and enterprise systems that streamline operations, reduce
                technical debt, and scale efficiently. We work with enterprises and high-growth startups in India,
                the United States, and international markets.
              </p>
            </div>
            <div>
              {story.map((s) => (
                <div className="ab-story-row" key={s.title}>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="ab-cta">
        <Container wide>
          <div className="ab-pad">
            <h2>Have a system in mind? Let&apos;s build it.</h2>
            <Link href="/contact" className="ab-bigcta">
              <span>Start a conversation</span>
              <ArrowUpRight size={44} />
            </Link>
            <div className="ab-cta-sub">
              <span>Talk to our senior architects about requirements, scale, or your IT roadmap.</span>
              <Link href="/services">Explore all services</Link>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}