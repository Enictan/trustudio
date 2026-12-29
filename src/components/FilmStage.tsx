"use client";

import { useEffect, useState } from "react";
import FilmPlayer from "@/components/FilmPlayer";
import Img from "@/components/Img";
import { track } from "@/lib/visits";

/** A film's own screen: its still with a play button, then the film in the same place. Opening the page with #play starts it. */
export default function FilmStage({ id, title, url, poster }: { id: string; title: string; url: string | null; poster: string | null }) {
  const [playing, setPlaying] = useState(false);
  useEffect(() => { if (url && window.location.hash === "#play") setPlaying(true); }, [url]);
  useEffect(() => { if (playing) track("film", id); }, [playing, id]);
  return (
    <div className="film-stage">
      {playing && url ? <FilmPlayer url={url} title={title} /> : (
        <>
          {poster && <Img priority src={poster} sizes="(max-width: 1200px) 100vw, 1200px" alt={`Still from ${title}`} className="cover" />}
          {url && (
            <button type="button" className="glass icon-btn film-play" aria-label={`Play ${title}`} onClick={() => setPlaying(true)}>
              <svg width="22" height="26" viewBox="0 0 22 26" aria-hidden="true"><path d="M3 1.5l18 11.5-18 11.5z" fill="#F2EDE4" /></svg>
            </button>
          )}
        </>
      )}
    </div>
  );
}
