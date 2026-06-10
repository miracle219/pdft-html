import type { VendorComplianceData } from "@/types/compliance";

export interface ValidationError {
  field: string;
  message: string;
}

const REQUIRED_STRING_FIELDS: Array<{
  key: keyof Omit<VendorComplianceData, "checklist" | "notes">;
  label: string;
}> = [
  { key: "companyName", label: "Company Name" },
  { key: "companyAddress", label: "Company Address" },
  { key: "contactName", label: "Contact Name" },
  { key: "complianceId", label: "Compliance ID" },
  { key: "effectiveDate", label: "Effective Date" },
  { key: "expirationDate", label: "Expiration Date" },
  { key: "complianceStatus", label: "Compliance Status" },
  { key: "inspectorName", label: "Inspector Name" },
];

export function validateVendorComplianceData(
  data: Partial<VendorComplianceData>
): ValidationError[] {
  const errors: ValidationError[] = [];

  for (const { key, label } of REQUIRED_STRING_FIELDS) {
    const value = data[key];
    if (typeof value !== "string" || value.trim().length === 0) {
      errors.push({ field: key, message: `${label} is required.` });
    }
  }

  if (
    data.effectiveDate &&
    data.expirationDate &&
    data.effectiveDate > data.expirationDate
  ) {
    errors.push({
      field: "expirationDate",
      message: "Expiration Date must be on or after Effective Date.",
    });
  }

  return errors;
}

export function normalizeVendorComplianceData(
  data: Partial<VendorComplianceData>
): VendorComplianceData {
  return {
    companyName: data.companyName?.trim() ?? "",
    companyAddress: data.companyAddress?.trim() ?? "",
    contactName: data.contactName?.trim() ?? "",
    complianceId: data.complianceId?.trim() ?? "",
    effectiveDate: data.effectiveDate ?? "",
    expirationDate: data.expirationDate ?? "",
    complianceStatus: data.complianceStatus ?? "Pending",
    inspectorName: data.inspectorName?.trim() ?? "",
    notes: data.notes?.trim() ?? "",
    checklist: {
      safetyPolicyReviewed: Boolean(data.checklist?.safetyPolicyReviewed),
      insuranceVerified: Boolean(data.checklist?.insuranceVerified),
      taxDocumentVerified: Boolean(data.checklist?.taxDocumentVerified),
      backgroundCheckCompleted: Boolean(data.checklist?.backgroundCheckCompleted),
    },
  };
}
