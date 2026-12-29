"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { mmss, type Mix } from "@/lib/content";
import { track } from "@/lib/visits";
import Img from "@/components/Img";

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

const Heart = ({ on }: { on: boolean }) => (
  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 14s-5.5-3.4-5.5-7.4A3.1 3.1 0 0 1 8 4.6a3.1 3.1 0 0 1 5.5 2C13.5 10.6 8 14 8 14z" fill={on ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" /></svg>
);
const ShareIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 10V2M5 5l3-3 3 3M3 9v4h10V9" stroke="currentColor" strokeWidth="1.4" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const DownloadIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2v8M5 7l3 3 3-3M3 13h10" stroke="currentColor" strokeWidth="1.4" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

const LIKED_KEY = "ts-liked";
function readLiked(): string[] {
  try { return JSON.parse(localStorage.getItem(LIKED_KEY) ?? "[]") as string[]; } catch { return []; }
}
/** A random id for this browser, so each visitor can like a mix once. No sign-up, nothing personal. */
function visitorId(): string {
  try {
    let v = localStorage.getItem("ts-visitor");
    if (!v) { v = (crypto.randomUUID?.() ?? `${Date.now()}${Math.random()}`).replace(/[^A-Za-z0-9]/g, "").slice(0, 32); localStorage.setItem("ts-visitor", v); }
    return v;
  } catch { return ""; }
}
/** A short code that changes when what a mix's share preview shows changes. */
function previewVersion(t: Mix): string {
  const src = [t.title, t.cover_url ?? "", t.story ?? ""].join("|");
  let h = 5381;
  for (let i = 0; i < src.length; i++) h = ((h << 5) + h + src.charCodeAt(i)) | 0;
  return (h >>> 0).toString(36).slice(0, 5);
}

