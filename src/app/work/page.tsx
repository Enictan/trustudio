import type { Metadata } from "next";
import { og } from "@/lib/seo";
import { Header } from "@/components/Chrome";
import SiteFooter from "@/components/SiteFooter";
import WorkBrowser from "@/components/WorkBrowser";
import { filmPath, filmSummary, getContent } from "@/lib/content";

const DESCRIPTION = "Watch wedding films, brand and corporate event films, documentaries, birthdays and livestreams by Tru Studio, Lagos.";
/** A link to one film (/work?film=…) previews as that film, and points Google to the film's own page. */
export async function generateMetadata({ searchParams }: { searchParams: Promise<{ film?: string }> }): Promise<Metadata> {
  const id = (await searchParams).film, f = id ? (await getContent()).films.find((x) => x.id === id) : undefined;
  if (f) return { title: f.title, description: filmSummary(f), openGraph: og(f.poster_url ?? "/stills/s23-wide.jpg", `${f.title} · Tru Studio`, filmSummary(f)), alternates: { canonical: filmPath(f) } };
  return { title: "Our Films: Weddings, Brands & Events", description: DESCRIPTION, openGraph: og("/stills/s23-wide.jpg"), alternates: { canonical: "/work" } };
}
export const revalidate = 60;

export default async function WorkPage({ searchParams }: { searchParams: Promise<{ film?: string }> }) {
  const [{ films }, sp] = await Promise.all([getContent(), searchParams]);
  return (
    <>
      <Header current="work" />
      <WorkBrowser films={films} initialFilm={sp.film} />
      <SiteFooter />
    </>
  );
}
