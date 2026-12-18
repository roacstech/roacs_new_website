import { Metadata } from "next";

export const siteConfig = {
  name: "Roacs Corporation",
  legalName: "Roacs Corporation",
  description: "Enterprise IT consulting, custom software development, cloud infrastructure, AI solutions, and high-performance digital engineering.",
  url: "https://roacs.com",
  ogImage: "https://roacs.com/logos/roacs-logo.png",
  contact: {
    email: "info@roacs.com",
    phoneIndia: "+91 93632 82216",
    phoneUSA: "+1 320-316-2929",
    address: {
      streetAddress: "82, KRM Residency, Sarcarsamakulam, Kovilpalayam",
      addressLocality: "Coimbatore",
      addressRegion: "Tamil Nadu",
      postalCode: "641107",
      addressCountry: "IN"
    },
    businessHours: "Mon - Sat: 10:00 AM - 4:00 PM IST"
  }
};

export function constructMetadata({
  title,
  description = siteConfig.description,
  image = siteConfig.ogImage,
  path = "",
  keywords,
  type = "website",
  publishedTime,
  noIndex = false
}: {
  title?: string;
  description?: string;
  image?: string;
  path?: string;
  keywords?: string[];
  type?: "website" | "article";
  publishedTime?: string;
  noIndex?: boolean;
} = {}): Metadata {
  const fullTitle = title
    ? `${title} | ${siteConfig.name}`
    : `${siteConfig.name} — IT Consulting & Software Development`;

  const normalizedPath = path ? (path.startsWith("/") ? path : `/${path}`) : "";
  const canonicalUrl = `${siteConfig.url}${normalizedPath || "/"}`;
  const absoluteImage = image.startsWith("http")
    ? image
    : `${siteConfig.url}${image.startsWith("/") ? image : `/${image}`}`;

  return {
    title: fullTitle,
    description,
    ...(keywords && keywords.length > 0 ? { keywords } : {}),
    metadataBase: new URL(siteConfig.url),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl,
      siteName: siteConfig.name,
      images: [
        {
          url: absoluteImage,
          width: 1200,
          height: 630,
          alt: fullTitle,
        },
      ],
      type,
      ...(type === "article" && publishedTime ? { publishedTime } : {}),
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [absoluteImage],
    },
    robots: {
      index: !noIndex,
      follow: !noIndex,
      googleBot: {
        index: !noIndex,
        follow: !noIndex,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    icons: {
      icon: [
        {
          url: "/logos/roacs-favicon-tight/favicon-16x16.png",
          sizes: "16x16",
          type: "image/png",
        },
        {
          url: "/logos/roacs-favicon-tight/favicon-32x32.png",
          sizes: "32x32",
          type: "image/png",
        },
        {
          url: "/logos/roacs-favicon-tight/favicon-48x48.png",
          sizes: "48x48",
          type: "image/png",
        },
      ],
      shortcut: "/logos/roacs-favicon-tight/favicon-32x32.png",
      apple: [
        {
          url: "/logos/roacs-favicon-package/apple-touch-icon.png",
          sizes: "180x180",
          type: "image/png",
        },
      ],
    },
  };
}

export function generateOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Corporation",
    "@id": `${siteConfig.url}/#organization`,
    "name": siteConfig.name,
    "legalName": siteConfig.legalName,
    "url": siteConfig.url,
    "logo": `${siteConfig.url}/logos/roacs-logo.png`,
    "description": siteConfig.description,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": siteConfig.contact.address.streetAddress,
      "addressLocality": siteConfig.contact.address.addressLocality,
      "addressRegion": siteConfig.contact.address.addressRegion,
      "postalCode": siteConfig.contact.address.postalCode,
      "addressCountry": siteConfig.contact.address.addressCountry
    },
    "contactPoint": [
      {
        "@type": "ContactPoint",
        "telephone": siteConfig.contact.phoneIndia,
        "contactType": "customer service",
        "areaServed": "IN",
        "availableLanguage": ["English", "Tamil", "Hindi"]
      },
      {
        "@type": "ContactPoint",
        "telephone": siteConfig.contact.phoneUSA,
        "contactType": "sales",
        "areaServed": "US",
        "availableLanguage": ["English"]
      }
    ],
    "sameAs": [
      "https://www.linkedin.com/company/roacs"
    ]
  };
}

export function generateWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    "url": siteConfig.url,
    "name": siteConfig.name,
    "description": siteConfig.description,
    "publisher": {
      "@id": `${siteConfig.url}/#organization`,
    },
    "inLanguage": ["en", "fr", "es", "ar"],
  };
}

export function generateBreadcrumbSchema(
  items: Array<{ name: string; path: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, idx) => ({
      "@type": "ListItem",
      "position": idx + 1,
      "name": item.name,
      "item": `${siteConfig.url}${item.path.startsWith("/") ? item.path : `/${item.path}`}`,
    })),
  };
}
