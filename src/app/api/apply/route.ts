import { NextResponse } from "next/server";

// The job application form posts here; this forwards it to the Tru Studio dashboard, where it
// lands in Website → Jobs, and the applicant and the studio both get an email.
// Server-to-server, so the dashboard's address never has to be opened to other sites.
export async function POST(request: Request) {
  const base = process.env.DASHBOARD_URL;
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return NextResponse.json({ error: "Please check the form" }, { status: 400 });
  if (!base) return NextResponse.json({ error: "Applications aren't connected yet. Please email us your work." }, { status: 503 });

  const b = body as Record<string, unknown>;
  const str = (k: string, max: number) => (typeof b[k] === "string" ? (b[k] as string).trim().slice(0, max) : "");
  const payload = {
    job: str("job", 80),
    full_name: str("full_name", 120),
    email: str("email", 200),
    phone: str("phone", 40),
    city: str("city", 80) || null,
    portfolio_url: str("portfolio_url", 500) || null,
    cv_url: str("cv_url", 500) || null,
    message: str("message", 2000) || null,
    website: str("website", 200), // honeypot, passed through
  };

  try {
    const res = await fetch(`${base.replace(/\/$/, "")}/api/public/jobs/apply`, {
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
