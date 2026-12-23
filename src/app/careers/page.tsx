import type { Metadata } from "next";
import { og } from "@/lib/seo";
import { Header } from "@/components/Chrome";
import SiteFooter from "@/components/SiteFooter";
import JobBoard from "@/components/JobBoard";
import TalentBand from "@/components/TalentBand";
import { getContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "Careers",
  description: "Internships, careers, freelance work and gigs at Tru Studio: editors, shooters, sound, producers and more.",
  openGraph: og("/stills/s20.jpg"),
  alternates: { canonical: "/careers" },
};
export const revalidate = 60;

export default async function CareersPage() {
  const { jobs } = await getContent();
  return (
    <>
      <Header overlay={false} />
      <main>
        <section className="pad careers-hero">
          <h1 className="h-mega careers-title">Make films with us.</h1>
          <p className="lead" style={{ maxWidth: "46ch", color: "var(--ink-soft)" }}>
            We’re always glad to meet editors, shooters, sound people and producers who care about the craft. Internships, full-time roles, freelance work and one-off gigs are all posted here.
          </p>
        </section>

        {jobs.length > 0 && (
          <section className="pad" style={{ paddingTop: 28 }}>
            <JobBoard jobs={jobs} />
          </section>
        )}

        <section id="talent" className="pad" style={{ paddingTop: jobs.length ? 56 : 28, paddingBottom: 88, scrollMarginTop: 90 }}>
          <TalentBand />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
