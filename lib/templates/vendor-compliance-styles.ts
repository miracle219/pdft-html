export const VENDOR_COMPLIANCE_TEMPLATE_VERSION = "1.2.0";

export const vendorComplianceDocumentStyles = `
  @page {
    size: letter;
    margin: 0;
  }

  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  html, body {
    width: 8.5in;
    min-height: 11in;
    margin: 0;
    font-family: Georgia, "Times New Roman", Times, serif;
    font-size: 11pt;
    line-height: 1.45;
    color: #1e293b;
    background: #ffffff;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }

  .document {
    width: 100%;
    min-height: 11in;
    box-sizing: border-box;
    padding: 0.6in 0.65in 0.75in 0.65in;
    display: flex;
    flex-direction: column;
  }

  .header {
    border-bottom: 3px solid #1e3a5f;
    padding-bottom: 16px;
    margin-bottom: 22px;
  }

  .header-top {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 16px;
    margin-bottom: 10px;
  }

  .brand {
    font-family: Arial, Helvetica, sans-serif;
    font-size: 9pt;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: #64748b;
  }

  .doc-id {
    font-family: Arial, Helvetica, sans-serif;
    font-size: 9pt;
    color: #475569;
    text-align: right;
  }

  .title {
    font-size: 22pt;
    font-weight: 700;
    color: #0f172a;
    letter-spacing: -0.02em;
  }

  .subtitle {
    margin-top: 4px;
    font-family: Arial, Helvetica, sans-serif;
    font-size: 10pt;
    color: #64748b;
  }

  .status-badge {
    display: inline-block;
    margin-top: 12px;
    padding: 4px 12px;
    border-radius: 999px;
    font-family: Arial, Helvetica, sans-serif;
    font-size: 9pt;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }

  .status-passed {
    background: #dcfce7;
    color: #166534;
    border: 1px solid #86efac;
  }

  .status-pending {
    background: #fef9c3;
    color: #854d0e;
    border: 1px solid #fde047;
  }

  .status-failed {
    background: #fee2e2;
    color: #991b1b;
    border: 1px solid #fca5a5;
  }

  .section {
    margin-bottom: 20px;
    page-break-inside: avoid;
  }

  .section-title {
    font-family: Arial, Helvetica, sans-serif;
    font-size: 9pt;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: #1e3a5f;
    border-bottom: 1px solid #cbd5e1;
    padding-bottom: 5px;
    margin-bottom: 10px;
  }

  .grid-2 {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px 24px;
  }

  .field {
    margin-bottom: 6px;
    min-width: 0;
  }

  .field-label {
    font-family: Arial, Helvetica, sans-serif;
    font-size: 8pt;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: #64748b;
    margin-bottom: 2px;
  }

  .field-value {
    font-size: 11pt;
    color: #0f172a;
    overflow-wrap: break-word;
    word-break: break-word;
  }

  .checklist {
    list-style: none;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px 16px;
  }

  .checklist-item {
    display: flex;
    align-items: center;
    gap: 8px;
    font-family: Arial, Helvetica, sans-serif;
    font-size: 10pt;
    min-width: 0;
  }

  .check-box {
    width: 14px;
    height: 14px;
    border: 1.5px solid #334155;
    border-radius: 2px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    font-size: 10px;
    line-height: 1;
  }

  .check-box.checked {
    background: #1e3a5f;
    border-color: #1e3a5f;
    color: #ffffff;
  }

  .notes-box {
    border: 1px solid #cbd5e1;
    background: #f8fafc;
    border-radius: 4px;
    padding: 12px 14px;
    min-height: 72px;
    white-space: pre-wrap;
    font-size: 10.5pt;
  }

  .signature-section {
    margin-top: auto;
    padding-top: 24px;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 32px;
    page-break-inside: avoid;
  }

  .signature-block {
    border-top: 1px solid #334155;
    padding-top: 8px;
  }

  .signature-label {
    font-family: Arial, Helvetica, sans-serif;
    font-size: 8pt;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: #64748b;
  }

  .signature-name {
    margin-top: 4px;
    font-size: 11pt;
    font-weight: 600;
  }

  .footer {
    margin-top: 20px;
    padding-top: 10px;
    border-top: 1px solid #e2e8f0;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-family: Arial, Helvetica, sans-serif;
    font-size: 8pt;
    color: #64748b;
  }

  .footer-meta {
    text-align: right;
  }
`;
