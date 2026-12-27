import { cache } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SITE_URL, jsonLdString } from "@/lib/seo";
import Footer from "@/components/layout/Footer";
import Carousel from "./Carousel";
import DownloadJdButton from "./DownloadJdButton";
import ApplyForm, { ApplyFormTrigger, DesktopApplyForm } from "./ApplyForm";
import type { PublicJobListing, StructuredJobData } from "./types";
import { CareersTracking, EmployerContactLink } from "../CareersTracking";

type Params = Promise<{ id: string }>;
type SearchParams = Promise<{ tid?: string | string[]; uat?: string | string[] }>;

export const dynamic = "force-dynamic";

const first = (value: string | string[] | undefined) => Array.isArray(value) ? value[0] : value;
const jobUrl = (id: string) => `/job-listings/${encodeURIComponent(id)}`;
const employmentLabel = (value: string | null) => value ? value.replaceAll("_", " ").toLowerCase().replace(/\b\w/g, (letter) => letter.toUpperCase()) : null;
const locationLabel = (data: StructuredJobData) => [data.location_locality, data.location_country].filter(Boolean).join(", ");

const fetchJob = cache(async (id: string, useUat: boolean): Promise<{ data: PublicJobListing | null; status: number }> => {
  const apiBase = useUat ? process.env.NEXT_PUBLIC_UAT_API_URL : process.env.NEXT_PUBLIC_API_URL || process.env.APP_BACKEND_URL;
  if (!apiBase) throw new Error("Job listings API URL is not configured");
  const response = await fetch(`${apiBase.replace(/\/$/, "")}/api/v2/screenings/jobs/${encodeURIComponent(id)}`, { cache: "no-store" });
  if (response.status === 400 || response.status === 404) return { data: null, status: response.status };
  if (!response.ok) throw new Error(`Job listings API returned ${response.status}`);
  const data: PublicJobListing = await response.json();
  if (!data?.structured_job_data?.title || !Array.isArray(data.structured_job_data.sections)) {
    throw new Error("Invalid job listing response");
  }
  return { data, status: response.status };
});

export async function generateMetadata({ params, searchParams }: { params: Params; searchParams: SearchParams }): Promise<Metadata> {
  const { id } = await params;
  const useUat = first((await searchParams).uat) === "true";
  const { data: job } = await fetchJob(id, useUat);
  if (!job) return { title: "Job Not Found - HireSort", robots: { index: false, follow: false } };
  const data = job.structured_job_data;
  const url = jobUrl(id);
  if (job.status !== "open") return { title: "This job has closed", robots: { index: false, follow: true }, alternates: { canonical: url } };
  const title = `${data.title}${data.company_name ? ` at ${data.company_name}` : ""} | Job Listings`;
  const description = data.summary || `Apply for ${data.title}${data.company_name ? ` at ${data.company_name}` : ""}.`;
  return {
    title, description,
    robots: { index: !useUat && job.listed_on_hiresort !== false, follow: true },
    alternates: { canonical: url },
    openGraph: { type: "website", title, description, url, images: [{ url: `${SITE_URL}/logo.png`, width: 1200, height: 630, alt: "HireSort" }] },
    twitter: { card: "summary_large_image", title, description, images: [`${SITE_URL}/logo.png`] },
  };
}

function jobPostingJsonLd(job: PublicJobListing) {
  const data = job.structured_job_data;
  const country = data.location_country || data.eligible_countries[0];
  return {
    "@context": "https://schema.org/", "@type": "JobPosting", title: data.title,
    description: data.sections.map((section) => [section.heading, ...section.paragraphs, ...section.bullets].filter(Boolean).join("\n")).join("\n\n"),
    identifier: { "@type": "PropertyValue", name: "HireSort", value: job.id },
    datePosted: job.posted_at,
    ...(data.application_deadline ? { validThrough: data.application_deadline } : {}),
    ...(data.employment_type ? { employmentType: data.employment_type } : {}),
    hiringOrganization: { "@type": "Organization", name: data.company_name },
    ...(data.fully_remote ? {
      jobLocationType: "TELECOMMUTE",
      ...(data.eligible_countries.length ? { applicantLocationRequirements: data.eligible_countries.map((name) => ({ "@type": "Country", name })) } : {}),
    } : {
      jobLocation: { "@type": "Place", address: { "@type": "PostalAddress", ...(data.location_locality ? { addressLocality: data.location_locality } : {}), addressCountry: country } },
    }),
    directApply: true,
  };
}

function Logo({ compact = false }: { compact?: boolean }) {
  return <Link href="/" aria-label="HireSort home" className="inline-flex shrink-0 items-center gap-2.5 text-charcoal no-underline"><Image src="/logo.png" alt="" width={30} height={30} priority sizes="30px" className="h-7 w-auto object-contain" /><span className={compact ? "hidden text-[20px] font-bold sm:inline" : "text-[18px] font-bold"}>HireSort</span></Link>;
}

