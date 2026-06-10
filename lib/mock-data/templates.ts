import type { ComplianceTemplate } from "@/types/compliance";

// In production, templates would be loaded from a database or template management service.
export const complianceTemplates: ComplianceTemplate[] = [
  {
    id: "tpl-vendor-compliance-001",
    name: "Vendor Compliance Certificate",
    slug: "vendor-compliance",
    description:
      "Standard vendor compliance certification document with company details, checklist verification, and inspector signature block.",
    status: "Active",
    version: "1.2.0",
    lastUpdated: "2026-05-15",
    generatePath: "/generate/vendor-compliance",
  },
];
