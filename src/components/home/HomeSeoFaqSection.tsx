import Link from "next/link";
import { Container } from "@/components/common/Container";

export const HOME_SEO_FAQS = [
  {
    question: "What custom software and AI services does Roacs Corporation build?",
    answer:
      "Roacs Corporation engineers custom web and enterprise software, Flutter mobile apps, private LLM and RAG knowledge systems, AI workflow automation, and cloud DevOps architectures with full source-code and IP ownership.",
  },
  {
    question: "Do you provide IT staff augmentation and dedicated developers from India?",
    answer:
      "Yes. Companies in the USA, UAE, Singapore, Canada, Europe, and India hire vetted Full Stack, Java Spring Boot, .NET Core, Flutter, and AWS DevOps engineers through Roacs with real timezone overlap, structured screening, and rapid onboarding.",
  },
  {
    question: "What travel portal and GDS API integrations does Roacs support?",
    answer:
      "We build B2B and B2C flight booking engines and travel portals integrating Amadeus, Travelport Galileo, Sabre, LCC, and NDC aggregators—covering fare rules, PNR creation, ticketing, agent wallets, markups, and sandbox-to-production certification.",
  },
  {
    question: "Which industry software products does Roacs offer?",
    answer:
      "Alongside custom engineering, Roacs builds Towing Management Software, AI EHS & PPE Detection Software, Material Management Software for construction and manufacturing, Knowledge AI, Posture AI, and Doc OCR AI.",
  },
  {
    question: "Where is Roacs located and how do we start an engagement?",
    answer:
      "Roacs Corporation is headquartered in Coimbatore, India, with international offices in the United States, Chile, and Réunion serving clients across North America, the Middle East, Asia-Pacific, and Africa. Every engagement starts with a scoped technical discovery and clear milestone plan.",
  },
];

export function HomeSeoFaqSection() {
  return (
    <section
      aria-labelledby="home-faq-heading"
      style={{
        backgroundColor: "#FAF9F6",
        color: "#0B1528",
        borderTop: "1px solid rgba(11, 21, 40, 0.08)",
        padding: "clamp(3rem, 5.5vw, 4.5rem) 0",
      }}
    >
      <Container wide>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "clamp(2rem, 4vw, 4rem)",
            alignItems: "start",
          }}
        >
          <div>
            <span
              style={{
                display: "inline-block",
                fontSize: "0.75rem",
                fontWeight: 700,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#A81010",
                marginBottom: "0.6rem",
              }}
            >
              Engineering & Delivery FAQ
            </span>
            <h2
              id="home-faq-heading"
              style={{
                fontFamily: "var(--font-bona-nova), Georgia, serif",
                fontSize: "clamp(1.75rem, 3vw, 2.45rem)",
                fontWeight: 700,
                lineHeight: 1.18,
                color: "#101D35",
                margin: "0 0 1rem",
              }}
            >
              Custom Software, Dedicated Teams & Vertical AI
            </h2>
            <p
              style={{
                fontSize: "0.96rem",
                lineHeight: 1.65,
                color: "#475569",
                maxWidth: "46ch",
                margin: "0 0 1.5rem",
              }}
            >
              Direct answers on how Roacs structures custom builds, staff augmentation, GDS travel portals, and vertical AI platforms.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem" }}>
              <Link
                href="/services/custom-software-development"
                style={{
                  fontSize: "0.84rem",
                  fontWeight: 600,
                  color: "#101D35",
                  border: "1px solid rgba(11, 21, 40, 0.16)",
                  backgroundColor: "#FFFFFF",
                  padding: "0.45rem 0.85rem",
                  textDecoration: "none",
                }}
              >
                Custom Software
              </Link>
              <Link
                href="/services/staff-augmentation"
                style={{
                  fontSize: "0.84rem",
                  fontWeight: 600,
                  color: "#101D35",
                  border: "1px solid rgba(11, 21, 40, 0.16)",
                  backgroundColor: "#FFFFFF",
                  padding: "0.45rem 0.85rem",
                  textDecoration: "none",
                }}
              >
                Staff Augmentation
              </Link>
              <Link
                href="/services/travel-software-development"
                style={{
                  fontSize: "0.84rem",
                  fontWeight: 600,
                  color: "#101D35",
                  border: "1px solid rgba(11, 21, 40, 0.16)",
                  backgroundColor: "#FFFFFF",
                  padding: "0.45rem 0.85rem",
                  textDecoration: "none",
                }}
              >
                Travel & GDS Portals
              </Link>
              <Link
                href="/products/towing-management-software"
                style={{
                  fontSize: "0.84rem",
                  fontWeight: 600,
                  color: "#101D35",
                  border: "1px solid rgba(11, 21, 40, 0.16)",
                  backgroundColor: "#FFFFFF",
                  padding: "0.45rem 0.85rem",
                  textDecoration: "none",
                }}
              >
                Towing Software
              </Link>
              <Link
                href="/products/ehs-ai-software"
                style={{
                  fontSize: "0.84rem",
                  fontWeight: 600,
                  color: "#101D35",
                  border: "1px solid rgba(11, 21, 40, 0.16)",
                  backgroundColor: "#FFFFFF",
                  padding: "0.45rem 0.85rem",
                  textDecoration: "none",
                }}
              >
                EHS AI Software
              </Link>
            </div>
          </div>

          <div style={{ borderTop: "1px solid rgba(11, 21, 40, 0.14)" }}>
            {HOME_SEO_FAQS.map((item) => (
              <details
                key={item.question}
                style={{ borderBottom: "1px solid rgba(11, 21, 40, 0.14)" }}
              >
                <summary
                  style={{
                    listStyle: "none",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "1rem",
                    padding: "1.1rem 0",
                    fontSize: "1rem",
                    fontWeight: 700,
                    color: "#0B1528",
                  }}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">+</span>
                </summary>
                <p
                  style={{
                    margin: "0 0 1.1rem",
                    fontSize: "0.93rem",
                    lineHeight: 1.65,
                    color: "#334155",
                  }}
                >
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