export default async function JobPage({ params, searchParams }: { params: Params; searchParams: SearchParams }) {
  const { id } = await params;
  const query = await searchParams;
  const trackingId = first(query.tid);
  const useUat = first(query.uat) === "true";
  const { data: job, status } = await fetchJob(id, useUat);
  if (status === 400 || status === 404 || !job) notFound();
  const data = job.structured_job_data;
  if (job.status !== "open") return <><header className="px-6 py-5"><Logo /></header><main id="main" className="mx-auto flex min-h-[60vh] max-w-3xl flex-col justify-center px-6 py-20 text-center"><h1 className="text-3xl font-bold text-charcoal">This job has closed</h1><p className="mt-4 text-charcoal-md">Applications are no longer being accepted for this role.</p><Link href="/job-listings" className="mt-6 font-semibold text-accent">Browse current openings →</Link></main><Footer /></>;

  const location = locationLabel(data);
  const showSchema = !useUat && job.listed_on_hiresort !== false && Boolean(data.company_name && job.posted_at && !Number.isNaN(Date.parse(job.posted_at)) && (data.fully_remote ? data.eligible_countries.length : data.location_country));

  return <>
    {showSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jobPostingJsonLd(job)) }} />}
    <ApplyForm jobId={id} trackingId={trackingId} useUat={useUat}>
      <CareersTracking jobId={id} />
      <header className="sticky top-0 z-50 border-b border-line-soft bg-ivory/95 backdrop-blur-xl"><div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 md:px-6"><Logo compact /><div className="min-w-0 flex-1 text-center"><p className="truncate text-base font-semibold text-charcoal md:text-lg">Applying for: {data.title}</p><p className="hidden truncate text-sm font-medium text-charcoal-lt sm:block">{data.company_name || "Apply for this role"}</p></div><ApplyFormTrigger className="inline-flex h-9 shrink-0 items-center justify-center rounded-md bg-charcoal px-4 text-[15px] font-semibold text-ivory no-underline transition-colors hover:bg-accent" /></div></header>
      <main id="main" className="min-h-screen bg-ivory pb-16">
        <section className="bg-ivory/95 py-5"><div className="mx-auto max-w-6xl px-6"><div className="rounded-2xl border border-line-soft bg-ivory-light p-6 shadow-soft"><div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between"><div><h1 className="text-2xl font-bold tracking-tight text-charcoal md:text-3xl">{data.title}</h1>{data.company_name && <p className="mt-1 font-medium text-charcoal-md">{data.company_name}</p>}</div><div className="flex flex-wrap items-center gap-2.5"><ApplyFormTrigger className="inline-flex h-10 items-center justify-center rounded-xl bg-charcoal px-5 text-sm font-semibold text-ivory hover:bg-accent" /><DownloadJdButton id={id} useUat={useUat} /></div></div>{data.summary && <p className="mt-4 border-t border-line-soft pt-4 text-sm leading-relaxed text-charcoal-md">{data.summary}</p>}</div></div></section>
        <section className="mx-auto max-w-6xl px-6"><div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3"><div className="rounded-2xl border border-line-soft bg-ivory-light p-6 shadow-card md:p-8 lg:col-span-2"><h2 className="mb-6 border-b border-line-soft pb-3 text-xl font-bold text-charcoal">Job Description</h2><dl className="mb-8 grid grid-cols-2 gap-4 rounded-xl border border-line-soft bg-ivory/80 p-5 text-sm sm:grid-cols-4"><div><dt className="text-xs font-semibold uppercase text-neutral-500">Work arrangement</dt><dd className="mt-1 font-bold text-charcoal">{data.fully_remote ? "Fully remote" : "Not specified"}</dd></div><div><dt className="text-xs font-semibold uppercase text-neutral-500">Location</dt><dd className="mt-1 font-bold text-charcoal">{location || "Not specified"}</dd></div><div><dt className="text-xs font-semibold uppercase text-neutral-500">Role type</dt><dd className="mt-1 font-bold text-charcoal">{employmentLabel(data.employment_type) || "Not specified"}</dd></div>{data.application_deadline && <div><dt className="text-xs font-semibold uppercase text-neutral-500">Apply by</dt><dd className="mt-1 font-bold text-charcoal">{data.application_deadline}</dd></div>}{data.fully_remote && data.eligible_countries.length > 0 && <div className="col-span-2 sm:col-span-4"><dt className="text-xs font-semibold uppercase text-neutral-500">Eligible countries</dt><dd className="mt-1 font-bold text-charcoal">{data.eligible_countries.join(", ")}</dd></div>}</dl><div className="space-y-8 text-sm leading-relaxed text-charcoal-md">{data.sections.map((section, index) => <section key={index}>{section.heading && <h3 className="mb-3 text-lg font-bold text-charcoal">{section.heading}</h3>}{section.paragraphs.map((paragraph, paragraphIndex) => <p key={paragraphIndex} className="mb-3 whitespace-pre-line">{paragraph}</p>)}{section.bullets.length > 0 && <ul className="list-disc space-y-1.5 pl-5">{section.bullets.map((bullet, bulletIndex) => <li key={bulletIndex}>{bullet}</li>)}</ul>}</section>)}</div></div><div className="hidden lg:sticky lg:top-20 lg:block lg:self-start"><DesktopApplyForm jobId={id} trackingId={trackingId} useUat={useUat} /></div></div><div className="mt-8 rounded-2xl border border-line-soft bg-ivory-light p-6 shadow-card md:p-8"><h2 className="text-lg font-bold text-charcoal">About HireSort</h2><p className="mt-4 text-sm leading-relaxed text-charcoal-md">HireSort helps companies find, evaluate, and hire candidates.</p><div className="mt-6 flex flex-wrap gap-3 border-t border-line-soft pt-5"><EmployerContactLink source="job" className="inline-flex h-10 items-center rounded-xl bg-charcoal px-6 text-sm font-semibold text-ivory hover:bg-accent">Contact HireSort</EmployerContactLink><Link href="/job-listings" className="inline-flex h-10 items-center rounded-xl border border-line-soft px-6 text-sm font-semibold text-charcoal hover:text-accent">Browse Open Jobs</Link></div></div></section>
      </main>
    </ApplyForm>
    <Carousel /><Footer />
  </>;
}
