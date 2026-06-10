import { PageShell } from "@/components/layout/app-shell";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { generatedDocumentHistory } from "@/lib/mock-data/history";
import type { ComplianceStatus } from "@/types/compliance";

function statusVariant(status: ComplianceStatus) {
  switch (status) {
    case "Passed":
      return "success" as const;
    case "Pending":
      return "warning" as const;
    case "Failed":
      return "destructive" as const;
  }
}

export default function HistoryPage() {
  return (
    <PageShell currentPath="/history">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Generated Document History
        </h1>
        <p className="mt-2 max-w-2xl text-slate-600">
          Mock history of generated compliance PDFs. In production, this view
          would query audit logs and secure document metadata from your storage
          layer.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Generations</CardTitle>
          <CardDescription>
            Demo records only — no database or file storage connected in this version.
          </CardDescription>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500">
                <th className="px-3 py-3 font-medium">Document Name</th>
                <th className="px-3 py-3 font-medium">Company Name</th>
                <th className="px-3 py-3 font-medium">Status</th>
                <th className="px-3 py-3 font-medium">Generated At</th>
                <th className="px-3 py-3 font-medium">Template Version</th>
              </tr>
            </thead>
            <tbody>
              {generatedDocumentHistory.map((record) => (
                <tr key={record.id} className="border-b border-slate-100 last:border-0">
                  <td className="px-3 py-4 font-medium text-slate-900">
                    {record.documentName}
                  </td>
                  <td className="px-3 py-4 text-slate-700">{record.companyName}</td>
                  <td className="px-3 py-4">
                    <Badge variant={statusVariant(record.status)}>
                      {record.status}
                    </Badge>
                  </td>
                  <td className="px-3 py-4 text-slate-700">
                    {new Intl.DateTimeFormat("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    }).format(new Date(record.generatedAt))}
                  </td>
                  <td className="px-3 py-4 text-slate-700">
                    {record.templateVersion}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </PageShell>
  );
}
