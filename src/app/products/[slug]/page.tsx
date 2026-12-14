import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, CheckCircle2, Layers, ShieldCheck, Cpu } from "lucide-react";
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

export async function generateMetadata({ params }: ProductDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};

  return constructMetadata({
    title: `${product.name} | Roacs Corporation`,
    description: product.shortDescription,
    path: `/products/${product.slug}`,
  });
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const otherProducts = productsData.filter((p) => p.slug !== product.slug).slice(0, 3);

  return (
    <div>
      {/* Full-Bleed Editorial Hero matching Material Management */}
      <section className="material-hero-section">
        <div
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 0,
            pointerEvents: "none",
            overflow: "hidden",
          }}
          aria-hidden="true"
        >
          <Image
            src={product.heroImage}
            alt={product.name}
            fill
            priority
            sizes="100vw"
            style={{ objectFit: "cover", objectPosition: "center center" }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(ellipse at center, rgba(10, 15, 24, 0.78) 0%, rgba(10, 15, 24, 0.62) 60%, rgba(10, 15, 24, 0.5) 100%)",
            }}
          />
        </div>

        <Container wide style={{ position: "relative", zIndex: 2 }}>
          <div style={{ maxWidth: "880px", margin: "0 auto", textAlign: "center" }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                padding: "0.4rem 1rem",
                borderRadius: "9999px",
                backgroundColor: "rgba(15, 23, 42, 0.72)",
                backdropFilter: "blur(8px)",
                border: "1px solid rgba(255, 255, 255, 0.2)",
                color: "#FFFFFF",
                fontSize: "0.78rem",
                fontWeight: 700,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                marginBottom: "1.25rem",
              }}
            >
              <ProductIcon name={product.icon} size={15} color="#ED1918" />
              <span>{product.badge}</span>
            </div>

            <h1
              className="material-hero-title"
              style={{
                fontFamily: "var(--font-heading), sans-serif",
                fontSize: "clamp(2rem, 4.4vw, 3.45rem)",
                fontWeight: 800,
                color: "#FFFFFF",
                lineHeight: 1.12,
                letterSpacing: "-0.015em",
                textTransform: "uppercase",
                margin: "0 auto 1.25rem",
                textShadow: "0 4px 24px rgba(0, 0, 0, 0.48)",
              }}
            >
              {product.heroHeadline}
            </h1>

            <p
              style={{
                fontSize: "clamp(1rem, 1.3vw, 1.125rem)",
                color: "rgba(241, 245, 249, 0.92)",
                lineHeight: 1.6,
                maxWidth: "680px",
                margin: "0 auto 2.15rem",
                textShadow: "0 2px 10px rgba(0, 0, 0, 0.35)",
              }}
            >
              {product.heroSubtitle}
            </p>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "center",
                gap: "1rem",
              }}
            >
              <Link href="/contact" className="material-hero-primary-btn">
                Schedule Platform Demo
              </Link>
              <Link href="#modules" className="material-hero-secondary-btn">
                Explore Modules
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* Main Content Band */}
      <section
        id="modules"
        style={{
          backgroundColor: "#F8FAFC",
          padding: "clamp(3rem, 5.5vw, 4.5rem) 0 clamp(3.5rem, 6vw, 5rem)",
          scrollMarginTop: "76px",
        }}
      >
        <style>{`
          .product-back-pill {
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            padding: 0.55rem 1.15rem;
            background-color: #FFFFFF;
            border: 1px solid #E2E8F0;
            border-radius: 9999px;
            box-shadow: 0 4px 12px -4px rgba(16, 29, 53, 0.08);
            font-size: 0.86rem;
            font-weight: 600;
            color: #101D35;
            text-decoration: none;
            transition: border-color 0.2s ease, color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
          }
          .product-back-pill:hover {
            border-color: #ED1918;
            color: #ED1918;
            transform: translateX(-2px);
            box-shadow: 0 8px 18px -6px rgba(237, 25, 24, 0.16);
          }
        `}</style>
        <Container wide>
          {/* Back Navigation Pill & Breadcrumb Bar */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "1rem",
              marginBottom: "2.5rem",
              paddingBottom: "1.25rem",
              borderBottom: "1px solid rgba(16, 29, 53, 0.08)",
            }}
          >
            <Link href="/products" className="product-back-pill">
              <ArrowLeft size={15} />
              <span>All Enterprise Products</span>
            </Link>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                fontSize: "0.84rem",
                fontWeight: 500,
                color: "#64748B",
              }}
            >
              <Link href="/products" style={{ color: "#64748B", textDecoration: "none" }}>
                Products
              </Link>
              <span aria-hidden="true">/</span>
              <span style={{ color: "#101D35", fontWeight: 600 }}>{product.shortName}</span>
            </div>
          </div>

          {/* Metrics Strip */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "1.25rem",
              marginBottom: "3.75rem",
            }}
          >
            {product.metrics.map((m) => (
              <div
                key={m.label}
                style={{
                  backgroundColor: "#FFFFFF",
                  borderRadius: "14px",
                  padding: "1.5rem",
                  border: "1px solid rgba(16, 29, 53, 0.08)",
                  boxShadow: "0 10px 24px -10px rgba(16, 29, 53, 0.08)",
                }}
              >
                <div
                  style={{
                    fontSize: "clamp(1.75rem, 3vw, 2.25rem)",
                    fontWeight: 800,
                    color: "#9E1232",
                    lineHeight: 1.1,
                    marginBottom: "0.35rem",
                  }}
                >
                  {m.value}
                </div>
                <div style={{ fontSize: "0.98rem", fontWeight: 700, color: "#101D35" }}>
                  {m.label}
                </div>
                <div style={{ fontSize: "0.84rem", color: "#64748B", marginTop: "0.25rem" }}>
                  {m.detail}
                </div>
              </div>
            ))}
          </div>

          {/* Overview + Core Modules Grid */}
          <div style={{ maxWidth: "780px", marginBottom: "2.25rem" }}>
            <h2
              style={{
                fontFamily: '"Plus Jakarta Sans", var(--font-heading), sans-serif',
                fontSize: "clamp(1.8rem, 3vw, 2.4rem)",
                fontWeight: 800,
                letterSpacing: "-0.02em",
                color: "#101D35",
                margin: "0 0 0.75rem",
              }}
            >
              {product.name} Capabilities
            </h2>
            <p
              style={{
                fontSize: "1.05rem",
                lineHeight: 1.7,
                color: "#475569",
                margin: 0,
              }}
            >
              {product.overview}
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 440px), 1fr))",
              gap: "1.75rem",
              marginBottom: "3.75rem",
            }}
          >
            {product.modules.map((mod, idx) => (
              <div
                key={mod.id}
                style={{
                  backgroundColor: "#FFFFFF",
                  borderRadius: "16px",
                  padding: "2rem",
                  border: "1px solid rgba(16, 29, 53, 0.08)",
                  boxShadow: "0 12px 30px -12px rgba(16, 29, 53, 0.08)",
                  borderTop: "3px solid #9E1232",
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
                      color: "#9E1232",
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
                    fontSize: "1.25rem",
                    fontWeight: 700,
                    color: "#101D35",
                    margin: "0 0 0.65rem 0",
                  }}
                >
                  {mod.title}
                </h3>

                <p
                  style={{
                    fontSize: "0.95rem",
                    color: "#475569",
                    lineHeight: 1.6,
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
                        backgroundColor: "#F8FAFC",
                        border: "1px solid #E2E8F0",
                        fontSize: "0.8rem",
                        fontWeight: 600,
                        color: "#334155",
                      }}
                    >
                      <CheckCircle2 size={13} style={{ color: "#9E1232" }} />
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Benefits, Integrations & Ideal Industries */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
              gap: "1.75rem",
              marginBottom: "4rem",
            }}
          >
            <div
              style={{
                backgroundColor: "#FFFFFF",
                borderRadius: "16px",
                padding: "1.75rem",
                border: "1px solid rgba(16, 29, 53, 0.08)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "1rem" }}>
                <ShieldCheck size={20} style={{ color: "#9E1232" }} />
                <h3 style={{ fontSize: "1.1rem", fontWeight: 700, color: "#101D35", margin: 0 }}>
                  Enterprise Impact
                </h3>
              </div>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "0.75rem" }}>
                {product.keyBenefits.map((benefit) => (
                  <li
                    key={benefit}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "0.55rem",
                      fontSize: "0.92rem",
                      color: "#334155",
                      lineHeight: 1.5,
                    }}
                  >
                    <CheckCircle2 size={16} style={{ color: "#9E1232", flexShrink: 0, marginTop: "3px" }} />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div
              style={{
                backgroundColor: "#FFFFFF",
                borderRadius: "16px",
                padding: "1.75rem",
                border: "1px solid rgba(16, 29, 53, 0.08)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "1rem" }}>
                <Cpu size={20} style={{ color: "#9E1232" }} />
                <h3 style={{ fontSize: "1.1rem", fontWeight: 700, color: "#101D35", margin: 0 }}>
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
                      backgroundColor: "#F1F5F9",
                      color: "#1E293B",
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
                  fontSize: "0.9rem",
                  fontWeight: 700,
                  color: "#64748B",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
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
                      border: "1px solid rgba(158, 18, 50, 0.25)",
                      color: "#9E1232",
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
              <h3 style={{ fontSize: "1.35rem", fontWeight: 700, color: "#101D35", margin: 0 }}>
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
                  color: "#9E1232",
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
                gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                gap: "1.25rem",
              }}
            >
              {otherProducts.map((other) => (
                <Link
                  key={other.slug}
                  href={other.href}
                  style={{
                    backgroundColor: "#FFFFFF",
                    borderRadius: "12px",
                    padding: "1.25rem 1.35rem",
                    border: "1px solid rgba(16, 29, 53, 0.08)",
                    textDecoration: "none",
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "0.85rem",
                  }}
                >
                  <div
                    style={{
                      width: "36px",
                      height: "36px",
                      borderRadius: "8px",
                      backgroundColor: "rgba(158, 18, 50, 0.08)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <ProductIcon name={other.icon} size={18} color="#9E1232" />
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, color: "#101D35", fontSize: "0.98rem" }}>
                      {other.shortName}
                    </div>
                    <div style={{ fontSize: "0.83rem", color: "#64748B", marginTop: "0.2rem" }}>
                      {other.tagline}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* CTA Box matching Material Management */}
          <div
            className="material-cta-card"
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
