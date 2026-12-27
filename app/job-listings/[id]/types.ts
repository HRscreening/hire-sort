export type JobListingSection = {
  heading: string | null;
  paragraphs: string[];
  bullets: string[];
};

export type StructuredJobData = {
  title: string;
  summary: string | null;
  sections: JobListingSection[];
  company_name: string | null;
  location_country: string | null;
  location_locality: string | null;
  fully_remote: boolean | null;
  eligible_countries: string[];
  employment_type: "FULL_TIME" | "PART_TIME" | "CONTRACTOR" | "TEMPORARY" | "INTERN" | "VOLUNTEER" | "PER_DIEM" | "OTHER" | null;
  application_deadline: string | null;
};

export type PublicJobListing = {
  id: string;
  status: "open" | "closed";
  structured_job_data: StructuredJobData;
  posted_at: string;
  updated_at: string | null;
  listed_on_hiresort?: boolean;
};
