// Round frosted icon buttons for WhatsApp, email and Instagram.

const WhatsApp = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M4.2 19.8l1.1-3.9A8.5 8.5 0 1 1 8.4 19l-4.2.8z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    <path d="M9.2 8.3c.2-.5.5-.5.8-.5h.5c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .5-.1.6l-.5.6c-.1.2-.1.4 0 .5.6 1 1.4 1.8 2.5 2.4.2.1.4.1.5-.1l.6-.7c.2-.2.4-.2.6-.1l1.6.8c.2.1.3.3.3.5 0 .9-.6 1.7-1.6 1.9-.8.1-2.1-.2-3.7-1.3-1.5-1-2.6-2.4-3.1-3.6-.4-1.1-.2-2.1.3-2.6z" fill="currentColor" />
  </svg>
);
const Mail = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="3" y="5.5" width="18" height="13" rx="3" stroke="currentColor" strokeWidth="1.6" />
    <path d="M4 7.5l8 5.5 8-5.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const Instagram = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="3.5" y="3.5" width="17" height="17" rx="5" stroke="currentColor" strokeWidth="1.6" />
    <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.6" />
    <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" />
  </svg>
);

export default function ContactIcons({ whatsapp, email, instagram, size = 48 }: { whatsapp?: string | null; email?: string | null; instagram?: string | null; size?: number }) {
  const items = [
    whatsapp && { href: whatsapp, label: "WhatsApp us", icon: <WhatsApp /> },
    email && { href: `mailto:${email}`, label: `Email ${email}`, icon: <Mail /> },
    instagram && { href: `https://instagram.com/${instagram}`, label: `Instagram @${instagram}`, icon: <Instagram /> },
  ].filter(Boolean) as { href: string; label: string; icon: React.ReactNode }[];
  if (!items.length) return null;
  return (
    <div className="contact-icons" style={{ ["--ci" as string]: `${size}px` }}>
      {items.map((it) => (
        <a key={it.label} href={it.href} className="glass contact-icon" aria-label={it.label} title={it.label} target={it.href.startsWith("http") ? "_blank" : undefined} rel={it.href.startsWith("http") ? "noopener noreferrer" : undefined}>
          {it.icon}
        </a>
      ))}
    </div>
  );
}
