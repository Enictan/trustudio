import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Chrome";
import SiteFooter from "@/components/SiteFooter";
import HeroVideo from "@/components/HeroVideo";
import RecentWork from "@/components/RecentWork";
import { PhotoBand, Reviews } from "@/components/Sections";
import Timeline from "@/components/Timeline";
import { getContent, mmss, whatsappLink } from "@/lib/content";
import { STATS, CLIENTS } from "@/lib/studio";
import Img from "@/components/Img";

export const revalidate = 60;

const SERVICES = [
  { title: "Weddings", line: "Traditional and white weddings, at home and abroad", img: "/stills/s5.jpg", alt: "A bride at a window in her gown", href: "/weddings" },
  { title: "Brands and corporate", line: "Launches, conferences and campaign films", img: "/stills/s38.jpg", alt: "Event styling at a brand launch", href: "/corporate-event-videography" },
  { title: "Live and livestream", line: "Multi-camera events, streamed as they happen", img: "/stills/s20.jpg", alt: "A guest filming on her phone", href: "/live-streaming" },
  { title: "Film and documentary", line: "Stories, portraits and commissioned films", img: "/stills/s35.jpg", alt: "A woman in a plum gele and lace", href: "/documentary-films" },
];

const BARS = [30, 55, 80, 45, 70, 100, 60, 40, 75, 90, 50, 65, 35, 85, 55, 30, 60, 45, 70, 40];

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default async function Home() {
  const { films, mixes, testimonials, contact } = await getContent();
  const wa = whatsappLink(contact.phone, "Hi Tru Studio, I'd like to talk about a project.");
  const tracks = mixes.filter((m) => m.audio_url).slice(0, 3);

  return (
    <>
      <Header current="home" />
      <main>
        <section className="photo-hero">
          <HeroVideo src="/reel-loop.mp4" portraitSrc="/reel-loop-portrait.mp4" poster="/stills/hero.jpg" alt="Moments from Tru Studio films" />
          <div className="scrim-side" aria-hidden="true" style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(14,13,12,0.8) 0%, rgba(14,13,12,0.4) 40%, rgba(14,13,12,0) 65%), linear-gradient(180deg, rgba(14,13,12,0.6) 0%, rgba(14,13,12,0) 20%, rgba(14,13,12,0) 60%, rgba(14,13,12,0.35) 100%)" }} />
          <div className="photo-hero-copy" style={{ maxWidth: 760 }}>
            <p style={{ margin: 0, fontSize: 15, color: "var(--ink-on-glass)" }}>Film and sound studio in Lagos · Filming worldwide</p>
            <h1 className="h-mega">Everything starts with a story.</h1>
            <p className="lead" style={{ maxWidth: "44ch" }}>Films and sound for weddings, brands, live events and documentaries, shot, edited and mixed under one roof.</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              <Link href="/enquire" className="btn btn-solid" style={{ minHeight: 46, padding: "0 22px", fontSize: 15 }}>Start an enquiry</Link>
              <Link href="/work#reel" className="btn btn-glass glass" style={{ minHeight: 46, padding: "0 20px 0 6px", fontSize: 15 }}>
                <span style={{ width: 32, height: 32, borderRadius: 16, background: "var(--ink)", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="11" height="13" viewBox="0 0 11 13" aria-hidden="true"><path d="M1 0.5l9.5 6-9.5 6z" fill="#0E0D0C" /></svg>
                </span>
                Watch the reel
              </Link>
            </div>
          </div>
        </section>

        {CLIENTS.length > 0 && (
          <section aria-label="Clients" className="pad" style={{ paddingTop: 36, paddingBottom: 36, display: "flex", flexWrap: "wrap", gap: "16px 48px", alignItems: "center", justifyContent: "space-between" }}>
            <span style={{ fontSize: 14, color: "var(--muted)" }}>Trusted by brands, planners and families</span>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px 44px", fontSize: 19, fontWeight: 500, letterSpacing: "-0.01em", color: "var(--stone)" }}>
              {CLIENTS.map((c) => <span key={c}>{c}</span>)}
            </div>
          </section>
        )}

        <section className="pad sec">
          <div className="split-2" style={{ alignItems: "end", marginBottom: 40 }}>
            <h2 className="h-display">What we make</h2>
            <p style={{ margin: 0, maxWidth: "46ch", fontSize: 17, lineHeight: 1.6, color: "var(--ink-soft)" }}>One studio for picture and sound. The same crew that films your day or your launch also edits, scores and mixes it.</p>
          </div>
          <div className="svc">
            {SERVICES.map((s, i) => (
              <Link key={s.title} href={s.href} style={{ minHeight: 250 }}>
                <Img src={s.img} sizes="(max-width: 900px) 100vw, 600px" alt={s.alt} className="cover" loading="lazy" />
                <span aria-hidden="true" style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(14,13,12,0) 40%, rgba(14,13,12,0.88) 100%)" }} />
                <span style={{ position: "absolute", left: 20, right: 20, bottom: 18, display: "flex", flexDirection: "column", gap: 4 }}>
                  <span style={{ fontSize: i === 0 ? 28 : 20, fontWeight: 500, letterSpacing: "-0.01em" }}>{s.title}</span>
                  <span style={{ fontSize: 14, lineHeight: 1.45, color: "var(--ink-on-glass)" }}>{s.line}</span>
                </span>
              </Link>
            ))}
            <Link href="/sound" className="glass-soft" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 20, minHeight: 250, padding: 20 }}>
              <span aria-hidden="true" style={{ display: "flex", alignItems: "flex-end", gap: 4, height: 72 }}>
                {BARS.map((h, i) => <i key={i} style={{ width: 4, height: `${h}%`, borderRadius: 2, background: i < 8 ? "var(--ink)" : "#6E685F" }} />)}
              </span>
              <span style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <span style={{ fontSize: 20, fontWeight: 500 }}>Sound design and mixing</span>
                <span style={{ fontSize: 14, lineHeight: 1.45, color: "var(--ink-soft)" }}>Mixes, music edits and audio post, made in our studio</span>
              </span>
            </Link>
          </div>
        </section>

        <RecentWork films={films} />

        <section className="pad sec">
          <div className="split-2 glass-soft" style={{ alignItems: "center", borderRadius: 18, padding: "clamp(24px, 4vw, 56px)" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <span style={{ fontSize: 14, color: "var(--muted)" }}>From the sound room</span>
              <h2 className="h-display" style={{ fontSize: "clamp(28px, 3vw, 44px)" }}>Every film gets its own sound.</h2>
              <p style={{ margin: 0, maxWidth: "40ch", fontSize: 17, lineHeight: 1.6, color: "var(--ink-soft)" }}>We mix, edit and master music in-house, for our films and for yours. Listen to the latest mixes.</p>
              <Link href="/sound" className="btn btn-solid" style={{ alignSelf: "flex-start", minHeight: 46, fontSize: 15 }}>Hear the mixes</Link>
            </div>
            {tracks.length > 0 && (
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {tracks.map((t, i) => (
                  <Link key={t.id} href="/sound" className={i === 0 ? "glass" : undefined} style={{ borderRadius: 14, padding: "14px 16px", display: "flex", alignItems: "center", gap: 14, border: i === 0 ? undefined : "1px solid var(--line-soft)" }}>
                    <span style={{ width: 44, height: 44, flex: "0 0 auto", borderRadius: 22, background: i === 0 ? "var(--ink)" : "transparent", border: i === 0 ? 0 : "1px solid rgba(242,237,228,0.3)", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                      <svg width="12" height="14" viewBox="0 0 12 14" aria-hidden="true"><path d="M1 .5l10.5 6.5-10.5 6.5z" fill={i === 0 ? "#0E0D0C" : "#F2EDE4"} /></svg>
                    </span>
                    <span style={{ flex: "1 1 auto", minWidth: 0, display: "flex", flexDirection: "column", gap: 2 }}>
                      <span style={{ fontSize: 16, fontWeight: 500 }}>{t.title}</span>
                      <span style={{ fontSize: 13, color: "var(--muted)" }}>{[t.mood, mmss(t.duration_sec)].filter(Boolean).join(" · ")}</span>
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>

        <Timeline
          title="How it works"
          steps={[
            { title: "Enquire", text: "Tell us about your project. We reply on WhatsApp within a working day." },
            { title: "Book", text: "Your proposal and contract arrive together. A deposit holds the date." },
            { title: "Plan together", text: "We shape the story with you: people, places, music." },
            { title: "The shoot", text: "A calm crew that knows the plan and stays out of the way." },
            { title: "Your films", text: "Edited, scored and mixed in-house, delivered on your private page." },
          ]}
        />

        <Reviews testimonials={testimonials} stats={STATS} />

        <PhotoBand id="enquire" img="/stills/s14.jpg" alt="An MC hosting an event" narrowImg>
          <h2 className="h-display">Tell us about your project.</h2>
          <p className="lead" style={{ maxWidth: "40ch" }}>Weddings, brand films, live events or a sound mix. We reply on WhatsApp within a working day.</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            <Link href="/enquire" className="btn btn-solid" style={{ minHeight: 46, padding: "0 22px", fontSize: 15 }}>Start an enquiry</Link>
            {wa && <a href={wa} className="btn btn-glass glass" style={{ minHeight: 46, fontSize: 15 }}>WhatsApp us</a>}
          </div>
        </PhotoBand>
      </main>
      <SiteFooter />
    </>
  );
}
