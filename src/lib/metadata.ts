import { Metadata } from "next";

export const siteConfig = {
  name: "Roacs Corporation",
  legalName: "Roacs Corporation",
  description: "Enterprise IT consulting, custom software development, cloud infrastructure, AI solutions, and high-performance digital engineering.",
  url: "https://www.roacs.com",
  ogImage: "https://www.roacs.com/logos/roacs-logo.png",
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
    offices: [
      {
        label: "India (HQ)",
        streetAddress: "82, KRM Residency, Sarcarsamakulam, Kovilpalayam",
        addressLocality: "Coimbatore",
        addressRegion: "Tamil Nadu",
        postalCode: "641107",
        addressCountry: "IN",
        telephone: "+91 93632 82216",
      },
      {
        label: "USA",
        streetAddress: "3417 3rd St N",
        addressLocality: "Saint Cloud",
        addressRegion: "MN",
        postalCode: "56303",
        addressCountry: "US",
        telephone: "+1 320-316-2929",
      },
      {
        label: "Chile",
        streetAddress: "860, Santiago",
        addressLocality: "Santiago",
        addressRegion: "Región Metropolitana de Santiago",
        postalCode: "",
        addressCountry: "CL",
        telephone: "+1 320-316-2929",
      },
      {
        label: "Réunion",
        streetAddress: "670, chemin Lagourgue",
        addressLocality: "Saint-André",
        addressRegion: "Réunion",
        postalCode: "97440",
        addressCountry: "RE",
        telephone: "+1 320-316-2929",
      },
    ],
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
  noIndex = false,
  languages,
  ogLocale = "en_US",
}: {
  title?: string;
  description?: string;
  image?: string;
  path?: string;
  keywords?: string[];
  type?: "website" | "article";
  publishedTime?: string;
  noIndex?: boolean;
  languages?: Record<string, string>;
  ogLocale?: string;
} = {}): Metadata {
  const cleanedTitle = title
    ? title.replace(/\s*[|—-]\s*Roacs Corporation\s*$/i, "").trim()
    : "";
  const fullTitle = cleanedTitle
    ? /\bRoacs Corporation\b/i.test(cleanedTitle)
      ? cleanedTitle
      : `${cleanedTitle} | ${siteConfig.name}`
    : `${siteConfig.name} — IT Consulting & Software Development`;

  const normalizedPath = path ? (path.startsWith("/") ? path : `/${path}`) : "";
  const canonicalUrl = `${siteConfig.url}${normalizedPath || "/"}`;
  const absoluteImage = image.startsWith("http")
    ? image
    : `${siteConfig.url}${image.startsWith("/") ? image : `/${image}`}`;

  const normalizedLanguages = languages
    ? Object.fromEntries(
        Object.entries(languages).map(([code, href]) => [
          code,
          href.startsWith("http")
            ? href
            : `${siteConfig.url}${href.startsWith("/") ? href : `/${href}`}`,
        ])
      )
    : undefined;

  return {
    title: fullTitle,
    description,
    ...(keywords && keywords.length > 0 ? { keywords } : {}),
    metadataBase: new URL(siteConfig.url),
    alternates: {
      canonical: canonicalUrl,
      ...(normalizedLanguages ? { languages: normalizedLanguages } : {}),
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
      locale: ogLocale,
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
    "email": siteConfig.contact.email,
    "areaServed": ["IN", "US", "CL", "RE", "GB", "AE", "EU"],
    "knowsAbout": [
      "Custom Software Development",
      "Enterprise Web Application Development",
      "Mobile App Development",
      "Applied AI & Enterprise RAG Systems",
      "Cloud Infrastructure & DevOps",
      "UI/UX Design & Design Systems",
      "Strategic IT Consultancy",
      "Material & Inventory Management Software",
      "Digital Transformation",
      "API & Microservices Architecture"
    ],
    "address": {
      "@type": "PostalAddress",
      "streetAddress": siteConfig.contact.address.streetAddress,
      "addressLocality": siteConfig.contact.address.addressLocality,
      "addressRegion": siteConfig.contact.address.addressRegion,
      "postalCode": siteConfig.contact.address.postalCode,
      "addressCountry": siteConfig.contact.address.addressCountry
    },
    "location": siteConfig.contact.offices.map((office) => ({
      "@type": "Place",
      "name": `${siteConfig.name} — ${office.label}`,
      "address": {
        "@type": "PostalAddress",
        "streetAddress": office.streetAddress,
        "addressLocality": office.addressLocality,
        "addressRegion": office.addressRegion,
        ...(office.postalCode ? { "postalCode": office.postalCode } : {}),
        "addressCountry": office.addressCountry,
      },
      "telephone": office.telephone,
    })),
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

export function generateFaqSchema(
  items: Array<{ question: string; answer: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": items.map((item) => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.answer,
      },
    })),
  };
}

