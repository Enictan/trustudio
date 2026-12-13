"use client";

import { useState } from "react";

/** The application form on a job page. Sent to the dashboard through /api/apply. */
export default function ApplyForm({ job, role }: { job: string; role: string }) {
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const body = Object.fromEntries(new FormData(e.currentTarget).entries()) as Record<string, string>;
    if ((body.full_name ?? "").trim().length < 2) return setError("Please tell us your name.");
    if (!/^\S+@\S+\.\S+$/.test((body.email ?? "").trim())) return setError("Please add your email so we can send you a copy.");
    if ((body.phone ?? "").replace(/\D/g, "").length < 7) return setError("Please add a WhatsApp or phone number.");
    for (const k of ["portfolio_url", "cv_url"]) {
      const v = (body[k] ?? "").trim();
      if (v && !/^https?:\/\//i.test(v)) body[k] = `https://${v}`;
    }
    if (!body.portfolio_url && !body.cv_url) return setError("Add a link to your work or your CV, so we can see what you do.");
    setState("sending");
    const res = await fetch("/api/apply", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...body, job }) });
    const j = await res.json().catch(() => ({}));
    if (!res.ok) { setState("idle"); return setError(j.error ?? "Something went wrong. Please try again."); }
    setState("sent");
  }

  if (state === "sent") {
    return (
      <div role="status" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <h3 style={{ margin: 0, fontSize: 22, fontWeight: 400, letterSpacing: "-0.02em" }}>Thank you. Your application is with us.</h3>
        <p className="lead">A copy is on its way to your email. If your work is a fit for {role}, we’ll be in touch by email or WhatsApp.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="enq-grid">
      <label className="field-label">Your name<input className="field" name="full_name" autoComplete="name" required /></label>
      <label className="field-label">Email<input className="field" name="email" type="email" autoComplete="email" required /></label>
      <label className="field-label">WhatsApp number<input className="field" name="phone" type="tel" autoComplete="tel" inputMode="tel" required /></label>
      <label className="field-label">City<input className="field" name="city" autoComplete="address-level2" /></label>
      <label className="field-label" style={{ gridColumn: "1 / -1" }}>Link to your work
        <input className="field" name="portfolio_url" inputMode="url" placeholder="Showreel, Behance, Instagram, Drive…" />
      </label>
      <label className="field-label" style={{ gridColumn: "1 / -1" }}>Link to your CV (optional)
        <input className="field" name="cv_url" inputMode="url" placeholder="Google Drive, Dropbox or LinkedIn" />
      </label>
      <label className="field-label" style={{ gridColumn: "1 / -1" }}>Why you, in a few lines
        <textarea className="field" name="message" rows={4} style={{ resize: "vertical" }} />
      </label>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: -9999, width: 1, height: 1, opacity: 0 }} />
      {error && <p role="alert" style={{ gridColumn: "1 / -1", margin: 0, color: "#F2B8A9", fontSize: 15 }}>{error}</p>}
      <button className="btn btn-solid" disabled={state === "sending"} style={{ gridColumn: "1 / -1", justifySelf: "start", minHeight: 46 }}>
        {state === "sending" ? "Sending…" : "Send application"}
      </button>
    </form>
  );
}
