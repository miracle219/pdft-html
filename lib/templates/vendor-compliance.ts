import type { VendorComplianceData } from "@/types/compliance";
import {
  VENDOR_COMPLIANCE_TEMPLATE_VERSION,
  vendorComplianceDocumentStyles,
} from "./vendor-compliance-styles";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatDate(isoDate: string): string {
  if (!isoDate) return "—";
  const date = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(date.getTime())) return isoDate;
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}

function statusClass(status: VendorComplianceData["complianceStatus"]): string {
  switch (status) {
    case "Passed":
      return "status-passed";
    case "Pending":
      return "status-pending";
    case "Failed":
      return "status-failed";
    default:
      return "status-pending";
  }
}

function renderChecklistItem(label: string, checked: boolean): string {
  return `
    <li class="checklist-item">
      <span class="check-box ${checked ? "checked" : ""}">${checked ? "✓" : ""}</span>
      <span>${escapeHtml(label)}</span>
    </li>
  `;
}

/**
 * Renders the Vendor Compliance Certificate as a complete HTML document.
 * In production, this would be driven by a versioned template stored in a CMS or template repository.
 */
export function renderVendorComplianceHtml(
  data: VendorComplianceData,
  options?: { generatedAt?: Date; forPreview?: boolean }
): string {
  const generatedAt = options?.generatedAt ?? new Date();
  const generatedTimestamp = generatedAt.toISOString();
  const generatedDisplay = new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZoneName: "short",
  }).format(generatedAt);

  const notes = data.notes.trim() || "No additional notes provided.";

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Vendor Compliance Certificate — ${escapeHtml(data.companyName)}</title>
  <style>${vendorComplianceDocumentStyles}</style>
</head>
<body>
  <div class="document">
    <header class="header">
      <div class="header-top">
        <div class="brand">ComplianceDoc Platform</div>
        <div class="doc-id">Document ID: ${escapeHtml(data.complianceId)}</div>
      </div>
      <h1 class="title">Vendor Compliance Certificate</h1>
      <p class="subtitle">Official compliance verification report for vendor onboarding and annual review</p>
      <span class="status-badge ${statusClass(data.complianceStatus)}">${escapeHtml(data.complianceStatus)}</span>
    </header>

    <section class="section">
      <h2 class="section-title">Company Details</h2>
      <div class="grid-2">
        <div class="field">
          <div class="field-label">Company Name</div>
          <div class="field-value">${escapeHtml(data.companyName)}</div>
        </div>
        <div class="field">
          <div class="field-label">Primary Contact</div>
          <div class="field-value">${escapeHtml(data.contactName)}</div>
        </div>
        <div class="field" style="grid-column: 1 / -1;">
          <div class="field-label">Company Address</div>
          <div class="field-value">${escapeHtml(data.companyAddress)}</div>
        </div>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">Compliance Details</h2>
      <div class="grid-2">
        <div class="field">
          <div class="field-label">Compliance ID</div>
          <div class="field-value">${escapeHtml(data.complianceId)}</div>
        </div>
        <div class="field">
          <div class="field-label">Compliance Status</div>
          <div class="field-value">${escapeHtml(data.complianceStatus)}</div>
        </div>
        <div class="field">
          <div class="field-label">Effective Date</div>
          <div class="field-value">${formatDate(data.effectiveDate)}</div>
        </div>
        <div class="field">
          <div class="field-label">Expiration Date</div>
          <div class="field-value">${formatDate(data.expirationDate)}</div>
        </div>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">Verification Checklist</h2>
      <ul class="checklist">
        ${renderChecklistItem("Safety policy reviewed", data.checklist.safetyPolicyReviewed)}
        ${renderChecklistItem("Insurance verified", data.checklist.insuranceVerified)}
        ${renderChecklistItem("Tax document verified", data.checklist.taxDocumentVerified)}
        ${renderChecklistItem("Background check completed", data.checklist.backgroundCheckCompleted)}
      </ul>
    </section>

    <section class="section">
      <h2 class="section-title">Notes</h2>
      <div class="notes-box">${escapeHtml(notes)}</div>
    </section>

    <section class="signature-section">
      <div class="signature-block">
        <div class="signature-label">Authorized Inspector</div>
        <div class="signature-name">${escapeHtml(data.inspectorName)}</div>
      </div>
      <div class="signature-block">
        <div class="signature-label">Certification Date</div>
        <div class="signature-name">${formatDate(data.effectiveDate)}</div>
      </div>
    </section>

    <footer class="footer">
      <span>Page 1 of 1</span>
      <div class="footer-meta">
        Generated: ${escapeHtml(generatedDisplay)}<br />
        Template v${VENDOR_COMPLIANCE_TEMPLATE_VERSION}
        <span style="display:none;" data-generated-at="${escapeHtml(generatedTimestamp)}"></span>
      </div>
    </footer>
  </div>
</body>
</html>`;
}
