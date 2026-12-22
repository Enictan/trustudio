// What the site shows comes from the Tru Studio dashboard (Website page), through its
// public read-only feed. Until the dashboard has published anything, or if it can't
// be reached, the site falls back to the films below so it is never empty.

export type FilmCategory = "wedding" | "brands" | "film" | "live" | "birthday" | "burial";

export type Film = {
  id: string;
  title: string;
  category: FilmCategory;
  kind: string | null;
  city: string | null;
  year: number | null;
  story: string | null;
  poster_url: string | null;
  video_url: string | null;
  planner: string | null;
  crew: string | null;
  featured: boolean;
};

export type Mix = {
  id: string;
  title: string;
  film_id: string | null;
  film_title: string | null;
  mood: string | null;
  bpm: number | null;
  duration_sec: number | null;
  audio_url: string | null;
  cover_url: string | null;
  /** Who it was made for, what changed, and the original song (dashboard v58; may be absent). */
  story?: string | null;
  note?: string | null;
  original_url?: string | null;
  /** Dashboard v60: how many visitors liked it, and whether it shows a Download button. */
  likes?: number;
  allow_download?: boolean;
};

export type Testimonial = { name: string; event_label: string | null; quote: string; featured: boolean };

export type JobKind = "intern" | "career" | "freelance" | "gig";

/** An opening posted from the dashboard (Website → Jobs). */
export type Job = {
  slug: string;
  title: string;
  kind: JobKind;
  team: string | null;
  location: string | null;
  work_mode: string | null;
  pay: string | null;
  summary: string | null;
  details: string | null;
  requirements: string | null;
  closes_on: string | null;
  created_at: string;
};

export const JOB_KINDS: { id: JobKind; label: string }[] = [
  { id: "intern", label: "Internship" },
  { id: "career", label: "Career" },
  { id: "freelance", label: "Freelance" },
  { id: "gig", label: "Gig" },
];
export const jobKindLabel = (k: string) => JOB_KINDS.find((x) => x.id === k)?.label ?? k;

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
/** "12 Jan 2027" from "2027-01-12". */
export function shortDate(d: string | null): string {
  const m = d?.match(/^(\d{4})-(\d{2})-(\d{2})/);
  return m ? `${Number(m[3])} ${MONTHS[Number(m[2]) - 1]} ${m[1]}` : "";
}

export type Content = {
  films: Film[];
  mixes: Mix[];
  testimonials: Testimonial[];
  jobs: Job[];
  weddingFrom: number | null;
  contact: { email: string | null; phone: string | null; instagram: string | null };
};

export const CATEGORY_LABEL: Record<FilmCategory, string> = {
  wedding: "Weddings",
  brands: "Brands",
  film: "Film & Documentary",
  live: "Live",
  birthday: "Birthdays",
  burial: "Burials",
};

const KIND_DEFAULT: Record<FilmCategory, string> = { wedding: "Wedding", brands: "Brand film", film: "Film", live: "Live", birthday: "Birthday", burial: "Burial" };

/** "Wedding · Akure · 2025" */
export function metaLine(f: Pick<Film, "kind" | "category" | "city" | "year">): string {
  return [f.kind || KIND_DEFAULT[f.category], f.city, f.year].filter(Boolean).join(" · ");
}

export function mmss(sec: number | null): string | null {
  if (!sec || sec < 0) return null;
  return `${Math.floor(sec / 60)}:${String(Math.round(sec % 60)).padStart(2, "0")}`;
}

export function naira(n: number): string {
  return "₦" + Math.round(n).toLocaleString("en-NG");
}

const FALLBACK: Content = {
  films: [
    { id: "ile-oko-ya", title: "Ile Oko Ya", category: "wedding", kind: "Wedding", city: "Akure", year: 2025, featured: true,
      story: "In Yoruba tradition, marriage is not an ending but an expansion. Two families, two histories, one new lineage. Forever begins here.",
      poster_url: "/stills/s23-wide.jpg", video_url: null, planner: null, crew: null },
    { id: "the-doctors", title: "The Doctors", category: "wedding", kind: "Wedding", city: "Ibadan", year: 2024, featured: false,
      story: "Dr Derin and Dr Gladys traded stethoscopes for vows, in a celebration as carefully made as their life’s work.",
      poster_url: "/stills/s11.jpg", video_url: null, planner: null, crew: null },
    { id: "ibukun-tobi", title: "Ibukun & Tobi", category: "wedding", kind: "Wedding", city: "Port Harcourt", year: 2025, featured: false,
      story: null, poster_url: "/stills/s29.jpg", video_url: null, planner: null, crew: null },
  ],
  mixes: [],
  testimonials: [],
  jobs: [],
  weddingFrom: null,
  contact: { email: null, phone: null, instagram: "trustudio" },
};

export async function getContent(): Promise<Content> {
  const base = process.env.DASHBOARD_URL;
  if (!base) return FALLBACK;
  try {
    const res = await fetch(`${base.replace(/\/$/, "")}/api/public/website`, { next: { revalidate: 60 } });
    if (!res.ok) return FALLBACK;
    const d = (await res.json()) as Partial<Content>;
    const films = (d.films ?? []) as Film[];
    return {
      films: films.length ? films : FALLBACK.films,
      mixes: (d.mixes ?? []) as Mix[],
      testimonials: (d.testimonials ?? []) as Testimonial[],
      jobs: (d.jobs ?? []) as Job[],
      weddingFrom: d.weddingFrom ?? null,
      contact: { ...FALLBACK.contact, ...(d.contact ?? {}) },
    };
  } catch {
    return FALLBACK;
  }
}

/** wa.me link from a phone number in any common Nigerian format. */
export function whatsappLink(phone: string | null, text?: string): string | null {
  if (!phone) return null;
  let digits = phone.replace(/\D/g, "");
  if (digits.startsWith("0")) digits = "234" + digits.slice(1);
  if (digits.length < 10) return null;
  return `https://wa.me/${digits}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}
