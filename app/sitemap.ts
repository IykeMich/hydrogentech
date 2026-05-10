import type { MetadataRoute } from "next";
import { getAllWorkSlugs } from "@/lib/work-data";
import { getAllInstrumentSlugs } from "@/lib/instruments-data";
import { essays } from "@/lib/journal-data";

const BASE_URL = "https://hydrogen.technology";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${BASE_URL}/work`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE_URL}/capabilities`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/instruments`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/journal`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/approach`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE_URL}/contact`, lastModified: now, changeFrequency: "yearly", priority: 0.6 },
  ];

  const workRoutes: MetadataRoute.Sitemap = getAllWorkSlugs().map((slug) => ({
    url: `${BASE_URL}/work/${slug}`,
    lastModified: now,
    changeFrequency: "yearly",
    priority: 0.7,
  }));

  const instrumentRoutes: MetadataRoute.Sitemap = getAllInstrumentSlugs().map((slug) => ({
    url: `${BASE_URL}/instruments/${slug}`,
    lastModified: now,
    changeFrequency: "yearly",
    priority: 0.7,
  }));

  const journalRoutes: MetadataRoute.Sitemap = essays.map((essay) => ({
    url: `${BASE_URL}/journal/${essay.slug}`,
    lastModified: new Date(essay.date),
    changeFrequency: "yearly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...workRoutes, ...instrumentRoutes, ...journalRoutes];
}
