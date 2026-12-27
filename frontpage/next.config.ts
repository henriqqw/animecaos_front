import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import { UMAMI_URL } from "./src/lib/umami";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

// 'unsafe-inline' for scripts: pages are static, and Next.js writes its data into them as inline scripts.
// A nonce would need every page rendered per visit. Everything else is limited to what the site uses.
const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://platform.twitter.com https://syndication.twitter.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://syndication.twitter.com https://platform.twitter.com",
  "font-src 'self'",
  `connect-src 'self' ${UMAMI_URL} https://syndication.twitter.com`,
  "frame-src https://platform.twitter.com https://syndication.twitter.com https://www.instagram.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  // Not "upgrade-insecure-requests": it would break the tests, which run on http://localhost.
].join("; ");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // The repository root has its own lockfile; the app is this folder.
  turbopack: { root: __dirname },
  // Each language has its own root layout, so unknown URLs need a page of their own.
  // Styles travel inside the page: no request holds back the first paint.
  experimental: { globalNotFound: true, inlineCss: true },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "img.shields.io" },
      { protocol: "https", hostname: "github.com" },
      { protocol: "https", hostname: "raw.githubusercontent.com" },
    ],
  },
  async redirects() {
    return [
      { source: "/pt", destination: "/", permanent: true },
      { source: "/pt/:path*", destination: "/:path*", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: CSP },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()"
          }
        ]
      }
    ];
  },
};

export default withNextIntl(nextConfig);
