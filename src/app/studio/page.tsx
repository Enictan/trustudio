import type { Metadata } from "next";
import { og } from "@/lib/seo";
import Link from "next/link";
import { Header } from "@/components/Chrome";
import SiteFooter from "@/components/SiteFooter";
import { Questions, Reviews } from "@/components/Sections";
import Timeline from "@/components/Timeline";
import { getContent } from "@/lib/content";
import { CREW, STATS } from "@/lib/studio";
import Img from "@/components/Img";

export const metadata: Metadata = { title: "About Our Film Studio in Lagos", description: "Meet the cinematographers and editors behind Tru Studio, a film and sound studio in Lagos, Nigeria, and see how we work from enquiry to finished film.", openGraph: og("/stills/s14.jpg"), alternates: { canonical: "/studio" } };
export const revalidate = 60;

export default async function StudioPage() {
  const { testimonials } = await getContent();
  return (
    <>
      <Header current="studio" overlay={false} />
      <main>
        <section className="pad" style={{ paddingTop: 72 }}>
          <div className="split-2" style={{ alignItems: "end" }}>
            <h1 className="h-mega">We make films about people.</h1>
            <p className="lead" style={{ maxWidth: "48ch", color: "var(--ink-soft)" }}>
              Tru Studio is a film and sound studio. We film weddings, brands, live events and documentaries, then edit, score and mix every one of them ourselves. Yoruba, Igbo and Hausa traditions, and modern life, filmed with care rather than as decoration.
            </p>
          </div>
        </section>

        <section id="crew" className="pad sec" style={{ scrollMarginTop: 80 }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px 40px", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 32 }}>
            <h2 className="h-display">The crew</h2>
            <p style={{ margin: 0, fontSize: 16, color: "var(--muted)" }}>Five cinematographers, so we can film two events on the same day.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: 16 }}>
            {CREW.map((c) => (
              <div key={c.name} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                <Img src={c.photo} sizes="(max-width: 900px) 50vw, 260px" alt={c.name} loading="lazy" style={{ width: "100%", aspectRatio: "4 / 5", objectFit: "cover", borderRadius: 14 }} />
                <div>
                  <div style={{ fontSize: 16, fontWeight: 500 }}>{c.name}</div>
                  <div style={{ marginTop: 2, fontSize: 14, color: "var(--stone)" }}>{c.role}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <Timeline
          id="how"
          title="How we work"
          steps={[
            { title: "Enquire", text: "Tell us about your project. We reply on WhatsApp within a working day." },
            { title: "Book", text: "Your proposal and contract arrive together. A deposit holds the date." },
            { title: "Plan together", text: "We shape the story with you: people, places, music." },
            { title: "The shoot", text: "A calm crew that knows the plan and stays out of the way." },
            { title: "Your films", text: "Edited, scored and mixed in-house, delivered on your private page." },
          ]}
        />

        <Reviews testimonials={testimonials} stats={STATS} />

        <Questions
          title="Questions"
          items={[
            { q: "What do you film?", a: "Weddings, brand and corporate films, live events and livestreams, documentaries and short films. We also make sound mixes and audio post for films, ours or yours." },
            { q: "Do you travel?", a: "Yes, wherever the story is, at home and abroad. Travel and accommodation are added to your proposal." },
            { q: "How do we book?", a: "Send an enquiry and we reply on WhatsApp within a working day. Once you accept your proposal and contract, a deposit holds the date." },
            { q: "When will we get our films?", a: "Your proposal confirms delivery dates before you book. Films arrive on your own private page." },
            { q: "Can you film two events on the same day?", a: "Yes. With five cinematographers we can cover two events on one day." },
          ]}
        />

        <section className="pad" style={{ padding: "140px var(--gutter) 120px", display: "flex", flexWrap: "wrap", gap: 24, justifyContent: "space-between", alignItems: "center" }}>
          <h2 className="h-display">Tell us about your project.</h2>
          <Link href="/enquire" className="btn btn-solid" style={{ minHeight: 46, padding: "0 22px", fontSize: 15 }}>Start an enquiry</Link>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
