import { getAllPublicJobs, jobLastModified } from "@/lib/careers";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-dynamic";

function xmlEscape(value: string) {
  return value.replace(/[<>&"']/g, (character) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&apos;" })[character]!);
}

export async function GET() {
  try {
    const jobs = await getAllPublicJobs();
    const entries = jobs.map((job) => {
      const url = `${SITE_URL}/job-listings/${encodeURIComponent(job.id)}`;
      const updated = jobLastModified(job);
      return `<url><loc>${xmlEscape(url)}</loc>${updated ? `<lastmod>${updated.toISOString()}</lastmod>` : ""}</url>`;
    });
    const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries.join("")}</urlset>`;
    return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, s-maxage=300" } });
  } catch (error) {
    console.error("Unable to build jobs sitemap", error);
    return new Response("Jobs sitemap temporarily unavailable", { status: 503, headers: { "Cache-Control": "no-store" } });
  }
}
