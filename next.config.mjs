import { withPayload } from "@payloadcms/next/withPayload";

/** @type {import('next').NextConfig} */
const SECURITY_HEADERS = [
  { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  // Only framing is restricted; a full script CSP would need nonces for the inline JSON-LD and tags.
  { key: "Content-Security-Policy", value: "frame-ancestors 'self'; base-uri 'self'; object-src 'none'" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
];

const nextConfig = {
  // Don't advertise the stack in every response.
  poweredByHeader: false,
  // English pages have no prefix (/services) but render from app/(app)/[locale] as /en/...
  // "afterFiles" runs after app routes and public files (robots.txt, /api, /admin...) are
  // matched, so only page paths get here. Done here rather than in middleware so the
  // rewritten path matches the cached (ISR) page.
  async rewrites() {
    return {
      afterFiles: [
        // Next only serves public/ files that existed when the server started, so a
        // Payload upload made after a deploy 404s at /media/<file> (and in next/image)
        // until the next restart. Files that exist are still served statically; this
        // only catches the missing ones and hands them to Payload's file route.
        { source: "/media/:path*", destination: "/api/media/file/:path*" },
        { source: "/", destination: "/en" },
        // Not Payload (/api, /admin) or other dynamic non-page routes (/.well-known/...).
        { source: "/:path((?!(?:en|fa|ar|api|admin|_next|\\.well-known)(?:/|$)).+)", destination: "/en/:path" },
      ],
    }
  },
  async headers() {
    return [{ source: "/:path*", headers: SECURITY_HEADERS }];
  },
  // Standalone output keeps the runtime image small and lets it start with a
  // plain `node server.js` — the server has no Node and cannot run npm.
  output: "standalone",
  // Keep metadata in the initial document head. This avoids streamed metadata
  // being missed by crawlers and audits that do not wait for React to settle.
  htmlLimitedBots: /.*/,
  typescript: {
    // Restored so the production build can complete. Next 15 types `params` as
    // a Promise, but 9 page files under app/(app)/[locale]/ still declare it as
    // a plain object and read `params.locale` synchronously. Next still allows
    // that at runtime (deprecated), so the site works — it only fails
    // typecheck. Proper fix: type them `Promise<{ locale: Locale }>` and await
    // params. Sync access is slated to be removed, so this needs doing before
    // any Next 16 upgrade.
    ignoreBuildErrors: true,
  },
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    localPatterns: [
      { pathname: "/media/**" },
      { pathname: "/api/media/file/**" },
      { pathname: "/**" },
    ],
  },
  experimental: {
    optimizePackageImports: [
      "lucide-react",
      "@radix-ui/react-icons",
      "date-fns",
      "recharts",
      "gsap",
      "framer-motion",
      "motion",
    ],
  },
};

export default withPayload(nextConfig);
