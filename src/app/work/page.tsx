import type { Metadata } from "next";
import { og } from "@/lib/seo";
import { Header } from "@/components/Chrome";
import SiteFooter from "@/components/SiteFooter";
import WorkBrowser from "@/components/WorkBrowser";
import { getContent } from "@/lib/content";

export const metadata: Metadata = { title: "Work", description: "Wedding, brand, documentary and live films by Tru Studio.", openGraph: og("/stills/s23-wide.jpg"), alternates: { canonical: "/work" } };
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
