import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  // Resolve metadata into <head> for every user agent. Streamed metadata lands in
  // <body>, which Lighthouse and some crawlers treat as missing. SEO data is cached,
  // so blocking on it costs little.
  htmlLimitedBots: /.*/,
  experimental: {
    agentUpgrade: "security",
    serverActions: {
      bodySizeLimit: "5mb",
    },
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    // AVIF first, WebP fallback: smaller LCP images than the source PNGs.
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname:
          process.env.NEXT_PUBLIC_IMAGE_DOMAIN ||
          "rose-app.elevate-bootcamp.cloud",
        pathname: "/**",
      },
    ],
  },
};

const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);
