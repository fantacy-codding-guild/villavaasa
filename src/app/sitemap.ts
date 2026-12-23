import type { MetadataRoute } from "next";
import { galleryGroups, rooms, siteUrl } from "@/data/resort";
import { pages } from "@/data/seo";

// Every public page, with its photos so they can appear in image search. New pages join by being added to `pages`
// in seo.ts. No last-changed date, priority or frequency: Google ignores the last two, and a date that is not
// kept exact does harm rather than good.
export default function sitemap(): MetadataRoute.Sitemap {
  const photos: Record<string, string[]> = { "/gallery": galleryGroups.flatMap((g) => g.photos.map((p) => p.src)) };
  return [
    ...Object.entries(pages).map(([path, page]) => ({ path, images: photos[path] ?? ("image" in page ? [page.image] : []) })),
    ...rooms.map((r) => ({ path: `/rooms/${r.slug}`, images: r.photos })),
  ].map(({ path, images }) => ({ url: siteUrl + (path === "/" ? "" : path), images: [...new Set(images)].map((src) => siteUrl + src) }));
}
