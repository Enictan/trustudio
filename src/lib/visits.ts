// Visitor counts for the Tru Studio dashboard (Website → Stats). No cookies and nothing personal:
// each browser makes up a random number and changes it every day.

export type VisitKind = "view" | "film" | "mix" | "download";
const OFF = "ts-uncounted"; // this device belongs to the team
const get = (s: "localStorage" | "sessionStorage", k: string) => { try { return window[s].getItem(k); } catch { return null; } };
const put = (s: "localStorage" | "sessionStorage", k: string, v: string) => { try { window[s].setItem(k, v); } catch { /* private mode */ } };

let memory = "";
function today(): string {
  const day = new Date().toISOString().slice(0, 10), [d, id] = (get("localStorage", "ts-day") ?? memory).split(":");
  if (d === day && id) return id;
  const fresh = Array.from(crypto.getRandomValues(new Uint8Array(12)), (b) => b.toString(16).padStart(2, "0")).join("");
  memory = `${day}:${fresh}`;
  put("localStorage", "ts-day", memory);
  return fresh;
}

const SITES: [RegExp, string][] = [
  [/(^|\.)instagram\.com$/, "instagram"], [/(^|\.)(facebook\.com|fb\.me|fb\.com)$/, "facebook"], [/(^|\.)tiktok\.com$/, "tiktok"], [/(^|\.)(whatsapp\.com|wa\.me)$|^com\.whatsapp/, "whatsapp"],
  [/(^|\.)(t\.co|twitter\.com|x\.com)$/, "x"], [/(^|\.)(youtube\.com|youtu\.be)$/, "youtube"], [/(^|\.)(linkedin\.com|lnkd\.in)$/, "linkedin"], [/(^|\.)google\.[a-z.]+$|^com\.google/, "google"],
  [/(^|\.)bing\.com$/, "bing"], [/(^|\.)duckduckgo\.com$/, "duckduckgo"], [/(^|\.)(chatgpt\.com|openai\.com|perplexity\.ai|claude\.ai|gemini\.google\.com)$/, "ai"],
];
/** What brought them, worked out on the first page and kept for the visit. */
export function visitSource(): string {
  const kept = get("sessionStorage", "ts-from");
  if (kept) return kept;
  const q = new URLSearchParams(window.location.search), ua = navigator.userAgent;
  const named = (q.get("from") ?? q.get("utm_source") ?? "").toLowerCase().replace(/[^a-z0-9-]/g, "").slice(0, 40);
  let host = "";
  try { host = document.referrer ? new URL(document.referrer).hostname.replace(/^www\./, "") : ""; } catch { /* odd referrer */ }
  if (host === window.location.hostname.replace(/^www\./, "")) host = "";
  const ai = host === "gemini.google.com" ? "ai" : undefined;
  const app = /Instagram/.test(ua) ? "instagram" : /FBAN|FBAV/.test(ua) ? "facebook" : /musical_ly|BytedanceWebview/i.test(ua) ? "tiktok" : undefined;
  const from = named || ai || SITES.find(([re]) => re.test(host))?.[1] || app || (host && /^[a-z0-9.-]{3,60}$/.test(host) ? host : q.has("mix") ? "mix-share" : "direct");
  put("sessionStorage", "ts-from", from);
  return from;
}

/** Tell the dashboard what happened. It keeps each thing once per person per day, so calling twice is harmless. */
export function track(kind: VisitKind, ref: string) {
  if (typeof window === "undefined" || get("localStorage", OFF) || navigator.webdriver || window.location.hostname.endsWith(".vercel.app")) return;
  const body = JSON.stringify({ visitor: today(), kind, ref, source: visitSource(), touch: navigator.maxTouchPoints > 1 });
  try { if (navigator.sendBeacon?.("/api/visit", new Blob([body], { type: "application/json" }))) return; } catch { /* fall through */ }
  void fetch("/api/visit", { method: "POST", headers: { "Content-Type": "application/json" }, body, keepalive: true }).catch(() => {});
}

/** Read ?count=off, ?count=on and ?from= from the address, then tidy them away so a copied link doesn't carry them. Returns a note to show. */
export function readAddress(): string | null {
  const url = new URL(window.location.href), q = url.searchParams, count = q.get("count"), from = q.get("from");
  if (count === "off" || from === "team") put("localStorage", OFF, "1");
  if (count === "on") try { window.localStorage.removeItem(OFF); } catch { /* private mode */ }
  if (from !== "team") visitSource();
  if (count !== null || from !== null) { q.delete("count"); q.delete("from"); window.history.replaceState(window.history.state, "", url.pathname + url.search + url.hash); }
  return count === "off" ? "Visits from this device won't be counted." : count === "on" ? "Visits from this device are counted again." : null;
}
