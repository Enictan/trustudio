import type { MetadataRoute } from "next";
import { getContent } from "@/lib/content";
import { SITE } from "@/lib/seo";

// Every page Google should know about, including each open job.
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { jobs } = await getContent();
  const now = new Date();
  const pages: [string, number, MetadataRoute.Sitemap[number]["changeFrequency"]][] = [
    ["/", 1, "weekly"], ["/weddings", 0.9, "weekly"], ["/work", 0.9, "weekly"], ["/sound", 0.8, "weekly"],
    ["/studio", 0.7, "monthly"], ["/enquire", 0.8, "monthly"], ["/careers", 0.6, "weekly"], ["/careers/join", 0.5, "monthly"],
  ];
  return [
    ...pages.map(([path, priority, changeFrequency]) => ({ url: `${SITE}${path}`, lastModified: now, changeFrequency, priority })),
    ...jobs.map((j) => ({ url: `${SITE}/careers/${j.slug}`, lastModified: new Date(j.created_at), changeFrequency: "weekly" as const, priority: 0.5 })),
  ];
}
