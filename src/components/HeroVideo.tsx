"use client";

import { useEffect, useRef } from "react";

/** The full-bleed muted reel loop. Shows the still instead when the viewer asks for reduced motion or saves data. */
export default function HeroVideo({ src, poster, alt }: { src: string; poster: string; alt: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || conn?.saveData) {
      v.removeAttribute("autoplay");
      v.pause();
    } else {
      v.play().catch(() => {});
    }
  }, []);
  return (
    <video ref={ref} className="cover hero-media fade-bottom" src={src} poster={poster} muted loop playsInline autoPlay preload="metadata" aria-label={alt} style={{ objectPosition: "50% 45%" }} />
  );
}
