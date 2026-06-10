import type { GeneratedDocumentRecord } from "@/types/compliance";

// In production, history would be queried from an audit log / document store (e.g. PostgreSQL + S3 metadata).
export const generatedDocumentHistory: GeneratedDocumentRecord[] = [
  {
    id: "doc-001",
    documentName: "Vendor Compliance Certificate",
    companyName: "Acme Industrial Supplies LLC",
    status: "Passed",
    generatedAt: "2026-06-01T14:32:00Z",
    templateVersion: "1.2.0",
  },
  {
    id: "doc-002",
    documentName: "Vendor Compliance Certificate",
    companyName: "Northwind Logistics Inc.",
    status: "Pending",
    generatedAt: "2026-05-28T09:15:00Z",
    templateVersion: "1.2.0",
  },
  {
    id: "doc-003",
    documentName: "Vendor Compliance Certificate",
    companyName: "Summit Manufacturing Co.",
    status: "Failed",
    generatedAt: "2026-05-22T16:48:00Z",
    templateVersion: "1.1.0",
  },
  {
    id: "doc-004",
    documentName: "Vendor Compliance Certificate",
    companyName: "Blue Ridge Contractors",
    status: "Passed",
    generatedAt: "2026-05-18T11:05:00Z",
    templateVersion: "1.1.0",
  },
  {
    id: "doc-005",
    documentName: "Vendor Compliance Certificate",
    companyName: "Harbor Freight Partners",
    status: "Passed",
    generatedAt: "2026-05-10T08:22:00Z",
    templateVersion: "1.0.0",
  },
];
