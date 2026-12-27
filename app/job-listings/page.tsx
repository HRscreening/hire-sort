import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { CareersTracking, EmployerContactLink } from "./CareersTracking";
import JobResults, { JobResultsLoading } from "./JobResults";

type Props = { searchParams: Promise<{ page?: string | string[] }> };

export const dynamic = "force-dynamic";

function pageNumber(value: string | string[] | undefined) {
  if (value === undefined) return 1;
  if (typeof value !== "string" || !/^[1-9]\d*$/.test(value)) return null;
  const number = Number(value);
  return Number.isSafeInteger(number) ? number : null;
}

const pathForPage = (page: number) => page === 1 ? "/job-listings" : `/job-listings?page=${page}`;

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const page = pageNumber((await searchParams).page);
  if (page === null) return { title: "Job Listings", robots: { index: false, follow: true } };
  const title = page === 1 ? "Open Jobs at HireSort Client Companies" : `Open Jobs - Page ${page}`;
  const description = "Explore current opportunities at companies hiring with HireSort. Browse open roles and apply directly.";
  return {
    title,
    description,
    alternates: { canonical: pathForPage(page) },
    openGraph: { title, description, url: pathForPage(page), type: "website" },
  };
}

export default async function JobListingsPage({ searchParams }: Props) {
  const page = pageNumber((await searchParams).page);
  if (page === null) notFound();

  return (
    <>
      <Navbar />
      <CareersTracking page={page} />
      <main id="main" className="mx-auto max-w-6xl px-6 py-16 text-charcoal">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-accent">Job Listings</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">Explore open jobs</h1>
          <p className="mt-5 text-lg text-charcoal-md">Browse opportunities at companies hiring with HireSort. Each listing links to the full role and application.</p>
        </div>

        <Suspense key={page} fallback={<JobResultsLoading />}>
          <JobResults page={page} />
        </Suspense>

        <section className="mt-16 rounded-2xl border border-line-soft bg-ivory-light p-8">
          <h2 className="text-2xl font-bold">Hiring for your team?</h2>
          <p className="mt-3 max-w-2xl text-charcoal-md">HireSort helps companies source, screen, and shortlist candidates. Talk to us about publishing your role and finding the right people.</p>
          <EmployerContactLink source="directory" className="mt-5 inline-block rounded-xl bg-charcoal px-5 py-3 font-semibold text-ivory hover:bg-accent">Contact HireSort</EmployerContactLink>
        </section>
      </main>
      <Footer />
    </>
  );
}
