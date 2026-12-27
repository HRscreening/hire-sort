export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const useUat = new URL(request.url).searchParams.get("uat") === "true";
  const apiBase = useUat
    ? process.env.NEXT_PUBLIC_UAT_API_URL
    : process.env.NEXT_PUBLIC_API_URL || process.env.APP_BACKEND_URL;

  if (!apiBase) return new Response("Job listings API URL is not configured", { status: 500 });

  try {
    const url = `${apiBase.replace(/\/$/, "")}/api/v2/screenings/${encodeURIComponent(id)}/job-listing/download-jd`;
    const upstream = await fetch(url, { cache: "no-store" });
    if (!upstream.ok) return new Response("Job description unavailable", { status: upstream.status });

    const safeId = id.replace(/[^a-z0-9_-]/gi, "-");
    return new Response(upstream.body, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="job-description-${safeId}.pdf"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("Unable to download job description", error);
    return new Response("Job description unavailable", { status: 502 });
  }
}
