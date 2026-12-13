"use client";

import Link from "next/link";
import { useState } from "react";
import { JOB_KINDS, jobKindLabel, shortDate, type Job, type JobKind } from "@/lib/content";

/** The open roles, with a filter for Internship, Career, Freelance and Gig. */
export default function JobBoard({ jobs }: { jobs: Job[] }) {
  const [kind, setKind] = useState<JobKind | "all">("all");
  const kinds = JOB_KINDS.filter((k) => jobs.some((j) => j.kind === k.id));
  const shown = kind === "all" ? jobs : jobs.filter((j) => j.kind === kind);

  return (
    <div className="jobs">
      {kinds.length > 1 && (
        <div className="mood-tabs" role="tablist" aria-label="Type of work">
          {[{ id: "all" as const, label: "All" }, ...kinds].map((k) => {
            const n = k.id === "all" ? jobs.length : jobs.filter((j) => j.kind === k.id).length;
            return (
              <button key={k.id} role="tab" aria-selected={kind === k.id} className="tab" onClick={() => setKind(k.id)}>
                {k.label} <span className="tab-n">{n}</span>
              </button>
            );
          })}
        </div>
      )}
      <ul className="job-list">
        {shown.map((j) => (
          <li key={j.slug}>
            <Link href={`/careers/${j.slug}`} className="job-row glass-soft">
              <div className="job-main">
                <span className="job-kind">{jobKindLabel(j.kind)}</span>
                <h2 className="job-title">{j.title}</h2>
                {j.summary && <p className="job-sum">{j.summary}</p>}
              </div>
              <div className="job-side">
                <span>{[j.location, j.work_mode].filter(Boolean).join(" · ") || "Tru Studio"}</span>
                {j.pay && <span>{j.pay}</span>}
                {j.closes_on && <span className="job-close">Closes {shortDate(j.closes_on)}</span>}
              </div>
              <svg className="job-arrow" width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M4 9h10M10 5l4 4-4 4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
