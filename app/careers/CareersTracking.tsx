"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AnalyticsEvent, useAnalytics } from "@/analytics";

export function CareersTracking({ page, jobId }: { page?: number; jobId?: string }) {
  const analytics = useAnalytics();
  useEffect(() => {
    if (jobId) analytics.track(AnalyticsEvent.CAREERS_JOB_VIEWED, { job_id: jobId });
    else if (page) analytics.track(AnalyticsEvent.CAREERS_DIRECTORY_VIEWED, { page });
  }, [analytics, jobId, page]);
  return null;
}

export function EmployerContactLink({ source, className, children }: {
  source: "directory" | "job";
  className: string;
  children: React.ReactNode;
}) {
  const analytics = useAnalytics();
  return <Link href="/contact" className={className} onClick={() => analytics.track(AnalyticsEvent.CAREERS_EMPLOYER_CTA_CLICKED, { source })}>{children}</Link>;
}
