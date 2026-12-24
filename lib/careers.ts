export const CAREERS_PAGE_SIZE = 20;

export type PublicJob = {
  id: string;
  title: string;
  company_name: string;
  location: string | null;
  work_arrangement: string | null;
  employment_type: string | null;
  job_summary: string | null;
  posted_at: string;
  updated_at?: string | null;
};

export type PublicJobsPage = {
  items: PublicJob[];
  page: number;
  page_size: number;
  total: number;
};

export function jobLastModified(job: PublicJob): Date | null {
  const updated = job.updated_at ? new Date(job.updated_at) : null;
  if (updated && !Number.isNaN(updated.getTime())) return updated;
  const posted = new Date(job.posted_at);
  return Number.isNaN(posted.getTime()) ? null : posted;
}

function apiBase() {
  const value = process.env.NEXT_PUBLIC_API_URL || process.env.APP_BACKEND_URL;
  if (!value) throw new Error("Careers API URL is not configured");
  return value.replace(/\/$/, "");
}

export async function getPublicJobs(page: number, pageSize = CAREERS_PAGE_SIZE): Promise<PublicJobsPage> {
  const url = new URL(`${apiBase()}/api/v2/careers/jobs`);
  url.searchParams.set("page", String(page));
  url.searchParams.set("page_size", String(pageSize));
  const response = await fetch(url, { next: { revalidate: 300 } });
  if (!response.ok) throw new Error(`Careers API returned ${response.status}`);
  const data: PublicJobsPage = await response.json();
  if (!Array.isArray(data.items) || data.page !== page || data.page_size !== pageSize || !Number.isSafeInteger(data.total) || data.total < 0) {
    throw new Error("Invalid careers API response");
  }
  return data;
}

export async function getAllPublicJobs(): Promise<PublicJob[]> {
  const pageSize = 100;
  const first = await getPublicJobs(1, pageSize);
  const jobs = [...first.items];
  const pages = Math.ceil(first.total / pageSize);
  for (let page = 2; page <= pages; page++) {
    const next = await getPublicJobs(page, pageSize);
    jobs.push(...next.items);
  }
  return jobs;
}
