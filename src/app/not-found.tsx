import Link from "next/link";
import { Header } from "@/components/Chrome";
import SiteFooter from "@/components/SiteFooter";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <Header overlay={false} />
      <main className="pad nf">
        <h1 className="h-mega" style={{ fontSize: "clamp(40px, 5vw, 72px)" }}>This scene didn’t make the final cut.</h1>
        <p className="lead" style={{ maxWidth: "44ch", color: "var(--ink-soft)" }}>The page you’re looking for has moved or no longer exists. Here’s where to pick the story back up.</p>
        <div className="nf-links">
          <Link href="/" className="btn btn-solid">Home</Link>
          <Link href="/work" className="btn btn-outline">Our films</Link>
          <Link href="/weddings" className="btn btn-outline">Weddings</Link>
          <Link href="/enquire" className="btn btn-outline">Enquire</Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
