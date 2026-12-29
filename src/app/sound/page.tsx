import type { Metadata } from "next";
import { og } from "@/lib/seo";
import Link from "next/link";
import { Header } from "@/components/Chrome";
import SiteFooter from "@/components/SiteFooter";
import SoundPlayer, { type Track } from "@/components/SoundPlayer";
import { filmPath, getContent, whatsappLink } from "@/lib/content";

const DESCRIPTION = "Custom wedding entrance and first dance mixes, music edits, sound design and audio clean-up, made in the Tru Studio edit suite in Lagos.";

/** A shared mix (/sound?mix=<id>) previews with its own title and cover. */
export async function generateMetadata({ searchParams }: { searchParams: Promise<{ mix?: string }> }): Promise<Metadata> {
  const id = (await searchParams).mix;
  if (!id) return { title: "Wedding Mixes, Music Edits & Sound Design", description: DESCRIPTION, openGraph: og("/og/mix", "Sound · Tru Studio", DESCRIPTION), twitter: { card: "summary_large_image", images: ["/og/mix"] }, alternates: { canonical: "/sound" } };
  const { mixes, films } = await getContent();
  const m = mixes.find((x) => x.id === id && x.audio_url);
  if (!m) return { title: "Wedding Mixes, Music Edits & Sound Design", description: DESCRIPTION, openGraph: og("/og/mix", "Sound · Tru Studio", DESCRIPTION), twitter: { card: "summary_large_image", images: ["/og/mix"] }, alternates: { canonical: "/sound" } };
  const film = films.find((f) => f.id === m.film_id);
  // Its own cover if it has one; otherwise the Tru Studio note card with its title.
  const cover = m.cover_url ?? `/og/mix?id=${encodeURIComponent(m.id)}`;
  const scored = film?.title ?? m.film_title;
  const description = m.story ?? (scored ? `A Tru Studio mix made for ${scored}.` : "A mix from the Tru Studio edit suite.");
  return {
    title: `${m.title} · Sound`,
    description,
    openGraph: og(cover, `${m.title} · Tru Studio`, description),
    alternates: { canonical: "/sound" },
    twitter: { card: "summary_large_image", title: `${m.title} · Tru Studio`, description, images: [cover] },
  };
}
export const revalidate = 60;

const SERVICES = [
  { title: "A mix for your day", line: "Your family's songs, blended into one piece for your entrance, first dance or film." },
  { title: "Music edits for films", line: "Songs cut, extended and timed to the picture, for weddings and brand films." },
  { title: "Audio clean-up", line: "Speeches, vows and interviews made clear, with crowd and wind noise taken down." },
  { title: "Live and livestream sound", line: "A clean mix for your stream, taken from the desk and the room." },
];

export default async function SoundPage() {
  const { mixes, films, contact } = await getContent();
  const tracks: Track[] = mixes
    .filter((m) => m.audio_url)
    .map((m) => {
      const film = films.find((f) => f.id === m.film_id);
      return { ...m, cover: m.cover_url ?? "/sound-cover.jpg", scoredFor: film?.title ?? m.film_title, filmHref: film ? filmPath(film) : null };
    });
  const filmCount = new Set(tracks.map((t) => t.scoredFor).filter(Boolean)).size;
  const wa = whatsappLink(contact.phone, "Hi Tru Studio, I'd like a sound made.");

  return (
    <>
      <Header current="sound" overlay={false} />
      <main>
        <section className="pad sound-hero">
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <h1 className="h-mega" style={{ maxWidth: "11ch" }}>Sound from the edit suite.</h1>
            <p className="lead" style={{ maxWidth: "42ch", color: "var(--ink-soft)" }}>
              Every Tru Studio film gets its own sound. Hear the mixes we made for real days, the song they started from, and the film they ended up in.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              <Link href="/enquire?type=sound" className="btn btn-solid" style={{ minHeight: 46 }}>Get a sound made</Link>
              {tracks.length > 0 && (
                <a href="#featured-mix" className="btn btn-glass glass" style={{ minHeight: 46, padding: "0 20px 0 6px" }}>
                  <span style={{ width: 32, height: 32, borderRadius: 16, background: "var(--ink)", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                    <svg width="11" height="13" viewBox="0 0 11 13" aria-hidden="true"><path d="M1 .5l9.5 6-9.5 6z" fill="#0E0D0C" /></svg>
                  </span>
                  Play the latest mix
                </a>
              )}
            </div>
          </div>
          {tracks.length >= 3 && (
            <p className="sound-count">{tracks.length} mixes{filmCount ? ` · ${filmCount} films` : ""} · mixed in-house</p>
          )}
        </section>

        {tracks.length ? (
          <SoundPlayer tracks={tracks} />
        ) : (
          <section className="pad" style={{ paddingTop: 36 }}>
            <div className="glass-soft" style={{ padding: "28px", display: "flex", flexWrap: "wrap", gap: 20, alignItems: "center" }}>
              <div style={{ flex: "1 1 260px", display: "flex", flexDirection: "column", gap: 6 }}>
                <span style={{ fontSize: 13, color: "var(--muted)" }}>Coming soon</span>
                <h2 className="h-display" style={{ fontSize: "clamp(24px, 2.4vw, 34px)" }}>The first mixes are being mastered.</h2>
              </div>
            </div>
          </section>
        )}

        <section className="pad" style={{ paddingTop: 88 }}>
          <div className="split-2" style={{ alignItems: "start" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <h2 className="h-display">Sound we make</h2>
              <p style={{ margin: 0, fontSize: 16, lineHeight: 1.6, color: "var(--ink-soft)", maxWidth: "38ch" }}>For our films and for yours. Bring a song, a recording or just a feeling, and we’ll make it sound like the day.</p>
            </div>
            <div className="sound-services">
              {SERVICES.map((s) => (
                <div key={s.title}>
                  <div style={{ fontSize: 18, marginBottom: 6 }}>{s.title}</div>
                  <div style={{ fontSize: 15, lineHeight: 1.55, color: "var(--muted)" }}>{s.line}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="pad" style={{ padding: "88px var(--gutter) 96px" }}>
          <div className="glass-soft" style={{ padding: "clamp(24px, 4vw, 48px)", display: "flex", flexWrap: "wrap", gap: "24px 48px", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, maxWidth: 520 }}>
              <h2 className="h-display" style={{ fontSize: "clamp(28px, 3vw, 42px)" }}>Get a sound made.</h2>
              <p style={{ margin: 0, fontSize: 16, lineHeight: 1.6, color: "var(--ink-soft)" }}>Send us the songs and the moment, and we’ll reply on WhatsApp within a working day with how we’d approach it.</p>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              <Link href="/enquire?type=sound" className="btn btn-solid" style={{ minHeight: 46 }}>Start a sound enquiry</Link>
              {wa && <a href={wa} className="btn btn-glass glass" style={{ minHeight: 46 }}>WhatsApp us</a>}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
