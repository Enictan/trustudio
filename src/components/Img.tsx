import type { ImgHTMLAttributes } from "react";

// Every photo on the site goes through this: the browser gets a copy sized for the screen, in a
// modern format (AVIF or WebP) where it supports one, from Vercel's image optimiser. Looks the same;
// loads much less on phones. Sources the optimiser isn't allowed to fetch are shown as they are.

const WIDTHS = [256, 384, 640, 828, 1080, 1200, 1920] as const;
const REMOTE = [/\.supabase\.co$/i, /^i\.ytimg\.com$/i, /^img\.youtube\.com$/i, /^i\.vimeocdn\.com$/i];

function optimisable(src: string): boolean {
  if (/\.(svg|gif)(\?|$)/i.test(src)) return false;
  if (src.startsWith("/") && !src.startsWith("//")) return true;
  try { const h = new URL(src).hostname; return REMOTE.some((r) => r.test(h)); } catch { return false; }
}

/** The optimiser's address for one width of a photo. */
export function imgUrl(src: string, width: (typeof WIDTHS)[number] = 1200): string {
  return optimisable(src) ? `/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=75` : src;
}

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "srcSet"> & {
  src: string;
  /** How wide the photo shows, as for <img sizes>, e.g. "100vw" or "(max-width: 900px) 70vw, 400px". */
  sizes: string;
  /** The first big photo on the page: load it first instead of lazily. */
  priority?: boolean;
};

export default function Img({ src, sizes, priority, loading, alt = "", ...rest }: Props) {
  if (!optimisable(src)) return <img src={src} alt={alt} loading={priority ? undefined : loading} {...rest} />;
  const srcSet = WIDTHS.map((w) => `${imgUrl(src, w)} ${w}w`).join(", ");
  return (
    <img
      src={imgUrl(src, 1200)}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt}
      loading={priority ? "eager" : loading}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      {...rest}
    />
  );
}
