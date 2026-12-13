import type { Metadata } from "next";
import { Header } from "@/components/Chrome";
import SiteFooter from "@/components/SiteFooter";
import JobBoard from "@/components/JobBoard";
import ContactIcons from "@/components/ContactIcons";
import { getContent, whatsappLink } from "@/lib/content";

export const metadata: Metadata = {
  title: "Careers",
  description: "Internships, careers, freelance work and gigs at Tru Studio: editors, shooters, sound, producers and more.",
};
export const revalidate = 60;

export default async function CareersPage() {
  const { jobs, contact } = await getContent();
  const wa = whatsappLink(contact.phone, "Hi Tru Studio, I'd like to work with you. Here's my work: ");
  return (
    <>
      <Header overlay={false} />
      <main>
        <section className="pad careers-hero">
          <h1 className="h-mega" style={{ maxWidth: "12ch" }}>Make films with us.</h1>
          <p className="lead" style={{ maxWidth: "46ch", color: "var(--ink-soft)" }}>
            We’re always glad to meet editors, shooters, sound people and producers who care about the craft. Internships, full-time roles, freelance work and one-off gigs are all posted here.
          </p>
        </section>

        <section className="pad" style={{ paddingTop: 28, paddingBottom: 88 }}>
          {jobs.length ? (
            <JobBoard jobs={jobs} />
          ) : (
            <div className="glass-soft careers-empty">
              <div style={{ display: "flex", flexDirection: "column", gap: 8, minWidth: 0 }}>
                <h2 className="h-display" style={{ fontSize: "clamp(24px, 2.4vw, 32px)" }}>No openings right now.</h2>
                <p className="lead" style={{ maxWidth: "52ch", color: "var(--ink-soft)" }}>
                  We still want to see your work. Send your showreel or portfolio and tell us what you do. We keep good people in mind for the next shoot.
                </p>
              </div>
              <ContactIcons whatsapp={wa} email={contact.email} instagram={contact.instagram} />
            </div>
          )}
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
