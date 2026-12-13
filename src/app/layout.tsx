import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.thetrustudio.com"),
  title: { default: "Tru Studio · Everything starts with a story", template: "%s · Tru Studio" },
  description: "Wedding, brand, documentary and live films, made in Lagos and filmed wherever the story is.",
  openGraph: { images: ["/stills/hero.jpg"], siteName: "Tru Studio" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
