import Link from "next/link";
import { getContent, whatsappLink } from "@/lib/content";
import { GROUPS } from "@/lib/site";
import Img from "@/components/Img";

export default async function SiteFooter() {
  const { contact } = await getContent();
  const wa = whatsappLink(contact.phone, "Hi Tru Studio, I'd like to talk about a film.");
  const SHORT: Record<string, string> = { "Brand and corporate films": "Brand and corporate", "Documentary and short film": "Documentary", "Live events and livestreaming": "Live and livestream" };
  const services = GROUPS[1].items.map((i) => ({ ...i, label: SHORT[i.label] ?? i.label }));
  const studio = [
    ...GROUPS[2].items.filter((i) => i.href !== "/enquire").map((i) => ({ ...i, label: i.label.replace("About Tru Studio", "About") })),
    { label: "Careers", href: "/careers" },
  ];

  return (
    <footer className="site-foot">
      <div className="wrap" style={{ padding: "48px var(--gutter) 32px" }}>
        <div className="foot-grid">
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <Img src="/logo_white.png" sizes="128px" loading="lazy" alt="Tru Studio" style={{ height: 34, width: "auto", alignSelf: "flex-start" }} />
            <p style={{ margin: 0, maxWidth: "30ch", fontSize: 15, lineHeight: 1.6, color: "var(--muted)" }}>Films and sound for weddings, brands and live events.</p>
            <Link href="/enquire" className="btn btn-solid" style={{ alignSelf: "flex-start", minHeight: 44, padding: "0 20px" }}>Start an enquiry</Link>
          </div>
          <FootCol title="Work" items={GROUPS[0].items} />
          <FootCol title="Services" items={services} />
          <FootCol title="Studio" items={studio} />
          <div>
            <div className="foot-head">Contact</div>
            {wa && <a className="foot-link" href={wa}>WhatsApp</a>}
            {contact.email && <a className="foot-link" href={`mailto:${contact.email}`}>Email</a>}
            {contact.instagram && <a className="foot-link" href={`https://instagram.com/${contact.instagram}`}>Instagram</a>}
            <Link className="foot-link" href="/enquire">Enquiry form</Link>
          </div>
        </div>
        <div style={{ marginTop: 40, paddingTop: 20, borderTop: "1px solid var(--line-soft)", display: "flex", flexWrap: "wrap", gap: "12px 32px", justifyContent: "space-between", fontSize: 13, color: "var(--stone)" }}>
          <span>© {new Date().getFullYear()} The Tru Studio, RC 8545211</span>
          <span>Based in Lagos, Nigeria. Filming worldwide.</span>
        </div>
      </div>
    </footer>
  );
}

function FootCol({ title, items }: { title: string; items: { label: string; href: string }[] }) {
  return (
    <div>
      <div className="foot-head">{title}</div>
      {items.map((i) => <Link key={i.label} className="foot-link" href={i.href}>{i.label}</Link>)}
    </div>
  );
}
