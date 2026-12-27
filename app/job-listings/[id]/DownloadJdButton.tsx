"use client";

import { useState } from "react";

export default function DownloadJdButton({ id, useUat }: { id: string; useUat: boolean }) {
  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState(false);

  async function handleDownload() {
    if (downloading) return;
    setDownloading(true);
    setError(false);

    try {
      const href = `/api/job-listings/${encodeURIComponent(id)}/download${useUat ? "?uat=true" : ""}`;
      const response = await fetch(href);
      if (!response.ok) throw new Error(`Download failed: ${response.status}`);

      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = `job-description-${id.replace(/[^a-z0-9_-]/gi, "-")}.pdf`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
    } catch (cause) {
      console.error("Unable to download job description", cause);
      setError(true);
    } finally {
      setDownloading(false);
    }
  }

  return (
    <div>
      <button
        type="button"
        onClick={handleDownload}
        disabled={downloading}
        aria-busy={downloading}
        className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-line-soft px-4 text-sm font-semibold text-charcoal transition-all hover:border-accent hover:text-accent disabled:cursor-wait disabled:opacity-70"
      >
        {downloading ? (
          <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-r-transparent" aria-hidden="true" />
        ) : (
          <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
        )}
        {downloading ? "Downloading…" : "Download JD"}
      </button>
      {error && <p role="alert" className="mt-1 text-xs text-red-600">Download failed. Please try again.</p>}
    </div>
  );
}