/** The download address: Supabase storage serves the file as a download when asked with ?download=<name>. */
function downloadHref(t: Mix): string | null {
  if (!t.allow_download || !t.audio_url) return null;
  const ext = t.audio_url.split("?")[0].match(/\.(mp3|wav|m4a|aac)$/i)?.[1]?.toLowerCase() ?? "mp3";
  const name = `${t.title.replace(/[^A-Za-z0-9 _-]+/g, "").trim() || "mix"} - Tru Studio.${ext}`;
  return `${t.audio_url}${t.audio_url.includes("?") ? "&" : "?"}download=${encodeURIComponent(name)}`;
}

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
  const [liked, setLiked] = useState<string[]>([]);
  const [likes, setLikes] = useState<Record<string, number>>(() => Object.fromEntries(tracks.map((t) => [t.id, t.likes ?? 0])));
  const [toast, setToast] = useState<string | null>(null);
  const cur = tracks[sel];
  const shape = useMemo(() => (cur ? bars(cur.id) : []), [cur]);
  const list = tracks.map((t, i) => ({ t, i })).filter(({ t }) => mood === "All" || t.mood === mood);
  const moods = MOODS.filter((m) => m === "All" || tracks.some((t) => t.mood === m));
  const src = side === "original" && cur?.original_url ? cur.original_url : cur?.audio_url ?? undefined;

  // Remember what this browser liked, and open a shared mix (/sound?mix=<id>) ready to play
  useEffect(() => {
    setLiked(readLiked());
    const id = new URLSearchParams(window.location.search).get("mix");
    const i = id ? tracks.findIndex((t) => t.id === id) : -1;
    if (i > 0) setSel(i);
    if (i >= 0) document.getElementById("featured-mix")?.scrollIntoView({ block: "center" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  async function share(t: Track) {
    // &v= changes whenever the mix's title, cover or story changes, so WhatsApp and other apps
    // fetch a fresh preview instead of reusing one they saved from an earlier share.
    const url = `${window.location.origin}/sound?mix=${t.id}&v=${previewVersion(t)}`;
    const title = `${t.title} · Tru Studio`;
    try {
      if (navigator.share) { await navigator.share({ title, text: t.scoredFor ? `${t.title}, made for ${t.scoredFor}` : t.title, url }); return; }
      await navigator.clipboard.writeText(url);
      setToast("Link copied");
    } catch (e) {
      if ((e as Error)?.name !== "AbortError") setToast("Couldn't share. Copy the address bar instead.");
    }
  }

  async function like(t: Track) {
    const on = !liked.includes(t.id);
    const nextLiked = on ? [...liked, t.id] : liked.filter((x) => x !== t.id);
    setLiked(nextLiked);
    setLikes((m) => ({ ...m, [t.id]: Math.max(0, (m[t.id] ?? 0) + (on ? 1 : -1)) }));
    try { localStorage.setItem(LIKED_KEY, JSON.stringify(nextLiked)); } catch { /* private mode */ }
    const res = await fetch("/api/mix-like", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ mix: t.id, visitor: visitorId(), like: on }) }).catch(() => null);
    const j = res?.ok ? ((await res.json().catch(() => null)) as { likes?: number } | null) : null;
    if (typeof j?.likes === "number") setLikes((m) => ({ ...m, [t.id]: j.likes as number }));
  }

  // For the dashboard's Website → Stats: a mix the visitor chose to hear
  useEffect(() => { if (playing && cur) track("mix", cur.id); }, [playing, cur]);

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

      <section className="pad" style={{ paddingTop: 28 }}>
        <div id="featured-mix" className="glass-soft np">
          <div className="np-cover">
            {cur.cover ? <Img src={cur.cover} sizes="96px" alt="" className="cover" /> : <span className="cover" style={{ background: "rgba(242,237,228,0.06)" }} />}
          </div>
          <div className="np-info">
            <span style={{ fontSize: 12, color: "var(--muted)" }}>{meta}</span>
            <h2 className="np-title">{cur.title}</h2>
            <span className="np-sub">
              {cur.story ?? (cur.scoredFor ? `Made for ${cur.scoredFor}.` : "")}
              {cur.filmHref && <> <Link href={cur.filmHref} className="text-link" style={{ whiteSpace: "nowrap" }}>Watch the film</Link></>}
            </span>
          </div>
          <div className="np-controls">
            <div className="np-acts">
              <button type="button" className={`np-act${liked.includes(cur.id) ? " is-on" : ""}`} aria-pressed={liked.includes(cur.id)} aria-label={liked.includes(cur.id) ? `Unlike ${cur.title}` : `Like ${cur.title}`} onClick={() => like(cur)}>
                <Heart on={liked.includes(cur.id)} />{(likes[cur.id] ?? 0) > 0 && <span className="np-act-n">{likes[cur.id]}</span>}
              </button>
              <button type="button" className="np-act" aria-label={`Share ${cur.title}`} onClick={() => share(cur)}><ShareIcon /></button>
              {downloadHref(cur) && <a className="np-act" href={downloadHref(cur)!} download onClick={() => track("download", cur.id)} aria-label={`Download ${cur.title}`}><DownloadIcon /></a>}
            </div>
            {cur.original_url && (
              <div role="group" aria-label="Compare" className="ab-switch ab-mini">
                <button type="button" aria-pressed={side === "original"} onClick={() => compare("original")}>Original</button>
                <button type="button" aria-pressed={side === "mix"} onClick={() => compare("mix")}>Our mix</button>
              </div>
            )}
            <button type="button" onClick={toggle} aria-label={playing ? `Pause ${cur.title}` : `Play ${cur.title}`} className="np-play">
              {playing ? <Pause size={14} /> : <Play size={13} />}
            </button>
          </div>
          <div className="np-wave">
            <span className="np-time">{mmss(time) ?? "0:00"}</span>
            <div role="slider" aria-label="Seek" aria-valuemin={0} aria-valuemax={Math.round(dur)} aria-valuenow={Math.round(time)} tabIndex={0}
              onClick={seek}
              onKeyDown={(e) => { const a = audio.current; if (!a) return; if (e.key === "ArrowRight") a.currentTime = Math.min(dur, a.currentTime + 5); if (e.key === "ArrowLeft") a.currentTime = Math.max(0, a.currentTime - 5); }}
              className="np-bars" style={{ flex: "1 1 auto", minWidth: 0, display: "flex", alignItems: "center", height: 32, cursor: "pointer" }}>
              {shape.map((v, k) => (
                <span key={k} style={{ flex: "1 1 0", minWidth: 0, borderRadius: 2, height: Math.round(4 + v * 26), background: k / shape.length <= progress ? "var(--ink)" : "rgba(242,237,228,0.26)", transition: "background 0.15s linear" }} />
              ))}
            </div>
            <span className="np-time">{mmss(dur || cur.duration_sec) ?? ""}</span>
          </div>
          {cur.note && <p className="np-note">{cur.note}</p>}
          <span className={`np-toast${toast ? " is-on" : ""}`} role="status" aria-live="polite">{toast}</span>
        </div>
      </section>

      {tracks.length > 1 && (
        <section className="pad" style={{ paddingTop: 56 }}>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: 16, marginBottom: 20 }}>
            <h2 className="h-display">The mixes</h2>
            {moods.length > 2 && (
              <div role="tablist" aria-label="Mood" className="mood-tabs">
                {moods.map((m) => <button key={m} type="button" role="tab" aria-selected={mood === m} className="tab" onClick={() => setMood(m)}>{m}</button>)}
              </div>
            )}
          </div>
          <div className="mix-grid">
            {list.map(({ t, i }) => (
              <button key={t.id} type="button" className={`glass-soft mix-card${i === sel ? " is-on" : ""}`} onClick={() => pick(i)} aria-pressed={i === sel}>
                <span style={{ position: "relative", width: 48, height: 48, flex: "0 0 auto", borderRadius: 10, overflow: "hidden", background: "rgba(242,237,228,0.05)" }}>
                  {t.cover && <Img src={t.cover} sizes="120px" alt="" className="cover" loading="lazy" />}
                  <span style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(14,13,12,0.25)" }}>
                    {i === sel && playing ? <Pause size={12} fill="#F2EDE4" /> : <Play size={11} fill="#F2EDE4" />}
                  </span>
                </span>
                <span style={{ flex: "1 1 auto", minWidth: 0, display: "flex", flexDirection: "column", gap: 3, textAlign: "left" }}>
                  <span style={{ fontSize: 14, fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{t.title}</span>
                  <span style={{ fontSize: 12, color: "var(--muted)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{[t.scoredFor, t.mood, t.original_url && "Before and after", (likes[t.id] ?? 0) > 0 && `♥ ${likes[t.id]}`].filter(Boolean).join(" · ")}</span>
                  
                </span>
                <span style={{ fontSize: 12, color: "var(--muted)" }}>{mmss(t.duration_sec)}</span>
              </button>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
