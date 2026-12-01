import type { NextConfig } from "next";

// Fully static site: Cache Components / Partial Prefetching are off so unknown
// project slugs return a real 404 (with them on, the shell streams a 200 first).
const nextConfig: NextConfig = {
  devIndicators: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
