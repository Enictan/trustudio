import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import SoundPlayer from "@/components/SoundPlayer";
import { getContent, whatsappLink } from "@/lib/content";

export const metadata: Metadata = { title: "Sound", description: "Original mixes from the Tru Studio edit suite." };
export const revalidate = 60;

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
        <>
          <img src="/stills/s23.jpg" alt="" aria-hidden="true" style={{ position: "absolute", top: -120, left: -120, width: "calc(100% + 240px)", height: 1300, objectFit: "cover", filter: "blur(90px) saturate(1.3)", opacity: 0.35, zIndex: 0 }} />
          <div aria-hidden="true" style={{ position: "absolute", top: 700, left: 0, right: 0, height: 600, background: "linear-gradient(180deg, rgba(14,13,12,0) 0%, #0E0D0C 100%)", zIndex: 0 }} />
          <section style={{ position: "relative", zIndex: 1, maxWidth: 1100, margin: "0 auto", padding: "0 var(--gutter) 40px" }}>
            <div className="glass" style={{ borderRadius: 32, padding: 24, display: "flex", flexDirection: "column", gap: 22 }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "20px 24px", alignItems: "center" }}>
                <img src="/stills/s23.jpg" alt="Still from Ile Oko Ya" style={{ width: 132, height: 132, objectFit: "cover", borderRadius: 22, flex: "0 0 auto" }} />
                <div style={{ flex: "1 1 260px", minWidth: 0, display: "flex", flexDirection: "column", gap: 6 }}>
                  <p style={{ margin: 0, fontSize: 14, fontWeight: 500, color: "var(--ink-on-glass)" }}>Coming soon</p>
                  <h2 style={{ margin: 0, fontWeight: 600, fontSize: "clamp(26px, 3vw, 38px)", lineHeight: 1.05, letterSpacing: "-0.03em" }}>The first mixes are being mastered</h2>
                  <p style={{ margin: 0, fontSize: 15, color: "var(--ink-on-glass)" }}>Every film we make gets a sound of its own. They’ll play here soon.</p>
                </div>
                <span aria-hidden="true" style={{ width: 72, height: 72, borderRadius: 36, background: "rgba(242,237,228,0.18)", display: "inline-flex", alignItems: "center", justifyContent: "center", flex: "0 0 auto" }}>
                  <svg width="20" height="22" viewBox="0 0 20 22" aria-hidden="true"><path d="M3 1.5l16 9.5-16 9.5z" fill="rgba(242,237,228,0.6)" /></svg>
                </span>
              </div>
              <div aria-hidden="true" style={{ display: "flex", alignItems: "center", gap: 3, height: 72 }}>
                {Array.from({ length: 96 }, (_, k) => 0.25 + 0.75 * Math.abs(Math.sin(k * 0.37 + 3) * Math.cos(k * 0.11 + 1))).map((v, k) => (
                  <div key={k} style={{ flex: "1 1 0", minWidth: 2, borderRadius: 2, height: Math.round(8 + v * 62), background: "rgba(242,237,228,0.22)" }} />
                ))}
              </div>
            </div>
          </section>
          <section style={{ position: "relative", zIndex: 1, maxWidth: 1100, margin: "0 auto", padding: "0 var(--gutter) 112px", display: "flex", flexDirection: "column", gap: 20, alignItems: "flex-start" }}>
            <div aria-hidden="true" className="glass" style={{ maxWidth: "100%", overflowX: "auto", borderRadius: 999, padding: 5, display: "flex", gap: 2, opacity: 0.7 }}>
              {["Cinematic", "Afro", "Celebration", "Emotional", "Ambient"].map((m) => (
                <span key={m} style={{ flex: "0 0 auto", minHeight: 40, padding: "0 18px", borderRadius: 999, display: "inline-flex", alignItems: "center", fontSize: 14, fontWeight: 500 }}>{m}</span>
              ))}
            </div>
            <Link href="/#enquire" className="btn btn-solid">Ask about a sound for your day</Link>
          </section>
        </>
      )}
    </div>
    <SiteFooter />
    </>
  );
}
