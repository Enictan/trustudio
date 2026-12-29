"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import FilmPlayer from "@/components/FilmPlayer";
import { CATEGORY_LABEL, filmPath, metaLine, type Film, type FilmCategory } from "@/lib/content";
import Img from "@/components/Img";
import { track } from "@/lib/visits";

const ORDER: FilmCategory[] = ["wedding", "brands", "film", "live", "birthday", "burial"];
const REEL: Film = { id: "reel", title: "Tru Studio reel", category: "wedding", kind: "Showreel", city: null, year: null, story: "A few moments from the films we've made.", poster_url: "/stills/hero.jpg", video_url: "/reel.mp4", planner: null, crew: null, featured: false };

export default function WorkBrowser({ films, initialFilm }: { films: Film[]; initialFilm?: string }) {
  const [openId, setOpenId] = useState<string | null>(initialFilm ?? null);
  const [playing, setPlaying] = useState(false);
  const featured = films.find((f) => f.featured) ?? films[0];
  const open = openId === "reel" ? REEL : films.find((f) => f.id === openId) ?? null;

  useEffect(() => {
    if (window.location.hash === "#reel") { setOpenId("reel"); setPlaying(true); }
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [open]);

  // For the dashboard's Website → Stats
  useEffect(() => { if (playing && open) track("film", open.id); }, [playing, open]);

  function show(id: string, play = false) { setOpenId(id); setPlaying(play); }
  function close() {
    setOpenId(null); setPlaying(false);
    if (window.location.hash || window.location.search) window.history.replaceState(null, "", "/work");
  }

  const rows = useMemo(() => {
    const out: { id: string; title: string; items: Film[] }[] = [{ id: "latest", title: "Latest", items: films.slice(0, 8) }];
    for (const c of ORDER) {
      const items = films.filter((f) => f.category === c);
      if (items.length) out.push({ id: c, title: CATEGORY_LABEL[c], items });
    }
    return out;
  }, [films]);

  const more = open && open.id !== "reel" ? films.filter((f) => f.category === open.category && f.id !== open.id).slice(0, 3) : [];

  return (
    <>
      {featured && (
        <section className="framed work-hero" style={{ position: "relative", overflow: "hidden" }}>
          {featured.poster_url && <Img priority sizes="100vw" src={featured.poster_url} alt={`Still from ${featured.title}`} className="cover hero-media fade-bottom" />}
          <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(14,13,12,0.7) 0%, rgba(14,13,12,0) 28%)" }} />
          <span className="scrim-left" />
          <div style={{ position: "absolute", left: "clamp(20px, 3vw, 44px)", bottom: 40, width: "min(500px, calc(100% - 40px))", display: "flex", flexDirection: "column", gap: 14 }}>
            <span style={{ fontSize: 14, fontWeight: 500, color: "var(--ink-on-glass)" }}>New film</span>
            <h1 className="h-mega" style={{ fontSize: "clamp(36px, 4.4vw, 64px)" }}>{featured.title}</h1>
            <p style={{ margin: 0, fontSize: 15, color: "var(--ink-on-glass)" }}>{metaLine(featured)}</p>
            {featured.story && <p style={{ margin: 0, fontSize: 17, lineHeight: 1.55 }}>{featured.story}</p>}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 4 }}>
              {featured.video_url && (
                <button type="button" className="btn btn-solid" onClick={() => show(featured.id, true)}>
                  <svg width="11" height="13" viewBox="0 0 11 13" aria-hidden="true"><path d="M1 0.5l9.5 6-9.5 6z" fill="#0E0D0C" /></svg>Play film
                </button>
              )}
              <button type="button" className="btn btn-glass glass" onClick={() => show(featured.id)}>About this film</button>
              <button type="button" className="btn btn-glass glass" onClick={() => show("reel", true)}>Watch the reel</button>
            </div>
          </div>
        </section>
      )}

      <main className="work-rows" style={{ position: "relative", paddingTop: 40, paddingBottom: 96, display: "flex", flexDirection: "column", gap: 36 }}>
        {rows.map((row) => (
          <section key={row.id} id={row.id === "wedding" ? "wedding" : row.id} style={{ display: "flex", flexDirection: "column", gap: 4, scrollMarginTop: 72 }}>
            <h2 className="h-section" style={{ padding: "0 var(--gutter)", fontSize: 22 }}>{row.title}</h2>
            <div className="row-scroll">
              {row.items.map((f) => (
                <a key={`${row.id}-${f.id}`} href={filmPath(f)} className="poster" onClick={(e) => { if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; e.preventDefault(); show(f.id); }}>
                  {f.poster_url && <Img src={f.poster_url} sizes="(max-width: 900px) 65vw, 380px" alt="" className="cover" loading="lazy" />}
                  <span className="scrim-bottom" />
                  <span style={{ position: "absolute", left: 16, right: 16, bottom: 14, display: "flex", flexDirection: "column", gap: 2 }}>
                    <span style={{ fontSize: 16, fontWeight: 600, letterSpacing: "-0.01em" }}>{f.title}</span>
                    <span style={{ fontSize: 12, color: "var(--ink-on-glass)" }}>{metaLine(f)}</span>
                  </span>
                </a>
              ))}
            </div>
          </section>
        ))}
        {/* Anchors the header links to, even when a row is empty */}
        {ORDER.filter((c) => !rows.some((r) => r.id === c)).map((c) => <span key={c} id={c} />)}
      </main>

      {open && (
        <div onClick={close} style={{ position: "fixed", inset: 0, zIndex: 70, background: "rgba(5,5,4,0.6)", WebkitBackdropFilter: "blur(12px)", backdropFilter: "blur(12px)", display: "flex", justifyContent: "center", alignItems: "flex-start", overflowY: "auto", padding: "40px 16px" }}>
          <div role="dialog" aria-modal="true" aria-label={open.title} onClick={(e) => e.stopPropagation()} style={{ width: "100%", maxWidth: 940, borderRadius: 32, overflow: "hidden", background: "var(--surface)", border: "1px solid rgba(242,237,228,0.1)", boxShadow: "0 30px 80px rgba(0,0,0,0.5)" }}>
            <div style={{ position: "relative", aspectRatio: "16 / 9", background: "#000" }}>
              {playing && open.video_url ? (
                <FilmPlayer url={open.video_url} title={open.title} />
              ) : (
                <>
                  {open.poster_url && <Img src={open.poster_url} sizes="(max-width: 900px) 100vw, 960px" alt="" className="cover" />}
                  {open.video_url && (
                    <button type="button" className="glass icon-btn" aria-label={`Play ${open.title}`} onClick={() => setPlaying(true)} style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%)", width: 84, height: 84, borderRadius: 42 }}>
                      <svg width="22" height="26" viewBox="0 0 22 26" aria-hidden="true"><path d="M3 1.5l18 11.5-18 11.5z" fill="#F2EDE4" /></svg>
                    </button>
                  )}
                </>
              )}
              <button type="button" className="glass icon-btn" aria-label="Close" onClick={close} autoFocus style={{ position: "absolute", top: 16, right: 16, zIndex: 2 }}>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M1.5 1.5l11 11M12.5 1.5l-11 11" stroke="#F2EDE4" strokeWidth="1.6" strokeLinecap="round" /></svg>
              </button>
            </div>
            <div style={{ padding: "28px 32px 36px", display: "flex", flexWrap: "wrap", gap: "28px 44px" }}>
              <div style={{ flex: "2 1 340px", minWidth: 0, display: "flex", flexDirection: "column", gap: 12 }}>
                <h2 style={{ margin: 0, fontWeight: 600, fontSize: "clamp(30px, 3.6vw, 46px)", lineHeight: 1.02, letterSpacing: "-0.035em" }}>{open.title}</h2>
                <p style={{ margin: 0, fontSize: 15, color: "var(--ink-soft)" }}>{metaLine(open)}</p>
                {open.story && <p style={{ margin: 0, fontSize: 17, lineHeight: 1.65, color: "var(--ink-on-glass)" }}>{open.story}</p>}
                <span style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 8 }}>
                  <Link href="/enquire" className="btn btn-solid">Enquire about a film like this</Link>
                  {open.id !== "reel" && <Link href={filmPath(open)} className="btn btn-outline">Film page</Link>}
                </span>
              </div>
              {(open.crew || open.planner) && (
                <dl style={{ flex: "1 1 200px", minWidth: 0, margin: 0, display: "grid", gridTemplateColumns: "auto 1fr", gap: "10px 16px", fontSize: 15, lineHeight: 1.5, alignContent: "start" }}>
                  {open.crew && (<><dt style={{ color: "var(--muted)" }}>Crew</dt><dd style={{ margin: 0 }}>{open.crew}</dd></>)}
                  {open.planner && (<><dt style={{ color: "var(--muted)" }}>Planner</dt><dd style={{ margin: 0 }}>{open.planner}</dd></>)}
                </dl>
              )}
              {more.length > 0 && (
                <div style={{ flex: "1 1 100%", display: "flex", flexDirection: "column", gap: 12, borderTop: "1px solid rgba(242,237,228,0.14)", paddingTop: 22 }}>
                  <h3 style={{ margin: 0, fontWeight: 600, fontSize: 18 }}>More like this</h3>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12 }}>
                    {more.map((m) => (
                      <button key={m.id} type="button" className="poster" onClick={() => show(m.id)} aria-label={`${m.title}, ${metaLine(m)}`} style={{ flex: "none", width: "100%", borderRadius: 18 }}>
                        {m.poster_url && <Img src={m.poster_url} sizes="(max-width: 900px) 50vw, 320px" alt="" className="cover" loading="lazy" />}
                        <span className="scrim-bottom" />
                        <span style={{ position: "absolute", left: 14, right: 14, bottom: 10, fontSize: 14, fontWeight: 600 }}>{m.title}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
