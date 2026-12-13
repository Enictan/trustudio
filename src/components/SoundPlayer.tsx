"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { mmss, type Mix } from "@/lib/content";

const MOODS = ["All", "Cinematic", "Afro", "Celebration", "Emotional", "Ambient"];

export type Track = Mix & { cover: string | null; scoredFor: string | null; filmHref: string | null };

/** Bar heights for a mix's waveform: the same every time for the same mix. */
function bars(seed: string, n = 110): number[] {
  let h = 0;
  for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return Array.from({ length: n }, (_, k) => 0.22 + 0.78 * Math.abs(Math.sin(k * 0.37 + (h % 97)) * Math.cos(k * 0.11 + (h % 13))));
}

const Play = ({ size = 16, fill = "#0E0D0C" }: { size?: number; fill?: string }) => (
  <svg width={size} height={size + 2} viewBox="0 0 16 18" aria-hidden="true"><path d="M2 1l13 8-13 8z" fill={fill} /></svg>
);
const Pause = ({ size = 16, fill = "#0E0D0C" }: { size?: number; fill?: string }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true"><rect x="3" y="2" width="3.5" height="12" rx="1" fill={fill} /><rect x="9.5" y="2" width="3.5" height="12" rx="1" fill={fill} /></svg>
);

/**
 * The Sound page's player: a featured mix tied to its film, with an Original song / Our mix
 * switch when the original has been uploaded, and the other mixes as cards below.
 */
