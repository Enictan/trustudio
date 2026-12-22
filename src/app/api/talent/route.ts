import { NextResponse } from "next/server";

// The talent pool form posts here; this forwards it to the Tru Studio dashboard (People → Talent pool),
// which emails the person a copy and lets the studio know.
export async function POST(request: Request) {
  const base = process.env.DASHBOARD_URL;
  const b = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!b || typeof b !== "object") return NextResponse.json({ error: "Please check the form" }, { status: 400 });
  if (!base) return NextResponse.json({ error: "Sign-ups aren't connected yet. Please message us on WhatsApp." }, { status: 503 });

  const str = (k: string, max: number) => (typeof b[k] === "string" ? (b[k] as string).trim().slice(0, max) : "");
  const opt = (k: string, max: number) => str(k, max) || null;
  const payload = {
    full_name: str("full_name", 120),
    phone: str("phone", 40),
    email: opt("email", 160),
    state: str("state", 40),
    city: opt("city", 80),
    roles: Array.isArray(b.roles) ? (b.roles as unknown[]).filter((r): r is string => typeof r === "string").slice(0, 8) : [],
    other_role: opt("other_role", 80),
    experience: typeof b.experience === "string" ? b.experience : null,
    kit: opt("kit", 600),
    instagram: opt("instagram", 120),
    portfolio_url: opt("portfolio_url", 300),
    day_rate: opt("day_rate", 40),
    travel: typeof b.travel === "string" ? b.travel : null,
    consent: b.consent === true,
    website: str("website", 200), // honeypot, passed through
  };

  try {
    const res = await fetch(`${base.replace(/\/$/, "")}/api/public/talent`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      cache: "no-store",
    });
    const j = await res.json().catch(() => ({}));
    return NextResponse.json(res.ok ? { ok: true } : { error: j.error ?? "Something went wrong. Please try again." }, { status: res.ok ? 200 : res.status });
  } catch {
    return NextResponse.json({ error: "We couldn't send that just now. Please try again." }, { status: 502 });
  }
}
