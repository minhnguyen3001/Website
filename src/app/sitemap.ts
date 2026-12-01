export const dynamic = "force-static";
import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/`, priority: 1 },
    { url: `${siteUrl}/projects/`, priority: 0.8 },
    ...projects.filter((p) => p.study).map((p) => ({ url: `${siteUrl}/projects/${p.slug}/`, priority: 0.7 })),
  ];
}
