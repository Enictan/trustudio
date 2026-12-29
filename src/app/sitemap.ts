import type { MetadataRoute } from "next";
import { filmPath, filmSummary, getContent } from "@/lib/content";
import { SITE, videoSource } from "@/lib/seo";
import { SERVICE_PAGES } from "@/lib/services";

// Every page Google should know about: the main pages, each film (with its video), each kind of work we have films for, and open jobs.
export const revalidate = 3600;
const xml = (t: string) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { jobs, films } = await getContent();
  const services = SERVICE_PAGES.filter((s) => films.some((f) => f.category === s.category));
  const pages: [string, number][] = [["/", 1], ["/weddings", 0.9], ["/work", 0.9], ...services.map((s) => [`/${s.slug}`, 0.8] as [string, number]), ["/sound", 0.8], ["/studio", 0.7], ["/enquire", 0.8], ["/careers", 0.6], ["/careers/join", 0.5]];
  return [
    ...pages.map(([path, priority]) => ({ url: `${SITE}${path}`, priority })),
    ...films.map((f) => {
      const v = f.video_url && f.poster_url ? videoSource(f.video_url) : null, poster = f.poster_url?.startsWith("/") ? `${SITE}${f.poster_url}` : f.poster_url;
      return { url: `${SITE}${filmPath(f)}`, priority: 0.7, ...(v ? { videos: [{ title: xml(f.title), thumbnail_loc: xml(poster!), description: xml(filmSummary(f)), ...(v.file ? { content_loc: xml(v.file) } : { player_loc: xml(v.player!) }) }] } : {}) };
    }),
    ...jobs.map((j) => ({ url: `${SITE}/careers/${j.slug}`, lastModified: new Date(j.created_at), priority: 0.5 })),
  ];
}
