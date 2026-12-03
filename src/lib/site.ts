// Absolute site URL for metadata, sitemap and Open Graph. Set NEXT_PUBLIC_SITE_URL in production.
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

// Path prefix if the site is ever served from a subfolder (a GitHub Pages project site); empty at the root.
// next/link adds it by itself; plain <a>, <img>, <video> and next/image string paths need asset().
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const asset = (path: string) => `${basePath}${path}`;
