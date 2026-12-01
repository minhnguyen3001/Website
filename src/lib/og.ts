import { profile } from "@/data/profile";
import { siteUrl } from "@/lib/site";

// Shared Open Graph fields. Next.js replaces (does not merge) a page's openGraph with the layout's,
// so every page spreads this and adds its own title, description and url.
export const ogBase = {
  type: "website" as const,
  siteName: profile.name,
  locale: "en_US",
  images: [{ url: `${siteUrl}/og-preview.png`, width: 2400, height: 1260, alt: profile.name }],
};
