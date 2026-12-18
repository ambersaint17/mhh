import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { WORK } from "@/content/data";
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [{ url: SITE.url, lastModified: now, changeFrequency: "monthly", priority: 1 }, ...WORK.map((w) => ({ url: `${SITE.url}/work/${w.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 }))];
}
