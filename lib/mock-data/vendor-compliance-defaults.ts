import type { VendorComplianceData } from "@/types/compliance";

export const defaultVendorComplianceData: VendorComplianceData = {
  companyName: "Acme Industrial Supplies LLC",
  companyAddress: "742 Evergreen Terrace, Springfield, IL 62704",
  contactName: "Jane Cooper",
  complianceId: "VCC-2026-00482",
  effectiveDate: "2026-01-15",
  expirationDate: "2027-01-14",
  complianceStatus: "Passed",
  inspectorName: "Robert Chen, CCO",
  notes:
    "Vendor meets all safety and insurance requirements for Q1 2026 onboarding cycle. Annual re-verification scheduled.",
  checklist: {
    safetyPolicyReviewed: true,
    insuranceVerified: true,
    taxDocumentVerified: true,
    backgroundCheckCompleted: true,
  },
};
