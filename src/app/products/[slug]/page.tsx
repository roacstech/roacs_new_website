import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ChevronRight,
  CheckCircle2,
  Layers,
  ShieldCheck,
  Cpu,
} from "lucide-react";
import { Container } from "@/components/common/Container";
import { Button } from "@/components/common/Button";
import { ProductIcon } from "@/components/products/ProductIcon";
import { productsData, getProductBySlug } from "@/data/products";
import { constructMetadata } from "@/lib/metadata";

interface ProductDetailPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return productsData
    .filter((p) => p.slug !== "material-management")
    .map((p) => ({
      slug: p.slug,
    }));
}

export async function generateMetadata({
  params,
}: ProductDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};

  return constructMetadata({
    title: `${product.name} | Roacs Corporation`,
    description: product.shortDescription,
    path: `/products/${product.slug}`,
  });
}

export default async function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const otherProducts = productsData
    .filter((p) => p.slug !== product.slug)
    .slice(0, 3);

  return (
    <div style={{ backgroundColor: "#FFFFFF" }}>
      <style>{`
        .prod-breadcrumb-link {
          color: #64748B;
          text-decoration: none;
          transition: color 0.2s ease;
        }
        .prod-breadcrumb-link:hover {
          color: #ED1918;
        }
        .prod-hero-white-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.55rem;
          padding: 0.8rem 1.45rem;
          background-color: #FFFFFF;
          color: #101D35;
          border: 1px solid #CBD5E1;
          border-radius: 6px;
          font-size: 0.92rem;
          font-weight: 600;
          text-decoration: none;
          box-shadow: 0 6px 18px -6px rgba(16, 29, 53, 0.12);
          transition: border-color 0.2s ease, color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
        }
        .prod-hero-white-btn:hover {
          border-color: #ED1918;
          color: #ED1918;
          transform: translateY(-1px);
          box-shadow: 0 10px 24px -8px rgba(237, 25, 24, 0.2);
        }
        .prod-hero-navy-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.55rem;
          padding: 0.8rem 1.45rem;
          background-color: #101D35;
          color: #FFFFFF;
          border: 1px solid #101D35;
          border-radius: 6px;
          font-size: 0.92rem;
          font-weight: 600;
          text-decoration: none;
          transition: background-color 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
        }
        .prod-hero-navy-btn:hover {
          background-color: #ED1918;
          border-color: #ED1918;
          transform: translateY(-1px);
        }
        .prod-overview-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2.5rem;
          align-items: center;
        }
        @media (min-width: 960px) {
          .prod-overview-grid {
            grid-template-columns: 1.05fr 0.95fr;
            gap: clamp(2.5rem, 5vw, 4.5rem);
          }
        }
        .prod-highlight-card {
          background-color: rgba(255, 255, 255, 0.92);
          border: 1px solid #E2E8F0;
          border-radius: 8px;
          padding: 1.85rem 1.65rem;
          box-shadow: 0 6px 24px -10px rgba(16, 29, 53, 0.08);
          transition: transform 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease;
        }
        .prod-highlight-card:hover {
          transform: translateY(-2px);
          border-color: rgba(237, 25, 24, 0.35);
          box-shadow: 0 14px 30px -12px rgba(16, 29, 53, 0.14);
        }
        .prod-companion-card {
          background-color: #FFFFFF;
          border-radius: 14px;
          border: 1px solid #E2E8F0;
          overflow: hidden;
          text-decoration: none;
          display: flex;
          flex-direction: column;
          box-shadow: 0 8px 24px -12px rgba(16, 29, 53, 0.08);
          transition: border-color 0.24s ease, transform 0.24s ease, box-shadow 0.24s ease;
        }
        .prod-companion-card:hover {
          border-color: #ED1918;
          transform: translateY(-4px);
          box-shadow: 0 20px 38px -14px rgba(16, 29, 53, 0.16);
        }
        .prod-companion-media img {
          transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .prod-companion-card:hover .prod-companion-media img {
          transform: scale(1.06);
        }
        .prod-companion-cta {
          color: #101D35;
          transition: color 0.2s ease, transform 0.2s ease;
        }
        .prod-companion-card:hover .prod-companion-cta {
          color: #ED1918;
          transform: translateX(3px);
        }
        .prod-hero-media {
          position: absolute;
          top: 0;
          right: 0;
          bottom: 0;
          left: 0;
          z-index: 0;
          pointer-events: none;
          overflow: hidden;
        }
        @media (min-width: 768px) {
          .prod-hero-media {
            left: 38%;
          }
        }
        .prod-hero-scrim {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            180deg,
            rgba(243, 245, 247, 0.94) 0%,
            rgba(243, 245, 247, 0.88) 65%,
            rgba(243, 245, 247, 0.72) 100%
          );
        }
        @media (min-width: 768px) {
          .prod-hero-scrim {
            background: linear-gradient(
              90deg,
              #F3F5F7 0%,
              rgba(243, 245, 247, 0.86) 14%,
              rgba(243, 245, 247, 0.25) 28%,
              rgba(243, 245, 247, 0) 40%
            );
          }
        }
      `}</style>

      {/* Full-Section Editorial Hero with Right HD Visual & Concentric Radial Arcs */}
      <section
        style={{
          position: "relative",
          backgroundColor: "#F3F5F7",
          borderBottom: "1px solid #E2E8F0",
          overflow: "hidden",
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          paddingTop: "calc(76px + 1.5rem)",
          paddingBottom: "clamp(3.5rem, 6vh, 5rem)",
        }}
      >
        {/* Right-Panel HD Photography + Exact Background-Matched Concentric Rings */}
        <div className="prod-hero-media" aria-hidden="true">
          <Image
            src={product.heroImage}
            alt={product.name}
            fill
            priority
            unoptimized
            quality={100}
            sizes="(max-width: 768px) 100vw, 62vw"
            style={{
              objectFit: "cover",
              objectPosition: "center center",
            }}
          />
          {/* Short Left Edge Feather Merging Into #F3F5F7 Without Washing Out Photo */}
          <div className="prod-hero-scrim" />

          {/* Concentric Architectural Radial Arcs */}
          <svg
            viewBox="0 0 920 760"
            preserveAspectRatio="xMidYMid slice"
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              pointerEvents: "none",
            }}
          >
            {/* Outer sweeping concentric arc */}
            <circle
              cx="560"
              cy="380"
              r="490"
              fill="none"
              stroke="#F3F5F7"
              strokeWidth="66"
              strokeOpacity="0.96"
              strokeDasharray="620 260 340 200"
              transform="rotate(148 560 380)"
            />
            {/* Mid-outer ring */}
            <circle
              cx="560"
              cy="380"
              r="360"
              fill="none"
              stroke="#F3F5F7"
              strokeWidth="48"
              strokeOpacity="0.92"
              strokeDasharray="490 210 310 175"
              transform="rotate(205 560 380)"
            />
            {/* Mid-inner ring */}
            <circle
              cx="560"
              cy="380"
              r="245"
              fill="none"
              stroke="#F3F5F7"
              strokeWidth="32"
              strokeOpacity="0.9"
              strokeDasharray="340 165 225 140"
              transform="rotate(32 560 380)"
            />
            {/* Inner portal ring */}
            <circle
              cx="560"
              cy="380"
              r="145"
              fill="none"
              stroke="#F3F5F7"
              strokeWidth="26"
              strokeOpacity="0.94"
              strokeDasharray="210 95 140 105"
              transform="rotate(-42 560 380)"
            />
          </svg>
        </div>

        <Container
          wide
          style={{
            position: "relative",
            zIndex: 2,
            flex: 1,
            display: "flex",
            flexDirection: "column",
            width: "100%",
          }}
        >
          {/* Integrated Top Breadcrumb Inside Full Section */}
          <nav
            aria-label="Breadcrumb"
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "0.4rem",
              fontSize: "0.84rem",
              fontWeight: 500,
              color: "#64748B",
            }}
          >
            <Link href="/" className="prod-breadcrumb-link">
              Home
            </Link>
            <ChevronRight size={14} color="#94A3B8" aria-hidden="true" />
            <Link href="/products" className="prod-breadcrumb-link">
              Products
            </Link>
            <ChevronRight size={14} color="#94A3B8" aria-hidden="true" />
            <span style={{ color: "#101D35", fontWeight: 600 }}>
              {product.shortName}
            </span>
          </nav>

          {/* Left Column Content Centered Vertically in Full Section */}
          <div
            style={{
              maxWidth: "540px",
              margin: "auto 0",
              padding: "clamp(2.5rem, 5vh, 4rem) 0",
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.45rem",
                padding: "0.35rem 0.85rem",
                borderRadius: "9999px",
                backgroundColor: "rgba(255, 255, 255, 0.94)",
                border: "1px solid #E2E8F0",
                color: "#101D35",
                fontSize: "0.76rem",
                fontWeight: 700,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                marginBottom: "1.15rem",
              }}
            >
              <ProductIcon name={product.icon} size={14} color="#ED1918" />
              <span>{product.badge}</span>
            </div>

            <h1
              style={{
                fontFamily: '"Plus Jakarta Sans", var(--font-heading), sans-serif',
                fontSize: "clamp(2.15rem, 3.8vw, 3.25rem)",
                fontWeight: 700,
                color: "#101D35",
                lineHeight: 1.12,
                letterSpacing: "-0.025em",
                margin: "0 0 1rem",
              }}
            >
              {product.name}
            </h1>

            <p
              style={{
                fontSize: "clamp(0.98rem, 1.25vw, 1.08rem)",
                color: "#334155",
                lineHeight: 1.65,
                maxWidth: "48ch",
                margin: "0 0 2rem",
              }}
            >
              {product.heroSubtitle}
            </p>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: "0.85rem",
              }}
            >
              <Link href="/contact" className="prod-hero-white-btn">
                <span>Schedule Platform Demo</span>
                <ArrowRight size={15} color="#ED1918" />
              </Link>
              <Link href="#modules" className="prod-hero-navy-btn">
                <span>Explore Modules</span>
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* Editorial Narrative + Key Highlights Section */}
      <section
        style={{
          background: "linear-gradient(180deg, #F8FAFC 0%, #F1F5F9 100%)",
          padding: "clamp(3.25rem, 6vw, 4.75rem) 0",
          borderBottom: "1px solid #E2E8F0",
        }}
      >
        <Container wide>
          {/* 2-Column Editorial Intro + Framed Product Visual */}
          <div className="prod-overview-grid">
            <div style={{ maxWidth: "580px" }}>
              <h2
                style={{
                  fontFamily: '"Plus Jakarta Sans", var(--font-heading), sans-serif',
                  fontSize: "clamp(1.65rem, 2.7vw, 2.3rem)",
                  fontWeight: 700,
                  color: "#101D35",
                  lineHeight: 1.2,
                  letterSpacing: "-0.02em",
                  margin: "0 0 1.25rem",
                }}
              >
                {product.tagline}
              </h2>

              <p
                style={{
                  fontSize: "1rem",
                  lineHeight: 1.72,
                  color: "#334155",
                  margin: "0 0 1rem",
                }}
              >
                {product.overview}
              </p>

              <p
                style={{
                  fontSize: "0.96rem",
                  lineHeight: 1.7,
                  color: "#475569",
                  margin: "0 0 1.75rem",
                }}
              >
                {product.shortDescription}
              </p>

              <Link href="/contact" className="prod-hero-white-btn">
                <span>Request Technical Briefing</span>
                <ArrowRight size={15} color="#ED1918" />
              </Link>
            </div>

            {/* Right Framed Media Preview Card */}
            <div
              style={{
                position: "relative",
                aspectRatio: "16 / 10",
                width: "100%",
                borderRadius: "12px",
                overflow: "hidden",
                border: "1px solid rgba(16, 29, 53, 0.1)",
                boxShadow: "0 20px 50px -15px rgba(16, 29, 53, 0.18)",
                backgroundColor: "#0B1424",
              }}
            >
              <Image
                src={product.heroImage}
                alt={`${product.shortName} preview`}
                fill
                unoptimized
                quality={100}
                sizes="(max-width: 960px) 100vw, 48vw"
                style={{ objectFit: "cover", objectPosition: "center center" }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(180deg, rgba(11, 20, 36, 0.15) 0%, rgba(11, 20, 36, 0.72) 100%)",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  bottom: "1.35rem",
                  left: "1.5rem",
                  right: "1.5rem",
                  color: "#FFFFFF",
                }}
              >
                <div
                  style={{
                    fontSize: "0.72rem",
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "#CBD5E1",
                    marginBottom: "0.25rem",
                  }}
                >
                  {product.category}
                </div>
                <div
                  style={{
                    fontSize: "clamp(1.05rem, 1.5vw, 1.3rem)",
                    fontWeight: 700,
                    lineHeight: 1.3,
                  }}
                >
                  Built for enterprise deployment with {product.shortName}
                </div>
              </div>
            </div>
          </div>

          {/* Key Highlights Grid */}
          <div style={{ marginTop: "clamp(3rem, 5.5vw, 4.25rem)" }}>
            <h2
              style={{
                fontFamily: '"Plus Jakarta Sans", var(--font-heading), sans-serif',
                fontSize: "clamp(1.55rem, 2.4vw, 2.05rem)",
                fontWeight: 700,
                color: "#101D35",
                letterSpacing: "-0.02em",
                margin: "0 0 1.5rem",
              }}
            >
              Key Highlights
            </h2>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                gap: "1.25rem",
              }}
            >
              {product.metrics.map((m) => (
                <div key={m.label} className="prod-highlight-card">
                  <div
                    style={{
                      fontFamily: '"Plus Jakarta Sans", var(--font-heading), sans-serif',
                      fontSize: "clamp(2.35rem, 3.6vw, 3.1rem)",
                      fontWeight: 800,
                      color: "#101D35",
                      lineHeight: 1.05,
                      letterSpacing: "-0.03em",
                      marginBottom: "0.65rem",
                    }}
                  >
                    {m.value}
                  </div>
                  <div
                    style={{
                      fontSize: "0.95rem",
                      fontWeight: 700,
                      color: "#ED1918",
                      marginBottom: "0.3rem",
                    }}
                  >
                    {m.label}
                  </div>
                  <div
                    style={{
                      fontSize: "0.92rem",
                      color: "#475569",
                      lineHeight: 1.55,
                    }}
                  >
                    {m.detail}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Core Modules & Enterprise Specifications */}
      <section
        id="modules"
        style={{
          backgroundColor: "#FFFFFF",
          padding: "clamp(3.25rem, 6vw, 4.75rem) 0",
          scrollMarginTop: "76px",
        }}
      >
        <Container wide>
          <div style={{ maxWidth: "760px", marginBottom: "2.25rem" }}>
            <span
              style={{
                display: "inline-block",
                fontSize: "0.76rem",
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "#ED1918",
                marginBottom: "0.5rem",
              }}
            >
              Platform Architecture
            </span>
            <h2
              style={{
                fontFamily: '"Plus Jakarta Sans", var(--font-heading), sans-serif',
                fontSize: "clamp(1.75rem, 2.8vw, 2.3rem)",
                fontWeight: 700,
                letterSpacing: "-0.02em",
                color: "#101D35",
                margin: "0 0 0.65rem",
              }}
            >
              {product.shortName} Core Modules
            </h2>
            <p
              style={{
                fontSize: "1rem",
                lineHeight: 1.65,
                color: "#475569",
                margin: 0,
              }}
            >
              Modular capabilities engineered to integrate directly with your existing security, cloud, and operational stack.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(100%, 440px), 1fr))",
              gap: "1.75rem",
              marginBottom: "3.75rem",
            }}
          >
            {product.modules.map((mod, idx) => (
              <div
                key={mod.id}
                style={{
                  backgroundColor: "#F8FAFC",
                  borderRadius: "14px",
                  padding: "2rem",
                  border: "1px solid #E2E8F0",
                  borderTop: "3px solid #ED1918",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: "0.85rem",
                  }}
                >
                  <span
                    style={{
                      fontSize: "0.78rem",
                      fontWeight: 700,
                      color: "#ED1918",
                      letterSpacing: "0.06em",
                      textTransform: "uppercase",
                    }}
                  >
                    Module 0{idx + 1}
                  </span>
                  <Layers size={18} style={{ color: "#94A3B8" }} />
                </div>

                <h3
                  style={{
                    fontSize: "1.22rem",
                    fontWeight: 700,
                    color: "#101D35",
                    margin: "0 0 0.6rem 0",
                  }}
                >
                  {mod.title}
                </h3>

                <p
                  style={{
                    fontSize: "0.95rem",
                    color: "#475569",
                    lineHeight: 1.65,
                    margin: "0 0 1.25rem 0",
                  }}
                >
                  {mod.description}
                </p>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                  {mod.highlights.map((item) => (
                    <span
                      key={item}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "0.35rem",
                        padding: "0.35rem 0.75rem",
                        borderRadius: "9999px",
                        backgroundColor: "#FFFFFF",
                        border: "1px solid #E2E8F0",
                        fontSize: "0.8rem",
                        fontWeight: 600,
                        color: "#101D35",
                      }}
                    >
                      <CheckCircle2 size={13} style={{ color: "#ED1918" }} />
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Enterprise Impact & Native Integrations */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
              gap: "1.75rem",
              marginBottom: "4rem",
            }}
          >
            <div
              style={{
                backgroundColor: "#F8FAFC",
                borderRadius: "14px",
                padding: "1.85rem",
                border: "1px solid #E2E8F0",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.6rem",
                  marginBottom: "1rem",
                }}
              >
                <ShieldCheck size={20} style={{ color: "#ED1918" }} />
                <h3
                  style={{
                    fontSize: "1.12rem",
                    fontWeight: 700,
                    color: "#101D35",
                    margin: 0,
                  }}
                >
                  Enterprise Impact
                </h3>
              </div>
              <ul
                style={{
                  listStyle: "none",
                  padding: 0,
                  margin: 0,
                  display: "grid",
                  gap: "0.75rem",
                }}
              >
                {product.keyBenefits.map((benefit) => (
                  <li
                    key={benefit}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "0.55rem",
                      fontSize: "0.93rem",
                      color: "#334155",
                      lineHeight: 1.55,
                    }}
                  >
                    <CheckCircle2
                      size={16}
                      style={{ color: "#ED1918", flexShrink: 0, marginTop: "3px" }}
                    />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div
              style={{
                backgroundColor: "#F8FAFC",
                borderRadius: "14px",
                padding: "1.85rem",
                border: "1px solid #E2E8F0",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.6rem",
                  marginBottom: "1rem",
                }}
              >
                <Cpu size={20} style={{ color: "#ED1918" }} />
                <h3
                  style={{
                    fontSize: "1.12rem",
                    fontWeight: 700,
                    color: "#101D35",
                    margin: 0,
                  }}
                >
                  Native Integrations
                </h3>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.55rem" }}>
                {product.integrations.map((intg) => (
                  <span
                    key={intg}
                    style={{
                      padding: "0.45rem 0.85rem",
                      borderRadius: "8px",
                      backgroundColor: "#FFFFFF",
                      border: "1px solid #E2E8F0",
                      color: "#101D35",
                      fontSize: "0.85rem",
                      fontWeight: 600,
                    }}
                  >
                    {intg}
                  </span>
                ))}
              </div>

              <h4
                style={{
                  fontSize: "0.85rem",
                  fontWeight: 700,
                  color: "#64748B",
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                  margin: "1.5rem 0 0.75rem",
                }}
              >
                Built For Industries
              </h4>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                {product.idealFor.map((ind) => (
                  <span
                    key={ind}
                    style={{
                      padding: "0.35rem 0.75rem",
                      borderRadius: "9999px",
                      border: "1px solid rgba(237, 25, 24, 0.28)",
                      backgroundColor: "#FFFFFF",
                      color: "#ED1918",
                      fontSize: "0.82rem",
                      fontWeight: 600,
                    }}
                  >
                    {ind}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Explore Other Platforms Strip */}
          <div style={{ marginBottom: "4rem" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: "1rem",
                marginBottom: "1.5rem",
              }}
            >
              <h3
                style={{
                  fontSize: "1.35rem",
                  fontWeight: 700,
                  color: "#101D35",
                  margin: 0,
                }}
              >
                Explore Companion Roacs Platforms
              </h3>
              <Link
                href="/products"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.4rem",
                  fontSize: "0.9rem",
                  fontWeight: 600,
                  color: "#ED1918",
                  textDecoration: "none",
                }}
              >
                <span>View All Products</span>
                <ArrowRight size={16} />
              </Link>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                gap: "1.5rem",
              }}
            >
              {otherProducts.map((other) => (
                <Link
                  key={other.slug}
                  href={other.href}
                  className="prod-companion-card"
                >
                  {/* Visual Cover Frame */}
                  <div
                    className="prod-companion-media"
                    style={{
                      position: "relative",
                      width: "100%",
                      height: "185px",
                      overflow: "hidden",
                      backgroundColor: "#0B1424",
                    }}
                  >
                    <Image
                      src={other.heroImage}
                      alt={other.shortName}
                      fill
                      unoptimized
                      quality={100}
                      sizes="(max-width: 768px) 100vw, 33vw"
                      style={{ objectFit: "cover", objectPosition: "center center" }}
                    />
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        background:
                          "linear-gradient(180deg, rgba(11, 20, 36, 0.12) 0%, rgba(11, 20, 36, 0.62) 100%)",
                      }}
                    />
                    <div
                      style={{
                        position: "absolute",
                        top: "0.9rem",
                        left: "0.9rem",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "0.4rem",
                        padding: "0.3rem 0.7rem",
                        borderRadius: "9999px",
                        backgroundColor: "rgba(11, 20, 36, 0.78)",
                        backdropFilter: "blur(8px)",
                        border: "1px solid rgba(255, 255, 255, 0.18)",
                        color: "#FFFFFF",
                        fontSize: "0.72rem",
                        fontWeight: 600,
                        letterSpacing: "0.03em",
                      }}
                    >
                      <ProductIcon name={other.icon} size={13} color="#ED1918" />
                      <span>{other.badge}</span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div
                    style={{
                      padding: "1.35rem 1.45rem 1.5rem",
                      display: "flex",
                      flexDirection: "column",
                      flexGrow: 1,
                    }}
                  >
                    <div
                      style={{
                        fontWeight: 700,
                        color: "#101D35",
                        fontSize: "1.08rem",
                        marginBottom: "0.4rem",
                      }}
                    >
                      {other.shortName}
                    </div>
                    <div
                      style={{
                        fontSize: "0.88rem",
                        color: "#475569",
                        lineHeight: 1.55,
                        marginBottom: "1.2rem",
                        flexGrow: 1,
                      }}
                    >
                      {other.tagline}
                    </div>
                    <div
                      className="prod-companion-cta"
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "0.4rem",
                        fontSize: "0.84rem",
                        fontWeight: 700,
                      }}
                    >
                      <span>Explore Platform</span>
                      <ArrowRight size={14} />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Deep Roacs Navy Consultation CTA Card */}
          <div
            style={{
              backgroundColor: "var(--color-primary-navy)",
              color: "#FFFFFF",
              borderRadius: "var(--radius-lg)",
              padding: "clamp(2rem, 5vw, 3.5rem) clamp(1.25rem, 4vw, 2.5rem)",
              textAlign: "center",
            }}
          >
            <h2
              style={{
                fontSize: "clamp(1.5rem, 3.8vw, 2rem)",
                fontWeight: 800,
                color: "#FFFFFF",
                marginBottom: "1rem",
                lineHeight: 1.25,
              }}
            >
              Ready to deploy {product.shortName} for your enterprise?
            </h2>
            <p
              style={{
                fontSize: "clamp(0.925rem, 2vw, 1.05rem)",
                color: "var(--color-muted-blue)",
                maxWidth: "680px",
                margin: "0 auto 2rem auto",
                lineHeight: 1.6,
              }}
            >
              Schedule a live technical walkthrough with Roacs solution architects to review security, integrations, and rollout timelines.
            </p>
            <div style={{ display: "flex", justifyContent: "center" }}>
              <Button
                href="/contact"
                variant="primary"
                size="md"
                icon={<ArrowRight size={18} />}
              >
                Request Enterprise Consultation
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
