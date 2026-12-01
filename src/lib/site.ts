// Absolute site URL for metadata, sitemap and Open Graph. Set NEXT_PUBLIC_SITE_URL in production;
// on Vercel the production deployment URL is used automatically.
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");
