import { NextResponse } from "next/server";
import {
  buildPdfFilename,
  generatePdfFromHtml,
} from "@/lib/pdf/generate";
import {
  normalizeVendorComplianceData,
  validateVendorComplianceData,
} from "@/lib/pdf/validate";
import { renderVendorComplianceHtml } from "@/lib/templates/vendor-compliance";
import type { VendorComplianceData } from "@/types/compliance";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<VendorComplianceData>;
    const normalized = normalizeVendorComplianceData(body);
    const errors = validateVendorComplianceData(normalized);

    if (errors.length > 0) {
      return NextResponse.json(
        {
          message: "Validation failed. Please review the required fields.",
          errors,
        },
        { status: 400 }
      );
    }

    const generatedAt = new Date();
    const html = renderVendorComplianceHtml(normalized, { generatedAt });

    // In production, template version and field mappings would be resolved from a template registry.
    const pdfBuffer = await generatePdfFromHtml({ html });
    const filename = buildPdfFilename(
      normalized.companyName,
      normalized.complianceId
    );

    // In production, write an audit log entry and upload the PDF to secure storage (e.g. S3).
    return new NextResponse(new Uint8Array(pdfBuffer), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${filename}"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("PDF generation failed:", error);
    return NextResponse.json(
      {
        message:
          "PDF generation failed. Ensure Playwright Chromium is installed and try again.",
      },
      { status: 500 }
    );
  }
}
