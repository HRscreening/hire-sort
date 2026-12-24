import { cache } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SITE_URL, jsonLdString } from "@/lib/seo";
import Carousel from "./Carousel";
import Footer from "@/components/layout/Footer";
import ApplyForm, { ApplyFormTrigger, DesktopApplyForm } from "./ApplyForm";
import type { ScreeningDetailsPublicResponseDTO } from "./types";
import { CareersTracking, EmployerContactLink } from "../CareersTracking";

type Params = Promise<{ jobId: string }>;
type SearchParams = Promise<{
  tid?: string | string[];
  uat?: string | string[];
}>;

export const dynamic = "force-dynamic";
export const dynamicParams = true;

function getFirstSearchParam(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function getApiBase(useUat: boolean) {
  return useUat
    ? process.env.NEXT_PUBLIC_UAT_API_URL
    : process.env.NEXT_PUBLIC_API_URL;
}


// Helper to fetch job details
const fetchJobDetails = cache(async (jobId: string, useUat: boolean): Promise<{ data: ScreeningDetailsPublicResponseDTO | null; status: number }> => {
  try {
    const apiBase = getApiBase(useUat);
    if (!apiBase) {
      console.error(`${useUat ? "NEXT_PUBLIC_UAT_API_URL" : "NEXT_PUBLIC_API_URL"} is not configured.`);
      return { data: null, status: 500 };
    }

    const url = `${apiBase}/api/v2/screenings/${jobId}/get-job-details-public`
    const res = await fetch(url, {
      cache: "no-store",
    });


    if (res.status === 400 || res.status === 404) {
      return { data: null, status: res.status };
    }
    if (!res.ok) {
      return { data: null, status: res.status };
    }
    const data = await res.json();
    return { data, status: 200 };
  } catch (err) {
    console.error("Error fetching job details:", err);
    return { data: null, status: 500 };
  }
});

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Params;
  searchParams: SearchParams;
}): Promise<Metadata> {
  const { jobId } = await params;
  const query = await searchParams;
  const useUat = getFirstSearchParam(query.uat) === "true";
  const { data: job } = await fetchJobDetails(jobId, useUat);

  if (!job) {
    return { title: "Job Not Found - HireSort", robots: { index: false, follow: false } };
  }

  if (job.status !== "open") {
    return { title: "This job has closed", description: "Browse current openings at companies hiring with HireSort.", robots: { index: false, follow: true }, alternates: { canonical: `/careers/${jobId}` } };
  }

  const url = `/careers/${jobId}`;
  const title = `${job.title} ${job.company_name ? `at ${job.company_name}` : ""} | Careers`;
  const description = job.job_summary || `Apply for ${job.title} at ${job.company_name || "our team"}. Submit your application today.`;

  return {
    title,
    description,
    robots: { index: !useUat, follow: true },
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      title,
      description,
      url,
      images: [{ url: `${SITE_URL}/logo.png`, width: 1200, height: 630, alt: "HireSort" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${SITE_URL}/logo.png`],
    },
  };
}

/**
 * JobPosting structured data for Google for Jobs.
 */
function buildJobPostingJsonLd(job: ScreeningDetailsPublicResponseDTO, jobId: string) {
  // Normalize employment type to Schema.org standards
  let empType: string | undefined;
  const typeLower = (job.employment_type || "").toLowerCase();
  if (typeLower.includes("part")) empType = "PART_TIME";
  else if (typeLower.includes("contract")) empType = "CONTRACTOR";
  else if (typeLower.includes("intern")) empType = "INTERN";
  else if (typeLower.includes("temporary")) empType = "TEMPORARY";
  else if (typeLower.includes("full")) empType = "FULL_TIME";

  return {
    "@context": "https://schema.org/",
    "@type": "JobPosting",
    title: job.title,
    description: cleanDetailsHtml(job.details) || job.job_summary,
    identifier: {
      "@type": "PropertyValue",
      name: "HireSort",
      value: jobId,
    },
    datePosted: job.posted_at,
    ...(job.valid_through ? { validThrough: job.valid_through } : {}),
    ...(empType ? { employmentType: empType } : {}),
    hiringOrganization: {
      "@type": "Organization",
      name: job.company_name,
      ...(job.employer_logo_url ? { logo: job.employer_logo_url } : {}),
      ...(job.employer_website_url ? { sameAs: job.employer_website_url } : {}),
    },
    ...(job.is_remote ? {
      jobLocationType: "TELECOMMUTE",
      applicantLocationRequirements: { "@type": "Country", name: job.location_country_code },
    } : { jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        ...(job.location ? { addressLocality: job.location } : {}),
        addressCountry: job.location_country_code,
      },
    } }),
    directApply: true,
  };
}

// Helper to clean HTML, stripping <style> tags to prevent global CSS leak/pollution
function cleanDetailsHtml(html: string | null | undefined): string {
  if (!html) return "";
  // Strip style tags and their contents
  let clean = html.replace(/<style[^>]*>[\s\S]*?<\/style>/gi, "");
  // Strip head and html tags if present, keeping body content
  const bodyMatch = /<body[^>]*>([\s\S]*?)<\/body>/i.exec(clean);
  if (bodyMatch && bodyMatch[1]) {
    clean = bodyMatch[1];
  }
  return clean.trim();
}

function getDisplayDepartment(job: ScreeningDetailsPublicResponseDTO): string {
  if (job.department?.trim()) return job.department;

  const title = job.title.toLowerCase();
  if (title.includes("legal") || title.includes("law") || title.includes("counsel")) {
    return "Legal";
  }

  return "Role";
}

function HomeLogoLink() {
  return (
    <header className="absolute left-0 top-0 z-50 px-5 py-4 md:px-8 md:py-5">
      <Link href="/" aria-label="HireSort home" className="inline-flex items-center gap-2.5 text-charcoal no-underline">
        <Image src="/logo.png" alt="" width={30} height={30} priority sizes="30px" className="h-7 w-auto object-contain" />
        <span className="text-[18px] font-bold tracking-[-0.4px]">HireSort</span>
      </Link>
    </header>
  );
}

function JobTopBar({ job }: { job: ScreeningDetailsPublicResponseDTO }) {
  return (
    <header className="sticky top-0 z-50 border-b border-line-soft bg-ivory/95 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 md:px-6">
        <Link href="/" aria-label="HireSort home" className="inline-flex shrink-0 items-center gap-2.5 text-charcoal no-underline">
          <Image src="/logo.png" alt="" width={30} height={30} priority sizes="30px" className="h-7 w-auto object-contain" />
          <span className="hidden text-[20px] font-bold tracking-[-0.4px] sm:inline">HireSort</span>
        </Link>

        <div className="min-w-0 flex-1 text-center">
          <p className="truncate text-base font-semibold text-charcoal md:text-lg">
            Applying for: {job.title}
          </p>
          <p className="hidden truncate text-sm font-medium text-charcoal-lt sm:block">
            {job.company_name || "Apply for this role"}
          </p>
        </div>

        <ApplyFormTrigger
          className="inline-flex h-9 shrink-0 items-center justify-center rounded-md bg-charcoal px-4 text-[15px] font-semibold text-ivory no-underline transition-colors hover:bg-accent"
        />
      </div>
    </header>
  );
}

export default async function JobPage({
  params,
  searchParams,
}: {
  params: Params;
  searchParams: SearchParams;
}) {
  const { jobId } = await params;
  const query = await searchParams;
  const trackingId = getFirstSearchParam(query.tid);
  const useUat = getFirstSearchParam(query.uat) === "true";
  const { data: job, status } = await fetchJobDetails(jobId, useUat);

  // If not found or client error
  if (status === 400 || status === 404) {
    notFound();
  }

  // A temporary backend failure must not look like a valid job page to crawlers.
  if (status >= 500 || !job) {
    throw new Error(`Unable to load job details (${status})`);
  }

  const cleanedDetails = cleanDetailsHtml(job.details);
  const displayDepartment = getDisplayDepartment(job);

  if (job.status !== "open") {
    return <><HomeLogoLink /><main id="main" className="mx-auto flex min-h-[60vh] max-w-3xl flex-col justify-center px-6 py-20 text-center"><h1 className="text-3xl font-bold text-charcoal">This job has closed</h1><p className="mt-4 text-charcoal-md">Applications are no longer being accepted for this role.</p><Link href="/careers" className="mt-6 font-semibold text-accent">Browse current openings →</Link></main><Footer /></>;
  }

  const hasValidJobSchema = Boolean(job.company_name && job.posted_at && !Number.isNaN(Date.parse(job.posted_at)) && cleanedDetails && job.location_country_code && (job.is_remote || job.location));

  return (
    <>
      {/* Server-rendered JSON-LD — present in the raw HTML for Google crawl bots. */}
      {hasValidJobSchema && <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdString(buildJobPostingJsonLd(job, jobId)),
        }}
      />}

      <ApplyForm jobId={jobId} trackingId={trackingId} useUat={useUat}>
        <CareersTracking jobId={jobId} />
        <JobTopBar job={job} />
        <main id="main" className="min-h-screen bg-ivory pb-16">
        
        {/* Sticky Header Section */}
        <section id="job-details" className="scroll-mt-16 bg-ivory/95 py-2 mb-3">
          <div className="mx-auto max-w-6xl px-6">
            <div className="rounded-2xl border border-line-soft bg-ivory-light p-5 md:p-6 shadow-soft">
              {/* Top row: info + buttons */}
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <h1 className="text-2xl md:text-3xl font-bold text-charcoal tracking-tight">
                    {job.title}
                  </h1>
                  <p className="mt-0.5 text-sm md:text-base font-medium text-charcoal-md">
                    {job.company_name || "HireSort"}
                  </p>
                </div>

                {/* Action buttons */}
                <div className="flex flex-row items-center gap-2.5 flex-shrink-0 mt-1 md:mt-0">
                  <ApplyFormTrigger className="inline-flex h-10 items-center justify-center rounded-xl bg-charcoal px-5 text-sm font-semibold text-ivory no-underline transition-all hover:bg-accent hover:scale-[1.02] active:scale-[0.98] duration-200" />
                  {job.jd_url && (
                    <a
                      href={job.jd_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-line-soft px-4 text-sm font-semibold text-charcoal no-underline transition-all hover:border-accent hover:text-accent hover:scale-[1.02] active:scale-[0.98] duration-200"
                    >
                      <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                      </svg>
                      Download JD
                    </a>
                  )}
                </div>
              </div>

              {/* Summary strip */}
              {job.job_summary && (
                <p className="mt-4 border-t border-line-soft pt-3 text-sm text-charcoal-md leading-relaxed">
                  {job.job_summary}
                </p>
              )}
            </div>
          </div>
        </section>

        {/* Details Grid */}
        <section className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">

            {/* Left description details */}
            <div className="lg:col-span-2 rounded-2xl border border-line-soft bg-ivory-light p-6 md:p-8 shadow-card">
              <h2 className="text-xl font-bold text-charcoal mb-6 border-b border-line-soft pb-3">
                Job Description
              </h2>

              {/* Integrated Key Details Strip inside JD section */}
              <div className="mb-6 rounded-xl border border-line-soft bg-ivory/80 p-4 md:p-5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-500 mb-3">
                  Role Key Details
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                  <div>
                    <span className="text-neutral-500 font-semibold block uppercase text-[10px]">Department</span>
                    <span className="font-bold text-charcoal text-sm mt-0.5 block">{displayDepartment}</span>
                  </div>
                  <div>
                    <span className="text-neutral-500 font-semibold block uppercase text-[10px]">Work Arrangement</span>
                    <span className="font-bold text-charcoal text-sm mt-0.5 block">{job.work_arrangement || "Not specified"}</span>
                  </div>
                  <div>
                    <span className="text-neutral-500 font-semibold block uppercase text-[10px]">Location</span>
                    <span className="font-bold text-charcoal text-sm mt-0.5 block">{job.location || "Not specified"}</span>
                  </div>
                  <div>
                    <span className="text-neutral-500 font-semibold block uppercase text-[10px]">Role Type</span>
                    <span className="font-bold text-charcoal text-sm mt-0.5 block">{job.employment_type || "Not specified"}</span>
                  </div>
                  {job.salary && (
                    <div className="col-span-2 sm:col-span-1">
                      <span className="text-neutral-500 font-semibold block uppercase text-[10px]">Salary Range</span>
                      <span className="font-bold text-accent text-sm mt-0.5 block">{job.salary}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Prose styled details HTML */}
              <article
                className="prose prose-neutral max-w-none text-charcoal-md leading-relaxed
                           [&_h2]:text-lg [&_h2]:font-bold [&_h2]:text-charcoal [&_h2]:mt-6 [&_h2]:mb-3
                           [&_h3]:text-base [&_h3]:font-semibold [&_h3]:text-charcoal [&_h3]:mt-5 [&_h3]:mb-2
                           [&_p]:mb-4 [&_p]:text-sm
                           [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:mb-4 [&_ul]:space-y-1.5 [&_ul]:text-sm
                           [&_li]:text-charcoal-md [&_li]:leading-normal
                           [&_strong]:font-semibold [&_strong]:text-charcoal"
                dangerouslySetInnerHTML={{ __html: cleanedDetails }}
              />
            </div>

            {/* Desktop application form */}
            <div className="hidden lg:col-span-1 lg:sticky lg:top-20 lg:block lg:self-start">
              <DesktopApplyForm jobId={jobId} trackingId={trackingId} useUat={useUat} />
            </div>

          </div>

          {/* Kept separate from the employer's job description to avoid attribution confusion. */}
          <div className="mt-8 rounded-2xl border border-line-soft bg-ivory-light p-6 shadow-card md:p-8">
            <div className="mb-5 flex items-center gap-3 border-b border-line-soft pb-4">
              <Image
                src="/logo.png"
                alt=""
                width={32}
                height={32}
                className="h-8 w-auto shrink-0 object-contain"
              />
              <h2 className="text-lg font-bold tracking-tight text-charcoal">
                About HireSort
              </h2>
            </div>

            <div className="grid gap-4 text-sm leading-relaxed text-charcoal-md md:grid-cols-3 md:gap-8">
              <p>
                <strong className="font-bold text-charcoal">HireSort</strong> is a <strong className="font-bold text-charcoal">modern recruitment agency</strong> that helps companies find, evaluate, and hire the right candidates faster.
              </p>
              <p>
                Our recruiters manage the hiring workflow end to end: understanding the role, sourcing candidates, screening applications, and building structured shortlists for hiring teams.
              </p>
              <p>
                Behind the scenes, we use <strong className="font-bold text-charcoal">AI-powered workflows</strong> to move faster, evaluate more consistently, and help recruiters focus on candidate quality instead of repetitive manual work.
              </p>
            </div>

            <div className="mt-6 flex flex-col gap-2.5 border-t border-line-soft pt-5 sm:flex-row">
              <EmployerContactLink
                source="job"
                className="inline-flex h-10 items-center justify-center rounded-xl bg-charcoal px-6 text-sm font-semibold text-ivory no-underline transition-all duration-200 hover:scale-[1.02] hover:bg-accent active:scale-[0.98]"
              >
                Contact HireSort
              </EmployerContactLink>
              <Link
                href="/careers"
                className="inline-flex h-10 items-center justify-center rounded-xl border border-line-soft bg-ivory px-6 text-sm font-semibold text-charcoal no-underline transition-all duration-200 hover:scale-[1.02] hover:border-accent hover:text-accent active:scale-[0.98]"
              >
                Browse Open Jobs
              </Link>
            </div>
          </div>
        </section>
        </main>
      </ApplyForm>

      <Carousel />
      <Footer />
    </>
  );
}
