import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import HeroVideo from "@/components/HeroVideo";
import EnquiryForm from "@/components/EnquiryForm";
import { getContent, metaLine, naira, whatsappLink, type Film } from "@/lib/content";

const CREW = [
  { name: "Ikudayisi Gbolahan", role: "Founder, cinematographer", photo: "/team/IkudayisiGbolahan.jpg" },
  { name: "Olayiwola Boluwatife", role: "Cinematographer", photo: "/team/OlayiwolaBoluwatife.jpg" },
  { name: "Lawal Aliyu", role: "Cinematographer", photo: "/team/LawalAliyu.jpg" },
  { name: "Omisore Gabriel", role: "Cinematographer", photo: "/team/OmisoreGabriel.jpg" },
  { name: "Muhammed Opeyemi", role: "Cinematographer", photo: "/team/MuhammedOpeyemi.jpg" },
];

const DOORS = [
  { title: "Weddings", line: "Wedding films in Lagos, across Nigeria and abroad.", img: "/stills/s5.jpg", alt: "A bride at a window in her gown", href: "/work#wedding" },
  { title: "Brands", line: "Campaigns, product films, launches and conference recaps.", img: "/stills/s38.jpg", alt: "Coral beads and flowers styled on a table", href: "/work#brands" },
  { title: "Film & Documentary", line: "Documentaries, short films and founder stories.", img: "/stills/s35.jpg", alt: "A woman in a plum gele and lace smiles against a wall", href: "/work#film" },
  { title: "Live", line: "Livestreams with graphics and on-screen hosting.", img: "/stills/s8.jpg", alt: "A performer on stage under green light", href: "/work#live" },
];

export const revalidate = 300;

