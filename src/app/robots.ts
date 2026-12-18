import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: "*", allow: "/", disallow: "/api/" }, { userAgent: ["GPTBot", "ClaudeBot", "Claude-User", "Claude-SearchBot", "PerplexityBot", "Google-Extended", "OAI-SearchBot", "ChatGPT-User"], allow: "/", disallow: "/api/" }], sitemap: `${SITE.url}/sitemap.xml`, host: SITE.url };
}
