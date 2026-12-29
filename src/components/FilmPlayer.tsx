"use client";

import { useEffect } from "react";

/** Plays a film link: YouTube, Vimeo or a direct video file. While it is open, the site music steps aside. */
export default function FilmPlayer({ url, title }: { url: string; title: string }) {
  useEffect(() => {
    document.documentElement.dataset.film = "open"; // for music that hasn't started yet
    window.dispatchEvent(new Event("ts-film-open"));
    return () => { delete document.documentElement.dataset.film; window.dispatchEvent(new Event("ts-film-close")); };
  }, []);
  const yt = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/);
  const vimeo = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  const frame = (src: string) => (
    <iframe src={src} title={title} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 }} />
  );
  if (yt) return frame(`https://www.youtube-nocookie.com/embed/${yt[1]}?autoplay=1&rel=0&modestbranding=1`);
  if (vimeo) return frame(`https://player.vimeo.com/video/${vimeo[1]}?autoplay=1&dnt=1`);
  return <video src={url} controls autoPlay playsInline style={{ position: "absolute", inset: 0, width: "100%", height: "100%", background: "#000" }} />;
}
