import { NextResponse } from "next/server";

// Likes on the Sound page go through here to the Tru Studio dashboard, which keeps the counts.
// The visitor's network address is passed on only so the dashboard can slow down bulk liking.
export async function POST(request: Request) {
  const base = process.env.DASHBOARD_URL;
  const body = (await request.json().catch(() => null)) as { mix?: unknown; visitor?: unknown; like?: unknown } | null;
  if (!base || !body || typeof body.mix !== "string" || !/^[0-9a-f-]{36}$/i.test(body.mix)) {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }
  const ip = request.headers.get("x-real-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "";
  try {
    const res = await fetch(`${base.replace(/\/$/, "")}/api/public/mixes/${body.mix}/like`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-visitor-ip": ip },
      body: JSON.stringify({ visitor: body.visitor, like: body.like === true }),
      cache: "no-store",
    });
    const j = await res.json().catch(() => ({}));
    return NextResponse.json(j, { status: res.status });
  } catch {
    return NextResponse.json({ error: "Try again" }, { status: 502 });
  }
}
