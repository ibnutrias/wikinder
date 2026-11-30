import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Dev servers reached over the LAN (phone, tablet) need their host listed, or
  // Next refuses to serve HMR and client chunks to that origin. Extra hosts can
  // be added with DEV_ORIGINS="192.168.1.20,my-laptop.local".
  allowedDevOrigins: [
    "192.168.11.183",
    "127.0.0.1",
    "localhost",
    "0.0.0.0",
    ...(process.env.DEV_ORIGINS?.split(",")
      .map((origin) => origin.trim())
      .filter(Boolean) ?? []),
  ],
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    // Wikimedia already serves correctly sized thumbnails; nothing to re-encode.
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "upload.wikimedia.org",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "thumb.wikimedia.org",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
