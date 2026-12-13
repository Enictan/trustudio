"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { mmss, type Mix } from "@/lib/content";

const MOODS = ["All", "Cinematic", "Afro", "Celebration", "Emotional", "Ambient"];

type Track = Mix & { cover: string | null; scoredFor: string | null };

/** Bar heights for a mix's waveform: the same every time for the same mix. */
function bars(seed: string, n = 96): number[] {
  let h = 0;
  for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return Array.from({ length: n }, (_, k) => 0.25 + 0.75 * Math.abs(Math.sin(k * 0.37 + (h % 97)) * Math.cos(k * 0.11 + (h % 13))));
}

export default function SoundPlayer({ tracks }: { tracks: Track[] }) {
  const audio = useRef<HTMLAudioElement>(null);
  const [mood, setMood] = useState("All");
  const [sel, setSel] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [dur, setDur] = useState(0);
  const cur = tracks[sel];
  const shape = useMemo(() => (cur ? bars(cur.id) : []), [cur]);
  const list = tracks.map((t, i) => ({ t, i })).filter(({ t }) => mood === "All" || t.mood === mood);
  const moods = MOODS.filter((m) => m === "All" || tracks.some((t) => t.mood === m));

  useEffect(() => {
    const a = audio.current;
    if (!a || !cur?.audio_url) return;
    a.src = cur.audio_url;
    setTime(0);
    if (playing) a.play().catch(() => setPlaying(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sel]);

  function toggle() {
    const a = audio.current;
    if (!a) return;
    if (a.paused) { a.play().then(() => setPlaying(true)).catch(() => setPlaying(false)); }
    else { a.pause(); setPlaying(false); }
  }
  function pick(i: number) { setSel(i); setPlaying(true); }
  function step(d: number) { setSel((sel + d + tracks.length) % tracks.length); }
  function seek(e: React.MouseEvent<HTMLDivElement>) {
    const a = audio.current;
    if (!a || !dur) return;
    const r = e.currentTarget.getBoundingClientRect();
    a.currentTime = ((e.clientX - r.left) / r.width) * dur;
  }

  if (!cur) return null;
  const progress = dur ? time / dur : 0;

  return (
    <>
      <audio ref={audio} src={cur.audio_url ?? undefined} preload="metadata"
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)} onLoadedMetadata={(e) => setDur(e.currentTarget.duration)}
        onEnded={() => (sel < tracks.length - 1 ? pick(sel + 1) : setPlaying(false))} />

      <img src={cur.cover ?? "/stills/s23.jpg"} alt="" aria-hidden="true" style={{ position: "absolute", top: -120, left: -120, width: "calc(100% + 240px)", height: 1300, objectFit: "cover", filter: "blur(90px) saturate(1.3)", opacity: 0.35, zIndex: 0, transition: "opacity .6s ease" }} />
      <div aria-hidden="true" style={{ position: "absolute", top: 700, left: 0, right: 0, height: 600, background: "linear-gradient(180deg, rgba(14,13,12,0) 0%, #0E0D0C 100%)", zIndex: 0 }} />

      <section style={{ position: "relative", maxWidth: 1100, margin: "0 auto", padding: "0 var(--gutter) 40px" }}>
        <div className="glass" style={{ borderRadius: 32, padding: 24, display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "20px 24px", alignItems: "center" }}>
            {cur.cover && <img src={cur.cover} alt={cur.scoredFor ? `Still from ${cur.scoredFor}` : ""} style={{ width: 132, height: 132, objectFit: "cover", borderRadius: 22, flex: "0 0 auto" }} />}
            <div style={{ flex: "1 1 260px", minWidth: 0, display: "flex", flexDirection: "column", gap: 6 }}>
              <p style={{ margin: 0, fontSize: 14, fontWeight: 500, color: "var(--ink-on-glass)" }}>{playing ? "Now playing" : "Featured mix"}</p>
              <h2 style={{ margin: 0, fontWeight: 600, fontSize: "clamp(26px, 3vw, 38px)", lineHeight: 1.05, letterSpacing: "-0.03em" }}>{cur.title}</h2>
              <p style={{ margin: 0, fontSize: 15, color: "var(--ink-on-glass)" }}>
                {[cur.scoredFor && `Scored for ${cur.scoredFor}`, cur.mood, cur.bpm && `${cur.bpm} BPM`].filter(Boolean).join(" · ")}
              </p>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              {tracks.length > 1 && (
                <button type="button" className="glass icon-btn" onClick={() => step(-1)} aria-label="Previous mix" style={{ width: 52, height: 52, borderRadius: 26 }}>
                  <svg width="16" height="14" viewBox="0 0 16 14" aria-hidden="true"><rect x="0" y="1" width="2" height="12" rx="1" fill="#F2EDE4" /><path d="M15 1v12L4 7z" fill="#F2EDE4" /></svg>
                </button>
              )}
              <button type="button" className="btn btn-solid" onClick={toggle} aria-label={playing ? "Pause" : "Play"} style={{ width: 72, height: 72, borderRadius: 36, padding: 0 }}>
                {playing
                  ? <svg width="20" height="22" viewBox="0 0 20 22" aria-hidden="true"><rect x="2" y="1" width="5.5" height="20" rx="1.5" fill="#0E0D0C" /><rect x="12.5" y="1" width="5.5" height="20" rx="1.5" fill="#0E0D0C" /></svg>
                  : <svg width="20" height="22" viewBox="0 0 20 22" aria-hidden="true"><path d="M3 1.5l16 9.5-16 9.5z" fill="#0E0D0C" /></svg>}
              </button>
              {tracks.length > 1 && (
                <button type="button" className="glass icon-btn" onClick={() => step(1)} aria-label="Next mix" style={{ width: 52, height: 52, borderRadius: 26 }}>
                  <svg width="16" height="14" viewBox="0 0 16 14" aria-hidden="true"><path d="M1 1v12l11-6z" fill="#F2EDE4" /><rect x="14" y="1" width="2" height="12" rx="1" fill="#F2EDE4" /></svg>
                </button>
              )}
            </div>
          </div>
          <div onClick={seek} role="presentation" style={{ display: "flex", alignItems: "center", gap: 3, height: 72, cursor: dur ? "pointer" : "default" }}>
            {shape.map((v, k) => (
              <div key={k} style={{ flex: "1 1 0", minWidth: 2, borderRadius: 2, height: Math.round(8 + v * 62), background: k / shape.length < progress ? "#F2EDE4" : "rgba(242,237,228,0.28)" }} />
            ))}
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, fontWeight: 500, color: "var(--ink-on-glass)", fontVariantNumeric: "tabular-nums" }}>
            <span>{mmss(time) ?? "0:00"}</span><span>{mmss(dur || cur.duration_sec) ?? ""}</span>
          </div>
        </div>
      </section>

      <section style={{ position: "relative", maxWidth: 1100, margin: "0 auto", padding: "0 var(--gutter) 96px", display: "flex", flexDirection: "column", gap: 16 }}>
        {moods.length > 2 && (
          <div className="glass" role="group" aria-label="Filter by mood" style={{ alignSelf: "flex-start", maxWidth: "100%", overflowX: "auto", borderRadius: 999, padding: 5, display: "flex", gap: 2 }}>
            {moods.map((m) => (
              <button key={m} type="button" onClick={() => setMood(m)} aria-pressed={m === mood}
                style={{ flex: "0 0 auto", minHeight: 40, padding: "0 18px", border: 0, borderRadius: 999, background: m === mood ? "var(--ink)" : "transparent", color: m === mood ? "var(--ground)" : "var(--ink)", font: "inherit", fontSize: 14, fontWeight: 500, cursor: "pointer" }}>{m}</button>
            ))}
          </div>
        )}
        <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 2 }}>
          {list.map(({ t, i }) => (
            <li key={t.id}>
              <button type="button" onClick={() => pick(i)} aria-label={`Play ${t.title}${t.scoredFor ? `, scored for ${t.scoredFor}` : ""}`}
                style={{ width: "100%", display: "grid", gridTemplateColumns: "56px minmax(0, 2fr) minmax(0, 1.4fr) auto", gap: 18, alignItems: "center", padding: "8px 14px 8px 8px", border: 0, borderRadius: 20, background: i === sel ? "rgba(242,237,228,0.1)" : "transparent", color: "var(--ink)", font: "inherit", fontSize: 15, textAlign: "left", cursor: "pointer" }}>
                {t.cover ? <img src={t.cover} alt="" style={{ width: 56, height: 56, objectFit: "cover", borderRadius: 14 }} /> : <span style={{ width: 56, height: 56, borderRadius: 14, background: "var(--surface-raised)" }} />}
                <span style={{ fontSize: 16, fontWeight: 600, letterSpacing: "-0.01em", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{t.title}</span>
                <span style={{ color: "var(--ink-on-glass)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{[t.scoredFor, t.mood].filter(Boolean).join(" · ")}</span>
                <span style={{ color: "var(--ink-soft)", fontVariantNumeric: "tabular-nums" }}>{mmss(t.duration_sec) ?? ""}</span>
              </button>
            </li>
          ))}
        </ul>
        <Link href="/#enquire" className="btn btn-outline" style={{ alignSelf: "flex-start", marginTop: 24 }}>Want a sound made for your day?</Link>
      </section>
    </>
  );
}