export default function SoundPlayer({ tracks }: { tracks: Track[] }) {
  const audio = useRef<HTMLAudioElement>(null);
  const resumeAt = useRef<number | null>(null);
  const [mood, setMood] = useState("All");
  const [sel, setSel] = useState(0);
  const [side, setSide] = useState<"mix" | "original">("mix");
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [dur, setDur] = useState(0);
  const cur = tracks[sel];
  const shape = useMemo(() => (cur ? bars(cur.id) : []), [cur]);
  const list = tracks.map((t, i) => ({ t, i })).filter(({ t }) => mood === "All" || t.mood === mood);
  const moods = MOODS.filter((m) => m === "All" || tracks.some((t) => t.mood === m));
  const src = side === "original" && cur?.original_url ? cur.original_url : cur?.audio_url ?? undefined;

  // A new mix starts from the top, on our mix
  useEffect(() => { setSide("mix"); setTime(0); }, [sel]);

  useEffect(() => {
    const a = audio.current;
    if (!a || !src) return;
    a.src = src;
    if (playing) a.play().catch(() => setPlaying(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src]);

  function toggle() {
    const a = audio.current;
    if (!a) return;
    if (a.paused) a.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    else { a.pause(); setPlaying(false); }
  }
  function pick(i: number) {
    setSel(i);
    setPlaying(true);
    document.getElementById("featured-mix")?.scrollIntoView({ behavior: "smooth", block: "center" });
  }
  function compare(next: "mix" | "original") {
    if (next === side) return;
    resumeAt.current = audio.current?.currentTime ?? 0; // keep the same moment when switching
    setSide(next);
  }
  function seek(e: React.MouseEvent<HTMLDivElement>) {
    const a = audio.current;
    if (!a || !dur) return;
    const r = e.currentTarget.getBoundingClientRect();
    a.currentTime = ((e.clientX - r.left) / r.width) * dur;
  }

  if (!cur) return null;
  const progress = dur ? time / dur : 0;
  const meta = ["Featured mix", cur.mood, mmss(cur.duration_sec)].filter(Boolean).join(" · ");

  return (
    <>
      <audio
        ref={audio}
        src={src}
        preload="metadata"
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => {
          setDur(e.currentTarget.duration);
          if (resumeAt.current !== null) { e.currentTarget.currentTime = Math.min(resumeAt.current, e.currentTarget.duration || 0); resumeAt.current = null; }
        }}
        onEnded={() => { if (sel < tracks.length - 1 && side === "mix") pick(sel + 1); else setPlaying(false); }}
      />

      <section className="pad" style={{ maxWidth: 1200, margin: "0 auto", paddingTop: 36 }}>
        <div id="featured-mix" className="glass-soft sound-feature">
          <div className="sound-cover">
            {cur.cover ? <img src={cur.cover} alt="" className="cover" /> : <span className="cover" style={{ background: "rgba(242,237,228,0.05)" }} />}
            <span className="scrim-bottom" />
            {cur.filmHref && (
              <Link href={cur.filmHref} className="glass" style={{ position: "absolute", left: 14, bottom: 14, borderRadius: 999, padding: "8px 14px", display: "inline-flex", alignItems: "center", gap: 8, fontSize: 13, fontWeight: 500 }}>
                <Play size={9} fill="#F2EDE4" />Watch it in the film
              </Link>
            )}
          </div>
          <div className="sound-body">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 16 }}>
              <div style={{ minWidth: 0, display: "flex", flexDirection: "column", gap: 6 }}>
                <span style={{ fontSize: 13, color: "var(--muted)" }}>{meta}</span>
                <h2 className="h-display" style={{ fontSize: "clamp(26px, 2.6vw, 38px)", overflowWrap: "anywhere" }}>{cur.title}</h2>
                {(cur.story || cur.scoredFor) && (
                  <span style={{ fontSize: 15, lineHeight: 1.5, color: "var(--ink-soft)" }}>{cur.story ?? `Made for ${cur.scoredFor}.`}</span>
                )}
              </div>
              <button type="button" onClick={toggle} aria-label={playing ? `Pause ${cur.title}` : `Play ${cur.title}`} className="sound-play">
                {playing ? <Pause /> : <Play />}
              </button>
            </div>

            {cur.original_url && (
              <div role="group" aria-label="Compare" className="ab-switch">
                <button type="button" aria-pressed={side === "original"} onClick={() => compare("original")}>Original song</button>
                <button type="button" aria-pressed={side === "mix"} onClick={() => compare("mix")}>Our mix</button>
              </div>
            )}

            <div role="slider" aria-label="Seek" aria-valuemin={0} aria-valuemax={Math.round(dur)} aria-valuenow={Math.round(time)} tabIndex={0}
              onClick={seek}
              onKeyDown={(e) => { const a = audio.current; if (!a) return; if (e.key === "ArrowRight") a.currentTime = Math.min(dur, a.currentTime + 5); if (e.key === "ArrowLeft") a.currentTime = Math.max(0, a.currentTime - 5); }}
              style={{ display: "flex", alignItems: "center", gap: 2, height: 72, cursor: "pointer" }}>
              {shape.map((v, k) => (
                <span key={k} style={{ flex: "1 1 0", minWidth: 2, borderRadius: 2, height: Math.round(8 + v * 60), background: k / shape.length <= progress ? "var(--ink)" : "rgba(242,237,228,0.28)", transition: "background 0.15s linear" }} />
              ))}
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 12, fontSize: 12, color: "var(--muted)" }}>
              <span>{mmss(time) ?? "0:00"}</span>
              {cur.note && <span style={{ color: "var(--ink-soft)", textAlign: "center" }}>{cur.note}</span>}
              <span>{mmss(dur || cur.duration_sec) ?? ""}</span>
            </div>
          </div>
        </div>
      </section>

      {tracks.length > 1 && (
        <section className="pad" style={{ maxWidth: 1200, margin: "0 auto", paddingTop: 64 }}>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: 16, marginBottom: 20 }}>
            <h2 className="h-display">The mixes</h2>
            {moods.length > 2 && (
              <div role="tablist" aria-label="Mood" style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {moods.map((m) => <button key={m} type="button" role="tab" aria-selected={mood === m} className="tab" onClick={() => setMood(m)}>{m}</button>)}
              </div>
            )}
          </div>
          <div className="mix-grid">
            {list.map(({ t, i }) => (
              <button key={t.id} type="button" className={`glass-soft mix-card${i === sel ? " is-on" : ""}`} onClick={() => pick(i)} aria-label={`Play ${t.title}`}>
                <span style={{ position: "relative", width: 72, height: 72, flex: "0 0 auto", borderRadius: 10, overflow: "hidden", background: "rgba(242,237,228,0.05)" }}>
                  {t.cover && <img src={t.cover} alt="" className="cover" loading="lazy" />}
                  <span style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(14,13,12,0.25)" }}>
                    {i === sel && playing ? <Pause size={12} fill="#F2EDE4" /> : <Play size={11} fill="#F2EDE4" />}
                  </span>
                </span>
                <span style={{ flex: "1 1 auto", minWidth: 0, display: "flex", flexDirection: "column", gap: 3, textAlign: "left" }}>
                  <span style={{ fontSize: 15, fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{t.title}</span>
                  <span style={{ fontSize: 13, color: "var(--muted)" }}>{[t.scoredFor, t.mood].filter(Boolean).join(" · ")}</span>
                  {t.original_url && <span className="ab-tag">Before and after</span>}
                </span>
                <span style={{ fontSize: 13, color: "var(--muted)" }}>{mmss(t.duration_sec)}</span>
              </button>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
