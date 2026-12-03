import type { NextConfig } from "next";

// Fully static site, exported to out/ and served by GitHub Pages.
// Served from the domain root (user site). NEXT_PUBLIC_BASE_PATH only matters if it ever moves to /<repo>/.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true, // /projects/ptah/ -> projects/ptah/index.html, which any static host serves
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
  images: { unoptimized: true }, // no image server on a static host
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
