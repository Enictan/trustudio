import type { Metadata } from "next";
import { filmPath, filmSummary, type Content, type Film, type Job } from "@/lib/content";

export const SITE = "https://www.thetrustudio.com";

/** Link-preview settings for a page: its own photo, plus the details every page shares. */
export function og(image: string, title?: string, description?: string): NonNullable<Metadata["openGraph"]> {
  const size = image.startsWith("/og/") ? { width: 1200, height: 630 } : image.startsWith("/stills/") ? { width: 1920, height: 1080 } : {};
  return { type: "website", siteName: "Tru Studio", locale: "en_NG", images: [{ url: image, ...size }], ...(title ? { title } : {}), ...(description ? { description } : {}) };
}

/** What Google reads about the studio itself (shown on every page). */
export function studioJsonLd(contact: Content["contact"]) {
  const insta = contact.instagram ? `https://instagram.com/${contact.instagram.replace(/^@/, "")}` : null;
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE}/#studio`,
    name: "Tru Studio",
    legalName: "The Tru Studio",
    url: SITE,
    logo: `${SITE}/icon.png`,
    image: `${SITE}/stills/hero.jpg`,
    description: "Wedding, brand, documentary and live event films, plus sound design and mixing. Based in Lagos, Nigeria, filming worldwide.",
    slogan: "Everything starts with a story",
    ...(contact.email ? { email: contact.email } : {}),
    ...(contact.phone ? { telephone: contact.phone } : {}),
    address: { "@type": "PostalAddress", addressLocality: "Lagos", addressCountry: "NG" },
    areaServed: [{ "@type": "City", name: "Lagos" }, { "@type": "Country", name: "Nigeria" }, "Worldwide"],
    knowsAbout: ["Wedding videography", "Wedding films", "Corporate event videography", "Brand films", "Documentary", "Livestreaming", "Sound design", "Audio mixing"],
    ...(insta ? { sameAs: [insta] } : {}),
  };
}

/** Absolute address of a picture or file on this site or elsewhere. */
const abs = (u: string) => (u.startsWith("/") ? `${SITE}${u}` : u);
/** Where a film plays: a file, or YouTube's or Vimeo's player. */
export function videoSource(url: string): { file?: string; player?: string } {
  const yt = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/), vimeo = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  return yt ? { player: `https://www.youtube.com/embed/${yt[1]}` } : vimeo ? { player: `https://player.vimeo.com/video/${vimeo[1]}` } : { file: abs(url) };
}
/** Tells Google a film is a video, so it can show in video results. Null until it has everything Google asks for. */
export function filmJsonLd(f: Film) {
  if (!f.video_url || !f.poster_url || !f.created_at) return null;
  const v = videoSource(f.video_url);
  return {
    "@context": "https://schema.org", "@type": "VideoObject", name: f.title, description: filmSummary(f), thumbnailUrl: [abs(f.poster_url)], uploadDate: f.created_at,
    url: `${SITE}${filmPath(f)}`, ...(v.file ? { contentUrl: v.file } : { embedUrl: v.player }), publisher: { "@id": `${SITE}/#studio` }, ...(f.city ? { contentLocation: { "@type": "Place", name: f.city } } : {}),
  };
}
/** "Home › Films › Ile Oko Ya" under a result. */
export function crumbsJsonLd(items: [string, string][]) {
  return { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [["Home", "/"] as [string, string], ...items].map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${SITE}${path}` })) };
}

const EMPLOYMENT: Record<string, string> = { intern: "INTERN", career: "FULL_TIME", freelance: "CONTRACTOR", gig: "TEMPORARY" };
const esc = (t: string) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const list = (t: string | null) => (t ?? "").split("\n").map((l) => l.replace(/^\s*[-•*]\s*/, "").trim()).filter(Boolean);

/** A job in the form Google Jobs reads, so openings can show in Google's job search. */
export function jobJsonLd(job: Job) {
  const parts = [
    job.summary ? `<p>${esc(job.summary)}</p>` : "",
    list(job.details).length ? `<p>What you'll do:</p><ul>${list(job.details).map((p) => `<li>${esc(p)}</li>`).join("")}</ul>` : "",
    list(job.requirements).length ? `<p>What we're looking for:</p><ul>${list(job.requirements).map((p) => `<li>${esc(p)}</li>`).join("")}</ul>` : "",
  ].join("");
  const remote = job.work_mode === "Remote";
  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: parts || `<p>${esc(job.title)} at Tru Studio.</p>`,
    datePosted: job.created_at.slice(0, 10),
    ...(job.closes_on ? { validThrough: `${job.closes_on}T23:59:59+01:00` } : {}),
    employmentType: EMPLOYMENT[job.kind] ?? "OTHER",
    hiringOrganization: { "@type": "Organization", name: "Tru Studio", sameAs: SITE, logo: `${SITE}/icon.png` },
    ...(remote
      ? { jobLocationType: "TELECOMMUTE", applicantLocationRequirements: { "@type": "Country", name: "Nigeria" } }
      : { jobLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressLocality: job.location || "Lagos", addressCountry: "NG" } } }),
    directApply: true,
    url: `${SITE}/careers/${job.slug}`,
  };
}

/** A <script> with JSON-LD, safe against "</script>" inside text. */
export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
