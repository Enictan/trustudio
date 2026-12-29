import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/Chrome";
import Img from "@/components/Img";
import { FilmPanel, FilmRow, Questions, Reviews } from "@/components/Sections";
import SiteFooter from "@/components/SiteFooter";
import { getContent, whatsappLink } from "@/lib/content";
import { JsonLd, SITE, crumbsJsonLd, og } from "@/lib/seo";
import { SERVICE_PAGES } from "@/lib/services";

type Props = { params: Promise<{ service: string }> };
export const revalidate = 60;
export const dynamicParams = false; // anything else is a normal "not found"
export const generateStaticParams = () => SERVICE_PAGES.map((s) => ({ service: s.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = (await params).service, s = SERVICE_PAGES.find((x) => x.slug === slug);
  if (!s) return {};
  const { films } = await getContent(), img = s.img ?? films.find((f) => f.category === s.category)?.poster_url ?? "/icon.png";
  return { title: s.title, description: s.description, openGraph: og(img, `${s.title} · Tru Studio`, s.description), alternates: { canonical: `/${s.slug}` }, ...(films.some((f) => f.category === s.category) ? {} : { robots: { index: false, follow: true } }) };
}

/** A page for one kind of work (lib/services.ts): what we cover, films we've made, reviews and questions. */
export default async function ServicePage({ params }: Props) {
  const slug = (await params).service, s = SERVICE_PAGES.find((x) => x.slug === slug);
  if (!s) notFound();
  const { films, testimonials, contact } = await getContent();
  const mine = films.filter((f) => f.category === s.category), lead = mine.find((f) => f.featured) ?? mine[0], more = mine.filter((f) => f !== lead).slice(0, 4), wa = whatsappLink(contact.phone, s.whatsapp);
  const own = (more[0] ?? (s.img ? undefined : lead))?.poster_url, img = own ?? s.img; // a second film's still first, so it isn't the same picture twice
  const acts = <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}><Link href="/enquire" className="btn btn-solid" style={{ minHeight: 46, padding: "0 22px" }}>Check your date</Link>{wa && <a href={wa} className="btn btn-glass glass" style={{ minHeight: 46 }}>WhatsApp us</a>}</div>;
  return (
    <>
      <Header current="services" />
      <JsonLd data={crumbsJsonLd([[s.eyebrow, `/${s.slug}`]])} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: s.title, description: s.description, url: `${SITE}/${s.slug}`, provider: { "@id": `${SITE}/#studio` }, areaServed: [{ "@type": "City", name: "Lagos" }, { "@type": "Country", name: "Nigeria" }] }} />
      <main data-quiet={s.category === "burial" || undefined}>
        <section className="photo-hero" style={img ? undefined : { minHeight: 0 }}>
          {img && <Img priority sizes="100vw" src={img} alt={own ? "Still from a Tru Studio film" : s.alt} className="cover hero-media fade-bottom" />}
          <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(14,13,12,0.82) 0%, rgba(14,13,12,0.45) 45%, rgba(14,13,12,0.1) 75%), linear-gradient(180deg, rgba(14,13,12,0.6) 0%, rgba(14,13,12,0) 22%, rgba(14,13,12,0) 60%, rgba(14,13,12,0.4) 100%)" }} />
          <div className="photo-hero-copy" style={{ maxWidth: 680 }}>
            <p style={{ margin: 0, fontSize: 15, color: "var(--ink-on-glass)" }}>{s.eyebrow}</p>
            <h1 className="h-mega">{s.heading}</h1>
            <p className="lead" style={{ maxWidth: "44ch" }}>{s.lead}</p>
            {acts}
          </div>
        </section>

        {lead && <section className="pad sec"><FilmPanel headingLevel={2} film={lead}><FilmRow title="More like this" films={more} moreHref={`/work#${s.category}`} moreLabel="See all" /></FilmPanel></section>}

        <section className="pad sec"><div className="split-2"><h2 className="h-display">What we cover</h2><dl className="facts">{s.covers.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl></div></section>
        {s.category !== "burial" && <Reviews testimonials={testimonials} />}
        <Questions title="Questions" items={s.questions} />
        <section className="pad" style={{ padding: "120px var(--gutter)", display: "flex", flexWrap: "wrap", gap: 24, justifyContent: "space-between", alignItems: "center" }}><h2 className="h-display">Tell us your date.</h2>{acts}</section>
      </main>
      <SiteFooter />
    </>
  );
}
