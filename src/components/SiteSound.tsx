"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

type Tune = { title: string; url: string };

const KEY = "ts-music"; // "off" once the visitor mutes; remembered across visits
const VOLUME = 0.32;
/** Pages where the music never starts by itself: Sound has its own player, and burial pages are marked data-quiet. */
const quiet = (path: string) => path.startsWith("/sound") || !!document.querySelector("main[data-quiet]");

/**
 * Background music for the whole site. Browsers only allow sound after the visitor's first tap,
 * click or key press, so the music fades in at that moment, then plays the published mixes in turn.
 * It steps aside for any film or mix the visitor plays, pauses when the tab is hidden, and the
 * mute button in the corner is remembered.
 */
export default function SiteSound({ tunes }: { tunes: Tune[] }) {
  const audio = useRef<HTMLAudioElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const fade = useRef<number | null>(null);
  const yielded = useRef(false); // paused because something else is playing
  const [idx, setIdx] = useState(0);
  const [on, setOn] = useState(false); // music is playing
  const [muted, setMuted] = useState(true); // until we know the visitor's choice
  const [ready, setReady] = useState(false);
  const pathname = usePathname();

  const fadeTo = (target: number, ms: number, done?: () => void) => {
    const a = audio.current;
    if (!a) return;
    if (fade.current) window.clearInterval(fade.current);
    const start = a.volume, steps = Math.max(1, Math.round(ms / 50));
    let i = 0;
    fade.current = window.setInterval(() => {
      i++;
      a.volume = Math.min(1, Math.max(0, start + ((target - start) * i) / steps));
      if (i >= steps) { if (fade.current) window.clearInterval(fade.current); fade.current = null; done?.(); }
    }, 50);
  };

  const start = () => {
    const a = audio.current;
    if (!a || !tunes.length) return;
    a.volume = 0;
    a.play().then(() => { setOn(true); fadeTo(VOLUME, 2200); }).catch(() => setOn(false));
  };
  const stop = (then?: () => void) => {
    const a = audio.current;
    if (!a || a.paused) { setOn(false); then?.(); return; }
    fadeTo(0, 500, () => { a.pause(); setOn(false); then?.(); });
  };

  // The visitor's earlier choice
  useEffect(() => {
    let off = false;
    try { off = window.localStorage.getItem(KEY) === "off"; } catch { /* storage unavailable */ }
    setMuted(off);
    setReady(true);
  }, []);

  // First tap, click or key press anywhere starts the music (the browser's rule)
  useEffect(() => {
    if (!ready || muted || !tunes.length) return;
    const first = (e: Event) => {
      if (btn.current && e.target instanceof Node && btn.current.contains(e.target)) return;
      remove();
      if (document.documentElement.dataset.film) { yielded.current = true; return; } // a film is open: wait until it closes
      if (!yielded.current && !quiet(window.location.pathname)) start();
    };
    const remove = () => ["pointerdown", "keydown"].forEach((t) => window.removeEventListener(t, first, true));
    ["pointerdown", "keydown"].forEach((t) => window.addEventListener(t, first, true));
    return remove;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, muted, tunes.length]);

  // Step aside for any other video or audio, and come back when it stops
  useEffect(() => {
    const isAmbient = (t: EventTarget | null) => t instanceof HTMLMediaElement && t.muted; // silent background loops
    const onPlay = (e: Event) => {
      if (e.target === audio.current || isAmbient(e.target)) return;
      if (audio.current && !audio.current.paused) { yielded.current = true; stop(); }
    };
    const onEnd = (e: Event) => {
      if (e.target === audio.current || isAmbient(e.target) || !yielded.current || muted) return;
      const others = Array.from(document.querySelectorAll("video, audio")).filter((m) => m !== audio.current) as HTMLMediaElement[];
      if (others.some((m) => !m.paused && !m.muted)) return;
      yielded.current = false;
      start();
    };
    document.addEventListener("play", onPlay, true);
    document.addEventListener("pause", onEnd, true);
    document.addEventListener("ended", onEnd, true);
    return () => {
      document.removeEventListener("play", onPlay, true);
      document.removeEventListener("pause", onEnd, true);
      document.removeEventListener("ended", onEnd, true);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [muted]);

  // The Sound page has its own player: pause there, carry on when the visitor leaves it
  useEffect(() => {
    if (quiet(pathname)) { if (on) { yielded.current = true; stop(); } }
    else if (yielded.current && !muted) {
      const others = Array.from(document.querySelectorAll("video, audio")).filter((m) => m !== audio.current) as HTMLMediaElement[];
      if (!others.some((m) => !m.paused && !m.muted)) { yielded.current = false; start(); }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  // Films in an embedded player (YouTube, Vimeo) can't be heard from here, so the player says when one opens
  useEffect(() => {
    const open = () => { yielded.current = true; stop(); };
    const close = () => { if (yielded.current && !muted && !quiet(window.location.pathname)) { yielded.current = false; start(); } };
    window.addEventListener("ts-film-open", open);
    window.addEventListener("ts-film-close", close);
    return () => { window.removeEventListener("ts-film-open", open); window.removeEventListener("ts-film-close", close); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [muted]);

  // Hidden tab: pause; back: resume
  useEffect(() => {
    let wasOn = false;
    const vis = () => {
      const a = audio.current;
      if (!a) return;
      if (document.hidden) { wasOn = !a.paused; if (wasOn) a.pause(); }
      else if (wasOn && !muted) { a.play().catch(() => {}); wasOn = false; }
    };
    document.addEventListener("visibilitychange", vis);
    return () => document.removeEventListener("visibilitychange", vis);
  }, [muted]);

  const toggle = () => {
    if (on) {
      try { window.localStorage.setItem(KEY, "off"); } catch { /* ignore */ }
      setMuted(true);
      stop();
    } else {
      try { window.localStorage.removeItem(KEY); } catch { /* ignore */ }
      setMuted(false);
      yielded.current = false;
      start();
    }
  };

  if (!tunes.length) return null;
  const tune = tunes[idx % tunes.length];

  return (
    <>
      <audio
        ref={audio}
        src={tune.url}
        preload="none"
        data-site-music=""
        onEnded={() => { setIdx((i) => (i + 1) % tunes.length); }}
        onCanPlay={() => { const a = audio.current; if (a && on && a.paused) a.play().catch(() => {}); }}
      />
      <button
        ref={btn}
        type="button"
        className="glass site-sound"
        onClick={toggle}
        aria-pressed={on}
        aria-label={on ? `Mute music (now playing ${tune.title})` : "Play music"}
        title={on ? `Now playing: ${tune.title}. Tap to mute.` : "Play music"}
      >
        <span className={on ? "eq eq-on" : "eq"} aria-hidden="true"><i /><i /><i /><i /></span>
        <span className="site-sound-label">{on ? tune.title : muted ? "Sound off" : "Music"}</span>
      </button>
    </>
  );
}
