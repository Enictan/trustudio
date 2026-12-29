import { NextResponse } from "next/server";

// The enquiry form posts here; this forwards it to the Tru Studio dashboard, where it
// lands in Bookings → Inquiries (with a push notification and the instant reply email).
// Server-to-server, so the dashboard's address never has to be opened to other sites.
export async function POST(request: Request) {
  const base = process.env.DASHBOARD_URL;
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return NextResponse.json({ error: "Please check the form" }, { status: 400 });
  if (!base) return NextResponse.json({ error: "Enquiries aren't connected yet. Please message us on WhatsApp." }, { status: 503 });

  const b = body as Record<string, unknown>;
  const str = (k: string, max: number) => (typeof b[k] === "string" ? (b[k] as string).trim().slice(0, max) : "");
  const payload = {
    full_name: str("full_name", 120),
    partner_name: str("partner_name", 120) || null,
    email: str("email", 200) || null,
    phone: str("phone", 40),
    event_type: str("event_type", 60) || null,
    event_date: /^\d{4}-\d{2}-\d{2}$/.test(str("event_date", 10)) ? str("event_date", 10) : null,
    city: str("city", 100) || null,
    message: str("message", 2000) || null,
    how_heard: "Website",
    website: str("website", 200), // honeypot, passed through
    src: "website",
    web_from: str("web_from", 60) || null, // what brought them to the site, for the dashboard's Website → Stats
  };

  try {
    const res = await fetch(`${base.replace(/\/$/, "")}/api/inquiries`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      cache: "no-store",
    });
    const j = await res.json().catch(() => ({}));
    return NextResponse.json(res.ok ? { ok: true } : { error: j.error ?? "Something went wrong. Please try again or message us on WhatsApp." }, { status: res.ok ? 200 : res.status });
  } catch {
    return NextResponse.json({ error: "We couldn't send that just now. Please try again or message us on WhatsApp." }, { status: 502 });
  }
}
