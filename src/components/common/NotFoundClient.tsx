"use client";

import { Container } from "@/components/common/Container";
import { Button } from "@/components/common/Button";
import { Home, Compass } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { SITE_MISC_TRANSLATIONS } from "@/lib/translations/siteMisc";

export function NotFoundClient() {
  const { locale } = useLanguage();
  const nf = SITE_MISC_TRANSLATIONS[locale].notFound;

  return (
    <div
      style={{
        backgroundColor: "var(--color-primary-navy)",
        color: "#FFFFFF",
        minHeight: "70vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "4rem 0",
      }}
    >
      <Container>
        <div
          style={{
            maxWidth: "600px",
            margin: "0 auto",
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontSize: "clamp(4.5rem, 10vw, 7rem)",
              fontWeight: 800,
              color: "var(--color-brand-accent)",
              lineHeight: 1,
              fontFamily: "monospace",
              marginBottom: "1rem",
            }}
          >
            404
          </div>

          <h1
            style={{
              fontSize: "clamp(1.75rem, 3vw, 2.25rem)",
              fontWeight: 700,
              color: "#FFFFFF",
              marginBottom: "1rem",
            }}
          >
            {nf.title}
          </h1>

          <p
            style={{
              fontSize: "1.05rem",
              color: "var(--color-muted-blue)",
              lineHeight: 1.6,
              marginBottom: "2.5rem",
            }}
          >
            {nf.description}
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
            <Button
              href="/"
              variant="primary"
              icon={<Home size={16} />}
              iconPosition="left"
            >
              {nf.homeBtn}
            </Button>

            <Button
              href="/services"
              variant="secondary"
              icon={<Compass size={16} />}
              iconPosition="left"
            >
              {nf.servicesBtn}
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
}
