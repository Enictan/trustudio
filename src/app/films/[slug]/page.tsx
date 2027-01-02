import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { Header } from "@/components/Chrome";
import FilmStage from "@/components/FilmStage";
import { FilmRow } from "@/components/Sections";
import SiteFooter from "@/components/SiteFooter";
import { CATEGORY_LABEL, filmFromSlug, filmKind, filmPath, filmSummary, getContent, metaLine } from "@/lib/content";
import { JsonLd, crumbsJsonLd, filmJsonLd, og } from "@/lib/seo";
import { serviceFor } from "@/lib/services";

type Props = { params: Promise<{ slug: string }> };
export const revalidate = 60;

export async function generateStaticParams() {
  return (await getContent()).films.map((f) => ({ slug: filmPath(f).slice(7) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const f = filmFromSlug((await getContent()).films, (await params).slug);
  if (!f) return { title: "Film not found" };
  const title = `${f.title} · ${filmKind(f)}${f.city ? ` in ${f.city}` : ""}`, description = filmSummary(f), image = f.poster_url ?? "/stills/hero.jpg";
  return { title, description, alternates: { canonical: filmPath(f) }, openGraph: og(image, `${f.title} · Tru Studio`, description), twitter: { card: "summary_large_image", title: `${f.title} · Tru Studio`, description, images: [image] } };
}

/** One film on its own page, so each can be found on Google and shared. */
export default async function FilmPage({ params }: Props) {
  const { slug } = await params, { films, mixes } = await getContent(), f = filmFromSlug(films, slug);
  if (!f) notFound();
  if (filmPath(f) !== `/films/${slug}`) permanentRedirect(filmPath(f));
  const mix = mixes.find((m) => m.film_id === f.id && m.audio_url), video = filmJsonLd(f), service = serviceFor(f.category);
  const more = [...films.filter((x) => x.category === f.category && x.id !== f.id), ...films.filter((x) => x.category !== f.category)].slice(0, 4);
  const credits = [["Location", f.city], ["Year", f.year], ["Planner", f.planner], ["Crew", f.crew]].filter(([, v]) => v) as [string, string | number][];
  const told = f.couple_story?.text ? f.couple_story : null, wed = f.category === "wedding";
  return (
    <>
      <Header current="work" overlay={false} />
      <JsonLd data={crumbsJsonLd([["Work", "/work"], [f.title, filmPath(f)]])} />
      {video && <JsonLd data={video} />}
      <main className="pad film-page" data-quiet={f.category === "burial" || undefined}>
        <nav aria-label="You are here" className="film-crumbs"><Link href="/work">Work</Link><span aria-hidden="true">/</span><Link href={service.href}>{CATEGORY_LABEL[f.category]}</Link></nav>
        <FilmStage id={f.id} title={f.title} url={f.video_url} poster={f.poster_url} />
        <div className={told ? "film-about film-told" : "film-about"}>
          <div>
            <h1 className="h-display">{f.title}</h1>
            <p className="film-meta">{metaLine(f)}</p>
            {f.story && !told && <p className="film-story">{f.story}</p>}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 8 }}>
              <Link href={wed ? "/enquire?type=wedding" : "/enquire"} className="btn btn-solid">{told ? "Tell us your story" : "Enquire about a film like this"}</Link>
              {mix && <Link href={`/sound?mix=${encodeURIComponent(mix.id)}`} className="btn btn-outline">Hear its mix</Link>}
            </div>
          </div>
          {told && (
            <article className="couple-story">
              <h2>{told.headline}</h2>
              {told.text.split(/\n\s*\n|\n/).filter((p) => p.trim()).map((p, i) => <p key={i}>{p}</p>)}
            </article>
          )}
          {credits.length > 0 && <dl className="film-credits">{credits.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
        </div>
        {more.length > 0 && <div className="glass-soft" style={{ borderRadius: 18, overflow: "hidden", marginTop: 56 }}><FilmRow title="More films" films={more} moreHref="/work" moreLabel="See all films" /></div>}
      </main>
      <SiteFooter />
    </>
  );
}
