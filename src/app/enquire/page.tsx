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
      <main className="pad" style={{ paddingTop: 72, paddingBottom: 140 }}>
        <div className="split-2">
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <h1 className="h-mega" style={{ fontSize: "clamp(48px, 6vw, 96px)" }}>Tell us about your project.</h1>
            <p className="lead" style={{ maxWidth: "38ch", color: "var(--ink-soft)" }}>We reply on WhatsApp within a working day. If you add your email, a copy of your enquiry comes to you too.</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {wa && <a href={wa} className="btn btn-outline" style={{ minHeight: 44, padding: "0 16px" }}>WhatsApp</a>}
              {contact.email && <a href={`mailto:${contact.email}`} className="btn btn-outline" style={{ minHeight: 44, padding: "0 16px" }}>Email</a>}
              {contact.instagram && <a href={`https://instagram.com/${contact.instagram}`} className="btn btn-outline" style={{ minHeight: 44, padding: "0 16px" }}>Instagram</a>}
            </div>
          </div>
          <div style={{ borderRadius: 16, border: "1px solid var(--hairline)", background: "var(--surface)", padding: "clamp(20px, 3vw, 40px)" }}>
            <EnquiryForm defaultType={sp.type} />
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
