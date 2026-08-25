import { NextResponse } from "next/server";
import { queuePngRender } from "@/lib/certificate/png-renderer";

type CertificateExportRequest = {
  recipientName: string;
  courseTitle: string;
  date: string;
  instructorName: string;
};

function isCertificateExportRequest(value: unknown): value is CertificateExportRequest {
  if (!value || typeof value !== "object") {
    return false;
  }

  return ["recipientName", "courseTitle", "date", "instructorName"].every(
    (field) => typeof (value as Record<string, unknown>)[field] === "string",
  );
}

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Export data must be valid JSON." }, { status: 400 });
  }

  if (!isCertificateExportRequest(payload)) {
    return NextResponse.json({ error: "Export data is missing required fields." }, { status: 400 });
  }

  try {
    const png = await queuePngRender({
      recipientName: payload.recipientName.trim(),
      courseTitle: payload.courseTitle.trim(),
      date: payload.date.trim(),
      instructorName: payload.instructorName.trim(),
    });

    return new Response(new Uint8Array(png), {
      headers: {
        "Content-Disposition": 'attachment; filename="certificate.png"',
        "Content-Type": "image/png",
      },
    });
  } catch (error) {
    console.error("PNG export failed", error);
    return NextResponse.json({ error: "The certificate could not be exported. Please try again." }, { status: 500 });
  }
}