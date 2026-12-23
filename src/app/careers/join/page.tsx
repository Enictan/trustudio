import type { Metadata } from "next";
import { og } from "@/lib/seo";
import Link from "next/link";
import { Header } from "@/components/Chrome";
import SiteFooter from "@/components/SiteFooter";
import TalentForm from "@/components/TalentForm";

export const metadata: Metadata = {
  title: "Join Our Talent Pool",
  description: "Videographers, photographers, editors, drone, sound and lighting crew across Nigeria: tell Tru Studio what you do and where you're based.",
  openGraph: og("/stills/s32.jpg"),
  alternates: { canonical: "/careers/join" },
};

export default function JoinTalentPoolPage() {
  return (
    <>
      <Header overlay={false} />
      <main className="pad talent-page">
        <div className="talent-intro">
          <Link href="/careers" className="text-link" style={{ fontSize: 14 }}>Careers</Link>
          <h1 className="h-mega talent-title">Join Our Talent Pool.</h1>
          <p className="lead" style={{ maxWidth: "44ch", color: "var(--ink-soft)" }}>
            Tell us what you do and where you’re based. We’ll reach out when there’s work near you.
          </p>
        </div>
        <div className="glass-soft talent-form-wrap">
          <TalentForm />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
