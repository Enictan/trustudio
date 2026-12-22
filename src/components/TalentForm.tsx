"use client";

import Link from "next/link";
import { useState } from "react";
import { TALENT_ROLES, NG_STATES, EXPERIENCE, TRAVEL } from "@/lib/talent";

/** The talent pool sign-up. Sent to the Tru Studio dashboard through /api/talent. */
export default function TalentForm() {
  const [roles, setRoles] = useState<string[]>([]);
  const [experience, setExperience] = useState<string | null>(null);
  const [travel, setTravel] = useState<string | null>(null);
  const [consent, setConsent] = useState(false);
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);
  const [first, setFirst] = useState("");
  const [where, setWhere] = useState("");

  const toggle = (id: string) => setRoles((r) => (r.includes(id) ? r.filter((x) => x !== id) : [...r, id]));

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const f = Object.fromEntries(new FormData(e.currentTarget).entries()) as Record<string, string>;
    if ((f.full_name ?? "").trim().length < 2) return setError("Please tell us your name.");
    if ((f.phone ?? "").replace(/\D/g, "").length < 7) return setError("Please add your WhatsApp number.");
    if (f.email && !/^\S+@\S+\.\S+$/.test(f.email.trim())) return setError("Please check your email.");
    if (!f.state) return setError("Please pick your state.");
    if (!roles.length) return setError("Pick at least one thing you do.");
    if (!consent) return setError("Please tick the box so we can keep your details.");
    setState("sending");
    const body = { ...f, roles, experience, travel, consent: true };
    const res = await fetch("/api/talent", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }).catch(() => null);
    const j = res ? await res.json().catch(() => ({})) : {};
    if (!res?.ok) { setState("idle"); return setError(j.error ?? "Something went wrong. Please try again."); }
    setFirst(f.full_name.trim().split(" ")[0]);
    setWhere(f.state);
    setState("sent");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (state === "sent") {
    return (
      <div role="status" className="talent-done">
        <h2 className="talent-done-h">You’re in the pool, {first}.</h2>
        <p className="lead">We’ve sent a copy of your details to your email, if you gave one. When we’re shooting in {where} or need what you do, we’ll reach out on WhatsApp.</p>
        <p className="lead">Meanwhile, the open roles are on the Careers page.</p>
        <Link href="/careers" className="btn btn-outline" style={{ alignSelf: "flex-start", minHeight: 44 }}>See open roles</Link>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="talent-form">
      <label className="field-label">Your name<input className="field" name="full_name" autoComplete="name" required /></label>
      <div className="talent-pair">
        <label className="field-label">WhatsApp number<input className="field" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="0803 000 0000" required /></label>
        <label className="field-label">Email<input className="field" name="email" type="email" autoComplete="email" /></label>
      </div>
      <div className="talent-pair">
        <label className="field-label">State
          <select className="field" name="state" defaultValue="" required>
            <option value="" disabled>Pick your state</option>
            {NG_STATES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </label>
        <label className="field-label">City or area<input className="field" name="city" autoComplete="address-level2" /></label>
      </div>

      <fieldset className="talent-set">
        <legend className="field-label">What you do (pick all that fit)</legend>
        <div className="talent-chips">
          {TALENT_ROLES.map((r) => (
            <button key={r.id} type="button" aria-pressed={roles.includes(r.id)} className={`talent-pick${roles.includes(r.id) ? " is-on" : ""}`} onClick={() => toggle(r.id)}>{r.label}</button>
          ))}
        </div>
        {roles.includes("other") && <input className="field" name="other_role" placeholder="What else do you do?" aria-label="Other role" style={{ marginTop: 10 }} />}
      </fieldset>

      <fieldset className="talent-set">
        <legend className="field-label">Experience</legend>
        <div className="talent-seg" role="radiogroup" aria-label="Experience">
          {EXPERIENCE.map((x) => <button key={x.id} type="button" role="radio" aria-checked={experience === x.id} className={experience === x.id ? "is-on" : ""} onClick={() => setExperience(x.id)}>{x.label}</button>)}
        </div>
      </fieldset>

      <label className="field-label">Your kit<textarea className="field" name="kit" rows={3} placeholder="Cameras, lenses, drone, audio, lights…" style={{ resize: "vertical" }} /></label>
      <div className="talent-pair">
        <label className="field-label">Instagram<input className="field" name="instagram" placeholder="@yourhandle" autoCapitalize="none" /></label>
        <label className="field-label">Showreel or portfolio link<input className="field" name="portfolio_url" inputMode="url" placeholder="YouTube, Vimeo, Behance, Drive…" autoCapitalize="none" /></label>
      </div>
      <label className="field-label">Day rate (optional)<input className="field" name="day_rate" placeholder="₦" inputMode="text" /></label>

      <fieldset className="talent-set">
        <legend className="field-label">Will you travel for work?</legend>
        <div className="talent-seg" role="radiogroup" aria-label="Will you travel for work?">
          {TRAVEL.map((x) => <button key={x.id} type="button" role="radio" aria-checked={travel === x.id} className={travel === x.id ? "is-on" : ""} onClick={() => setTravel(x.id)}>{x.label}</button>)}
        </div>
      </fieldset>

      <label className="talent-consent">
        <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
        <span>Tru Studio may keep these details to contact me about work. I can ask for them to be removed at any time.</span>
      </label>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: -9999, width: 1, height: 1, opacity: 0 }} />
      {error && <p role="alert" className="talent-err">{error}</p>}
      <button className="btn btn-solid talent-submit" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Join the talent pool"}</button>
    </form>
  );
}
