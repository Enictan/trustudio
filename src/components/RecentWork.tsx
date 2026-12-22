"use client";

import { useState } from "react";
import Link from "next/link";
import { FilmPanel } from "@/components/Sections";
import type { Film, FilmCategory } from "@/lib/content";

const TABS: { id: FilmCategory; label: string; more: string; href: string }[] = [
  { id: "wedding", label: "Weddings", more: "More wedding films", href: "/weddings" },
  { id: "brands", label: "Brands", more: "More brand films", href: "/work#brands" },
  { id: "live", label: "Live", more: "More live work", href: "/work#live" },
  { id: "film", label: "Film", more: "More films", href: "/work#film" },
  { id: "birthday", label: "Birthdays", more: "More birthday films", href: "/work#birthday" },
  { id: "burial", label: "Burials", more: "More burial films", href: "/work#burial" },
];

/** Recent work: one featured film per area, switched with tabs. Areas with no films yet are left out. */
export default function RecentWork({ films }: { films: Film[] }) {
  const tabs = TABS.map((t) => ({ ...t, film: films.find((f) => f.category === t.id && f.featured) ?? films.find((f) => f.category === t.id) })).filter((t) => t.film);
  const [active, setActive] = useState(tabs[0]?.id);
  const cur = tabs.find((t) => t.id === active) ?? tabs[0];
  if (!cur?.film) return null;

  return (
    <section id="recent" className="pad sec" style={{ scrollMarginTop: 80 }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px 40px", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 28 }}>
        <h2 className="h-display">Recent work</h2>
        {tabs.length > 1 && (
          <div role="tablist" aria-label="Film type" style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {tabs.map((t) => (
              <button key={t.id} type="button" role="tab" id={`tab-${t.id}`} aria-selected={t.id === cur.id} aria-controls="recent-panel" className="tab" onClick={() => setActive(t.id)}>{t.label}</button>
            ))}
          </div>
        )}
      </div>
      <div id="recent-panel" role={tabs.length > 1 ? "tabpanel" : undefined} aria-labelledby={tabs.length > 1 ? `tab-${cur.id}` : undefined}>
        <FilmPanel
          key={cur.film.id}
          film={cur.film}
          footer={
            <div style={{ padding: "12px 24px", borderTop: "1px solid var(--line-soft)", display: "flex", justifyContent: "flex-end" }}>
              <Link href={cur.href} style={{ fontSize: 14, textDecoration: "underline", textUnderlineOffset: 4, minHeight: 44, display: "inline-flex", alignItems: "center" }}>{cur.more}</Link>
            </div>
          }
        />
      </div>
    </section>
  );
}
