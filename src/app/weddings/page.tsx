import type { Metadata } from "next";
import { og } from "@/lib/seo";
import Link from "next/link";
import { Header } from "@/components/Chrome";
import SiteFooter from "@/components/SiteFooter";
import { FilmPanel, FilmRow, Questions, Reviews } from "@/components/Sections";
import Timeline from "@/components/Timeline";
import { getContent, whatsappLink } from "@/lib/content";
import Img from "@/components/Img";

export const metadata: Metadata = {
  title: "Wedding Videographer in Lagos, Nigeria",
  description: "Wedding films by Tru Studio, Lagos: Yoruba, Igbo, Hausa and white weddings, across Nigeria and abroad. A recap film first, then the full film. Check your date.",
  openGraph: og("/stills/s5.jpg"),
  alternates: { canonical: "/weddings" },
};
export const revalidate = 60;

const KINDS = [
  ["Yoruba traditional weddings", "The engagement from the families' arrival to the alaga's last joke: the groom's prostration, the letter reading, the unveiling and the aso-oke."],
  ["Igbo traditional weddings", "The igba nkwu and everything around it: the bride's dances, the search for the groom with the cup of palm wine, and both families' blessings."],
  ["Hausa weddings", "The kamu, the wedding fatiha and the walima, filmed with respect for how each family wants its day kept."],
  ["White weddings and receptions", "Getting ready, the vows, the first dance and the party after, with the sound of the speeches kept clear."],
];

export default async function WeddingsPage() {
  const { films, testimonials, contact } = await getContent();
  const weddings = films.filter((f) => f.category === "wedding");
  const lead = weddings.find((f) => f.featured) ?? weddings[0];
  const more = weddings.filter((f) => f !== lead).slice(0, 4);
  const planners = [...new Set(weddings.map((f) => f.planner).filter(Boolean) as string[])].slice(0, 6);
  const wa = whatsappLink(contact.phone, "Hi Tru Studio, I'd like to check a wedding date.");

  return (
    <>
      <Header current="services" />
      <main>
        <section className="photo-hero">
          <Img priority sizes="100vw" src="/stills/s5.jpg" alt="A bride at a window in her gown" className="cover hero-media fade-bottom" style={{ objectPosition: "40% 35%" }} />
          <div className="scrim-side" aria-hidden="true" style={{ position: "absolute", inset: 0, background: "linear-gradient(270deg, rgba(14,13,12,0.86) 0%, rgba(14,13,12,0.62) 36%, rgba(14,13,12,0) 64%), linear-gradient(180deg, rgba(14,13,12,0.6) 0%, rgba(14,13,12,0) 20%, rgba(14,13,12,0) 62%, rgba(14,13,12,0.35) 100%)" }} />
          <div className="photo-hero-copy hero-right" style={{ alignSelf: "flex-end", width: "min(620px, 100%)", boxSizing: "content-box" }}>
            <p style={{ margin: 0, fontSize: 15, color: "var(--ink-on-glass)" }}>Wedding films in Lagos, and wherever you are</p>
            <h1 className="h-mega">The day, as it felt.</h1>
            <p className="lead" style={{ maxWidth: "40ch" }}>Yoruba, Igbo, Hausa and white weddings, filmed by a small crew that gets to know your families first.</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              <Link href="/enquire?type=wedding" className="btn btn-solid" style={{ minHeight: 46, padding: "0 22px", fontSize: 15 }}>Check your date</Link>
              <Link href="#film" className="btn btn-glass glass" style={{ minHeight: 46, fontSize: 15 }}>Watch a film</Link>
            </div>
          </div>
        </section>

        {planners.length >= 2 && (
          <section aria-label="Planners" className="pad" style={{ paddingTop: 36, paddingBottom: 36, display: "flex", flexWrap: "wrap", gap: "16px 48px", alignItems: "center", justifyContent: "space-between" }}>
            <span style={{ fontSize: 14, color: "var(--muted)" }}>Planners we work with</span>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px 48px", fontSize: 19, fontWeight: 500, color: "var(--stone)" }}>
              {planners.map((p) => <span key={p}>{p}</span>)}
            </div>
          </section>
        )}

        {lead && (
          <section id="film" className="pad sec" style={{ scrollMarginTop: 80 }}>
            <FilmPanel headingLevel={2} film={lead} eyebrow={`Featured wedding${lead.city ? ` · ${lead.city}` : ""}${lead.year ? `, ${lead.year}` : ""}`}>
              <FilmRow title="More wedding films" films={more} moreHref="/work#wedding" moreLabel="See all wedding films" />
            </FilmPanel>
          </section>
        )}

        <section className="pad sec">
          <div className="split-2">
            <h2 className="h-display">Every part of a Nigerian wedding</h2>
            <dl className="facts">
              {KINDS.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}
            </dl>
          </div>
        </section>

        <Timeline
          title="How it works"
          steps={[
            { title: "Enquire", text: "Tell us your date. We reply on WhatsApp within a working day." },
            { title: "Book", text: "Proposal and contract together. A deposit holds the date." },
            { title: "Plan together", text: "Check-ins on your people, traditions and songs." },
            { title: "The day", text: "A calm crew that knows the running order." },
            { title: "Your films", text: "Recap first, then the full film, on your private page." },
          ]}
        />

        <Reviews testimonials={testimonials} />

        <Questions
          title="Questions"
          items={[
            { q: "How far ahead should we book?", a: "As soon as you have a date. December and Easter weekends go first, and we film at most two weddings a day." },
            { q: "Do you travel for weddings?", a: "Yes, wherever you are, at home and abroad. Travel and accommodation are added to your proposal." },
            { q: "When will we get our films?", a: "Your recap film arrives first, then the full film, on your own private film page. Your proposal confirms the delivery dates." },
            { q: "How do we secure our date?", a: "Accept your proposal and contract, then a deposit holds the date. Your contract sets out when the balance is due." },
            { q: "Can you film both our traditional and white weddings?", a: "Yes. We can cover both days, with a recap for each and one full film that tells the whole story." },
            { q: "Can we choose the music?", a: "Tell us the songs your families love. Our editors build your film’s sound around them, and you can hear past mixes on our Sound page." },
          ]}
        />

        <section id="date" className="date-split" style={{ marginTop: 112, display: "grid", gridTemplateColumns: "7fr 5fr", minHeight: 420, scrollMarginTop: 80 }}>
          <div className="date-img" style={{ position: "relative", overflow: "hidden" }}>
            <Img src="/stills/s47.jpg" sizes="(max-width: 900px) 100vw, 700px" alt="A couple in red aso-oke laughing" className="cover" loading="lazy" />
          </div>
          <div className="glass-soft date-panel" style={{ padding: "56px var(--gutter)", display: "flex", flexDirection: "column", justifyContent: "center", gap: 24 }}>
            <h2 className="h-display" style={{ fontSize: "clamp(28px, 3vw, 44px)" }}>Is your date still free?</h2>
            <p style={{ margin: 0, maxWidth: "36ch", fontSize: 17, lineHeight: 1.6, color: "var(--ink-soft)" }}>We film two weddings a day at most. We reply on WhatsApp within a working day.</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              <Link href="/enquire?type=wedding" className="btn btn-solid" style={{ minHeight: 46, padding: "0 22px", fontSize: 15 }}>Check your date</Link>
              {wa && <a href={wa} className="btn btn-outline" style={{ minHeight: 46, fontSize: 15 }}>WhatsApp us</a>}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
