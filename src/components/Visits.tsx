"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { readAddress, track } from "@/lib/visits";

/** Counts each page seen for the dashboard's Website → Stats (lib/visits.ts). Shows nothing, except a short note after ?count=off. */
export default function Visits() {
  const pathname = usePathname();
  const [note, setNote] = useState<string | null>(null);
  useEffect(() => {
    const said = readAddress();
    if (said) setNote(said);
    track("view", pathname);
  }, [pathname]);
  useEffect(() => { if (!note) return; const t = setTimeout(() => setNote(null), 5000); return () => clearTimeout(t); }, [note]);
  if (!note) return null;
  return <p role="status" style={{ position: "fixed", left: "50%", bottom: 24, transform: "translateX(-50%)", zIndex: 90, margin: 0, width: "max-content", maxWidth: "calc(100vw - 32px)", padding: "12px 20px", borderRadius: 999, background: "#F2EDE4", color: "#0E0D0C", fontSize: 15 }}>{note}</p>;
}
