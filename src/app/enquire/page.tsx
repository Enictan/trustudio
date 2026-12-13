import type { Metadata } from "next";
import { Header } from "@/components/Chrome";
import SiteFooter from "@/components/SiteFooter";
import EnquiryForm from "@/components/EnquiryForm";
import { getContent, whatsappLink } from "@/lib/content";

export const metadata: Metadata = { title: "Enquire", description: "Tell Tru Studio about your wedding, brand film, live event or sound mix." };
export const revalidate = 60;

export default async function EnquirePage({ searchParams }: { searchParams: Promise<{ type?: string }> }) {
  const [{ contact }, sp] = await Promise.all([getContent(), searchParams]);
  const wa = whatsappLink(contact.phone, "Hi Tru Studio, I'd like to talk about a project.");
  return (
    <>
      <Header overlay={false} />
      <main className="pad enq-page">
        <div className="enq-intro">
          <h1 className="h-mega" style={{ fontSize: "clamp(34px, 3.6vw, 52px)" }}>Tell us about your project.</h1>
          <p className="lead" style={{ maxWidth: "38ch", color: "var(--ink-soft)" }}>We reply on WhatsApp within a working day. Add your email and a copy of your enquiry comes to you too.</p>
          <p style={{ margin: 0, fontSize: 14, color: "var(--muted)", display: "flex", flexWrap: "wrap", gap: "6px 18px" }}>
            {wa && <a href={wa} className="text-link">WhatsApp us</a>}
            {contact.email && <a href={`mailto:${contact.email}`} className="text-link">{contact.email}</a>}
            {contact.instagram && <a href={`https://instagram.com/${contact.instagram}`} className="text-link">@{contact.instagram}</a>}
          </p>
        </div>
        <div className="enq-form glass-soft">
          <EnquiryForm defaultType={sp.type} />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
