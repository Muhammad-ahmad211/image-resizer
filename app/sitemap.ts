import type { MetadataRoute } from "next";

import {
  LOCALES,
  POST_ORDER,
  blogPath,
  isPublished,
  languageAlternates,
  localesFor,
  postPath,
  publishAt,
} from "@/lib/blog";
import { SITE_URL } from "@/lib/site";

/* Rebuilt every 5 minutes so each post enters the sitemap when it goes live. */
export const revalidate = 300;

const abs = (map: Record<string, string>) =>
  Object.fromEntries(Object.entries(map).map(([k, v]) => [k, `${SITE_URL}${v}`]));

export default function sitemap(): MetadataRoute.Sitemap {
  const live = POST_ORDER.filter((slug) => isPublished(slug));
  const latest = live.length ? publishAt(live[live.length - 1])! : new Date();

  const home: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: latest, changeFrequency: "weekly", priority: 1 },
  ];

  const indexes: MetadataRoute.Sitemap = LOCALES.map((l) => ({
    url: `${SITE_URL}${blogPath(l)}`,
    lastModified: latest,
    changeFrequency: "daily",
    priority: 0.7,
    alternates: { languages: abs(languageAlternates()) },
  }));

  const posts: MetadataRoute.Sitemap = live.flatMap((slug) =>
    localesFor(slug).map((l) => ({
      url: `${SITE_URL}${postPath(l, slug)}`,
      lastModified: publishAt(slug)!,
      changeFrequency: "monthly" as const,
      priority: 0.6,
      alternates: { languages: abs(languageAlternates(slug)) },
    })),
  );

  return [...home, ...indexes, ...posts];
}
