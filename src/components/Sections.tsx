import Link from "next/link";
import { metaLine, type Film, type Testimonial } from "@/lib/content";
import ReviewCarousel from "@/components/ReviewCarousel";
import Img from "@/components/Img";

const PlayDisc = ({ size = 40 }: { size?: number }) => (
  <span style={{ width: size, height: size, flex: "0 0 auto", borderRadius: size / 2, background: "var(--ink)", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="12" height="14" viewBox="0 0 12 14" aria-hidden="true"><path d="M1 .5l10.5 6.5-10.5 6.5z" fill="#0E0D0C" /></svg>
  </span>
);

const filmHref = (f: Film) => `/work?film=${encodeURIComponent(f.id)}`;

/** One film as a single connected panel: story and play button on the picture, credits under it. */
export function FilmPanel({ film, eyebrow, footer, children, headingLevel = 3 }: { film: Film; eyebrow?: string; footer?: React.ReactNode; children?: React.ReactNode; /** 2 when the panel sits right under the page title */ headingLevel?: 2 | 3 }) {
  const Title = headingLevel === 2 ? "h2" : "h3";
  const credits = [
    film.planner && ["Planner", film.planner],
    film.crew && ["Crew", film.crew],
    film.city && ["Location", film.city],
    film.year && ["Year", String(film.year)],
  ].filter(Boolean) as [string, string][];
  return (
    <article aria-label={film.title} className="glass-soft" style={{ borderRadius: 18, overflow: "hidden" }}>
      <div className="film-frame">
        {film.poster_url && <Img src={film.poster_url} sizes="(max-width: 900px) 100vw, 1200px" alt={`Still from ${film.title}`} className="cover" />}
        <div className="film-scrim" aria-hidden="true" />
        <div className="film-copy">
          <span style={{ fontSize: 14, color: "var(--ink-on-glass)" }}>{eyebrow ?? metaLine(film)}</span>
          <Title className="h-display">{film.title}</Title>
          {film.story && <p style={{ margin: 0, fontSize: 18, lineHeight: 1.55, color: "var(--ink-on-glass)" }}>{film.story}</p>}
          <Link href={filmHref(film)} className="glass" style={{ alignSelf: "flex-start", borderRadius: 999, padding: "0 22px 0 8px", minHeight: 48, display: "inline-flex", alignItems: "center", gap: 10, fontSize: 15, fontWeight: 500 }}>
            <PlayDisc />{film.video_url ? "Play the film" : "About this film"}
          </Link>
        </div>
      </div>
      {credits.length > 0 && (
        <div className="credits">
          {credits.map(([k, v]) => (
            <div key={k}><span style={{ fontSize: 13, color: "var(--stone)" }}>{k}</span><span style={{ fontSize: 15 }}>{v}</span></div>
          ))}
        </div>
      )}
      {footer}
      {children}
    </article>
  );
}

/** A row of film cards (used under a featured film). */
export function FilmRow({ title, films, moreHref, moreLabel }: { title: string; films: Film[]; moreHref: string; moreLabel: string }) {
  if (!films.length) return null;
  return (
    <div style={{ padding: "22px 20px", borderTop: "1px solid var(--line-soft)", display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0 4px", gap: 16 }}>
        <span style={{ fontSize: 17, fontWeight: 500 }}>{title}</span>
        <Link href={moreHref} style={{ fontSize: 14, color: "var(--ink-soft)", textDecoration: "underline", textUnderlineOffset: 4, minHeight: 44, display: "inline-flex", alignItems: "center" }}>{moreLabel}</Link>
      </div>
      <div className="grid-4">
        {films.map((f) => (
          <Link key={f.id} href={filmHref(f)} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <span style={{ position: "relative", display: "block", borderRadius: 10, overflow: "hidden", aspectRatio: "16 / 10", background: "var(--surface-raised)" }}>
              {f.poster_url && <Img src={f.poster_url} sizes="(max-width: 900px) 75vw, 400px" alt="" className="cover" loading="lazy" />}
              <span className="scrim-bottom" />
              <span className="glass" aria-hidden="true" style={{ position: "absolute", left: 12, bottom: 12, width: 40, height: 40, borderRadius: 20, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="11" height="13" viewBox="0 0 11 13"><path d="M1 .5l9.5 6-9.5 6z" fill="#F2EDE4" /></svg>
              </span>
            </span>
            <span style={{ padding: "0 4px", display: "flex", flexDirection: "column", gap: 2 }}>
              <span style={{ fontSize: 16, fontWeight: 500 }}>{f.title}</span>
              <span style={{ fontSize: 14, color: "var(--muted)" }}>{metaLine(f)}</span>
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

export type Step = { title: string; text: string };

export function HowItWorks({ id, title, steps }: { id?: string; title: string; steps: Step[] }) {
  const n = steps.length;
  return (
    <section id={id} className="how" style={{ scrollMarginTop: 80 }}>
      <h2 className="h-display" style={{ marginBottom: 44 }}>{title}</h2>
      <ol className="steps">
        {steps.map((s, i) => (
          <li key={s.title} className="step">
            <span aria-hidden="true" className="step-num" style={{ opacity: 0.35 + (0.65 * i) / Math.max(1, n - 1) }}>{i + 1}</span>
            <span style={{ fontSize: 19, fontWeight: 500, letterSpacing: "-0.01em" }}>{s.title}</span>
            <span style={{ fontSize: 15, lineHeight: 1.6, color: "var(--muted)", maxWidth: "26ch" }}>{s.text}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

/** Approved testimonials from the dashboard. Hidden when there are none. */
export function Reviews({ testimonials, stats }: { testimonials: Testimonial[]; stats?: { value: string; label: string }[] }) {
  if (!testimonials.length) return null;
  // Featured reviews lead, then the rest in the order the dashboard sends them.
  const ordered = [...testimonials.filter((t) => t.featured), ...testimonials.filter((t) => !t.featured)];
  return (
    <section id="reviews" className="pad sec rv-sec" style={{ scrollMarginTop: 80 }}>
      <div className="rv-head">
        <h2 className="h-display">Reviews</h2>
        {stats && stats.length > 0 && (
          <div className="rv-stats">
            {stats.map((s) => (
              <div key={s.label}><div style={{ fontSize: 32, fontWeight: 300, letterSpacing: "-0.03em" }}>{s.value}</div><div style={{ fontSize: 14, color: "var(--muted)" }}>{s.label}</div></div>
            ))}
          </div>
        )}
      </div>
      <ReviewCarousel reviews={ordered} />
    </section>
  );
}

export type QA = { q: string; a: string };

export function Questions({ id = "questions", title, items }: { id?: string; title: string; items: QA[] }) {
  return (
    <section id={id} className="pad sec" style={{ scrollMarginTop: 80 }}>
      <div className="split-2">
        <h2 className="h-display">{title}</h2>
        <div className="faq glass-soft">
          {items.map((it, i) => (
            <details key={it.q} open={i === 0}>
              <summary>
                {it.q}
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M7 1v12M1 7h12" stroke="#F2EDE4" strokeWidth="1.4" strokeLinecap="round" /></svg>
              </summary>
              <p style={{ margin: 0, padding: "0 4px 24px", maxWidth: "60ch", fontSize: 16, lineHeight: 1.65, color: "var(--muted)" }}>{it.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Full-width photo that fades to black, with the words laid on the side away from the subject. */
export function PhotoBand({ id, img, alt, children, side = "right", imgPos = "40% 30%", narrowImg = false, minHeight = "64vh" }: { id?: string; img: string; alt: string; children: React.ReactNode; side?: "left" | "right"; imgPos?: string; narrowImg?: boolean; minHeight?: string }) {
  const dir = side === "right" ? "270deg" : "90deg";
  return (
    <section id={id} className="enq-band" style={{ position: "relative", marginTop: 112, minHeight, overflow: "hidden", display: "flex", alignItems: "center", justifyContent: side === "right" ? "flex-end" : "flex-start", scrollMarginTop: 80 }}>
      <Img src={img} sizes="100vw" alt={alt} className={narrowImg ? "side-img band-img" : "band-img"} style={{ position: "absolute", top: 0, [side === "right" ? "left" : "right"]: 0, width: narrowImg ? "78%" : "100%", height: "100%", objectFit: "cover", objectPosition: imgPos }} loading="lazy" />
      <div className="scrim-side" aria-hidden="true" style={{ position: "absolute", inset: 0, background: `linear-gradient(${dir}, rgba(14,13,12,0.55) 0%, rgba(14,13,12,0.25) 35%, rgba(14,13,12,0) 60%)` }} />
      <div className="hero-right" style={{ position: "relative", width: "min(560px, 100%)", boxSizing: "content-box", padding: "88px var(--gutter)", display: "flex", flexDirection: "column", gap: 18 }}>
        {children}
      </div>
    </section>
  );
}
