"use client";

import { useMemo, useState } from "react";
import { Loader2, RotateCcw } from "lucide-react";
import { PageShell } from "@/components/layout/app-shell";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { defaultVendorComplianceData } from "@/lib/mock-data/vendor-compliance-defaults";
import { renderVendorComplianceHtml } from "@/lib/templates/vendor-compliance";
import type { ComplianceStatus, VendorComplianceData } from "@/types/compliance";

export function VendorComplianceGenerator() {
  const [formData, setFormData] = useState<VendorComplianceData>(
    defaultVendorComplianceData
  );
  const [isGenerating, setIsGenerating] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const previewHtml = useMemo(
    () => renderVendorComplianceHtml(formData, { forPreview: true }),
    [formData]
  );

  function updateField<K extends keyof VendorComplianceData>(
    key: K,
    value: VendorComplianceData[K]
  ) {
    setFormData((prev) => ({ ...prev, [key]: value }));
    setErrorMessage(null);
    setSuccessMessage(null);
  }

  function updateChecklist(
    key: keyof VendorComplianceData["checklist"],
    checked: boolean
  ) {
    setFormData((prev) => ({
      ...prev,
      checklist: { ...prev.checklist, [key]: checked },
    }));
  }

  function handleReset() {
    setFormData(defaultVendorComplianceData);
    setErrorMessage(null);
    setSuccessMessage(null);
  }

  async function handleGeneratePdf() {
    setIsGenerating(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    try {
      const response = await fetch("/api/generate-pdf", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const payload = (await response.json()) as { message?: string; errors?: Array<{ message: string }> };
        const details =
          payload.errors?.map((error) => error.message).join(" ") ??
          payload.message ??
          "Failed to generate PDF.";
        throw new Error(details);
      }

      const blob = await response.blob();
      const disposition = response.headers.get("Content-Disposition");
      const filenameMatch = disposition?.match(/filename="(.+)"/);
      const filename = filenameMatch?.[1] ?? "vendor-compliance.pdf";

      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = filename;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      URL.revokeObjectURL(url);

      // In production, an audit log entry would be written here and the PDF stored in secure object storage.
      setSuccessMessage("PDF generated successfully. Your download should begin shortly.");
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "An unexpected error occurred."
      );
    } finally {
      setIsGenerating(false);
    }
  }

  return (
    <PageShell currentPath="/generate/vendor-compliance">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Generate Vendor Compliance Certificate
        </h1>
        <p className="mt-2 max-w-3xl text-slate-600">
          Fill in dynamic compliance data on the left and review the live HTML
          document preview on the right. When ready, generate a letter-size PDF
          that matches the preview.
        </p>
      </div>

      {(errorMessage || successMessage) && (
        <div className="mb-6">
          {errorMessage && (
            <Alert variant="destructive">{errorMessage}</Alert>
          )}
          {successMessage && (
            <Alert variant="success">{successMessage}</Alert>
          )}
        </div>
      )}

      <div className="grid items-stretch gap-6 xl:grid-cols-[minmax(340px,420px)_1fr]">
        <Card className="h-fit">
          <CardHeader>
            <CardTitle>Dynamic Input Form</CardTitle>
            <CardDescription>
              Map CRM or onboarding data into the compliance template fields.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="companyName">Company Name</Label>
                <Input
                  id="companyName"
                  value={formData.companyName}
                  onChange={(event) =>
                    updateField("companyName", event.target.value)
                  }
                />
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="companyAddress">Company Address</Label>
                <Input
                  id="companyAddress"
                  value={formData.companyAddress}
                  onChange={(event) =>
                    updateField("companyAddress", event.target.value)
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contactName">Contact Name</Label>
                <Input
                  id="contactName"
                  value={formData.contactName}
                  onChange={(event) =>
                    updateField("contactName", event.target.value)
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="complianceId">Compliance ID</Label>
                <Input
                  id="complianceId"
                  value={formData.complianceId}
                  onChange={(event) =>
                    updateField("complianceId", event.target.value)
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="effectiveDate">Effective Date</Label>
                <Input
                  id="effectiveDate"
                  type="date"
                  value={formData.effectiveDate}
                  onChange={(event) =>
                    updateField("effectiveDate", event.target.value)
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="expirationDate">Expiration Date</Label>
                <Input
                  id="expirationDate"
                  type="date"
                  value={formData.expirationDate}
                  onChange={(event) =>
                    updateField("expirationDate", event.target.value)
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="complianceStatus">Compliance Status</Label>
                <Select
                  value={formData.complianceStatus}
                  onValueChange={(value) =>
                    updateField("complianceStatus", value as ComplianceStatus)
                  }
                >
                  <SelectTrigger id="complianceStatus">
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Passed">Passed</SelectItem>
                    <SelectItem value="Pending">Pending</SelectItem>
                    <SelectItem value="Failed">Failed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="inspectorName">Inspector Name</Label>
                <Input
                  id="inspectorName"
                  value={formData.inspectorName}
                  onChange={(event) =>
                    updateField("inspectorName", event.target.value)
                  }
                />
              </div>
            </div>

            <div className="space-y-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
              <p className="text-sm font-medium text-slate-900">
                Verification Checklist
              </p>
              {[
                {
                  id: "safetyPolicyReviewed",
                  label: "Safety policy reviewed",
                },
                { id: "insuranceVerified", label: "Insurance verified" },
                { id: "taxDocumentVerified", label: "Tax document verified" },
                {
                  id: "backgroundCheckCompleted",
                  label: "Background check completed",
                },
              ].map((item) => (
                <label
                  key={item.id}
                  className="flex items-center gap-3 text-sm text-slate-700"
                >
                  <Checkbox
                    checked={
                      formData.checklist[
                        item.id as keyof VendorComplianceData["checklist"]
                      ]
                    }
                    onCheckedChange={(checked) =>
                      updateChecklist(
                        item.id as keyof VendorComplianceData["checklist"],
                        checked === true
                      )
                    }
                  />
                  {item.label}
                </label>
              ))}
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">Notes</Label>
              <textarea
                id="notes"
                rows={4}
                value={formData.notes}
                onChange={(event) => updateField("notes", event.target.value)}
                className="flex w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
              />
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Button onClick={handleGeneratePdf} disabled={isGenerating}>
                {isGenerating ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Generating PDF...
                  </>
                ) : (
                  "Generate PDF"
                )}
              </Button>
              <Button variant="outline" onClick={handleReset} disabled={isGenerating}>
                <RotateCcw className="h-4 w-4" />
                Reset Demo Data
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="flex min-h-[calc(100vh-12rem)] flex-col">
          <CardHeader>
            <CardTitle>Live HTML Preview</CardTitle>
            <CardDescription>
              This preview uses the same HTML template that is converted to PDF.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex min-h-0 flex-1 flex-col">
            <div className="flex min-h-0 flex-1 overflow-auto rounded-lg border border-slate-200 bg-slate-100 p-6">
              <div className="mx-auto w-fit max-w-full">
                <iframe
                  title="Compliance document preview"
                  srcDoc={previewHtml}
                  className="block h-[1056px] w-[816px] max-w-full border-0 bg-white shadow-lg"
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </PageShell>
  );
}
