"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { GROUPS, type Current, type MenuGroup } from "@/lib/site";
import Img from "@/components/Img";

export type HeaderFilm = { title: string; meta: string; poster: string | null; href: string };
export type HeaderMix = { title: string; meta: string };

type Props = {
  current?: Current;
  /** true when the page opens on full-screen footage the header sits on */
  overlay?: boolean;
  whatsapp?: string | null;
  instagram?: string | null;
  featured?: HeaderFilm | null;
  mix?: HeaderMix | null;
};

const Chevron = ({ open }: { open?: boolean }) => (
  <svg width="10" height="6" viewBox="0 0 10 6" aria-hidden="true" style={{ transition: "transform 0.2s ease", transform: open ? "rotate(180deg)" : "none" }}>
    <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.4" fill="none" />
  </svg>
);

const Play = ({ size = 11, fill = "#0E0D0C" }: { size?: number; fill?: string }) => (
  <svg width={size} height={size + 2} viewBox="0 0 11 13" aria-hidden="true"><path d="M1 0.5l9.5 6-9.5 6z" fill={fill} /></svg>
);

/**
 * Four groups: Work, Services, Sound and Studio. On a computer the groups open as glass
 * panels under the bar; on a phone they fold into a full-screen menu, opened one at a time.
 */
