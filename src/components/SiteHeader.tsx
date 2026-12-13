"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const LINKS = [
  { href: "/work", label: "Work", long: "Work" },
  { href: "/#weddings", label: "Weddings", long: "Weddings" },
  { href: "/work#brands", label: "Brands", long: "Brands" },
  { href: "/work#film", label: "Film", long: "Film & Documentary" },
  { href: "/work#live", label: "Live", long: "Live" },
  { href: "/sound", label: "Sound", long: "Sound" },
  { href: "/#crew", label: "Studio", long: "Studio" },
];

type Props = { current?: "work" | "sound"; overlay?: boolean; whatsapp?: string | null; instagram?: string | null };

/**
 * Over footage at the top of a page; once you scroll, it stays pinned as a slim bar of
 * glass. On phones the links fold into a full-screen menu.
 */
export default function SiteHeader({ current, overlay = true, whatsapp, instagram }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open]);

  const isCurrent = (href: string) => (current === "work" && href === "/work") || (current === "sound" && href === "/sound");

  return (
    <>
      {!overlay && <div style={{ height: 84 }} aria-hidden="true" />}
      <header className="header-in" style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 40 }}>
        <div
          className={scrolled ? "glass header-glass" : undefined}
          style={{
            borderWidth: scrolled ? "0 0 1px 0" : 0,
            boxShadow: scrolled ? undefined : "none",
            transition: "padding 0.3s ease",
            padding: scrolled ? "8px var(--gutter)" : "20px var(--gutter)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 24,
          }}
        >
          <div style={{ flex: "1 1 0", display: "flex" }}>
            <Link href="/" aria-label="Tru Studio home" style={{ display: "inline-flex", alignItems: "center", minHeight: 44 }}>
              <img src="/logo_white.png" alt="Tru Studio" style={{ height: scrolled ? 28 : 36, width: "auto", transition: "height 0.3s ease" }} />
            </Link>
          </div>
          <nav aria-label="Main" className="hidden lg:flex" style={{ alignItems: "center", gap: 4 }}>
            {LINKS.map((l) => (
              <Link key={l.label} href={l.href} className="nav-link" aria-current={isCurrent(l.href) ? "page" : undefined}>{l.label}</Link>
            ))}
          </nav>
          <div style={{ flex: "1 1 0", display: "flex", justifyContent: "flex-end", alignItems: "center", gap: 8 }}>
            <Link href="/work#reel" className="nav-link hidden lg:inline-flex" style={{ gap: 8 }}>
              <svg width="10" height="12" viewBox="0 0 10 12" aria-hidden="true"><path d="M1 0.5l8.5 5.5-8.5 5.5z" fill="currentColor" /></svg>Reel
            </Link>
            <Link href="/#enquire" className="btn btn-solid" style={{ minHeight: scrolled ? 40 : 44, padding: "0 20px", fontSize: 15 }}>Enquire</Link>
            <button type="button" className="icon-btn btn-outline lg:hidden" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}>
              <svg width="18" height="12" viewBox="0 0 18 12" fill="none" aria-hidden="true"><path d="M1 1h16M1 6h16M1 11h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div role="dialog" aria-modal="true" aria-label="Menu" style={{ position: "fixed", inset: 0, zIndex: 60, background: "var(--ground)", display: "flex", flexDirection: "column", padding: "14px 16px 24px", overflowY: "auto" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <img src="/logo_white.png" alt="Tru Studio" style={{ height: 28, width: "auto" }} />
            <button type="button" className="icon-btn btn-outline" aria-label="Close menu" onClick={() => setOpen(false)}>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M1.5 1.5l11 11M12.5 1.5l-11 11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
            </button>
          </div>
          <nav aria-label="Main" style={{ marginTop: 28, display: "flex", flexDirection: "column", fontSize: 30, fontWeight: 600, letterSpacing: "-0.025em" }}>
            {LINKS.map((l, i) => (
              <Link key={l.label} href={l.href} onClick={() => setOpen(false)} aria-current={isCurrent(l.href) ? "page" : undefined}
                style={{ display: "flex", alignItems: "center", justifyContent: "space-between", minHeight: 58, borderBottom: i < LINKS.length - 1 ? "1px solid rgba(242,237,228,0.1)" : undefined, color: isCurrent(l.href) ? "var(--ink)" : "var(--ink-on-glass)" }}>
                {l.long}
                {isCurrent(l.href) && <span style={{ width: 6, height: 6, borderRadius: 3, background: "var(--ink)" }} />}
              </Link>
            ))}
          </nav>
          <div style={{ marginTop: "auto", paddingTop: 32, display: "flex", flexDirection: "column", gap: 10 }}>
            <Link href="/#enquire" onClick={() => setOpen(false)} className="btn btn-solid" style={{ minHeight: 52, fontSize: 16 }}>Enquire</Link>
            <Link href="/work#reel" onClick={() => setOpen(false)} className="btn btn-outline" style={{ minHeight: 52, fontSize: 16 }}>
              <svg width="10" height="12" viewBox="0 0 10 12" aria-hidden="true"><path d="M1 0.5l8.5 5.5-8.5 5.5z" fill="currentColor" /></svg>Watch the reel
            </Link>
            <p style={{ margin: "10px 0 0", fontSize: 14, lineHeight: 1.6, color: "var(--ink-soft)", textAlign: "center" }}>
              {whatsapp && <a href={whatsapp} style={{ textDecoration: "underline", textUnderlineOffset: 3 }}>WhatsApp</a>}
              {whatsapp && instagram && " · "}
              {instagram && <a href={`https://instagram.com/${instagram}`} style={{ textDecoration: "underline", textUnderlineOffset: 3 }}>Instagram @{instagram}</a>}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
