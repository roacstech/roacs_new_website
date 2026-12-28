import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 90, 95, 100],
  },
  experimental: {
    cpus: 1,
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "roacs.com" }],
        destination: "https://www.roacs.com/:path*",
        permanent: true,
      },
      {
        source: "/about.html",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/services.html",
        destination: "/services",
        permanent: true,
      },
      {
        source: "/products.html",
        destination: "/products",
        permanent: true,
      },
      {
        source: "/industries.html",
        destination: "/industries",
        permanent: true,
      },
      {
        source: "/projects.html",
        destination: "/case-studies",
        permanent: true,
      },
      {
        source: "/projects",
        destination: "/case-studies",
        permanent: true,
      },
      {
        source: "/projects/:slug",
        destination: "/case-studies/:slug",
        permanent: true,
      },
      {
        source: "/case-studies.html",
        destination: "/case-studies",
        permanent: true,
      },
      {
        source: "/insights.html",
        destination: "/insights",
        permanent: true,
      },
      {
        source: "/blog.html",
        destination: "/blog",
        permanent: true,
      },
      {
        source: "/products/material-management",
        destination: "/material-management",
        permanent: true,
      },
      {
        source: "/products/material-management-software",
        destination: "/material-management",
        permanent: true,
      },
      {
        source: "/products/accupose",
        destination: "/products/posture-ai",
        permanent: true,
      },
      {
        source: "/products/ppe-detection",
        destination: "/products/ppe-detection-software",
        permanent: true,
      },
      {
        source: "/services/web-application-development",
        destination: "/services/web-development",
        permanent: true,
      },
      {
        source: "/services/mobile-app-development",
        destination: "/services/mobile-development",
        permanent: true,
      },
      {
        source: "/services/cloud-devops-solutions",
        destination: "/services/cloud-devops",
        permanent: true,
      },
      {
        source: "/contact.html",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/team.html",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/faq.html",
        destination: "/faq",
        permanent: true,
      },
      {
        source: "/material-management.html",
        destination: "/material-management",
        permanent: true,
      },
      {
        source: "/blog-grid.html",
        destination: "/insights",
        permanent: true,
      },
      {
        source: "/blog-standard.html",
        destination: "/insights",
        permanent: true,
      },
      {
        source: "/blog-details.html",
        destination: "/insights",
        permanent: true,
      },
      {
        source: "/blog-details-2.html",
        destination: "/insights",
        permanent: true,
      },
      {
        source: "/it-consultancy.html",
        destination: "/services/IT-consultancy",
        permanent: true,
      },
      {
        source: "/custom-software-development.html",
        destination: "/services/custom-software-development",
        permanent: true,
      },
      {
        source: "/web-app-development.html",
        destination: "/services/web-development",
        permanent: true,
      },
      {
        source: "/mobile-app-development.html",
        destination: "/services/mobile-development",
        permanent: true,
      },
      {
        source: "/ui-ux-design.html",
        destination: "/services/ui-ux-design",
        permanent: true,
      },
      {
        source: "/cloud-devops.html",
        destination: "/services/cloud-devops",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