export function generateServiceSchema({
  name,
  description,
  path,
  image,
  features = [],
}: {
  name: string;
  description: string;
  path: string;
  image?: string;
  features?: string[];
}) {
  const url = `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
  const absoluteImage = image
    ? image.startsWith("http")
      ? image
      : `${siteConfig.url}${image.startsWith("/") ? image : `/${image}`}`
    : siteConfig.ogImage;

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": name,
    "description": description,
    "url": url,
    "image": absoluteImage,
    "provider": {
      "@id": `${siteConfig.url}/#organization`,
    },
    "areaServed": ["IN", "US", "GB", "AE", "EU"],
    ...(features.length > 0
      ? {
          "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": `${name} Capabilities`,
            "itemListElement": features.map((f) => ({
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": f,
              },
            })),
          },
        }
      : {}),
  };
}

export function generateSoftwareApplicationSchema({
  name,
  description,
  path,
  category = "BusinessApplication",
  image,
  features = [],
}: {
  name: string;
  description: string;
  path: string;
  category?: string;
  image?: string;
  features?: string[];
}) {
  const url = `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
  const absoluteImage = image
    ? image.startsWith("http")
      ? image
      : `${siteConfig.url}${image.startsWith("/") ? image : `/${image}`}`
    : siteConfig.ogImage;

  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": name,
    "description": description,
    "url": url,
    "image": absoluteImage,
    "applicationCategory": category,
    "operatingSystem": "Web, Cloud",
    "publisher": {
      "@id": `${siteConfig.url}/#organization`,
    },
    ...(features.length > 0 ? { "featureList": features } : {}),
  };
}

export function generateArticleSchema({
  type = "Article",
  headline,
  description,
  path,
  image,
  datePublished,
  dateModified,
  authorName = "Roacs Team",
  authorRole,
  keywords,
  articleSection,
}: {
  type?: "Article" | "BlogPosting" | "TechArticle";
  headline: string;
  description: string;
  path: string;
  image?: string;
  datePublished?: string;
  dateModified?: string;
  authorName?: string;
  authorRole?: string;
  keywords?: string[];
  articleSection?: string;
}) {
  const url = `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
  const absoluteImage = image
    ? image.startsWith("http")
      ? image
      : `${siteConfig.url}${image.startsWith("/") ? image : `/${image}`}`
    : siteConfig.ogImage;

  return {
    "@context": "https://schema.org",
    "@type": type,
    "headline": headline,
    "description": description,
    "url": url,
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": url,
    },
    "image": absoluteImage,
    ...(datePublished ? { "datePublished": datePublished } : {}),
    ...(dateModified ? { "dateModified": dateModified } : {}),
    ...(articleSection ? { "articleSection": articleSection } : {}),
    ...(keywords && keywords.length > 0 ? { "keywords": keywords.join(", ") } : {}),
    "author": {
      "@type": "Person",
      "name": authorName,
      ...(authorRole ? { "jobTitle": authorRole } : {}),
    },
    "publisher": {
      "@id": `${siteConfig.url}/#organization`,
    },
  };
}

export function generateLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "ProfessionalService"],
    "@id": `${siteConfig.url}/#localbusiness`,
    "name": siteConfig.name,
    "url": siteConfig.url,
    "logo": `${siteConfig.url}/logos/roacs-logo.png`,
    "image": siteConfig.ogImage,
    "email": siteConfig.contact.email,
    "telephone": siteConfig.contact.phoneIndia,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": siteConfig.contact.address.streetAddress,
      "addressLocality": siteConfig.contact.address.addressLocality,
      "addressRegion": siteConfig.contact.address.addressRegion,
      "postalCode": siteConfig.contact.address.postalCode,
      "addressCountry": siteConfig.contact.address.addressCountry,
    },
    "contactPoint": [
      {
        "@type": "ContactPoint",
        "telephone": siteConfig.contact.phoneIndia,
        "contactType": "customer service",
        "areaServed": "IN",
        "availableLanguage": ["English", "Tamil", "Hindi"],
      },
      {
        "@type": "ContactPoint",
        "telephone": siteConfig.contact.phoneUSA,
        "contactType": "sales",
        "areaServed": "US",
        "availableLanguage": ["English"],
      },
    ],
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        "opens": "10:00",
        "closes": "16:00",
      },
    ],
    "parentOrganization": {
      "@id": `${siteConfig.url}/#organization`,
    },
    "sameAs": [
      "https://www.linkedin.com/company/roacs",
    ],
  };
}

export function generateContactPageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${siteConfig.url}/contact#webpage`,
    "url": `${siteConfig.url}/contact`,
    "name": `Contact ${siteConfig.name}`,
    "description":
      "Contact Roacs Corporation for custom software, enterprise AI, cloud platforms, and IT consulting across our global offices.",
    "mainEntity": {
      "@id": `${siteConfig.url}/#localbusiness`,
    },
  };
}

export function generateItemListSchema({
  name,
  items,
}: {
  name: string;
  items: Array<{ name: string; path: string }>;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": name,
    "numberOfItems": items.length,
    "itemListElement": items.map((item, idx) => ({
      "@type": "ListItem",
      "position": idx + 1,
      "name": item.name,
      "url": `${siteConfig.url}${item.path.startsWith("/") ? item.path : `/${item.path}`}`,
    })),
  };
}
