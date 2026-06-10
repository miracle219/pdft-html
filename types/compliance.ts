export type ComplianceStatus = "Passed" | "Pending" | "Failed";

export interface VendorComplianceChecklist {
  safetyPolicyReviewed: boolean;
  insuranceVerified: boolean;
  taxDocumentVerified: boolean;
  backgroundCheckCompleted: boolean;
}

export interface VendorComplianceData {
  companyName: string;
  companyAddress: string;
  contactName: string;
  complianceId: string;
  effectiveDate: string;
  expirationDate: string;
  complianceStatus: ComplianceStatus;
  inspectorName: string;
  notes: string;
  checklist: VendorComplianceChecklist;
}

export interface ComplianceTemplate {
  id: string;
  name: string;
  slug: string;
  description: string;
  status: "Active" | "Draft" | "Archived";
  version: string;
  lastUpdated: string;
  generatePath: string;
}

export interface GeneratedDocumentRecord {
  id: string;
  documentName: string;
  companyName: string;
  status: ComplianceStatus;
  generatedAt: string;
  templateVersion: string;
}
