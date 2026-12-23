import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/Chrome";
import SiteFooter from "@/components/SiteFooter";
import ApplyForm from "@/components/ApplyForm";
import { getContent, jobKindLabel, shortDate } from "@/lib/content";
import { JsonLd, jobJsonLd, og } from "@/lib/seo";

export const revalidate = 60;

async function findJob(slug: string) {
  const { jobs } = await getContent();
  return jobs.find((j) => j.slug === slug) ?? null;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const job = await findJob((await params).slug);
  if (!job) notFound();
  const description = job.summary ?? `Apply to work with Tru Studio as ${job.title}.`;
  return { title: `${job.title} (${jobKindLabel(job.kind)})`, description, openGraph: og("/stills/s20.jpg", `${job.title} · Tru Studio`, description), alternates: { canonical: `/careers/${job.slug}` } };
}

/** "One point per line" text from the dashboard, as a list. */
const points = (t: string | null) => (t ?? "").split("\n").map((l) => l.replace(/^\s*[-•*]\s*/, "").trim()).filter(Boolean);

export default async function JobPage({ params }: { params: Promise<{ slug: string }> }) {
  const job = await findJob((await params).slug);
  if (!job) notFound();
  const facts = [
    ["Type", jobKindLabel(job.kind)],
    ["Team", job.team],
    ["Location", [job.location, job.work_mode].filter(Boolean).join(" · ") || null],
    ["Pay", job.pay],
    ["Applications close", job.closes_on ? shortDate(job.closes_on) : null],
  ].filter((f): f is [string, string] => !!f[1]);
  const doList = points(job.details);
  const wantList = points(job.requirements);

  return (
    <>
      <Header overlay={false} />
      <JsonLd data={jobJsonLd(job)} />
      <main className="pad job-page">
        <article className="job-body">
          <Link href="/careers" className="text-link" style={{ fontSize: 14 }}>All openings</Link>
          <h1 className="h-mega" style={{ fontSize: "clamp(34px, 3.8vw, 56px)" }}>{job.title}</h1>
          {job.summary && <p className="lead" style={{ maxWidth: "52ch", color: "var(--ink-soft)" }}>{job.summary}</p>}
          <dl className="job-facts">
            {facts.map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
          <a href="#apply" className="btn btn-solid job-jump">Apply for this role</a>
          {doList.length > 0 && (
            <section>
              <h2 className="job-h">What you’ll do</h2>
              <ul className="job-points">{doList.map((p) => <li key={p}>{p}</li>)}</ul>
            </section>
          )}
          {wantList.length > 0 && (
            <section>
              <h2 className="job-h">What we’re looking for</h2>
              <ul className="job-points">{wantList.map((p) => <li key={p}>{p}</li>)}</ul>
            </section>
          )}
        </article>
        <aside className="job-apply glass-soft" id="apply">
          <h2 className="job-h" style={{ marginTop: 0 }}>Apply</h2>
          <ApplyForm job={job.slug} role={job.title} />
        </aside>
      </main>
      <SiteFooter />
    </>
  );
}
