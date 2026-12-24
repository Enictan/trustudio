import { ImageResponse } from "next/og";
import { getContent } from "@/lib/content";
import { NOTE, NOTE_RATIO, WORDMARK, WORDMARK_RATIO } from "./art";

// The share card for a mix (and for the Sound page): the Tru Studio note logo with the mix's title.
// Used whenever a mix has no cover of its own. /og/mix?id=<mix id>, or no id for the Sound page.
export const runtime = "edge";

const IVORY = "#F2EDE4";

export async function GET(request: Request) {
  const id = new URL(request.url).searchParams.get("id");
  const [{ mixes }, font] = await Promise.all([
    getContent(),
    fetch(new URL("./InterDisplay-Regular.otf", import.meta.url)).then((r) => r.arrayBuffer()),
  ]);
  const mix = id ? mixes.find((m) => m.id === id) : null;
  const title = mix?.title ?? "Sound from the edit suite";
  const size = title.length > 34 ? 44 : title.length > 22 ? 52 : 60;
  const noteH = 540, wordH = 64;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", background: "radial-gradient(circle at 28% 55%, #3a3129 0%, #1a1714 48%, #0e0d0c 100%)", fontFamily: "Inter Display", color: IVORY, padding: "0 80px 0 96px" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={NOTE} width={Math.round(noteH * NOTE_RATIO)} height={noteH} alt="" />
        <div style={{ display: "flex", flexDirection: "column", marginLeft: 84, flex: 1 }}>
          <div style={{ fontSize: 17, letterSpacing: 5, opacity: 0.55, marginBottom: 18 }}>SOUND</div>
          <div style={{ fontSize: size, lineHeight: 1.1, letterSpacing: -1.2, maxWidth: 560 }}>{title}</div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={WORDMARK} width={Math.round(wordH * WORDMARK_RATIO)} height={wordH} alt="" style={{ marginTop: 40 }} />
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [{ name: "Inter Display", data: font, weight: 400, style: "normal" }],
      headers: { "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800" },
    },
  );
}
