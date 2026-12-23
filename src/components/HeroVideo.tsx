"use client";

import { useEffect, useRef } from "react";
import { imgUrl } from "@/components/Img";

/**
 * The full-bleed muted reel loop. Phones held upright get a version cropped to the middle of the frame,
 * which is all they show anyway: just as sharp, half the size. Shows the still instead when the viewer
 * asks for reduced motion or saves data.
 */
export default function HeroVideo({ src, portraitSrc, poster, alt }: { src: string; portraitSrc?: string; poster: string; alt: string }) {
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
    <video ref={ref} className="cover hero-media fade-bottom" poster={imgUrl(poster, 1200)} muted loop playsInline autoPlay preload="metadata" aria-label={alt} style={{ objectPosition: "50% 45%" }}>
      {portraitSrc && <source src={portraitSrc} type="video/mp4" media="(max-width: 700px) and (orientation: portrait)" />}
      <source src={src} type="video/mp4" />
    </video>
  );
}
