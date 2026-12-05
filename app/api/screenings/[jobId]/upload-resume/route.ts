import { NextResponse } from "next/server";

function getApiBase(useUat: boolean) {
  return useUat
    ? process.env.NEXT_PUBLIC_UAT_API_URL
    : process.env.NEXT_PUBLIC_API_URL;
}

export async function POST(
  req: Request,
  { params }: { params: Promise<{ jobId: string }> }
) {
  try {
    const { jobId } = await params;
    const formData = await req.formData();
    const useUat = new URL(req.url).searchParams.get("uat") === "true";
    const apiBase = getApiBase(useUat);

    if (!apiBase) {
      return NextResponse.json(
        { detail: `${useUat ? "NEXT_PUBLIC_UAT_API_URL" : "NEXT_PUBLIC_API_URL"} is not configured.` },
        { status: 500 }
      );
    }

    const targetUrl = `${apiBase}/api/v1/screenings/${jobId}/upload-resume`;

    const backendRes = await fetch(targetUrl, {
      method: "POST",
      body: formData,
    });

    const data = await backendRes.json().catch(() => ({}));

    return NextResponse.json(data, { status: backendRes.status });
  } catch (err) {
    console.error("Error in proxy upload-resume route:", err);
    return NextResponse.json(
      { detail: err instanceof Error ? err.message : "Failed to connect to application server." },
      { status: 500 }
    );
  }
}
