import Link from "next/link";
import { metaLine, type Film, type Testimonial } from "@/lib/content";

const PlayDisc = ({ size = 40 }: { size?: number }) => (
  <span style={{ width: size, height: size, flex: "0 0 auto", borderRadius: size / 2, background: "var(--ink)", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="12" height="14" viewBox="0 0 12 14" aria-hidden="true"><path d="M1 .5l10.5 6.5-10.5 6.5z" fill="#0E0D0C" /></svg>
  </span>
);

const filmHref = (f: Film) => `/work?film=${encodeURIComponent(f.id)}`;

/** One film as a single connected panel: story and play button on the picture, credits under it. */
export function FilmPanel({ film, eyebrow, footer, children }: { film: Film; eyebrow?: string; footer?: React.ReactNode; children?: React.ReactNode }) {
  const credits = [
    film.planner && ["Planner", film.planner],
    film.crew && ["Crew", film.crew],
    film.city && ["Location", film.city],
    film.year && ["Year", String(film.year)],
  ].filter(Boolean) as [string, string][];
  return (
    <article aria-label={film.title} style={{ borderRadius: 16, overflow: "hidden", background: "var(--surface)", border: "1px solid var(--hairline)" }}>
      <div className="film-frame">
        {film.poster_url && <img src={film.poster_url} alt={`Still from ${film.title}`} className="cover" />}
        <div className="film-scrim" aria-hidden="true" />
        <div className="film-copy">
          <span style={{ fontSize: 14, color: "var(--ink-on-glass)" }}>{eyebrow ?? metaLine(film)}</span>
          <h3 className="h-display">{film.title}</h3>
          {film.story && <p style={{ margin: 0, fontSize: 18, lineHeight: 1.55, color: "var(--ink-on-glass)" }}>{film.story}</p>}
          <Link href={filmHref(film)} className="glass" style={{ alignSelf: "flex-start", borderRadius: 999, padding: "0 22px 0 8px", minHeight: 56, display: "inline-flex", alignItems: "center", gap: 12, fontSize: 16, fontWeight: 500 }}>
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
    <div style={{ padding: "24px 20px", borderTop: "1px solid var(--hairline)", display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0 4px", gap: 16 }}>
        <span style={{ fontSize: 17, fontWeight: 500 }}>{title}</span>
        <Link href={moreHref} style={{ fontSize: 14, color: "var(--ink-soft)", textDecoration: "underline", textUnderlineOffset: 4, minHeight: 44, display: "inline-flex", alignItems: "center" }}>{moreLabel}</Link>
      </div>
      <div className="grid-4">
        {films.map((f) => (
          <Link key={f.id} href={filmHref(f)} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <span style={{ position: "relative", display: "block", borderRadius: 10, overflow: "hidden", aspectRatio: "16 / 10", background: "var(--surface-raised)" }}>
              {f.poster_url && <img src={f.poster_url} alt="" className="cover" loading="lazy" />}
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
  return (
    <section id={id} style={{ marginTop: 140, background: "var(--surface)", borderTop: "1px solid var(--hairline)", borderBottom: "1px solid var(--hairline)", padding: "120px var(--gutter)", scrollMarginTop: 80 }}>
      <h2 className="h-display" style={{ marginBottom: 56 }}>{title}</h2>
      <ol className="steps">
        {steps.map((s, i) => (
          <li key={s.title} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <span aria-hidden="true" style={{ fontSize: 56, fontWeight: 300, letterSpacing: "-0.04em", color: i === steps.length - 1 ? "var(--ink)" : "var(--field-line)" }}>{i + 1}</span>
            <span style={{ fontSize: 18, fontWeight: 500 }}>{s.title}</span>
            <span style={{ fontSize: 15, lineHeight: 1.55, color: "var(--muted)" }}>{s.text}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

const Stars = () => (
  <span aria-hidden="true" style={{ display: "inline-flex", gap: 2 }}>
    {Array.from({ length: 5 }).map((_, i) => (
      <svg key={i} width="14" height="14" viewBox="0 0 14 14"><path d="M7 .8l1.9 4 4.3.5-3.2 3 .9 4.3L7 10.4l-3.9 2.2.9-4.3-3.2-3 4.3-.5z" fill="#F2EDE4" /></svg>
    ))}
  </span>
);

/** Approved testimonials from the dashboard. Hidden when there are none. */
export function Reviews({ testimonials, stats }: { testimonials: Testimonial[]; stats?: { value: string; label: string }[] }) {
  if (!testimonials.length) return null;
  const lead = testimonials.find((t) => t.featured) ?? testimonials[0];
  const rest = testimonials.filter((t) => t !== lead).slice(0, 6);
  return (
    <section id="reviews" className="pad sec" style={{ scrollMarginTop: 80 }}>
      <div className="split-2" style={{ alignItems: "end", marginBottom: 64 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <h2 className="h-display">Reviews</h2>
          {stats && stats.length > 0 && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: "16px 48px", paddingTop: 20, borderTop: "1px solid var(--hairline)" }}>
              {stats.map((s) => (
                <div key={s.label}><div style={{ fontSize: 32, fontWeight: 300, letterSpacing: "-0.03em" }}>{s.value}</div><div style={{ fontSize: 14, color: "var(--muted)" }}>{s.label}</div></div>
              ))}
            </div>
          )}
        </div>
        <figure style={{ margin: 0, display: "flex", flexDirection: "column", gap: 20 }}>
          <blockquote style={{ margin: 0, fontSize: "clamp(26px, 2.6vw, 40px)", lineHeight: 1.22, fontWeight: 300, letterSpacing: "-0.025em" }}>“{lead.quote}”</blockquote>
          <figcaption style={{ fontSize: 15 }}><span style={{ display: "block", fontWeight: 500 }}>{lead.name}</span>{lead.event_label && <span style={{ color: "var(--stone)" }}>{lead.event_label}</span>}</figcaption>
        </figure>
      </div>
      {rest.length > 0 && (
        <div className="grid-3">
          {rest.map((t, i) => (
            <figure key={i} style={{ margin: 0, padding: "28px 0", borderTop: "1px solid var(--hairline)", display: "flex", flexDirection: "column", gap: 16 }}>
              <Stars />
              <blockquote style={{ margin: 0, fontSize: 17, lineHeight: 1.6, color: "var(--ink-on-glass)" }}>“{t.quote}”</blockquote>
              <figcaption style={{ fontSize: 14 }}><span style={{ display: "block", fontWeight: 500 }}>{t.name}</span>{t.event_label && <span style={{ color: "var(--stone)" }}>{t.event_label}</span>}</figcaption>
            </figure>
          ))}
        </div>
      )}
    </section>
  );
}

export type QA = { q: string; a: string };

export function Questions({ id = "questions", title, items }: { id?: string; title: string; items: QA[] }) {
  return (
    <section id={id} className="pad sec" style={{ scrollMarginTop: 80 }}>
      <div className="split-2">
        <h2 className="h-display">{title}</h2>
        <div className="faq" style={{ borderTop: "1px solid var(--ink)" }}>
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
export function PhotoBand({ id, img, alt, children, side = "right", imgPos = "40% 30%", narrowImg = false, minHeight = "86vh" }: { id?: string; img: string; alt: string; children: React.ReactNode; side?: "left" | "right"; imgPos?: string; narrowImg?: boolean; minHeight?: string }) {
  const dir = side === "right" ? "270deg" : "90deg";
  return (
    <section id={id} className="enq-band" style={{ position: "relative", marginTop: 160, minHeight, overflow: "hidden", display: "flex", alignItems: "center", justifyContent: side === "right" ? "flex-end" : "flex-start", scrollMarginTop: 80 }}>
      <img src={img} alt={alt} className={narrowImg ? "side-img" : undefined} style={{ position: "absolute", top: 0, [side === "right" ? "left" : "right"]: 0, width: narrowImg ? "78%" : "100%", height: "100%", objectFit: "cover", objectPosition: imgPos }} loading="lazy" />
      <div className="scrim-side" aria-hidden="true" style={{ position: "absolute", inset: 0, background: `linear-gradient(${dir}, #0E0D0C 0%, #0E0D0C ${narrowImg ? 22 : 0}%, rgba(14,13,12,0.75) ${narrowImg ? 38 : 36}%, rgba(14,13,12,0) ${narrowImg ? 62 : 64}%), linear-gradient(180deg, #0E0D0C 0%, rgba(14,13,12,0) 22%, rgba(14,13,12,0) 74%, #0E0D0C 100%)` }} />
      <div className="hero-right" style={{ position: "relative", width: "min(560px, 100%)", boxSizing: "content-box", padding: "120px var(--gutter)", display: "flex", flexDirection: "column", gap: 24 }}>
        {children}
      </div>
    </section>
  );
}
