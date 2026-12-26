import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  // Keep Next's default `htmlLimitedBots`. It already resolves metadata into <head>
  // for Chrome-Lighthouse, Google, Bing and social preview bots. Matching every user
  // agent (/.*/) blocks the shell on param-dependent metadata for real browsers too,
  // and instant validation then fails on /products/[id] with an Invariant error.
  experimental: {
    agentUpgrade: "security",
    serverActions: {
      bodySizeLimit: "25mb",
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
    qualities: [65, 75],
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
