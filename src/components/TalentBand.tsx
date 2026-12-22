import Link from "next/link";
import { TALENT_ROLES } from "@/lib/talent";

/** "Join Our Talent Pool." on the Careers page: under the openings, or on its own when nothing is open. */
export default function TalentBand() {
  return (
    <div className="glass-soft talent-band">
      <div className="talent-copy">
        <h2 className="talent-h">Join Our Talent Pool.</h2>
        <p className="lead" style={{ maxWidth: "44ch", color: "var(--ink-soft)" }}>
          We film all over Nigeria. Tell us what you do and where you’re based, and we’ll call you when we’re shooting near you.
        </p>
        <div className="talent-cta">
          <Link href="/careers/join" className="btn btn-solid" style={{ minHeight: 46 }}>Join the talent pool</Link>
          <span style={{ fontSize: 14, color: "var(--muted)" }}>Takes about two minutes</span>
        </div>
      </div>
      <ul className="talent-roles" aria-label="Roles we work with">
        {TALENT_ROLES.filter((r) => r.id !== "other").map((r) => <li key={r.id} className="talent-chip">{r.label}</li>)}
      </ul>
    </div>
  );
}