export default function SiteHeader({ current, overlay = true, whatsapp, instagram, featured, mix }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [panel, setPanel] = useState<MenuGroup["id"] | null>(null);
  const [phoneOpen, setPhoneOpen] = useState<MenuGroup["id"] | null>("services");
  const barRef = useRef<HTMLDivElement>(null);
  const hoverTimer = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setPanel(null); setMenu(false); } };
    const onDown = (e: MouseEvent) => { if (barRef.current && !barRef.current.contains(e.target as Node)) setPanel(null); };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onDown);
    return () => { window.removeEventListener("keydown", onKey); window.removeEventListener("mousedown", onDown); };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menu ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menu]);

  const hoverOpen = (id: MenuGroup["id"] | null) => {
    if (hoverTimer.current) window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => setPanel(id), id ? 60 : 180);
  };

  const solid = scrolled || panel !== null || !overlay;
  const groupCurrent = (id: MenuGroup["id"]) => current === id;

  return (
    <>
      {!overlay && <div style={{ height: 72 }} aria-hidden="true" />}
      <header className="header-in" style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 40 }} ref={barRef} onMouseLeave={() => hoverOpen(null)}>
        <div
          className={solid ? "glass header-glass" : undefined}
          style={{
            borderWidth: solid ? "0 0 1px 0" : 0,
            boxShadow: solid ? undefined : "none",
            transition: "padding 0.3s ease",
            padding: scrolled ? "8px var(--edge)" : "14px var(--edge)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 24,
          }}
        >
          <div style={{ flex: "1 1 0", display: "flex" }}>
            <Link href="/" aria-label="Tru Studio home" style={{ display: "inline-flex", alignItems: "center", minHeight: 44 }}>
              <Img src="/logo_white.png" sizes="128px" alt="Tru Studio" style={{ height: scrolled ? 26 : 30, width: "auto", transition: "height 0.3s ease" }} />
            </Link>
          </div>
          <nav aria-label="Main" className="hidden lg:flex" style={{ alignItems: "center", gap: 2 }}>
            {GROUPS.slice(0, 2).map((g) => (
              <GroupButton key={g.id} group={g} open={panel === g.id} current={groupCurrent(g.id)} onToggle={() => setPanel(panel === g.id ? null : g.id)} onHover={() => hoverOpen(g.id)} />
            ))}
            <Link href="/sound" className="nav-link" aria-current={current === "sound" ? "page" : undefined} onMouseEnter={() => hoverOpen(null)}>Sound</Link>
            <GroupButton group={GROUPS[2]} open={panel === "studio"} current={groupCurrent("studio")} onToggle={() => setPanel(panel === "studio" ? null : "studio")} onHover={() => hoverOpen("studio")} />
          </nav>
          <div style={{ flex: "1 1 0", display: "flex", justifyContent: "flex-end", alignItems: "center", gap: 8 }}>
            <Link href="/work#reel" className="nav-link hidden lg:inline-flex" style={{ gap: 8 }}>
              <Play size={10} fill="currentColor" />Reel
            </Link>
            <Link href="/enquire" className="btn btn-solid" style={{ minHeight: scrolled ? 38 : 42, padding: "0 18px", fontSize: 14 }}>Enquire</Link>
            <button type="button" className="icon-btn btn-outline lg:hidden" aria-label="Open menu" aria-expanded={menu} onClick={() => setMenu(true)}>
              <svg width="18" height="12" viewBox="0 0 18 12" fill="none" aria-hidden="true"><path d="M1 1h16M1 6h16M1 11h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
            </button>
          </div>
        </div>

        {panel && (
          <div className="hidden lg:block" style={{ position: "absolute", top: "100%", left: 0, right: 0, display: "flex", justifyContent: "center", padding: "12px var(--gutter) 0", pointerEvents: "none" }}>
            <div id={`menu-${panel}`} className="glass menu-panel" onMouseEnter={() => hoverOpen(panel)} style={{ pointerEvents: "auto" }}>
              {panel === "work" && <WorkPanel featured={featured} close={() => setPanel(null)} />}
              {panel === "services" && <ServicesPanel mix={mix} close={() => setPanel(null)} />}
              {panel === "studio" && <StudioPanel close={() => setPanel(null)} />}
            </div>
          </div>
        )}
      </header>

      {menu && (
        <div role="dialog" aria-modal="true" aria-label="Menu" style={{ position: "fixed", inset: 0, zIndex: 60, background: "var(--ground)", display: "flex", flexDirection: "column", padding: "14px 20px 24px", overflowY: "auto" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <Img src="/logo_white.png" sizes="128px" alt="Tru Studio" style={{ height: 28, width: "auto" }} />
            <button type="button" className="icon-btn btn-outline" aria-label="Close menu" onClick={() => setMenu(false)} autoFocus>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M1.5 1.5l11 11M12.5 1.5l-11 11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
            </button>
          </div>
          <nav aria-label="Main" style={{ marginTop: 24, display: "flex", flexDirection: "column" }}>
            {[GROUPS[0], GROUPS[1]].map((g) => <PhoneGroup key={g.id} group={g} open={phoneOpen === g.id} toggle={() => setPhoneOpen(phoneOpen === g.id ? null : g.id)} close={() => setMenu(false)} />)}
            <Link href="/sound" onClick={() => setMenu(false)} className="phone-row">Sound</Link>
            <PhoneGroup group={GROUPS[2]} open={phoneOpen === "studio"} toggle={() => setPhoneOpen(phoneOpen === "studio" ? null : "studio")} close={() => setMenu(false)} />
          </nav>
          <div style={{ marginTop: "auto", paddingTop: 32, display: "flex", flexDirection: "column", gap: 10 }}>
            <Link href="/enquire" onClick={() => setMenu(false)} className="btn btn-solid" style={{ minHeight: 46, fontSize: 15 }}>Enquire</Link>
            {whatsapp && <a href={whatsapp} className="btn btn-outline" style={{ minHeight: 46, fontSize: 15 }}>WhatsApp us</a>}
            {instagram && (
              <p style={{ margin: "6px 0 0", fontSize: 14, color: "var(--ink-soft)", textAlign: "center" }}>
                <a href={`https://instagram.com/${instagram}`} style={{ textDecoration: "underline", textUnderlineOffset: 3 }}>Instagram @{instagram}</a>
              </p>
            )}
          </div>
        </div>
      )}
    </>
  );
}

function GroupButton({ group, open, current, onToggle, onHover }: { group: MenuGroup; open: boolean; current: boolean; onToggle: () => void; onHover: () => void }) {
  return (
    <button type="button" className="nav-link nav-btn" aria-expanded={open} aria-controls={`menu-${group.id}`} data-current={current || undefined} onClick={onToggle} onMouseEnter={onHover}>
      {group.label} <Chevron open={open} />
    </button>
  );
}

function MenuLink({ href, label, line, close, highlight }: { href: string; label: string; line?: string; close: () => void; highlight?: boolean }) {
  return (
    <Link href={href} onClick={close} className={highlight ? "menu-item menu-item-hl" : "menu-item"}>
      <span style={{ fontSize: 15, fontWeight: 500, color: "var(--ink)" }}>{label}</span>
      {line && <span style={{ fontSize: 13, lineHeight: 1.45, color: "var(--muted)" }}>{line}</span>}
    </Link>
  );
}

