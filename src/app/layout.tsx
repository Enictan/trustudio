import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "./globals.css";
import SiteSound from "@/components/SiteSound";
import Visits from "@/components/Visits";
import { getContent } from "@/lib/content";
import { JsonLd, og, studioJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.thetrustudio.com"),
  title: { default: "Tru Studio · Wedding Videographer & Film Studio in Lagos", template: "%s · Tru Studio" },
  description: "Tru Studio is a film and sound studio in Lagos, Nigeria. Wedding films, corporate event videos, brand films, documentaries and livestreams, at home and abroad.",
  openGraph: og("/stills/hero.jpg"),
  twitter: { card: "summary_large_image" },
  // Proves to Google Search Console that this site is ours. Not a secret. Keep it: Google checks again from time to time.
  verification: { google: "cFW_SBYXMcWUMKYJAtpDKhVq4pN43MbYZEtGoZ2VQVc" },
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const { mixes, contact } = await getContent();
  // Lighter files first, so visitors on mobile data start on an MP3 rather than a WAV
  const tunes = mixes
    .filter((m) => m.audio_url)
    .map((m) => ({ title: m.title, url: m.audio_url as string }))
    .sort((a, b) => Number(/\.wav(\?|$)/i.test(a.url)) - Number(/\.wav(\?|$)/i.test(b.url)));
  return (
    <html lang="en">
      <body>
        <JsonLd data={studioJsonLd(contact)} />
        {children}
        <Visits />
        <SiteSound tunes={tunes} />
      </body>
    </html>
  );
}
