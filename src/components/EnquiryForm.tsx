"use client";

import { useState } from "react";
import { visitSource } from "@/lib/visits";

// Keys match the dashboard's event types, so enquiries arrive already sorted.
const KINDS = [
  { value: "wedding", label: "A wedding" },
  { value: "traditional", label: "A traditional wedding" },
  { value: "corporate", label: "A brand film or corporate event" },
  { value: "launch", label: "A product launch" },
  { value: "conference", label: "A conference" },
  { value: "concert", label: "A concert or show" },
  { value: "party", label: "A party or celebration" },
  { value: "other", label: "A documentary or something else" },
];

export default function EnquiryForm({ defaultType }: { defaultType?: string }) {
  const isSound = defaultType === "sound";
  const initialType = isSound ? "other" : KINDS.some((k) => k.value === defaultType) ? defaultType : "wedding";
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const fd = new FormData(e.currentTarget);
    const body = Object.fromEntries(fd.entries());
    if (String(body.full_name ?? "").trim().length < 2) return setError("Please tell us your name.");
    if (String(body.phone ?? "").replace(/\D/g, "").length < 7) return setError("Please add a WhatsApp or phone number so we can reply.");
    setState("sending");
    const res = await fetch("/api/enquire", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...body, web_from: visitSource() }) });
    const j = await res.json().catch(() => ({}));
    if (!res.ok) { setState("idle"); return setError(j.error ?? "Something went wrong. Please try again."); }
    setState("sent");
  }

  if (state === "sent") {
    return (
      <div role="status" style={{ flex: "1 1 460px", minWidth: 0, display: "flex", flexDirection: "column", gap: 12, padding: "8px 0" }}>
        <h3 style={{ margin: 0, fontSize: 24, fontWeight: 400, letterSpacing: "-0.02em" }}>Thank you. Your enquiry is with us.</h3>
        <p className="lead">We’ll reply on WhatsApp within one working day. If you gave an email, a copy of your enquiry is on its way.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="enq-grid">
      <label className="field-label">Your name<input className="field" name="full_name" autoComplete="name" required /></label>
      <label className="field-label">WhatsApp number<input className="field" name="phone" type="tel" autoComplete="tel" inputMode="tel" required /></label>
      <label className="field-label">Email (optional)<input className="field" name="email" type="email" autoComplete="email" /></label>
      <label className="field-label">What are we filming?
        <select className="field" name="event_type" defaultValue={initialType}>
          {KINDS.map((k) => <option key={k.value} value={k.value} style={{ background: "#161513" }}>{k.label}</option>)}
        </select>
      </label>
      <label className="field-label">Date<input className="field" name="event_date" type="date" /></label>
      <label className="field-label">City<input className="field" name="city" autoComplete="address-level2" /></label>
      <label className="field-label" style={{ gridColumn: "1 / -1" }}>Tell us the story<textarea className="field" name="message" rows={4} style={{ resize: "vertical" }} defaultValue={isSound ? "I'd like a sound made for " : undefined} /></label>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: -9999, width: 1, height: 1, opacity: 0 }} />
      {error && <p role="alert" style={{ gridColumn: "1 / -1", margin: 0, color: "#F2B8A9", fontSize: 15 }}>{error}</p>}
      <button type="submit" className="btn btn-solid" disabled={state === "sending"} style={{ gridColumn: "1 / -1", justifySelf: "start", minHeight: 46, padding: "0 24px", fontSize: 15 }}>
        {state === "sending" ? "Sending…" : "Send enquiry"}
      </button>
    </form>
  );
}
