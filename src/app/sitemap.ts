import type { MetadataRoute } from "next";
import { rooms, siteUrl } from "@/data/resort";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/rooms", "/gallery", "/dining", "/day-out", "/book", "/privacy", "/policies", "/faq", ...rooms.map((r) => `/rooms/${r.slug}`)];
  return paths.map((path) => ({ url: siteUrl + path }));
}
