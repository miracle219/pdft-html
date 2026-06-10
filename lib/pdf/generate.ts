import { chromium } from "playwright";

export interface PdfGenerationOptions {
  html: string;
  filename?: string;
}

/**
 * Converts HTML to a PDF buffer using Playwright (Chromium).
 * In production, this would run in a dedicated worker/queue with retry logic,
 * resource limits, and secure ephemeral storage for generated files.
 */
export async function generatePdfFromHtml({
  html,
}: PdfGenerationOptions): Promise<Buffer> {
  const browser = await chromium.launch({
    headless: true,
  });

  try {
    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: "networkidle" });

    const pdfBuffer = await page.pdf({
      format: "Letter",
      printBackground: true,
      margin: {
        top: "0.6in",
        right: "0.65in",
        bottom: "0.75in",
        left: "0.65in",
      },
    });

    return Buffer.from(pdfBuffer);
  } finally {
    await browser.close();
  }
}

export function buildPdfFilename(companyName: string, complianceId: string): string {
  const slug = companyName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 40);

  const idSlug = complianceId
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  return `vendor-compliance-${slug || "document"}-${idSlug || "export"}.pdf`;
}