function WorkPanel({ featured, close }: { featured?: HeaderFilm | null; close: () => void }) {
  const g = GROUPS[0];
  return (
    <div style={{ width: "min(860px, 92vw)", display: "grid", gridTemplateColumns: featured ? "1fr 360px" : "1fr", gap: 8 }}>
      <div>{g.items.map((it, i) => <MenuLink key={it.label} {...it} close={close} highlight={i === 0} />)}</div>
      {featured && (
        <Link href={featured.href} onClick={close} style={{ position: "relative", display: "block", borderRadius: 20, overflow: "hidden", minHeight: 280, background: "var(--surface-raised)" }}>
          {featured.poster && <Img src={featured.poster} sizes="320px" alt="" className="cover" />}
          <span className="scrim-bottom" />
          <span style={{ position: "absolute", left: 16, right: 16, bottom: 14, display: "flex", flexDirection: "column", gap: 2 }}>
            <span style={{ fontSize: 17, fontWeight: 600 }}>{featured.title}</span>
            <span style={{ fontSize: 13, color: "var(--ink-on-glass)" }}>Featured · {featured.meta}</span>
          </span>
        </Link>
      )}
    </div>
  );
}

function ServicesPanel({ mix, close }: { mix?: HeaderMix | null; close: () => void }) {
  const items = GROUPS[1].items;
  const bars = [30, 60, 85, 45, 70, 100, 55, 35, 65, 90, 50, 75, 40, 60, 30, 50];
  return (
    <div style={{ width: "min(1040px, 92vw)", display: "grid", gridTemplateColumns: "1fr 1fr 300px", gap: "4px 8px" }}>
      <div>{items.slice(0, 3).map((it, i) => <MenuLink key={it.label} {...it} close={close} highlight={i === 0} />)}</div>
      <div>{items.slice(3).map((it) => <MenuLink key={it.label} {...it} close={close} />)}</div>
      <Link href="/sound" onClick={close} style={{ borderRadius: 20, background: "rgba(242,237,228,0.06)", padding: 18, display: "flex", flexDirection: "column", gap: 14, justifyContent: "space-between" }}>
        <span style={{ fontSize: 13, color: "var(--muted)" }}>From the sound room</span>
        <span aria-hidden="true" style={{ display: "flex", alignItems: "flex-end", gap: 3, height: 52 }}>
          {bars.map((h, i) => <i key={i} style={{ width: 4, height: `${h}%`, borderRadius: 2, background: i < 7 ? "var(--ink)" : "var(--stone)" }} />)}
        </span>
        <span style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ width: 40, height: 40, flex: "0 0 auto", borderRadius: 20, background: "var(--ink)", display: "inline-flex", alignItems: "center", justifyContent: "center" }}><Play /></span>
          <span style={{ display: "flex", flexDirection: "column", minWidth: 0 }}>
            <span style={{ fontSize: 15, fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{mix ? mix.title : "Hear our mixes"}</span>
            <span style={{ fontSize: 13, color: "var(--muted)" }}>{mix ? mix.meta : "Made in our edit suite"}</span>
          </span>
        </span>
      </Link>
    </div>
  );
}

function StudioPanel({ close }: { close: () => void }) {
  return (
    <div style={{ width: "min(720px, 92vw)", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4px 8px" }}>
      {GROUPS[2].items.map((it) => <MenuLink key={it.label} {...it} close={close} />)}
    </div>
  );
}

function PhoneGroup({ group, open, toggle, close }: { group: MenuGroup; open: boolean; toggle: () => void; close: () => void }) {
  return (
    <div style={{ borderBottom: "1px solid rgba(242,237,228,0.1)" }}>
      <button type="button" className="phone-row" aria-expanded={open} onClick={toggle} style={{ borderBottom: 0 }}>
        {group.label}
        <span aria-hidden="true" style={{ color: "var(--stone)", fontWeight: 400 }}>{open ? "−" : "+"}</span>
      </button>
      {open && (
        <div style={{ display: "flex", flexDirection: "column", paddingBottom: 12 }}>
          {group.items.map((it) => (
            <Link key={it.label} href={it.href} onClick={close} style={{ minHeight: 44, display: "flex", alignItems: "center", fontSize: 17, color: it.href === "/sound" ? "var(--ink)" : "var(--ink-soft)", fontWeight: it.href === "/sound" ? 500 : 400 }}>{it.label}</Link>
          ))}
        </div>
      )}
    </div>
  );
}
