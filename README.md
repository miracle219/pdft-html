# ComplianceDoc — PDF Compliance Automation Demo

A client-ready demo web application that shows how an existing compliance PDF/form can be converted into an HTML template, populated with dynamic data, previewed live, and exported as a new PDF.

## Demo Flow

1. Open the dashboard at `/`
2. Browse available templates at `/templates`
3. Fill dynamic data and preview the document at `/generate/vendor-compliance`
4. Click **Generate PDF** to download the populated compliance certificate
5. Review mock generation history at `/history`

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui-style components (Radix UI primitives)
- Playwright (Chromium) for HTML-to-PDF generation
- Local JSON/mock data (no database required)

## Getting Started

### Prerequisites

- Node.js 20+ recommended
- npm

### Install

```bash
npm install
npx playwright install chromium
```

### Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Build for production

```bash
npm run build
npm start
```

## Project Structure

```text
app/
  api/generate-pdf/          # POST endpoint for PDF generation
  generate/vendor-compliance/# Dynamic form + live preview page
  history/                   # Mock generated document history
  templates/                 # Template library page
components/
  generate/                  # Client-side generator UI
  layout/                    # App shell and navigation
  ui/                        # Reusable UI components
lib/
  mock-data/                 # Demo templates, defaults, and history
  pdf/                       # Validation + Playwright PDF generation
  templates/                 # HTML template rendering
types/
  compliance.ts              # Shared TypeScript types
```

## API

### `POST /api/generate-pdf`

Accepts JSON matching `VendorComplianceData`:

```json
{
  "companyName": "Acme Industrial Supplies LLC",
  "companyAddress": "742 Evergreen Terrace, Springfield, IL 62704",
  "contactName": "Jane Cooper",
  "complianceId": "VCC-2026-00482",
  "effectiveDate": "2026-01-15",
  "expirationDate": "2027-01-14",
  "complianceStatus": "Passed",
  "inspectorName": "Robert Chen, CCO",
  "notes": "Vendor meets all requirements.",
  "checklist": {
    "safetyPolicyReviewed": true,
    "insuranceVerified": true,
    "taxDocumentVerified": true,
    "backgroundCheckCompleted": true
  }
}
```

Returns:

- `200` — PDF file download
- `400` — validation errors with field messages
- `500` — PDF generation failure

## How It Works

1. **Template rendering** — `lib/templates/vendor-compliance.ts` renders a reusable HTML compliance certificate with print-friendly CSS.
2. **Live preview** — the generate page uses the same renderer as the backend so preview and PDF stay aligned.
3. **Validation** — `lib/pdf/validate.ts` checks required fields before generation.
4. **PDF export** — `lib/pdf/generate.ts` launches headless Chromium via Playwright and exports letter-size PDF output.

## Production Architecture Notes

This demo intentionally uses mock data and local rendering. A production system would typically add:

### Template lifecycle

- Upload existing PDFs/forms
- Manual or AI-assisted conversion to clean HTML templates
- Template versioning with immutable published versions
- Field mapping between source forms and dynamic data models
- Approval workflow before templates go live

### Data and validation

- CRM / ERP / onboarding API integrations
- Strong server-side validation and business rules
- Reference data lookups (vendors, inspectors, policies)
- Batch document generation for large vendor sets

### Security and compliance

- Role-based user permissions
- Audit logs for every preview, edit, and export action
- Secure PDF storage (e.g. Amazon S3 with encryption)
- Retention policies and download access controls
- Optional digital signatures and tamper-evident PDF metadata

### Operations

- Background workers/queues for PDF generation at scale
- Retry and timeout handling for rendering jobs
- Observability (metrics, structured logs, tracing)
- Environment-specific template promotion (dev → staging → prod)

### Where production hooks belong in this codebase

- `lib/mock-data/*` → database repositories / CMS / template registry
- `lib/templates/*` → versioned template store with migration support
- `app/api/generate-pdf/route.ts` → audit logging + object storage upload
- `app/history/page.tsx` → query service backed by audit/document tables

## Acceptance Checklist

- [x] Run locally with `npm run dev`
- [x] Browse templates
- [x] Fill compliance form fields and checklist
- [x] See live HTML preview
- [x] Generate and download PDF
- [x] PDF includes all dynamic data
- [x] Typed, structured, client-demo-friendly codebase

## Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |

## Troubleshooting

If PDF generation fails locally:

1. Ensure Chromium is installed: `npx playwright install chromium`
2. Restart the dev server after installing Playwright browsers
3. Check the terminal/server logs for Playwright launch errors
