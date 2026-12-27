import Link from "next/link";
import { notFound } from "next/navigation";
import { CAREERS_PAGE_SIZE, getPublicJobs } from "@/lib/careers";
import { PaginationLink } from "./PaginationLink";

const pathForPage = (page: number) => page === 1 ? "/job-listings" : `/job-listings?page=${page}`;

export function JobResultsLoading() {
  return (
    <section aria-label="Open jobs" aria-busy="true" className="mt-12">
      <div role="status" className="flex items-center gap-3 border-b border-line-soft pb-4 text-sm font-medium text-charcoal-md">
        <span className="h-5 w-5 animate-spin rounded-full border-2 border-line-soft border-t-accent" aria-hidden="true" />
        Loading jobs…
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-2" aria-hidden="true">
        {Array.from({ length: 4 }, (_, index) => (
          <div key={index} className="h-44 animate-pulse rounded-2xl border border-line-soft bg-ivory-light p-6">
            <div className="h-6 w-2/3 rounded bg-line-soft" />
            <div className="mt-4 h-4 w-1/3 rounded bg-line-soft" />
            <div className="mt-7 h-4 w-5/6 rounded bg-line-soft" />
          </div>
        ))}
      </div>
    </section>
  );
}

export default async function JobResults({ page }: { page: number }) {
  const result = await getPublicJobs(page);
  const pageCount = Math.ceil(result.total / CAREERS_PAGE_SIZE);
  if (page > Math.max(1, pageCount)) notFound();

  return (
    <section aria-label="Open jobs" className="mt-12">
      <div className="flex items-baseline justify-between gap-4 border-b border-line-soft pb-4">
        <h2 className="text-2xl font-bold">Current openings</h2>
        <p className="text-sm text-charcoal-lt">{result.total} {result.total === 1 ? "role" : "roles"}</p>
      </div>
      {result.items.length === 0 ? (
        <p className="py-12 text-charcoal-md">There are no open roles right now. Please check back soon.</p>
      ) : (
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {result.items.map((job) => (
            <article key={job.id} className="rounded-2xl border border-line-soft bg-ivory-light p-6 shadow-soft">
              <h3 className="text-xl font-bold"><Link href={`/job-listings/${encodeURIComponent(job.id)}`} className="hover:text-accent">{job.title}</Link></h3>
              <p className="mt-2 font-medium text-charcoal-md">{job.company_name}</p>
              <p className="mt-2 text-sm text-charcoal-lt">{[job.location, job.work_arrangement, job.employment_type].filter(Boolean).join(" · ")}</p>
              {job.job_summary && <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-charcoal-md">{job.job_summary}</p>}
              <Link href={`/job-listings/${encodeURIComponent(job.id)}`} className="mt-5 inline-block text-sm font-semibold text-accent">View role →</Link>
            </article>
          ))}
        </div>
      )}
      {pageCount > 1 && (
        <nav aria-label="Job pages" className="mt-10 flex items-center justify-between gap-4">
          {page > 1 ? <PaginationLink href={pathForPage(page - 1)}>← Previous</PaginationLink> : <span />}
          <span className="text-sm text-charcoal-md">Page {page} of {pageCount}</span>
          {page < pageCount ? <PaginationLink href={pathForPage(page + 1)}>Next →</PaginationLink> : <span />}
        </nav>
      )}
    </section>
  );
}