export default async function Home() {
  const content = await getContent();
  const { films, testimonials, weddingFrom, contact } = content;
  const featured = films.find((f) => f.featured) ?? films[0];
  const recent = films.filter((f) => f.id !== featured?.id).slice(0, 3);
  const wa = whatsappLink(contact.phone, "Hi Tru Studio, I'd like to talk about a film.");
  const quote = testimonials[0];

  return (
    <>
      <SiteHeader whatsapp={wa} instagram={contact.instagram} />
      <main>
        <section style={{ position: "relative", height: "100svh", minHeight: 640, overflow: "hidden" }}>
          <HeroVideo src="/reel-loop.mp4" poster="/stills/hero.jpg" alt="Moments from Tru Studio wedding films" />
          <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(14,13,12,0.7) 0%, rgba(14,13,12,0) 28%, rgba(14,13,12,0.25) 60%, rgba(14,13,12,0.88) 100%)" }} />
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, padding: "0 var(--gutter) 56px", display: "flex", flexWrap: "wrap", gap: 28, alignItems: "flex-end", justifyContent: "space-between" }}>
            <div style={{ maxWidth: 820, display: "flex", flexDirection: "column", gap: 18 }}>
              <h1 className="h-hero">Everything starts with a story.</h1>
              <p className="lead" style={{ maxWidth: 520 }}>Wedding, brand, documentary and live films, made in Lagos and filmed wherever the story is.</p>
            </div>
            <Link href="/work#reel" className="btn btn-glass glass" style={{ minHeight: 52, padding: "0 22px 0 8px", fontSize: 16 }}>
              <span style={{ width: 36, height: 36, borderRadius: 18, background: "var(--ink)", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="11" height="13" viewBox="0 0 11 13" aria-hidden="true"><path d="M1 0.5l9.5 6-9.5 6z" fill="#0E0D0C" /></svg>
              </span>
              Watch the reel
            </Link>
          </div>
        </section>

        <section className="wrap" style={{ padding: "128px var(--gutter) 96px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "32px 64px", alignItems: "end" }}>
          <h2 className="h-statement">We make films about people and the moments that shape them.</h2>
          <p className="lead" style={{ maxWidth: "52ch", color: "var(--ink-soft)", fontWeight: 300 }}>
            The same eye for story runs through every film we make. Yoruba, Igbo and Hausa traditions, and modern Lagos, filmed with care rather than as decoration.
          </p>
        </section>

        {featured && (
          <section className="wrap-wide section" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ padding: "0 2vw 8px", display: "flex", flexWrap: "wrap", gap: 16, justifyContent: "space-between", alignItems: "baseline" }}>
              <h2 className="h-section">Recent films</h2>
              <Link href="/work" style={{ fontSize: 15, fontWeight: 500, color: "var(--ink-soft)", minHeight: 44, display: "inline-flex", alignItems: "center" }}>See all work</Link>
            </div>
            <FilmTile film={featured} big />
            {recent.length > 0 && (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
                {recent.map((f) => <FilmTile key={f.id} film={f} />)}
              </div>
            )}
          </section>
        )}

        <section id="doors" className="wrap-wide section" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <h2 className="h-section" style={{ padding: "0 2vw 8px" }}>What we make</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
            {DOORS.map((d) => (
              <Link key={d.title} href={d.href} style={{ position: "relative", display: "block", borderRadius: 26, overflow: "hidden", aspectRatio: "3 / 4", background: "var(--surface-raised)" }}>
                <img src={d.img} alt={d.alt} className="cover" loading="lazy" />
                <span className="scrim-bottom" />
                <span style={{ position: "absolute", left: 22, right: 22, bottom: 22, display: "flex", flexDirection: "column", gap: 6 }}>
                  <span style={{ fontSize: 22, fontWeight: 600, letterSpacing: "-0.02em" }}>{d.title}</span>
                  <span style={{ fontSize: 14, lineHeight: 1.45, color: "var(--ink-on-glass)" }}>{d.line}</span>
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section id="weddings" className="wrap-wide section" style={{ scrollMarginTop: 80 }}>
          <div style={{ position: "relative", borderRadius: 32, overflow: "hidden", minHeight: 620, display: "flex", alignItems: "flex-end", padding: 24, boxSizing: "border-box" }}>
            <img src="/stills/s47-wide.jpg" alt="A couple in red aso-oke laugh together" className="cover" loading="lazy" style={{ objectPosition: "50% 30%" }} />
            <span className="scrim-left" />
            <div style={{ position: "relative", maxWidth: 500, padding: "24px 16px", display: "flex", flexDirection: "column", gap: 18 }}>
              <h2 style={{ margin: 0, fontWeight: 600, fontSize: "clamp(28px, 3vw, 42px)", lineHeight: 1.08, letterSpacing: "-0.03em" }}>Wedding films, made to be watched for a lifetime.</h2>
              <p className="lead" style={{ fontSize: 17 }}>We get to know your story before the day, then film it with a crew that stays out of the way. Your recap film arrives first. The full film follows.</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px 20px", alignItems: "center" }}>
                <Link href="#enquire" className="btn btn-solid">Check your date</Link>
                {weddingFrom ? <span style={{ fontSize: 16 }}>From <strong style={{ fontWeight: 600 }}>{naira(weddingFrom)}</strong></span> : null}
              </div>
            </div>
          </div>
        </section>

        {quote && (
          <section className="wrap section" style={{ maxWidth: 920, display: "flex", flexDirection: "column", gap: 20, alignItems: "center", textAlign: "center" }}>
            <p style={{ margin: 0, fontSize: "clamp(24px, 2.6vw, 34px)", lineHeight: 1.35, fontWeight: 500, letterSpacing: "-0.015em" }}>“{quote.quote}”</p>
            <p style={{ margin: 0, fontSize: 15, color: "var(--stone)" }}>{[quote.name, quote.event_label].filter(Boolean).join(", ")}</p>
          </section>
        )}

        <section id="crew" className="wrap section" style={{ display: "flex", flexDirection: "column", gap: 28, scrollMarginTop: 80 }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px 40px", justifyContent: "space-between", alignItems: "baseline" }}>
            <h2 className="h-section">The crew</h2>
            <p style={{ margin: 0, fontSize: 16, color: "var(--muted)" }}>Five cinematographers, so we can film two events on the same day.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: 16 }}>
            {CREW.map((c) => (
              <div key={c.name} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                <img src={c.photo} alt={c.name} loading="lazy" style={{ width: "100%", aspectRatio: "4 / 5", objectFit: "cover", borderRadius: 20 }} />
                <div>
                  <div style={{ fontSize: 16, fontWeight: 500 }}>{c.name}</div>
                  <div style={{ marginTop: 2, fontSize: 14, color: "var(--stone)" }}>{c.role}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="wrap-wide section">
          <Link href="/sound" style={{ position: "relative", display: "block", borderRadius: 28, overflow: "hidden", padding: "40px 24px", background: "var(--surface)" }}>
            <img src="/stills/s23.jpg" alt="" aria-hidden="true" style={{ position: "absolute", inset: -40, width: "calc(100% + 80px)", height: "calc(100% + 80px)", objectFit: "cover", filter: "blur(40px) saturate(1.4)", opacity: 0.6 }} />
            <span className="glass" style={{ maxWidth: 760, margin: "0 auto", borderRadius: 999, padding: "10px 24px 10px 10px", display: "flex", alignItems: "center", gap: 18 }}>
              <span style={{ flex: "0 0 auto", width: 52, height: 52, borderRadius: 26, background: "var(--ink)", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="13" height="15" viewBox="0 0 13 15" aria-hidden="true"><path d="M1 0.5l11.5 7-11.5 7z" fill="#0E0D0C" /></svg>
              </span>
              <span style={{ flex: "1 1 auto", minWidth: 0, display: "flex", flexDirection: "column", gap: 2 }}>
                <span style={{ fontSize: 17, fontWeight: 600 }}>Every film gets its own sound</span>
                <span style={{ fontSize: 14, color: "var(--ink-on-glass)" }}>Hear the mixes from our edit suite</span>
              </span>
            </span>
          </Link>
        </section>

        <section id="enquire" className="wrap-wide" style={{ paddingBottom: 96, scrollMarginTop: 80 }}>
          <div style={{ position: "relative", borderRadius: 32, overflow: "hidden", padding: "clamp(20px, 4vw, 56px)", background: "var(--surface)" }}>
            <img src="/stills/s35.jpg" alt="" aria-hidden="true" style={{ position: "absolute", inset: -60, width: "calc(100% + 120px)", height: "calc(100% + 120px)", objectFit: "cover", filter: "blur(70px) saturate(1.2)", opacity: 0.35 }} />
            <div style={{ position: "relative", display: "flex", flexWrap: "wrap", gap: 40, alignItems: "flex-start" }}>
              <div style={{ flex: "1 1 340px", minWidth: 0, display: "flex", flexDirection: "column", gap: 18, paddingTop: 8 }}>
                <h2 style={{ margin: 0, fontWeight: 600, fontSize: "clamp(34px, 4.2vw, 60px)", lineHeight: 1.02, letterSpacing: "-0.035em" }}>Begin a conversation.</h2>
                <p className="lead" style={{ fontSize: 17, maxWidth: "38ch" }}>Tell us about the day or the project. We reply within one working day, and you’ll get a copy of your enquiry by email.</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {wa && <a href={wa} className="btn btn-outline" style={{ minHeight: 44, padding: "0 16px" }}>WhatsApp</a>}
                  {contact.email && <a href={`mailto:${contact.email}`} className="btn btn-outline" style={{ minHeight: 44, padding: "0 16px" }}>Email</a>}
                  {contact.instagram && <a href={`https://instagram.com/${contact.instagram}`} className="btn btn-outline" style={{ minHeight: 44, padding: "0 16px" }}>Instagram</a>}
                </div>
              </div>
              <EnquiryForm />
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

function FilmTile({ film, big }: { film: Film; big?: boolean }) {
  return (
    <Link href={`/work?film=${encodeURIComponent(film.id)}`} style={{ position: "relative", display: "block", borderRadius: big ? 28 : 22, overflow: "hidden", aspectRatio: big ? "21 / 9" : "4 / 3", background: "var(--surface-raised)" }}>
      {film.poster_url && <img src={film.poster_url} alt={`Still from ${film.title}`} className="cover" loading="lazy" />}
      <span className="scrim-bottom" />
      <span style={{ position: "absolute", left: big ? 28 : 20, right: big ? 110 : 20, bottom: big ? 26 : 18, display: "flex", flexDirection: big ? "column" : "row", justifyContent: "space-between", alignItems: big ? "flex-start" : "baseline", gap: big ? 4 : 12 }}>
        <span style={{ fontSize: big ? "clamp(20px, 2vw, 28px)" : 18, fontWeight: 600, letterSpacing: "-0.02em" }}>{film.title}</span>
        <span style={{ fontSize: big ? 14 : 13, color: "var(--ink-on-glass)" }}>{big ? metaLine(film) : [film.city, film.year].filter(Boolean).join(" · ")}</span>
      </span>
      {big && (
        <span className="glass" aria-hidden="true" style={{ position: "absolute", right: 20, bottom: 20, width: 64, height: 64, borderRadius: 32, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="16" height="18" viewBox="0 0 16 18" aria-hidden="true"><path d="M2 1l13 8-13 8z" fill="#F2EDE4" /></svg>
        </span>
      )}
    </Link>
  );
}
