"use client";

import { useEffect, useRef, useState } from "react";
import type { Step } from "@/components/Sections";

/**
 * How it works as an edit timeline: the steps sit on a track like clips, and a playhead
 * plays across once when the section comes into view, lighting each step as it passes.
 */
export default function Timeline({ id, title, steps }: { id?: string; title: string; steps: Step[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) { setOn(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0.45 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section id={id} className="how" style={{ scrollMarginTop: 80 }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "12px 40px", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 48 }}>
        <h2 className="h-display">{title}</h2>
        <p style={{ margin: 0, fontSize: 15, color: "var(--muted)" }}>From first message to final cut.</p>
      </div>
      <div ref={ref} className={on ? "tl tl-on" : "tl"} style={{ ["--n" as string]: steps.length }}>
        <span className="tl-track" aria-hidden="true" />
        <span className="tl-fill" aria-hidden="true" />
        <span className="tl-head" aria-hidden="true" />
        <ol className="tl-steps">
          {steps.map((s, i) => (
            <li key={s.title} className="tl-step" style={{ ["--i" as string]: i }}>
              <span className="tl-tick" aria-hidden="true" />
              <span className="tl-tc" aria-hidden="true">00:0{i}:00</span>
              <span className="tl-title"><span className="sr-only">Step {i + 1}: </span>{s.title}</span>
              <span className="tl-text">{s.text}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
