import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/resort";

// Open to every search engine and AI assistant (Google, Bing, ChatGPT, Claude, Perplexity). /api only takes form posts.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: "/api/" }, sitemap: `${siteUrl}/sitemap.xml` };
}
