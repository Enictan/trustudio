import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import WorkBrowser from "@/components/WorkBrowser";
import { getContent, whatsappLink } from "@/lib/content";

export const metadata: Metadata = { title: "Work", description: "Wedding, brand, documentary and live films by Tru Studio." };
export const revalidate = 300;

export default async function WorkPage({ searchParams }: { searchParams: Promise<{ film?: string }> }) {
  const [{ films, contact }, sp] = await Promise.all([getContent(), searchParams]);
  return (
    <>
      <SiteHeader current="work" whatsapp={whatsappLink(contact.phone)} instagram={contact.instagram} />
      <WorkBrowser films={films} initialFilm={sp.film} />
      <SiteFooter />
    </>
  );
}
