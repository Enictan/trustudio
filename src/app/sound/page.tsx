import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import SoundPlayer from "@/components/SoundPlayer";
import { getContent, whatsappLink } from "@/lib/content";

export const metadata: Metadata = { title: "Sound", description: "Original mixes from the Tru Studio edit suite." };
export const revalidate = 300;

export default async function SoundPage() {
  const { mixes, films, contact } = await getContent();
  const tracks = mixes
    .filter((m) => m.audio_url)
    .map((m) => {
      const film = films.find((f) => f.id === m.film_id);
      return { ...m, cover: m.cover_url ?? film?.poster_url ?? null, scoredFor: film?.title ?? m.film_title };
    });

  return (
    <>
    <div style={{ position: "relative", overflow: "hidden", minHeight: "100svh" }}>
      <SiteHeader current="sound" overlay={false} whatsapp={whatsappLink(contact.phone)} instagram={contact.instagram} />
      <section style={{ position: "relative", zIndex: 1, maxWidth: 1100, margin: "0 auto", padding: "72px var(--gutter) 48px", display: "flex", flexWrap: "wrap", gap: "20px 56px", justifyContent: "space-between", alignItems: "flex-end" }}>
        <h1 className="h-page" style={{ maxWidth: "9ch" }}>Sound from the edit suite.</h1>
        <p className="lead" style={{ maxWidth: "36ch", fontSize: 17 }}>Original mixes our editors build for Tru Studio films. Each one was made for a real day, then kept.</p>
      </section>
      {tracks.length ? (
        <SoundPlayer tracks={tracks} />
      ) : (
        <section className="wrap" style={{ position: "relative", paddingBottom: 128, display: "flex", flexDirection: "column", gap: 20, alignItems: "flex-start" }}>
          <p className="lead" style={{ maxWidth: "44ch" }}>The first mixes are being mastered and will play here soon. In the meantime, every film we make gets a sound of its own.</p>
          <Link href="/#enquire" className="btn btn-solid">Ask about a sound for your day</Link>
        </section>
      )}
    </div>
    <SiteFooter />
    </>
  );
}
