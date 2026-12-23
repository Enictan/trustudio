"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Testimonial } from "@/lib/content";

const EVERY_MS = 6500;

/**
 * One review at a time, centred. Each new one slides in from the side and fades in as the last fades out.
 * Moves on by itself until someone uses the arrows, dots or a swipe; pauses on hover, while focused
 * and while off screen; with reduced motion it doesn't move on by itself.
 */
export default function ReviewCarousel({ reviews }: { reviews: Testimonial[] }) {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState<0 | 1 | -1>(0); // 0 until the first move, so the first review doesn't slide in on load
  const [auto, setAuto] = useState(true);
  const [held, setHeld] = useState(false);
  const [seen, setSeen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);
  const n = reviews.length;

  const go = useCallback((to: number, d: 1 | -1) => { setDir(d); setI(((to % n) + n) % n); }, [n]);
  const step = (d: 1 | -1, byHand = true) => { if (byHand) setAuto(false); go(i + d, d); };

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setAuto(false);
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!auto || held || !seen || n < 2) return;
    const t = setTimeout(() => go(i + 1, 1), EVERY_MS);
    return () => clearTimeout(t);
  }, [auto, held, seen, i, n, go]);

  if (!n) return null;
  return (
    <div
      ref={root}
      className="rv"
      role="region"
      aria-roledescription="carousel"
      aria-label="Client reviews"
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
      onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }}
      onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        const start = touchX.current; touchX.current = null;
        if (start === null) return;
        const dx = e.changedTouches[0].clientX - start;
        if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
      }}
    >
      <div className="rv-stage" aria-live={auto ? "off" : "polite"}>
        {reviews.map((t, k) => {
          const state = k === i ? "rv-on" : "rv-off";
          return (
            <figure key={k} className={`rv-slide ${state}`} data-dir={dir} aria-hidden={k !== i} aria-roledescription="slide" aria-label={`${k + 1} of ${n}`}>
              <Stars />
              <blockquote className="rv-quote">“{t.quote}”</blockquote>
              <figcaption className="rv-who">
                <span>{t.name}</span>
                {t.event_label && <span className="rv-event">{t.event_label}</span>}
              </figcaption>
            </figure>
          );
        })}
      </div>
      {n > 1 && (
        <div className="rv-nav">
          <button type="button" className="rv-arrow" aria-label="Previous review" onClick={() => step(-1)}>
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          {n > 8 ? (
            <span className="rv-count" aria-live="off">{i + 1} / {n}</span>
          ) : (
          <div className="rv-dots">
            {reviews.map((_, k) => (
              <button key={k} type="button" aria-label={`Review ${k + 1}`} aria-current={k === i} className={`rv-dot${k === i ? " rv-dot-on" : ""}`}
                onClick={() => { setAuto(false); go(k, k >= i ? 1 : -1); }}>
                {k === i && auto && !held && seen && <i key={i} />}
              </button>
            ))}
          </div>
          )}
          <button type="button" className="rv-arrow" aria-label="Next review" onClick={() => step(1)}>
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </div>
      )}
    </div>
  );
}

function Stars() {
  return (
    <div className="rv-stars" role="img" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, k) => (
        <svg key={k} width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M7 .8l1.9 4 4.3.5-3.2 3 .9 4.3L7 10.4l-3.9 2.2.9-4.3-3.2-3 4.3-.5z" fill="currentColor" /></svg>
      ))}
    </div>
  );
}
