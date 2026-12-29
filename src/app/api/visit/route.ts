import { after } from "next/server";

// What visitors do (pages, plays, downloads) goes through here to the Tru Studio dashboard, Website → Stats.
// The rough place comes from the network and is all that's passed on: never the address itself.
const BOT = /bot|crawl|spider|slurp|preview|facebookexternalhit|headless|lighthouse|pingdom|monitor|curl|python|wget/i;
const seen = new Map<string, { n: number; until: number }>(); // slows down one network flooding this server

export async function POST(request: Request) {
  const h = request.headers, ua = h.get("user-agent") ?? "", base = process.env.DASHBOARD_URL, done = new Response(null, { status: 204 });
  const b = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!base || !b || typeof b !== "object" || !ua || BOT.test(ua)) return done;

  const ip = h.get("x-real-ip") ?? "", now = Date.now(), hit = seen.get(ip);
  if (ip && hit && hit.until > now) { if (++hit.n > 200) return done; } else { if (seen.size > 5000) seen.clear(); seen.set(ip, { n: 1, until: now + 60_000 }); }

  let city: string | null = null;
  try { city = decodeURIComponent(h.get("x-vercel-ip-city") ?? "") || null; } catch { /* odd header */ }
  // iPads call themselves a Mac, but they have a touch screen.
  const device = /iPad|Tablet|PlayBook|Silk|Android(?!.*Mobile)/i.test(ua) || (/Macintosh/.test(ua) && b.touch === true) ? "tablet" : /Mobi|iPhone|iPod|Android/i.test(ua) ? "phone" : "laptop";
  const str = (k: string, max: number) => (typeof b[k] === "string" ? (b[k] as string).slice(0, max) : "");
  const payload = { visitor: str("visitor", 40), kind: str("kind", 12), ref: str("ref", 100), source: str("source", 60), city, country: h.get("x-vercel-ip-country") || null, device };
  // The visitor's page never waits for the dashboard.
  after(() => fetch(`${base.replace(/\/$/, "")}/api/public/website/event`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload), cache: "no-store", signal: AbortSignal.timeout(8000) }).catch(() => {}));
  return done;
}
